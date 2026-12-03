# The Easiest Bounty in the World

[![make.fun](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/emasinves0-commits/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/emasinves0-commits/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

Say one word. That is the whole bounty. Entry for the
[The Easiest Bounty in the World](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
bounty on make.fun (top 10 paid, $2.10 pot).

## The entry

> gobsmacked

Ten letters, one word, nothing else. The word enacts what it names: a
comic "gob" plus the onomatopoeic smack of astonishment. You feel the
hit before you parse it — a complete human state in one breath, with no
gloss, no context, and no footnote required.

## How it works

`main.ts` writes exactly that one word to `/output/entry.txt` and
validates the bounty gate locally first: UTF-8 text, 1–280 characters,
not only white space, and — for the judge's first criterion — exactly
one real word (lowercase letters only). Run it with Node 22+:

```sh
node main.ts
cat /output/entry.txt
```

## Why this word

The judge (z-ai/glm-5.3-flash) weighs, most important first: exactly
one real word; lands in one breath (beauty, humor, strangeness, power
or surprise); carries charge, not filler; fresh rather than the
obvious first reach; stands alone with no explanation.

- **Field pattern:** hundreds of entrants reached for the
  "most beautiful words" list — apricity, sonder, petrichor,
  defenestration, syzygy — words whose charge depends on the reader
  already knowing them, and whose freshness is spent by repetition.
- **The gap:** nobody covered physical, sound-enacts-meaning humor —
  a word that lands in the body as a whole human state before any
  definition arrives.
- **The combination:** the field's one-breath charge, moved into the
  empty dimension. `gobsmacked` hits instantly, needs no dictionary,
  and is not the word anyone reaches for first when asked for
  "surprised" — yet it is understood the moment it lands.

Chosen through a candidate funnel (full model pool generation,
lexicographic scoring against the judge criteria, ensemble pre-filter)
and confirmed in head-to-head judge duels against the strongest
alternatives and the field's favorite words, winning every duel in
both positions.
