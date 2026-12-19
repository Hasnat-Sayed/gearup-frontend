import { startPageProgress } from "@/lib/page-progress";

/** Next.js calls this every time a link or the router opens another page. */
export function onRouterTransitionStart(url: string) {
  startPageProgress(url);
}
