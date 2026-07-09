/**
 * Local demo state machine.
 *
 * This file is used for prototype behavior only.
 * In production multiplayer use, RNG, score validation, betting,
 * and currency/item transfer should be server-authoritative.
 */

import type { Die, DieValue, GameState } from "./types";
import { generateDieVisuals } from "./boardPositioning";
import { hasAnyScoringMove, scoreSelection } from "./scoring";

const BOARD_POSITION_OPTIONS = {
  boardWidth: 520,
  boardHeight: 360,
  dieSize: 56,
  padding: 40,
  minimumDistance: 78,
};

function rollDie(): DieValue {
  return (Math.floor(Math.random() * 6) + 1) as DieValue;
}

function createDice(count = 6): Die[] {
  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    value: rollDie(),
    selected: false,
    locked: false,
  }));
}

function createVisualsForUnlockedDice(dice: Die[]) {
  const unlockedDieIds = dice.filter((die) => !die.locked).map((die) => die.id);

  return generateDieVisuals(unlockedDieIds, BOARD_POSITION_OPTIONS);
}

function getActivePlayerIndex(state: GameState): number {
  return state.players.findIndex((player) => player.id === state.activePlayerId);
}

function getSelectedUnlockedValues(state: GameState): DieValue[] {
  return state.dice
    .filter((die) => die.selected && !die.locked)
    .map((die) => die.value);
}

function areAllDiceLocked(dice: Die[]): boolean {
  return dice.length > 0 && dice.every((die) => die.locked);
}

function keepOnlyUnlockedVisuals(dice: Die[], state: GameState) {
  return state.visuals.filter((visual) => {
    return dice.some((die) => die.id === visual.dieId && !die.locked);
  });
}

export function nextTurn(state: GameState): GameState {
  const activeIndex = getActivePlayerIndex(state);
  const nextIndex = (activeIndex + 1) % state.players.length;
  const nextPlayer = state.players[nextIndex];

  return {
  ...state,
  activePlayerId: nextPlayer.id,
  dice: createDice(),
  visuals: [],
  turnScore: 0,
  selectedScore: 0,
  canRoll: true,
  canBank: false,
  isResolvingNoScoreRoll: false,
  message: `${nextPlayer.name}'s turn.`,
};
}

export function rollDice(state: GameState): GameState {
  if (!state.canRoll) {
    return {
      ...state,
      message: "You cannot roll right now.",
    };
  }

  const isHotDiceRoll = areAllDiceLocked(state.dice);

  const dice = isHotDiceRoll
    ? createDice()
    : state.dice.map((die) => {
        if (die.locked) {
          return die;
        }

        return {
          ...die,
          value: rollDie(),
          selected: false,
        };
      });

  const visuals = createVisualsForUnlockedDice(dice);

  const availableValues = dice
    .filter((die) => !die.locked)
    .map((die) => die.value);

  if (!hasAnyScoringMove(availableValues)) {
  const activeIndex = getActivePlayerIndex(state);
  const nextIndex = (activeIndex + 1) % state.players.length;
  const nextPlayer = state.players[nextIndex];

  return {
    ...state,
    dice,
    visuals,
    turnScore: 0,
    selectedScore: 0,
    canRoll: false,
    canBank: false,
    isResolvingNoScoreRoll: true,
    message: `No scoring dice. Turn score lost. ${nextPlayer.name}'s turn in a moment.`,
  };
}

  return {
    ...state,
    dice,
    visuals,
    selectedScore: 0,
    canRoll: false,
    canBank: false,
    isResolvingNoScoreRoll: false,
    message: isHotDiceRoll
      ? "Hot dice. All six dice are back in play. Select scoring dice."
      : "Select scoring dice.",
  };
}

export function selectDice(state: GameState, dieIds: number[]): GameState {
  const dice = state.dice.map((die) => {
    if (die.locked) {
      return die;
    }

    if (dieIds.includes(die.id)) {
      return {
        ...die,
        selected: !die.selected,
      };
    }

    return die;
  });

  const selectedValues = dice
    .filter((die) => die.selected && !die.locked)
    .map((die) => die.value);

  const result = scoreSelection(selectedValues);

  return {
    ...state,
    dice,
    selectedScore: result.valid ? result.score : 0,
    canBank: state.canBank,
    message:
      selectedValues.length === 0
        ? "Select scoring dice."
        : result.valid
          ? `Selected dice score: ${result.score}.`
          : result.reason ?? "Invalid dice selection.",
  };
}

export function confirmSelection(state: GameState): GameState {
  const selectedValues = getSelectedUnlockedValues(state);
  const result = scoreSelection(selectedValues);

  if (!result.valid) {
    return {
      ...state,
      selectedScore: 0,
      message: result.reason ?? "Invalid dice selection.",
    };
  }

  const dice = state.dice.map((die) => {
    if (die.selected && !die.locked) {
      return {
        ...die,
        selected: false,
        locked: true,
      };
    }

    return die;
  });

  const isHotDice = areAllDiceLocked(dice);
  const visuals = isHotDice ? [] : keepOnlyUnlockedVisuals(dice, state);

  return {
    ...state,
    dice,
    visuals,
    turnScore: state.turnScore + result.score,
    selectedScore: 0,
    canRoll: true,
    canBank: true,
    isResolvingNoScoreRoll: false,
    message: isHotDice
      ? `Hot dice. You scored all six dice for ${result.score} points. Roll all six again or bank your score.`
      : `Selection confirmed for ${result.score} points. Roll again or bank your score.`,
  };
}

export function bankScore(state: GameState): GameState {
  if (!state.canBank || state.turnScore <= 0) {
    return {
      ...state,
      message: "You have no score to bank.",
    };
  }

  const players = state.players.map((player) => {
    if (player.id !== state.activePlayerId) {
      return player;
    }

    return {
      ...player,
      totalScore: player.totalScore + state.turnScore,
    };
  });

  const activePlayer = players.find(
    (player) => player.id === state.activePlayerId
  );

  if (activePlayer && activePlayer.totalScore >= state.targetScore) {
    return {
      ...state,
      players,
      visuals: [],
      canRoll: false,
      canBank: false,
      isResolvingNoScoreRoll: false,
      message: `${activePlayer.name} wins with ${activePlayer.totalScore} points.`,
    };
  }

  return nextTurn({
    ...state,
    players,
  });
}