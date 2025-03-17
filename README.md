# SpadeKing

SpadeKing is a turn-based card game for two players. Play against the computer or invite another player to a match. Each player controls a tower, a defensive wall and three sources of income.

## How to play

Choose a tavern and check its victory targets. You win by reaching the target tower height, reducing the opposing tower to zero, or collecting the required amount of a single resource.

| Card color | Production | Resource |
| --- | --- | --- |
| Red | Quarry | Bricks |
| Blue | Magic | Gems |
| Green | Dungeon | Recruits |

At the start of your turn, each producer adds to your supply. The yellow number shows production and the black number shows what you can spend. The circle on each card shows its cost.

- Click or tap a card to pay its cost and play it. Read the effect carefully. Some cards affect both players or grant another action.
- Right-click or long-press a card to discard it. Some cards cannot be discarded.
- Ordinary damage hits the wall first. Direct tower damage bypasses it.

For example, if you have four gems and produce two per turn, you can afford a six-gem card next turn by spending bricks this turn.

## Technical overview

The TypeScript client renders the board with React. Redux stores match state, and Redux Observable coordinates actions such as drawing cards, resolving effects and passing the turn. The computer player evaluates moves locally. Online matches exchange actions over WebRTC using PeerJS for connection setup.

Vite builds the client and generates the installable web app. After the first successful load and cache setup, single-player games can run offline.

## Local development

Install Bun, then run `bun install` and `bun dev` from the project root. Open the local address printed by Vite. Run `bun test` for the test suite or `bun run build` to generate the production files in `dist/`.

[SpadeK0057](https://github.com/SpadeK0057)
