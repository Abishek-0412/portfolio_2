import { useSyncExternalStore } from "react";

const QUERY = "(min-width: 768px)";

/** True on wide screens, where cards stack and stick; phones get a plain list because a card is taller than the screen. */
export function useStacked(): boolean {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(QUERY);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(QUERY).matches,
    () => true,
  );
}
