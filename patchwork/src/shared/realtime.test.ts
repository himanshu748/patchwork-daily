import { describe, expect, it } from 'vitest';
import { realtimeChannelFor } from './realtime';

describe('realtimeChannelFor', () => {
  it('uses only letters, numbers and underscores', () => {
    expect(realtimeChannelFor('2036-05-05')).toBe('pw_2036_05_05');
    expect(realtimeChannelFor('2036-05-05')).toMatch(/^[a-zA-Z0-9_]+$/);
  });
});
