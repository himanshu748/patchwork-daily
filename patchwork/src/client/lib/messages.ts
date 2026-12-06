import type { ClientErrorCode, ClientResult, EndCardResponse, ExtraResponse, SubmitAccepted } from '../../shared/api';
import { isPastMosaic } from './format';

/** Player-facing texts; every string matches design.md "Screens" and "Server error codes". */
export const TEXT = {
  assignFailed: 'Could not get a tile.',
  notPatchwork: 'This post is not a Patchwork puzzle.',
  submitFailed: 'Your solve did not go through.',
  mosaicChanged: "Today's mosaic changed.",
  rejected: 'Not the stored answer yet.',
  loginToStitch: 'Log in to stitch this tile.',
  firstStitch: 'Be the first stitch today',
  notEnoughSolves: 'Not enough solves yet to compare. Check back later.',
  percentileUnavailable: 'Percentile not available yet.',
  rankingUnavailable: 'Ranking is temporarily unavailable.',
  extraFailed: 'No extra tile could be assigned. Try again.',
  extraComplete: 'You stitched every tile in this mosaic.',
  commentPosted: 'Comment posted.',
  commentFailed: 'Comment not posted. Try again.',
  shareCopy: 'Copy your result to share it.',
  shareThreadUnavailable: 'Not posted — the discussion thread isn’t up yet.',
  lateShareUnavailable: 'This late stitch has no completed daily attempt to share.',
  scoreUnavailable: 'Score could not be computed for this solve.',
  dayEnded: 'This day ended before your solve, so it was not scored.',
  latePlay: 'Past mosaic: your stitch helps complete the picture, but it won’t earn a daily score.',
  newPuzzle: 'A new puzzle is ready.',
  firstMove: 'Each number is a group of filled squares. Leave a gap between groups. Tap to fill; use Mark X to rule out a square.',
  unavailable: 'Unavailable',
  somethingWrong: 'Something went wrong.',
} as const;

export type SubmitFailureAction = 'retry' | 'new-tile' | 'login';

export function playInstructions(dayKey: string, serverNowMs: number): readonly string[] {
  return isPastMosaic(dayKey, serverNowMs) ? [TEXT.latePlay, TEXT.firstMove] : [TEXT.firstMove];
}

export function endCardNeedsAssignment(code: ClientErrorCode, hasAcceptedStitch: boolean): boolean {
  return code === 'NO_RESULT' && !hasAcceptedStitch;
}

export function extraNotice(result: ClientResult<ExtraResponse>): string | null {
  if (result.ok) return result.kind === 'complete' ? TEXT.extraComplete : null;
  return result.code === 'SCORED_FIRST' ? null : TEXT.extraFailed;
}

export function endCardShare(
  card: Pick<EndCardResponse, 'canShare' | 'scoreNote'> | null,
  accepted: Pick<SubmitAccepted, 'kind' | 'score' | 'scoreNote'> | null,
): 'show' | 'late' | 'hidden' {
  if (card?.canShare ?? (accepted?.kind === 'scored' || Boolean(accepted?.score))) return 'show';
  if (card?.scoreNote === 'day-ended' || accepted?.scoreNote === 'day-ended' || accepted?.kind === 'late') return 'late';
  return 'hidden';
}

/** What the Play_Screen shows for a failed `/api/submit`, by error code. */
export function submitFailure(code: ClientErrorCode): { readonly text: string; readonly action: SubmitFailureAction } {
  switch (code) {
    case 'AUTH_REQUIRED':
      return { text: TEXT.loginToStitch, action: 'login' };
    case 'MOSAIC_CHANGED':
      return { text: TEXT.mosaicChanged, action: 'new-tile' };
    case 'DAY_MISMATCH':
    case 'TILE_NOT_ASSIGNED':
    case 'INVALID_GRID':
      return { text: TEXT.submitFailed, action: 'new-tile' };
    default:
      return { text: TEXT.submitFailed, action: 'retry' };
  }
}

/** `/api/assign` errors worth one automatic retry after 1 s (design.md timeout matrix). */
export function assignRetryable(code: ClientErrorCode): boolean {
  return code === 'TIMEOUT' || code === 'NETWORK' || code === 'ASSIGN_FAILED' || code === 'DAY_NOT_READY';
}
