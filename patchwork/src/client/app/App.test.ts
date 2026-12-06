// @vitest-environment jsdom
/// <reference lib="dom" />
import { act, createElement } from 'react';
import type { ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, test, vi } from 'vitest';
import type { AssignResponse, ClientResult, EndCardResponse } from '../../shared/api';

const { postShare } = vi.hoisted(() => ({ postShare: vi.fn() }));
const copyText = '🟩⬜\nPatchwork Day 1 · 5×5';
const endCard: EndCardResponse = {
  result: null, scoreNote: 'ok', canShare: true, rank: { status: 'unavailable' },
  percentile: { status: 'unavailable' }, helpCount: 1, streak: null, myTiles: [0],
  serverNowMs: 0, nextDayAtMs: 86_400_000, flairOptIn: false, editorUnlocked: false,
  complete: false, voteOpen: false,
};

vi.mock('@devvit/web/client', () => ({ context: {} }));
vi.mock('../lib/track', () => ({ track: vi.fn() }));
vi.mock('../lib/api', () => ({
  apiGet: async (path: string) => path === '/api/endcard'
    ? { ok: true, ...endCard }
    : { ok: false, code: 'NETWORK' },
  apiPost: async (path: string) => path === '/api/share'
    ? postShare()
    : { ok: true, kind: 'complete' },
}));

async function withEndCard(check: (
  container: HTMLElement,
  button: (name: string) => HTMLButtonElement | undefined,
) => Promise<void>) {
  const { App } = await vi.importActual<{
    App: ComponentType<{ initialAssign: Promise<ClientResult<AssignResponse>> }>;
  }>('./App');
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  const container = globalThis.document.createElement('div');
  const root = createRoot(container);
  const button = (name: string) => Array.from(container.querySelectorAll('button')).find(node => node.textContent?.trim() === name);
  try {
    await act(async () => {
      root.render(createElement(App, {
        initialAssign: Promise.resolve<ClientResult<AssignResponse>>({
          ok: true, kind: 'scored-done', tileIndex: 0, gen: 1, showReview: true,
        }),
      }));
    });
    await check(container, button);
  } finally {
    await act(async () => root.unmount());
    vi.unstubAllGlobals();
  }
}

test('the completed tile queue remains closed after visiting Credits', async () => {
  await withEndCard(async (container, button) => {
    expect(button('Help another tile')).toBeDefined();
    await act(async () => button('Help another tile')?.click());
    expect(button('Credits')).toBeDefined();
    await act(async () => button('Credits')?.click());
    expect(button('Back')).toBeDefined();
    await act(async () => button('Back')?.click());
    expect(button('Help another tile')).toBeUndefined();
    expect(button('Credits')).toBeDefined();
    expect(container.textContent).toContain('You stitched every tile in this mosaic.');
  });
});

test('a missing sticky turns score sharing into a selectable copy field', async () => {
  postShare.mockReset()
    .mockResolvedValueOnce({ ok: true, text: copyText })
    .mockResolvedValueOnce({ ok: true, commentId: 't1_shared' });
  await withEndCard(async (container, button) => {
    expect(button('Share as comment')).toBeDefined();
    await act(async () => button('Share as comment')?.click());
    const text = container.querySelector('textarea');
    expect(text?.value).toBe(copyText);
    expect(text?.readOnly).toBe(true);
    expect(container.textContent).toContain('Copy your result to share it.');
    expect(container.querySelector('[role="status"]')?.textContent).toBe('Not posted — the discussion thread isn’t up yet.');
    expect(button('Share as comment')).toBeUndefined();
    expect(button('Try posting again')).toBeDefined();
    await act(async () => button('Try posting again')?.click());
    expect(postShare).toHaveBeenCalledTimes(2);
    expect(container.querySelector('[role="status"]')?.textContent).toBe('Comment posted.');
    expect(container.querySelector('textarea')?.value).toBe(copyText);
    expect(button('Try posting again')).toBeUndefined();
  });
});
