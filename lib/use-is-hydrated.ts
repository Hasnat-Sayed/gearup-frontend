import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False on the server and during hydration, when localStorage can't be read. */
export function useIsHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
