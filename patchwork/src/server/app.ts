import { Hono } from 'hono';
import { apiRoutes } from './routes/api';
import { internalRoutes } from './routes/internal';
import { telemetryRoutes } from './routes/telemetry';

export const app = new Hono();

app.route('/api/telemetry', telemetryRoutes);
app.route('/api', apiRoutes);
app.route('/internal', internalRoutes);

app.onError((error, c) => {
  console.error('unexpected server error', c.req.path, error);
  return c.json({ ok: false, code: 'UNAVAILABLE', message: 'unexpected error', retry: true }, 500);
});

