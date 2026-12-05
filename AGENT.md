# AGENT.md — The Easiest Bounty in the World

Entry: "gobsmacked" (10 chars, one word)

## Build notes

- RESCUE build: previous builder (32c85752) was cancelled mid-duels.
  Continued from its work in ~/workspace/makefun/ (easiest-brief.txt,
  easiest-seeds.txt, easiest-cands.txt + meta/prefilter, easiest-raw/,
  easiest-duel.py, easiest-merge.py, easiest-shortlist*.txt).
- Fee re-verified free via API 3 Dec 2026 (entryFeeUsd null,
  entryFeesUsd 0.00). Blind rounds: R1 2026-12-04T06:05:03Z,
  R2 2026-12-04T22:05:01Z, final 2026-12-05T14:05:00Z.
- Field study (541 submissions, titles): saturated clusters =
  defenestration, apricity, sonder, petrichor, syzygy, susurrus,
  hiraeth; murmuration and undertow already had earlier copies
  (byte-identical entries share a rate, earlier receipt places
  above copies) — both dropped from the shortlist. Gap: physical
  sound-enacts-meaning humor was uncovered.
- Funnel: generate-all-models.py pool (previous builder) + 60 seeds
  -> 151-word merged pool -> shortlist 16 -> ensemble rank
  (panel empty 0/5 after order-echo filter — valid empty, fallback
  to lexicographic scoring) -> glm-5.3-flash duels via
  judge-call.py --priority high, 2 positions each.
- Duels (all 2-0 for gobsmacked): vs squelch margins 2+3,
  vs boomerang 3+3, vs defenestration (field control) 2+2,
  vs apricity (field control) 3+3. Earlier: squelch and undertow
  each beat the saturated control serendipity 2-0.
- Plain GitHub repo (no .makefun/freshness.json — root is not a
  beacon; site checks repo creation time vs bounty opening).
  Files uploaded sequentially via the GitHub PAT helper.
- main.ts written in 2 messages (write + one-word validation edit),
  entry word updated after duels; local run verified.
- Standing approval (Mhmd, 24 Nov ~10:41 UTC): "Setuju, kerjakan
  semua repo make.fun tanpa tanya lagi".

## Submit (parent)

Builder does NOT bundle or submit. Parent: bundle this session,
kit check, then submit before R1 cutoff 2026-12-04T06:05:03Z if
possible (blind rounds judge the latest entry received by each
cutoff), title suggestion: "gobsmacked".

## Revision (4 Dec 2026, builder b8912109)

- R1 verdict on v1: dead duplicate — "another account's earlier
  entry holds this same text... no round judges it, and it takes
  no place" (01a23cb1). Standing = certain $0.
- Warisan candidate murmuration beat gobsmacked 2-0 (3+2) and
  serendipity 2-0 (2+2, leg2 re-run this session) BUT fails the
  duplicate check: field title "Murmuration" held since 3 Dec
  14:31Z (manas, 01a23c50) + original field study recorded earlier
  copies. Not entered.
- Clean-candidate iteration (1,128 field titles screened; duels via
  judge-call.py --priority high, 2 positions each): gobsmacked beat
  20+ clean words 2-0; clean splits at margin 2: skitter,
  cattywampus, kerplunk, weltschmerz (aggregates vs gobsmacked 1-3
  after repeats — near-parity band). Peer/control legs: skitter
  beat serendipity 2-0 (2+3), cattywampus 2-0 (2+2), split kerplunk
  1-1 (2+2); kerplunk beat serendipity 2-0 (3+3) but lost to
  cattywampus 0-2. Pick: skitter (also wins the smaller-bytes
  tie-break at 7 bytes).
- Gate honesty: no clean candidate reached the full gate (2-0,
  avg margin >=3 vs incumbent + control). This build is staged
  WITHOUT push for a parent/Mhmd gas decision before R2 cutoff
  2026-12-04T22:05:01Z. Downside ~0: Force_Last replaces only the
  dead duplicate; quota verified can_submit=true, entries_left=5.
- main.ts rewritten fresh in this session (write + edit passes),
  local run verified: /output/entry.txt = "skitter\n".
- Parent on gas: push main.ts + README.md + AGENT.md via the GitHub
  PAT helper to emasinves0-commits/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b,
  verify remote tree/HEAD, bundle this session (+ original build
  sessions), kit check, submit before R2 22:05:01Z, title "skitter".
  Keep 1 reserve slot. Report: ~/workspace/makefun/easiest-rev/REPORT.md.

## Revision 2 (5 Dec 2026, builder 07412cf4)

- R2 verdict on skitter (01a24141): rank 176/425, score 536493
  (53.65%), paid 10 — 166 places below the paid line. Final
  re-judged from zero 2026-12-05T14:05:00Z; quota entries_left 4.
- Diagnosis: the live board around us (171-181) is a dense pack
  (539368 to 534005) of texture/power words. Judge reasons across
  26 screened candidates: skitter is "vivid but familiar,
  atmospheric" — comic-physical instant words beat it on charge
  and payoff, capped at margin 2 on one leg.
- Screened 26 field-clean candidates (1,251 field titles refreshed
  5 Dec; taken and excluded: kerfuffle, skedaddle, petrichor,
  hullabaloo, thunderstruck, murmuration, bamboozle, undertow).
  Two-position GLM duels vs skitter: 2-0 winners kerplunk 3+2,
  bellyflop 2+3, cartwheel 3+2, faceplant 2+2, thrum 2+2; splits
  splat, cackle, thunk, pounce, leapfrog; 16 lost leg 1. No
  candidate reached mean >=3 vs the incumbent — the full gate is
  not attainable against this incumbent with this judge.
- Peer duels: bellyflop beat kerplunk 2-0 (2+2) and cartwheel
  2-0 (2+2); kerplunk beat cartwheel 2-0 (2+3). Neighbor leg vs
  maelstrom (live rank 175, directly above us): bellyflop 3+3,
  kerplunk 3+3 — both pass the full neighbor bar.
- Pick: bellyflop (9 bytes). Gate honesty: SUB-GATE — incumbent
  leg mean 2.5 < 3, so no push from this builder. Build staged
  locally for a parent/Mhmd gas decision before the final
  2026-12-05T14:05:00Z. Downside ~0: Force_Last replaces a
  rank-176 entry 166 places below the paid line; final is
  re-judged from zero.
- main.ts rewritten fresh in this session (write + edit passes),
  local run verified: entry.txt = "bellyflop\n" (9 chars).
  LICENSE SPDX header removed (begins "MIT License").
- Parent on gas: push main.ts + README.md + AGENT.md + LICENSE
  via gh_curl.py upload-file to
  emasinves0-commits/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b,
  verify ls-remote HEAD, bundle origin + rev + this session,
  kit check, submit title "bellyflop" before 2026-12-05T14:05:00Z.
  Report: ~/workspace/makefun/easiest-rev2/REPORT.md.
