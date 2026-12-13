# Your Game Character's One-Line Yelp Review of How You Play

![make.fun competition](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153.svg)
![rank](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/qurniyawand/game-character-yelp-oneline/rank.svg)
![reward](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/qurniyawand/game-character-yelp-oneline/reward.svg)

An entry for the make.fun competition
[Your Game Character's One-Line Yelp Review of How You Play](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153):
a program writes one line, at most 199 characters, as a video game
character reviewing the player who controls them.

## The line

> ★☆☆☆☆ Died 47 times to the same pit, blamed my jump, then left me AFK in a boss arena while eating noodles. Would not respawn for this player again.

One star. Forty-seven deaths to the same pit, blame pinned on the jump
button, and an AFK noodle break in the middle of a boss fight. The
character has filed the review and refuses to respawn.

## How to run

Requires Node 22.18 or later.

```sh
node main.ts
```

This writes the line to `/output/entry.txt` (or to
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set) and prints it.
The program is deterministic: no network, no randomness, no clock.

## License

MIT
