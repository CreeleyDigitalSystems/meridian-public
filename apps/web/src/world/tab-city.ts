import { browserCity } from "../../../world-service/src/demo/browser-city.js";
import type { WorldRuntimeDependencies } from "./use-world.js";

export type Rate = 0 | 1 | 4;
export interface TabCity {
  setRate(rate: Rate): void;
  history(): unknown;
}

export async function createTabCity(): Promise<WorldRuntimeDependencies> {
  const city = await browserCity();
  let rate: Rate = 1;
  let refresh: (() => void) | undefined;
  // A hidden tab never queues catch-up work. A tick already in progress can settle once.
  let pending: Promise<Awaited<ReturnType<typeof city.tick>>> | undefined;
  return {
    now: () => new Date(),
    cache: { load: async () => null, save: async () => {} },
    tab: {
      history: city.history,
      setRate(value) { rate = value; refresh?.(); }
    },
    client: {
      async fetchSnapshot() {
        if (pending) await pending;
        return city.current();
      },
      subscribe(handlers, after) {
        let active = true;
        let timer: number | undefined;
        const schedule = () => {
          window.clearTimeout(timer);
          if (!active || !rate || pending || document.hidden) return;
          timer = window.setTimeout(advance, 1000 / rate);
        };
        async function advance() {
          if (!active || !rate || document.hidden || pending) return;
          try {
            pending = city.tick();
            const event = await pending;
            if (active) handlers.onEvent(event);
          } catch {
            if (active) handlers.onError();
          } finally {
            pending = undefined;
            schedule();
          }
        }
        if (after !== city.current().cursor) throw new Error("City subscription is out of date");
        document.addEventListener("visibilitychange", schedule);
        refresh = schedule;
        schedule();
        return () => {
          active = false;
          window.clearTimeout(timer);
          document.removeEventListener("visibilitychange", schedule);
          refresh = undefined;
        };
      }
    }
  };
}
