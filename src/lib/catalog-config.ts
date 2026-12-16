/**
 * Reversible launch toggles for the CPNS free-beta period.
 * Flip these flags to false when reopening multi-exam tracks or paid checkout.
 */
export const FOCUS_CPNS_ONLY = true;
export const FREE_BETA_MODE = true;

export const ALL_EXAM_TRACKS = [
  'SKD_CPNS',
  'LPDP_TBS',
  'UTBK_SNBT',
  'MATH_OLYMPIAD',
] as const;

export function getActiveExamTracks(): string[] {
  return FOCUS_CPNS_ONLY ? ['SKD_CPNS'] : [...ALL_EXAM_TRACKS];
}

export function isTrackVisible(examType: string): boolean {
  if (!FOCUS_CPNS_ONLY) return true;
  return examType === 'SKD_CPNS';
}
