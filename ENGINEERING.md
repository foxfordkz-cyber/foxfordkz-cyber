# A short code walkthrough

Three places to start if you are reviewing my work for a junior Python backend or applied AI role. Each takes a few minutes. Each link opens the implementation, its tests or its evaluation.

## 01 · Two $80 orders against a $100 wallet

**Stripe Wallet Service** · Python / FastAPI / PostgreSQL

Open [tests/test_orders_race.py](https://github.com/foxfordkz-cyber/stripe-wallet-service/blob/main/tests/test_orders_race.py).

1. The setup: a wallet funded with $100 and two orders for an $80 product, paid at the same time.
2. `test_two_80_orders_against_100_deterministic` pauses the first payment right after it locks the wallet row. It then starts the second payment and waits until `pg_blocking_pids` shows it is blocked by the first transaction. Only then is the first one released. The test proves that the second request really waited on the lock, instead of hoping the timing works out. It runs twice, with each order as the winner.
3. The expected result: one `200 paid`, one `409 insufficient_funds`, a $20 balance, exactly one debit in the ledger, and the losing order still `created`.
4. `test_two_80_orders_against_100_free_race` repeats the race 15 times behind a barrier, with no predetermined winner.

The same file covers pay against cancel, cancel against fulfill, a held wallet that must not block another wallet, and a burst of parallel payments over four wallets.

## 02 · What the model decides and what Python checks

**TeamTrustGate** · Python · Telegram requests into Jira stories

Before proposing a Jira story, the bot looks for an existing one and then sets a priority. The model makes judgement calls; Python decides what is accepted.

**Duplicates** — [deduplicator.py](https://github.com/foxfordkz-cyber/teamtrustgate/blob/main/deduplicator.py)

- *Model:* compares the new request with recent Jira issues in batches of 15 and returns the keys it considers duplicates.
- *Python:* returns only an issue whose key is in the Jira search results, so an invented key goes nowhere. If several match, it takes the newest. If every batch fails, it falls back to word overlap between the request and issue summaries (Jaccard above 0.6).

**Priority** — [scorer.py](https://github.com/foxfordkz-cyber/teamtrustgate/blob/main/scorer.py)

- *Model:* proposes reach, impact, confidence, strategy fit and a short justification.
- *Python:* parses the numbers, snaps reach to 1, 5 or 10, clamps the other components, applies the enterprise-risk rule, computes the 0–400 total and maps it to a Jira priority. The model's own total is logged for diagnostics and ignored. If scoring fails, Python estimates the priority from the extracted fields.

What is not guaranteed: on the normal path the user reviews a preview before a story is created. If extraction itself fails, the bot tries to create a low-priority raw ticket **without a preview**.

## 03 · An evaluation that is honest about its sample

**agent-diff-guard** · Python · a pull-request check for bugs AI coding agents tend to write

Open [evals/real](https://github.com/foxfordkz-cyber/agent-diff-guard/tree/main/evals/real).

- The sample: 20 public PRs written by AI coding agents (Copilot, Devin, Claude Code, Cursor, Codex), 3,060 added Python lines. The selection rule was fixed before any PR was scanned, and the per-agent selection counts are in the write-up.
- The result: adg reported one finding, and it matched its rule.
- The limits, stated in the write-up: one finding is far too few to say how accurate the tool is, and the confidence intervals are shown to make that visible. Ten of the twelve rules never had an occurrence in the sample. One labeller did all the labelling (Claude, the same model that wrote the rules), with no second rater. Three files could not be parsed, and one of those failures is a bug in adg.

So the useful reading is narrow: on this sample the tool stayed quiet, and the sample says little about what it misses.

## More walkthroughs: product work

### From voice input to a confirmed sale

**Qadam Business** · TypeScript / React / Python

1. Start in the [sale screen](https://github.com/foxfordkz-cyber/qadamx-taraz/blob/main/apps/web/src/features/voice/Sale.tsx). The seller can review what the app understood before committing a financial entry.
2. Follow the [draft service](https://github.com/foxfordkz-cyber/qadamx-taraz/blob/main/apps/api/app/services/drafts.py). Preparing a draft and posting money are distinct operations.
3. Read the [draft tests](https://github.com/foxfordkz-cyber/qadamx-taraz/blob/main/apps/api/tests/test_drafts.py). Look for `test_concurrent_confirmations_consume_once` and `test_ai_failure_preserves_manual_entry`: an impatient double-click and an unavailable model are both normal things to design for.
4. The [ledger tests](https://github.com/foxfordkz-cyber/qadamx-taraz/blob/main/apps/api/tests/test_ledger.py) cover concurrent repayments, reversal history and isolation between businesses.

[Try Qadam Business](https://qadamx-taraz.pages.dev/)

### A forecast and an observation are different records

**Green Pavlodar** · TypeScript

A planner estimates the future of a site. An inspection later shows what happened. Replacing the prediction with the observation would make the original decision impossible to evaluate.

The [outcomes integration tests](https://github.com/foxfordkz-cyber/qadamxpavlodar/blob/codex/coordinator/apps/server/tests/outcomes.test.ts) exercise that distinction over HTTP: a saved forecast stays fixed, an observation from another site is rejected, and a committed inspection is still available after the server restarts.

[![Green Pavlodar decision lab](https://raw.githubusercontent.com/foxfordkz-cyber/qadamxpavlodar/codex/coordinator/docs/decision-lab/screens/lab-1280.png)](https://green-pavlodar-mock.pages.dev/)

[Back to my profile](https://github.com/foxfordkz-cyber)
