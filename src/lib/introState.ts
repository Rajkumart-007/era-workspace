/**
 * Tracks whether the intro has already been handled during the current
 * browser document lifecycle. Resets automatically on full page loads /
 * refreshes (including Ctrl + Shift + R), while persisting across internal
 * Next.js client-side route navigations.
 */
let introHandledInDocument = false;

export function hasIntroRunInDocument(): boolean {
  return introHandledInDocument;
}

export function markIntroHandledInDocument(): void {
  introHandledInDocument = true;
}
