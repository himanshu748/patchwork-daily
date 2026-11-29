import { AsyncLocalStorage } from 'node:async_hooks';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { createServer as createViteServer } from 'vite';

const root = new URL('..', import.meta.url).pathname;
const port = Number(process.env.PORT ?? 5191);
const postId = 't3_preview';
const subredditName = 'patchwork_dev';
const userId = 't2_preview';
const username = 'preview_player';
const als = new AsyncLocalStorage();

globalThis.devvit = {
  compute: { platform: 'node' },
  get config() { return als.getStore()?.config; },
  get appConfig() { return als.getStore()?.appConfig; },
};

const vite = await createViteServer({ root, configFile: false, logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom' });
const [
  { RedisMock }, { RedditPluginMock }, { SettingsMock }, { TelemetryMock },
  { RedisAPIDefinition }, { SettingsDefinition }, { TelemetryPluginDefinition },
  { makeConfig, getDefaultAppConfig, MOCK_HEADERS },
  { Context, runWithContext }, { Header }, IORedis,
] = await Promise.all([
  import('@devvit/redis/test'),
  import('@devvit/reddit/test'),
  import('@devvit/settings/test'),
  import('@devvit/analytics/server/reddit/test'),
  import('@devvit/protos/types/devvit/plugin/redis/redisapi.js'),
  import('@devvit/protos/types/devvit/plugin/settings/v1alpha/settings.js'),
  import('@devvit/protos/types/devvit/plugin/telemetry/telemetry.js'),
  import('@devvit/shared-types/test/index.js'),
  import('@devvit/server'),
  import('@devvit/shared-types/Header.js'),
  import('ioredis-mock').then(m => m.default),
]);

const redisMock = new RedisMock(new IORedis(), 'preview');
const redditMock = new RedditPluginMock();
const settingsMock = new SettingsMock({ startDate: '2026-11-20' });
const telemetryMock = new TelemetryMock();
for (const method of ['JourneyProgress', 'JourneyInteraction', 'EndJourney']) {
  const original = telemetryMock.plugin[method].bind(telemetryMock.plugin);
  telemetryMock.plugin[method] = async (request, metadata) =>
    request.journeyId ? original(request, metadata) : { receipt: { status: 1, message: 'Success: Event was recorded.' }, shouldNotifyClient: false };
}
const config = makeConfig({ plugins: {
  [RedisAPIDefinition.fullName]: redisMock.plugin,
  [SettingsDefinition.fullName]: settingsMock.plugin,
  [TelemetryPluginDefinition.fullName]: telemetryMock.plugin,
  ...redditMock.getPluginRegistrations(),
} });
redditMock.users.addUser({ id: userId, name: username });
redditMock.subreddits.addSubreddit({ id: 't5_preview', displayName: subredditName, title: subredditName });

function headers() {
  return {
    ...MOCK_HEADERS,
    [Header.User]: userId,
    [Header.AppUser]: userId,
    [Header.Username]: username,
    [Header.Post]: postId,
    [Header.Subreddit]: 't5_preview',
    [Header.SubredditName]: subredditName,
  };
}
function runPreview(fn) {
  return als.run({ config, appConfig: getDefaultAppConfig() }, () => runWithContext(Context(headers()), fn));
}

const [{ app }, server, daykey, generation, dayCore, previewCore, keys] = await Promise.all([
  vite.ssrLoadModule('/src/server/app.ts'),
  import('@devvit/web/server'),
  vite.ssrLoadModule('/src/shared/daykey.ts'),
  vite.ssrLoadModule('/src/server/core/generation.ts'),
  vite.ssrLoadModule('/src/server/core/day.ts'),
  vite.ssrLoadModule('/src/server/core/preview.ts'),
  vite.ssrLoadModule('/src/server/core/keys.ts'),
]);
const today = daykey.dayKeyFromMs(Date.now());
let postData = {};
await runPreview(async () => {
  const spec = { seed: 0, motifIndex: 0 };
  const built = generation.buildGeneration(today, spec);
  if ((await generation.ensureTiles(today, 0, spec, built)) === 'busy') throw new Error('Preview mosaic generation is busy');
  await server.redis.hSet(keys.K.meta(today), {
    [keys.M.postId]: postId,
    [keys.M.dayNumber]: '1',
    [keys.M.tileSize]: String(daykey.tileSizeFor(today)),
    [keys.M.startDate]: today,
    [keys.M.genSeq]: '0',
    [keys.M.seed(0)]: '0',
    [keys.M.motifIndex(0)]: '0',
    [keys.M.variant(0)]: String(built.variant),
    [keys.M.motif(0)]: built.motifName,
    [keys.M.source(0)]: 'procedural',
    [keys.M.activeGen]: '0',
  });
  await server.redis.hSet(keys.K.posts, { [postId]: today });
  await server.redis.hSet(keys.K.days, { [today]: postId });
  const meta = await dayCore.readMeta(today);
  if (!meta) throw new Error('Preview mosaic metadata is unavailable');
  postData = previewCore.postDataOf(await previewCore.buildSnapshot(meta));
});

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.map': 'application/json' };
const clientDir = join(root, 'dist/client');
async function sendApi(req, res) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const body = chunks.length && !['GET', 'HEAD'].includes(req.method) ? Buffer.concat(chunks) : undefined;
  const request = new Request(new URL(req.url ?? '/', 'http://localhost'), { method: req.method, headers: req.headers, body });
  const response = await runPreview(() => app.fetch(request));
  res.writeHead(response.status, Object.fromEntries(response.headers.entries()));
  res.end(Buffer.from(await response.arrayBuffer()));
}
const serverHttp = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  try {
    if (url.pathname.startsWith('/api/')) return await sendApi(req, res);
    if (url.pathname === '/preview-context.js') {
      res.writeHead(200, { 'content-type': 'text/javascript' });
      return res.end(`globalThis.devvit=Object.assign(globalThis.devvit||{},{context:${JSON.stringify({ postId, postData })}})`);
    }
    const name = url.pathname === '/' ? 'splash.html' : url.pathname.slice(1).replace(/\.\./g, '');
    let body = await readFile(join(clientDir, name));
    if (extname(name) === '.html') {
      body = String(body)
        .replace('<script type="module"', '<script src="/preview-context.js"></script><script type="module"')
        .replace(/<body([^>]*)>/, `<body$1><div style="position:fixed;z-index:10;right:8px;bottom:8px;pointer-events:none;padding:4px 8px;background:#315c9c;color:white;font:12px sans-serif">Local preview: simulated Reddit data</div>`);
    }
    res.writeHead(200, { 'content-type': types[extname(name)] ?? 'application/octet-stream' });
    res.end(body);
  } catch (error) {
    res.writeHead(404, { 'content-type': 'text/plain' });
    res.end(`not found: ${error instanceof Error ? error.message : error}`);
  }
});
serverHttp.listen(port, () => console.log(`Patchwork preview on http://localhost:${port} (game: /game.html)`));
process.on('SIGTERM', () => serverHttp.close(() => vite.close()));
