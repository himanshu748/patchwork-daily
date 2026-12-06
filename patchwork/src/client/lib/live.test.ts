import { expect, test, vi } from 'vitest';
import type { MosaicSnapshot } from '../../shared/wire';
import { apiGet } from './api';
import { watchMosaic } from './live';

vi.mock('@devvit/web/client', () => ({
  connectRealtime: () => ({ disconnect: async () => undefined }),
}));
vi.mock('./api', () => ({ apiGet: vi.fn() }));

test('polling the same mosaic clears a stale warning without redrawing', async () => {
  vi.useFakeTimers();
  vi.stubGlobal('document', new EventTarget());
  const snapshot = {
    ok: true, dayKey: '2026-12-01', dayNumber: 1, gen: 1, tileSize: 5,
    motifName: 'Star', stitchedTotal: 0, stitchedMask: '0000000000000000',
    solveCounts: Array<number>(64).fill(0), pixels: '', complete: false,
    completeAtMs: null, version: 0,
  } satisfies MosaicSnapshot & { ok: true };
  const offline = { ok: false, code: 'NETWORK', message: 'offline', retry: true } as const;
  vi.mocked(apiGet)
    .mockResolvedValueOnce(snapshot)
    .mockResolvedValueOnce(offline)
    .mockResolvedValueOnce(offline)
    .mockResolvedValueOnce(offline)
    .mockResolvedValueOnce(snapshot);
  const onSnapshot = vi.fn();
  const onStale = vi.fn();
  const stop = watchMosaic(snapshot.dayKey, onSnapshot, onStale);
  try {
    await vi.advanceTimersByTimeAsync(45_000);
    expect(onStale).toHaveBeenLastCalledWith(true);
    await vi.advanceTimersByTimeAsync(15_000);
    expect(onStale).toHaveBeenLastCalledWith(false);
    expect(onSnapshot).toHaveBeenCalledTimes(1);
  } finally {
    stop();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  }
});
