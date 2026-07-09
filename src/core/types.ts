export type DieValue = 1 | 2 | 3 | 4 | 5 | 6;

export type Die = {
  id: number;
  value: DieValue;
  selected: boolean;
  locked: boolean;
};

export type DieVisual = {
  dieId: number;
  x: number;
  y: number;
  rotation: number;
};

export type Player = {
  id: string;
  name: string;
  totalScore: number;
};

export type GameState = {
  sessionId: string;
  players: Player[];
  activePlayerId: string;
  dice: Die[];
  visuals: DieVisual[];
  turnScore: number;
  selectedScore: number;
  targetScore: number;
  canRoll: boolean;
  canBank: boolean;
  isResolvingNoScoreRoll: boolean;
  message: string;
};