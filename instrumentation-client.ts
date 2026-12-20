import { startPageProgress } from "@/lib/page-progress";

export function onRouterTransitionStart(url: string) {
  startPageProgress(url);
}
