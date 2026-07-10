# Tavern Dice Prototype

A standalone React + TypeScript browser prototype for a six-dice tavern-style dice minigame.

This project is intended as a playable local prototype and presentation/demo piece. It is not connected to Skyrim, Keizaal Online, multiplayer infrastructure, betting systems, inventory systems, or server-side economy logic.

## Current Scope

Implemented prototype scope:

- Local browser-only gameplay
- One local player versus one dummy opponent
- Six dice
- Dice rolling
- Selectable scoring dice
- Turn score and banked score
- No-score / Farkle-style roll detection
- Advanced scoring combinations
- 2D tavern-style dice board
- Clickable scattered dice on the board
- Basic turn flow
- Score banking

Not implemented:

- Multiplayer
- Betting
- Currency or item rewards
- Skyrim integration
- Keizaal Online integration
- Server-side validation
- Anti-cheat handling
- Persistent player data

## Architecture

The project separates game logic from the visual interface.

Core files:

- `src/core/scoring.ts`  
  Contains scoring rules and scoring validation.

- `src/core/stateMachine.ts`  
  Controls turn flow, player state, banking, rolling, Farkle detection, and game progression.

- `src/core/boardPositioning.ts`  
  Controls visual dice placement on the board, including scattered 2D positions and rotation.

- `src/ui/`  
  Contains React display components.

Architecture rule:

- UI components display game state and receive player input.
- UI components do not calculate score.
- Scoring is handled by `src/core/scoring.ts`.
- Turn flow is handled by `src/core/stateMachine.ts`.
- Visual dice placement is handled separately from scoring logic.

## Gameplay Concept

The prototype uses a six-dice push-your-luck ruleset.

The player rolls dice, selects scoring dice, confirms the selection, and may either bank the turn score or continue rolling. If a roll contains no scoring move, the player loses the current unbanked turn score.

The board presentation is intentionally 2D. Dice scatter visually across a tavern-style board area after rolling. The player selects dice directly on the board, adding a small perception and interaction element without using physics or 3D dice.

## Production Note

The prototype uses local mock logic only for demonstration.

In a production multiplayer environment, the following systems should be server-authoritative:

- Random dice generation
- Score validation
- Turn state
- Betting
- Item or currency transfer
- Disconnect handling
- Distance or table interaction checks
- Anti-cheat checks
- Final reward or payout logic

The browser UI should only display state and send player actions. It should not be trusted as the authority for dice results, score, currency, or item transfer.


## Gameplay Checklist
- Roll shows scattered dice.
- Valid single 1 scores 100.
- Valid single 5 scores 50.
- Invalid selection like 1 + 2 + 5 is rejected.
- Straight 1–6 scores 1500.
- Partial straight 1–5 scores 500.
- Partial straight 2–6 scores 750.
- Three pairs score 1500.
- Two triplets score 2500.
- Four-kind + pair scores 1500.
- No-score roll stays visible briefly, then passes turn.
- Kept dice tray works.
- Hot dice works.
- Bank adds turn score to total.
- Target score ends the game.

## Screenshot

![Tavern Dice board](screenshots/taverndice4.png)

## Requirements

- Node.js
- npm

## Run Locally

Open the project folder in VS Code or a terminal.

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal, usually:

```text
http://localhost:5173/
```

## Build

Create a production build:

```bash
npm run build
```
