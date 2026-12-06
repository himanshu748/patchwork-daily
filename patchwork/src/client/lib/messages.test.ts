import { expect, test } from 'vitest';
import { endCardNeedsAssignment, endCardShare, extraNotice, playInstructions, TEXT } from './messages';

test('stitching all tiles is a completion, not a failed assignment', () => {
  expect(extraNotice({ ok: true, kind: 'complete' })).toBe(TEXT.extraComplete);
  expect(extraNotice({ ok: false, code: 'NETWORK', message: 'offline', retry: true })).toBe(TEXT.extraFailed);
});

test('the archive notice starts at the UTC cutoff for any tile from the closed day', () => {
  const midnight = Date.UTC(2026, 11, 2);
  expect(playInstructions('2026-12-01', midnight - 1)).toEqual([TEXT.firstMove]);
  expect(playInstructions('2026-12-01', midnight)).toEqual([TEXT.latePlay, TEXT.firstMove]);
  expect(playInstructions('2026-12-01', midnight + 60_000)).toEqual([TEXT.latePlay, TEXT.firstMove]);
  expect(playInstructions('2026-12-02', midnight)).toEqual([TEXT.firstMove]);
});

test('a missing ranked result reassigns only when there is no accepted stitch to display', () => {
  expect(endCardNeedsAssignment('NO_RESULT', true)).toBe(false);
  expect(endCardNeedsAssignment('NO_RESULT', false)).toBe(true);
  expect(endCardNeedsAssignment('NETWORK', false)).toBe(false);
});

test('an unscored late stitch explains why sharing is unavailable before and after the end card loads', () => {
  const late = { kind: 'late', score: null, scoreNote: 'ok' } as const;
  expect(endCardShare(null, late)).toBe('late');
  expect(endCardShare({ canShare: false, scoreNote: 'day-ended' }, late)).toBe('late');
  expect(endCardShare({ canShare: false, scoreNote: 'day-ended' }, null)).toBe('late');
  expect(endCardShare({ canShare: true, scoreNote: 'ok' }, late)).toBe('show');
  expect(endCardShare(null, null)).toBe('hidden');
});

test('a daily attempt finished after midnight can still be shared', () => {
  const afterMidnight = { kind: 'scored', score: null, scoreNote: 'day-ended' } as const;
  expect(endCardShare(null, afterMidnight)).toBe('show');
  expect(endCardShare({ canShare: true, scoreNote: 'day-ended' }, afterMidnight)).toBe('show');
  expect(endCardShare({ canShare: true, scoreNote: 'day-ended' }, null)).toBe('show');
});
