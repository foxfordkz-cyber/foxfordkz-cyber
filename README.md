<a href="https://foxfordkz-cyber.github.io/"><img src="assets/banner.svg" alt="Damir Karabek — Python backend · applied AI" width="100%"></a>

**Damir Karabek** · Python backend · applied AI · Astana, Kazakhstan

I build APIs with FastAPI and PostgreSQL and add LLM features where the model suggests and the server checks the result. Open to junior backend / ML roles from February 2027. The code to read first is [right below](#-start-with-the-code); the longer walkthrough is in [ENGINEERING.md](ENGINEERING.md).

[Portfolio](https://foxfordkz-cyber.github.io/) · [Resume (PDF)](https://foxfordkz-cyber.github.io/Karabek_Damir_Resume_RU.pdf) · [All repositories](https://github.com/foxfordkz-cyber?tab=repositories)

<p align="center">
  <a href="https://foxfordkz-cyber.github.io/"><img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=22&duration=2600&pause=900&color=FF4F1F&center=true&vCenter=true&width=760&height=44&lines=%D0%A1%D3%99%D0%BB%D0%B5%D0%BC!+I'm+Damir+%F0%9F%91%8B;Python+backend+%C2%B7+applied+AI+%F0%9F%90%8D;AI+suggests+%E2%86%92+the+server+verifies+%E2%9C%85;2nd+place+%C2%B7+Digital+Taraz+2026+%F0%9F%8F%86;Open+to+work+%C2%B7+Astana+%C2%B7+Feb+2027+%F0%9F%9A%80" alt="Typing intro"></a>
</p>

<p align="center">
  <a href="https://foxfordkz-cyber.github.io/"><img src="https://img.shields.io/badge/%E2%86%97-Portfolio-0b0b0d?style=for-the-badge&labelColor=ff4f1f" alt="Portfolio"></a>
  <a href="https://foxfordkz-cyber.github.io/Karabek_Damir_Resume_RU.pdf"><img src="https://img.shields.io/badge/%E2%86%97-Resume-0b0b0d?style=for-the-badge&labelColor=ff4f1f" alt="Resume"></a>
  <a href="https://www.linkedin.com/in/damir-karabek/"><img src="https://img.shields.io/badge/%E2%86%97-LinkedIn-0b0b0d?style=for-the-badge&labelColor=ff4f1f" alt="LinkedIn"></a>
  <a href="https://t.me/kayen003"><img src="https://img.shields.io/badge/%E2%86%97-Telegram-0b0b0d?style=for-the-badge&labelColor=ff4f1f" alt="Telegram"></a>
  <a href="mailto:karabekdamir555@gmail.com"><img src="https://img.shields.io/badge/%E2%86%97-Email-0b0b0d?style=for-the-badge&labelColor=ff4f1f" alt="Email"></a>
  <img src="https://komarev.com/ghpvc/?username=foxfordkz-cyber&color=0b0b0d&style=for-the-badge&label=%E2%9C%A6+VIEWS" alt="Profile views">
</p>

### 🔎 Start with the code

Three short reads. Each link opens the file that backs the claim.

1. **Money under concurrency** — [`stripe-wallet-service` · tests/test_orders_race.py](https://github.com/foxfordkz-cyber/stripe-wallet-service/blob/main/tests/test_orders_race.py). A $100 wallet, two $80 orders paid at once. The test holds the first transaction on the wallet lock, uses `pg_blocking_pids` to prove the second one is waiting, then lets go: one payment goes through, the other gets `409 insufficient_funds`.
2. **What the model decides, what Python checks** — [deduplicator.py](https://github.com/foxfordkz-cyber/teamtrustgate/blob/main/deduplicator.py) and [scorer.py](https://github.com/foxfordkz-cyber/teamtrustgate/blob/main/scorer.py) in `teamtrustgate`. The model proposes duplicate Jira keys and score components. Python keeps only keys that Jira actually returned, clamps the inputs and computes the priority itself.
3. **An eval that admits its limits** — [`agent-diff-guard` · evals/real](https://github.com/foxfordkz-cyber/agent-diff-guard/tree/main/evals/real). 20 public PRs written by AI coding agents, one finding. The write-up says one finding is too few to measure accuracy and lists what the sample cannot show.

### 🧠 About me

```yaml
role:      Python backend developer · applied AI (RAG, LLM agents)
now:       full-stack developer at Zerdeli Group, a school network — 5+ internal systems in production
study:     B.Sc. Artificial Intelligence Technologies, ENU (Astana), year 3 · GPA 3.6
open_to:   junior backend / ML roles · Astana on-site, hybrid or remote · from February 2027
principle: the model suggests, the server verifies — and I measure the result
```

> [!TIP]
> **[▶ break-my-backend: try it live](https://foxfordkz-cyber.github.io/#lab)** — a small in-memory demo on my portfolio, separate from the PostgreSQL wallet above. Send several payments with one `Idempotency-Key`: the first gets `201`, the repeats get `200`. Change the amount under the same key and you get `409`.

### ⚡ Selected work

<p>
  <a href="https://github.com/foxfordkz-cyber/qadamx-taraz"><img src="assets/cards/qadam.svg" width="49%" alt="Qadam Business"></a>
  <a href="https://foxfordkz-cyber.github.io/"><img src="assets/cards/graph-rag.svg" width="49%" alt="Graph-RAG"></a>
  <a href="https://github.com/foxfordkz-cyber/qadamxbcc"><img src="assets/cards/saq-bol.svg" width="49%" alt="Saq Bol"></a>
  <a href="https://github.com/foxfordkz-cyber/teamtrustgate"><img src="assets/cards/teamtrustgate.svg" width="49%" alt="TeamTrustGate"></a>
  <a href="https://github.com/foxfordkz-cyber/qadamxpavlodar"><img src="assets/cards/green-pavlodar.svg" width="49%" alt="Green Pavlodar"></a>
  <a href="https://github.com/foxfordkz-cyber/qarzhy"><img src="assets/cards/otbasy.svg" width="49%" alt="Otbasy Budget"></a>
</p>

<details>
<summary><b>📸 Graph-RAG Studio — screenshot</b></summary>
<br>
<img src="assets/rag-studio.png" alt="Graph-RAG Studio: document upload and change analysis" width="100%">
</details>

### 🛠️ Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=py,fastapi,postgres,docker,linux,ts,react,nextjs,nodejs,threejs,pytorch,cloudflare,kotlin,githubactions&theme=dark&perline=14" alt="Python, FastAPI, PostgreSQL, Docker, Linux, TypeScript, React, Next.js, Node.js, Three.js, PyTorch, Cloudflare, Kotlin, GitHub Actions">
</p>

<p align="center"><code>RAG / GraphRAG</code> <code>hybrid search · BM25 · dense · RRF</code> <code>reranking</code> <code>LLM agents</code> <code>Qdrant</code> <code>Neo4j</code> <code>evals · Recall@k · MRR · nDCG</code></p>

### 📊 Activity

<img src="assets/generated/activity.svg" alt="Contribution activity for the last 12 months" width="100%">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/generated/snake.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/generated/snake-light.svg">
  <img src="assets/generated/snake.svg" alt="Snake eating my contribution graph" width="100%">
</picture>

### 🧭 How I work

- **AI suggests, code decides.** Money, permissions and facts are checked on the server, never trusted from a model.
- **Evidence over adjectives.** A claim should point to a test or an eval, and say where the evidence stops — walkthroughs in [ENGINEERING.md](ENGINEERING.md).
- **Ship it.** Live demos, public APIs, and tests that run in CI.

<p align="center"><sub>🇰🇿 Қазақша · Русский · English (B2) — Astana, Kazakhstan · visuals refresh daily via GitHub Actions</sub></p>
