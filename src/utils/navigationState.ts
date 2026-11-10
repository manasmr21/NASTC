/**
 * Navigation & Initial Load State Manager
 *
 * Tracks whether the site has performed its initial boot/load in the current browser window session.
 * - On full browser refresh (F5 / Cmd+R / reload) or first site visit:
 *   window.__NASTC_INITIAL_LOADED__ is undefined/false, so the loading screen and entrance animations run.
 * - On client-side navigation (e.g. going to /achievements and returning to /):
 *   window.__NASTC_INITIAL_LOADED__ remains true, completely bypassing the loading screen
 *   and skipping repeated entrance curtain/reveal animations.
 */

declare global {
  interface Window {
    __NASTC_INITIAL_LOADED__?: boolean;
  }
}

export function hasInitialLoaded(): boolean {
  if (typeof window === "undefined") return false;
  return !!window.__NASTC_INITIAL_LOADED__;
}

export function markInitialLoaded(): void {
  if (typeof window !== "undefined") {
    window.__NASTC_INITIAL_LOADED__ = true;
  }
}

