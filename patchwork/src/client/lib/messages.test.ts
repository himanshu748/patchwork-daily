import { expect, test } from 'vitest';
import { endCardNeedsAssignment } from './messages';

test('a missing ranked result reassigns only when there is no accepted stitch to display', () => {
  expect(endCardNeedsAssignment('NO_RESULT', true)).toBe(false);
  expect(endCardNeedsAssignment('NO_RESULT', false)).toBe(true);
  expect(endCardNeedsAssignment('NETWORK', false)).toBe(false);
});
