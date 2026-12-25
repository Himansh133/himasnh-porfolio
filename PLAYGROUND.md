# Playground preview

Run `npm ci` once in this checkout, then `npm run playground`. Open [the board](http://127.0.0.1:3001/playground) in two windows. The footer link and the `playground` terminal command also open it.

## Tweaking the draft

- Edit the initial pieces and expiration times in `src/app/playground/model.ts`. Coordinates run from 0 to 1 across the available space.
- The paper, grid and sizing live in `playground.css`. The drawings live in `art.tsx` and the ball simulation in `physics.ts`.
- To see new initial pieces after saving a board, stop the preview and rename `.playground/board.json` to a backup before restarting. Reload both tabs.

## Storage

The local development server saves a shared JSON file in `.playground/`, ignored by Git. It is for one trusted local server. Each active tab checks for changes about every two seconds. A stale write reloads the latest version instead of overwriting it. Released pieces and settled toys save their final positions. Gravity is a local control.

Production previews use browser storage. They do not share visitor notes across devices. Before opening a public shared board, replace the local file with persistent storage and add abuse controls, ownership and moderation. Expired pieces disappear from view and are dropped from storage on the next write.
