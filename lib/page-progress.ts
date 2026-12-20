export type PageProgress = "idle" | "loading" | "done";

const SHOW_AFTER = 150;
const GIVE_UP_AFTER = 20_000;

let progress: PageProgress = "idle";
let showTimer: ReturnType<typeof setTimeout> | undefined;
let giveUpTimer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

export function startPageProgress(url: string) {
  const next = new URL(url, window.location.href);
  const { pathname, search } = window.location;
  if (next.pathname === pathname && next.search === search) return;

  clearTimers();
  showTimer = setTimeout(() => setProgress("loading"), SHOW_AFTER);
  giveUpTimer = setTimeout(finishPageProgress, GIVE_UP_AFTER);
}

export function finishPageProgress() {
  clearTimers();
  if (progress === "loading") setProgress("done");
}

export function getPageProgress() {
  return progress;
}

export function subscribeToPageProgress(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function setProgress(newProgress: PageProgress) {
  progress = newProgress;
  listeners.forEach((listener) => listener());
}

function clearTimers() {
  clearTimeout(showTimer);
  clearTimeout(giveUpTimer);
}
