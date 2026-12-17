# Damir Karabek

Python backend engineer working on applied AI: retrieval systems, LLM agents and the tooling that keeps them honest, built with FastAPI, typed Python and CI that runs real dependencies.
I design services where deterministic code verifies what a model proposes, and where async media pipelines and APIs keep working when the network, the model or the user misbehaves.

[Portfolio](https://foxfordkz-cyber.github.io/) · [Résumé (PDF)](https://foxfordkz-cyber.github.io/Karabek_Damir_Resume_EN.pdf) · [LinkedIn](https://www.linkedin.com/in/damir-karabek/) · Astana, Kazakhstan · open to remote

## Flagship projects

| Project | What it is | Architecture | Proof | Repo |
|---|---|---|---|---|
| **Multimodal Graph-RAG** | Thesis: search and change-impact analysis over PDF/DOCX technical docs, with page-level citations | Python 3.12 · FastAPI · BM25 + BGE-M3 dense + RRF · cross-encoder rerank · Qdrant · Neo4j dependency graph · Docling · Next.js | Text-retrieval pilot (20 docs, 16 EN/RU queries, provisional labels): RU queries with all evidence in top-5, **4/16 → 15/16** (BM25 → hybrid) · **931** backend tests · CI against real Qdrant + Neo4j containers | [multimodal-graph-rag](https://github.com/foxfordkz-cyber/multimodal-graph-rag) |
| **agent-diff-guard** | PR gatekeeper that catches bugs and vulnerabilities typical of AI-agent-written diffs | Python · AST rules first, LLM review second · GitHub Action · MCP server | ‹TBD: precision / recall on a labelled set of N agent PRs› · ‹TBD: share of findings resolved without an LLM call› · ‹TBD: p95 runtime per PR› | [agent-diff-guard](https://github.com/foxfordkz-cyber/agent-diff-guard) |
| **clipforge-pipeline** | Declarative JSON spec → rendered 9:16 short, assembled by an async FFmpeg backend | Python · asyncio job runner · FFmpeg · JSON Schema · ‹TBD: queue› | ‹TBD: render time per 60 s clip› · ‹TBD: throughput, clips/hour on N workers› · ‹TBD: recovery after a killed job› | [clipforge-pipeline](https://github.com/foxfordkz-cyber/clipforge-pipeline) |
| **Break My Backend** | Live chaos and resilience target behind the portfolio: double submits, lost responses, tampered amounts | Python · FastAPI · idempotency keys · retries with timeouts · rate limiting · Postgres | ‹TBD: duplicate charges under N concurrent retries (target 0)› · ‹TBD: p99 latency under fault injection› | [break-my-backend-api](https://github.com/foxfordkz-cyber/break-my-backend-api) · [site](https://foxfordkz-cyber.github.io/) |

Earlier work: [Saq Bol](https://github.com/foxfordkz-cyber/qadamxbcc) (FastAPI service that pauses suspicious bank transfers, hackathon) · [Qadam Business](https://github.com/foxfordkz-cyber/qadamx-taraz) (FastAPI sales ledger with idempotent, concurrency-tested confirmation, hackathon).

## Engineering principles

- **Verify deterministically before calling a model.** Parsers, AST checks, schemas and database constraints run first. The LLM handles only what rules cannot decide, and its output is validated before anything is written.
- **Observability is a feature.** Every request and job carries an ID. Latency, cost per call and failure reasons are logged in a form you can query, not just printed.
- **Numbers come with their denominator.** A metric names its dataset, its size and what it does not cover. Unmeasured is written as unmeasured.
- **CI is boring and green.** Pinned dependencies, lint and types, unit tests with mocks, and integration tests against real service containers, on every push.
- **Failure paths are tested.** Retries, double clicks, timeouts and an unavailable model each get a test, not a comment.
