import type { DieValue } from "./types";

export type ScoreResult = {
  valid: boolean;
  score: number;
  comboName?: string;
  reason?: string;
};

type DiceCounts = Record<DieValue, number>;

const DICE_VALUES = [1, 2, 3, 4, 5, 6] as const;

export const NoScoreRoll_RULES = {
  singleOne: 100,
  singleFive: 50,
  threeOnes: 1000,
  tripleMultiplier: 100,
  fourKindMultiplier: 2,
  fiveKindMultiplier: 4,
  sixKindMultiplier: 8,
  straight: 1500,
  partialStraightOneToFive: 500,
  partialStraightTwoToSix: 750,
  threePairs: 1500,
  fourKindAndPair: 1500,
  twoTriplets: 2500,
} as const;

function createEmptyCounts(): DiceCounts {
  return {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
  };
}

function countDice(values: DieValue[]): DiceCounts {
  const counts = createEmptyCounts();

  for (const value of values) {
    counts[value] += 1;
  }

  return counts;
}

function cloneCounts(counts: DiceCounts): DiceCounts {
  return { ...counts };
}

function isStraight(counts: DiceCounts): boolean {
  return DICE_VALUES.every((value) => counts[value] === 1);
}

function isPartialStraightOneToFive(counts: DiceCounts): boolean {
  return (
    counts[1] === 1 &&
    counts[2] === 1 &&
    counts[3] === 1 &&
    counts[4] === 1 &&
    counts[5] === 1
  );
}

function isPartialStraightTwoToSix(counts: DiceCounts): boolean {
  return (
    counts[2] === 1 &&
    counts[3] === 1 &&
    counts[4] === 1 &&
    counts[5] === 1 &&
    counts[6] === 1
  );
}

function findOfAKind(counts: DiceCounts, amount: number): DieValue | null {
  for (const value of DICE_VALUES) {
    if (counts[value] >= amount) {
      return value;
    }
  }

  return null;
}

function isTwoTriplets(counts: DiceCounts): boolean {
  return DICE_VALUES.filter((value) => counts[value] === 3).length === 2;
}

function isThreePairs(counts: DiceCounts): boolean {
  return DICE_VALUES.filter((value) => counts[value] === 2).length === 3;
}

function isFourKindAndPair(counts: DiceCounts): boolean {
  const hasFourKind = DICE_VALUES.some((value) => counts[value] === 4);
  const hasPair = DICE_VALUES.some((value) => counts[value] === 2);

  return hasFourKind && hasPair;
}

function hasUnscoredDice(counts: DiceCounts): boolean {
  return DICE_VALUES.some((value) => counts[value] > 0);
}

function getTripleScore(value: DieValue): number {
  if (value === 1) {
    return NoScoreRoll_RULES.threeOnes;
  }

  return value * NoScoreRoll_RULES.tripleMultiplier;
}

function getFourKindScore(value: DieValue): number {
  return getTripleScore(value) * NoScoreRoll_RULES.fourKindMultiplier;
}

function getFiveKindScore(value: DieValue): number {
  return getTripleScore(value) * NoScoreRoll_RULES.fiveKindMultiplier;
}

function getSixKindScore(value: DieValue): number {
  return getTripleScore(value) * NoScoreRoll_RULES.sixKindMultiplier;
}

function describeTriple(value: DieValue): string {
  if (value === 1) {
    return "three ones";
  }

  return `three ${value}s`;
}

function describeOfAKind(value: DieValue, amount: number): string {
  return `${amount} of a kind: ${value}s`;
}

export function scoreSelection(values: DieValue[]): ScoreResult {
  if (values.length === 0) {
    return {
      valid: false,
      score: 0,
      reason: "No dice selected.",
    };
  }

  const counts = countDice(values);

  // Full six-dice combinations first.
  if (values.length === 6 && isStraight(counts)) {
    return {
      valid: true,
      score: NoScoreRoll_RULES.straight,
      comboName: "straight",
    };
  }

  const sixKindValue = findOfAKind(counts, 6);

  if (values.length === 6 && sixKindValue !== null) {
    return {
      valid: true,
      score: getSixKindScore(sixKindValue),
      comboName: "six of a kind",
    };
  }

  if (values.length === 6 && isTwoTriplets(counts)) {
    return {
      valid: true,
      score: NoScoreRoll_RULES.twoTriplets,
      comboName: "two triplets",
    };
  }

  if (values.length === 6 && isThreePairs(counts)) {
    return {
      valid: true,
      score: NoScoreRoll_RULES.threePairs,
      comboName: "three pairs",
    };
  }

  if (values.length === 6 && isFourKindAndPair(counts)) {
    return {
      valid: true,
      score: NoScoreRoll_RULES.fourKindAndPair,
      comboName: "four of a kind and a pair",
    };
  }

  // Five-dice partial straights.
  if (values.length === 5 && isPartialStraightOneToFive(counts)) {
    return {
      valid: true,
      score: NoScoreRoll_RULES.partialStraightOneToFive,
      comboName: "partial straight 1-5",
    };
  }

  if (values.length === 5 && isPartialStraightTwoToSix(counts)) {
    return {
      valid: true,
      score: NoScoreRoll_RULES.partialStraightTwoToSix,
      comboName: "partial straight 2-6",
    };
  }

  const remaining = cloneCounts(counts);
  const comboNames: string[] = [];
  let score = 0;

  const fiveKindValue = findOfAKind(remaining, 5);

  if (fiveKindValue !== null) {
    score += getFiveKindScore(fiveKindValue);
    remaining[fiveKindValue] -= 5;
    comboNames.push(describeOfAKind(fiveKindValue, 5));
  }

  const fourKindValue = findOfAKind(remaining, 4);

  if (fourKindValue !== null) {
    score += getFourKindScore(fourKindValue);
    remaining[fourKindValue] -= 4;
    comboNames.push(describeOfAKind(fourKindValue, 4));
  }

  for (const value of DICE_VALUES) {
    if (remaining[value] >= 3) {
      score += getTripleScore(value);
      remaining[value] -= 3;
      comboNames.push(describeTriple(value));
    }
  }

  if (remaining[1] > 0) {
    score += remaining[1] * NoScoreRoll_RULES.singleOne;
    comboNames.push(`${remaining[1]} single one`);
    remaining[1] = 0;
  }

  if (remaining[5] > 0) {
    score += remaining[5] * NoScoreRoll_RULES.singleFive;
    comboNames.push(`${remaining[5]} single five`);
    remaining[5] = 0;
  }

  if (hasUnscoredDice(remaining)) {
    return {
      valid: false,
      score: 0,
      reason: "Selection contains non-scoring dice.",
    };
  }

  if (score <= 0) {
    return {
      valid: false,
      score: 0,
      reason: "Selection does not score.",
    };
  }

  return {
    valid: true,
    score,
    comboName: comboNames.join(" + "),
  };
}

function generateNonEmptySubsets(values: DieValue[]): DieValue[][] {
  const subsets: DieValue[][] = [];
  const totalMasks = 1 << values.length;

  for (let mask = 1; mask < totalMasks; mask += 1) {
    const subset: DieValue[] = [];

    for (let index = 0; index < values.length; index += 1) {
      if (mask & (1 << index)) {
        const value = values[index];

        if (value !== undefined) {
          subset.push(value);
        }
      }
    }

    subsets.push(subset);
  }

  return subsets;
}

export function hasAnyScoringMove(values: DieValue[]): boolean {
  const subsets = generateNonEmptySubsets(values);

  return subsets.some((subset) => {
    const result = scoreSelection(subset);
    return result.valid && result.score > 0;
  });
}

/**
 * Compatibility wrapper for older code.
 * Prefer scoreSelection() for strict scoring validation.
 */
export function scoreDice(values: DieValue[]): number {
  return scoreSelection(values).score;
}

/**
 * Compatibility wrapper for older code.
 * Prefer hasAnyScoringMove() for NoScoreRoll detection.
 */
export function hasAnyScore(values: DieValue[]): boolean {
  return hasAnyScoringMove(values);
}