import { describe, expect, it } from "vitest";
import { hasAnyScoringMove, scoreSelection } from "./scoring";

describe("scoreSelection", () => {
  it("scores a single one", () => {
    expect(scoreSelection([1])).toMatchObject({
      valid: true,
      score: 100,
    });
  });

  it("scores a single five", () => {
    expect(scoreSelection([5])).toMatchObject({
      valid: true,
      score: 50,
    });
  });

  it("rejects a single non-scoring die", () => {
    expect(scoreSelection([2])).toMatchObject({
      valid: false,
      score: 0,
    });
  });

  it("scores one and five", () => {
    expect(scoreSelection([1, 5])).toMatchObject({
      valid: true,
      score: 150,
    });
  });

  it("rejects selected dice containing a non-scoring die", () => {
    expect(scoreSelection([1, 2, 5])).toMatchObject({
      valid: false,
      score: 0,
      reason: "Selection contains non-scoring dice.",
    });
  });

  it("scores three ones", () => {
    expect(scoreSelection([1, 1, 1])).toMatchObject({
      valid: true,
      score: 1000,
    });
  });

  it("scores three twos", () => {
    expect(scoreSelection([2, 2, 2])).toMatchObject({
      valid: true,
      score: 200,
    });
  });

  it("scores three sixes", () => {
    expect(scoreSelection([6, 6, 6])).toMatchObject({
      valid: true,
      score: 600,
    });
  });

  it("scores four ones as triple score multiplied by two", () => {
    expect(scoreSelection([1, 1, 1, 1])).toMatchObject({
      valid: true,
      score: 2000,
    });
  });

  it("scores four twos as triple score multiplied by two", () => {
    expect(scoreSelection([2, 2, 2, 2])).toMatchObject({
      valid: true,
      score: 400,
    });
  });

  it("scores four sixes as triple score multiplied by two", () => {
    expect(scoreSelection([6, 6, 6, 6])).toMatchObject({
      valid: true,
      score: 1200,
    });
  });

  it("scores five ones as triple score multiplied by four", () => {
    expect(scoreSelection([1, 1, 1, 1, 1])).toMatchObject({
      valid: true,
      score: 4000,
    });
  });

  it("scores five fives as triple score multiplied by four", () => {
    expect(scoreSelection([5, 5, 5, 5, 5])).toMatchObject({
      valid: true,
      score: 2000,
    });
  });

  it("scores five sixes as triple score multiplied by four", () => {
    expect(scoreSelection([6, 6, 6, 6, 6])).toMatchObject({
      valid: true,
      score: 2400,
    });
  });

  it("scores six ones as triple score multiplied by eight", () => {
    expect(scoreSelection([1, 1, 1, 1, 1, 1])).toMatchObject({
      valid: true,
      score: 8000,
      comboName: "six of a kind",
    });
  });

  it("scores six sixes as triple score multiplied by eight", () => {
    expect(scoreSelection([6, 6, 6, 6, 6, 6])).toMatchObject({
      valid: true,
      score: 4800,
      comboName: "six of a kind",
    });
  });

  it("scores a full straight", () => {
    expect(scoreSelection([1, 2, 3, 4, 5, 6])).toMatchObject({
      valid: true,
      score: 1500,
      comboName: "straight",
    });
  });

  it("scores partial straight one to five", () => {
    expect(scoreSelection([1, 2, 3, 4, 5])).toMatchObject({
      valid: true,
      score: 500,
      comboName: "partial straight 1-5",
    });
  });

  it("scores partial straight two to six", () => {
    expect(scoreSelection([2, 3, 4, 5, 6])).toMatchObject({
      valid: true,
      score: 750,
      comboName: "partial straight 2-6",
    });
  });

  it("scores three pairs", () => {
    expect(scoreSelection([1, 1, 3, 3, 6, 6])).toMatchObject({
      valid: true,
      score: 1500,
      comboName: "three pairs",
    });
  });

  it("scores two triplets", () => {
    expect(scoreSelection([2, 2, 2, 6, 6, 6])).toMatchObject({
      valid: true,
      score: 2500,
      comboName: "two triplets",
    });
  });

  it("scores four of a kind plus pair as the special full-roll combo", () => {
    expect(scoreSelection([4, 4, 4, 4, 2, 2])).toMatchObject({
      valid: true,
      score: 1500,
      comboName: "four of a kind and a pair",
    });
  });
});

describe("hasAnyScoringMove", () => {
  it("detects a NoScoreRoll roll", () => {
    expect(hasAnyScoringMove([2, 2, 3, 3, 4, 6])).toBe(false);
  });

  it("detects that a roll contains at least one scoring move", () => {
    expect(hasAnyScoringMove([1, 2, 3, 4, 6, 6])).toBe(true);
  });

  it("detects a full straight as a scoring move", () => {
    expect(hasAnyScoringMove([1, 2, 3, 4, 5, 6])).toBe(true);
  });

  it("detects partial straight one to five as a scoring move", () => {
    expect(hasAnyScoringMove([1, 2, 3, 4, 5])).toBe(true);
  });

  it("detects partial straight two to six as a scoring move", () => {
    expect(hasAnyScoringMove([2, 3, 4, 5, 6])).toBe(true);
  });
});