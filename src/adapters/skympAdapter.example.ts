import type { ClientAction } from "./mockAdapter";

/**
 * Example adapter only.
 *
 * This is not confirmed Keizaal Online or Skyrim Together code.
 * It only shows the kind of bridge that a multiplayer environment
 * could replace with its own event system.
 */
declare global {
  interface Window {
    mp?: {
      send: (type: string, data: unknown) => void;
    };
  }
}

export function sendToSkymp(action: ClientAction) {
  window.mp?.send("tavernDiceAction", action);
}