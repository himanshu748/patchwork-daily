// @vitest-environment jsdom
/// <reference lib="dom" />
import { act, createElement } from 'react';
import type { ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, test, vi } from 'vitest';
import type { AssignResponse, ClientResult } from '../../shared/api';

vi.mock('@devvit/web/client', () => ({ context: {} }));
vi.mock('../lib/track', () => ({ track: vi.fn() }));
vi.mock('../lib/api', () => ({
  apiGet: async () => ({ ok: false, code: 'NETWORK' }),
  apiPost: async () => ({ ok: true, kind: 'complete' }),
}));

test('the completed tile queue remains closed after visiting Credits', async () => {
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
    expect(button('Help another tile')).toBeDefined();
    await act(async () => button('Help another tile')?.click());
    expect(button('Credits')).toBeDefined();
    await act(async () => button('Credits')?.click());
    expect(button('Back')).toBeDefined();
    await act(async () => button('Back')?.click());
    expect(button('Help another tile')).toBeUndefined();
    expect(button('Credits')).toBeDefined();
    expect(container.textContent).toContain('You stitched every tile in this mosaic.');
  } finally {
    await act(async () => root.unmount());
    vi.unstubAllGlobals();
  }
});
