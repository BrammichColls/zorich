# Zorich Ballot

Zorich Ballot is a React and Express application for managing school elections.

## Requirements

- Node.js 22.13 or newer
- npm

## Run locally

```powershell
npm install
npm start
```

Open the single app address: `http://127.0.0.1:4173`. `npm start` builds the
frontend and starts one server for both the app and API. Keep that terminal
running while using the app. For development with hot reload, use `npm run dev`;
it uses the same address and stops both processes if either one fails.

## Production

```powershell
npm install
npm run build
node_modules/.bin/tsx server/index.ts
```

The production server serves the built app and API together on port `4173` by
default. Set `PORT` to use another port and `HOST` to change the bind address.
The address `http://127.0.0.1:4173` works only on this computer while the server
is running. A permanent public internet link requires deploying to a hosting
provider and configuring a domain.

## Configuration

- `JWT_SECRET`: set a strong, unique secret outside development.
- `DATABASE_PATH`: optional path for the SQLite database. By default the app
  uses `Zorich-ballot.db` in the project directory when present; otherwise it
  uses the legacy `campus-ballot.db` path in that directory.

Persist the directory containing the SQLite database when deploying. Database
files and environment files are excluded from Git.

## Tests

```powershell
npm run test:json
npm run test:students
```
