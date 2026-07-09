import type { GameState } from "../core/types";

export type ClientAction =
  | { type: "roll" }
  | { type: "selectDice"; dieIds: number[] }
  | { type: "bank" }
  | { type: "leave" };

export type GameAdapter = {
  sendAction: (action: ClientAction) => void;
  subscribe: (callback: (state: GameState) => void) => () => void;
};