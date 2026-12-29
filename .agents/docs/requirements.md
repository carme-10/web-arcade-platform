# Project requirements

A web application offering a collection of single-player games, playable directly in the browser.

## Features

- Each game has a short description and a rating from 1 to 5 stars.
- Guests can play every game without registering.
- Registered users can also:
  - save their personal scores
  - view the leaderboards
  - rate games
- The backend manages users, scores and ratings.

## Stack

- Platform UI: React, TypeScript
- Games: Phaser, TypeScript
- Development and build: Vite
- Backend: TypeScript
- Database: PostgreSQL

## Team

Each member leads an area; both contribute to all of them.

- **Giuliano, game development:** builds the Phaser games in `frontend/src/game/`.
- **Carmelo, frontend and integration:** builds the web interface and the React/TypeScript frontend architecture, and integrates the Phaser games into the platform.
- **Backend, lead to be decided:** the TypeScript backend and its PostgreSQL database.
- **Shared:** the backend API and the game contract (`frontend/src/gameContract.ts`), agreed before either side changes them; pipeline, E2E tests, Docker and report. Each member writes the unit tests for their own code and reviews the other's Pull Requests.
