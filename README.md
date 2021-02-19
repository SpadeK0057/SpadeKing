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

The web client uses TypeScript and React to render the board. Game state tracks each player?s hand, production, resources, tower and wall. Card effects update that state before the next action. See the scripts in `package.json` for the commands available in this revision.

[SpadeK0057](https://github.com/SpadeK0057)
