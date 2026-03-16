# LLM Payment & Crypto Agent (Node/TypeScript)

Minimal, backend‑heavy demo service that **simulates an LLM‑driven payment & crypto agent**.

It:
- Exposes a simple JSON API in Node/TypeScript
- Parses natural‑language prompts into rough intent types (fiat payment, crypto transfer, balance query)
- Returns suggested next steps and **systems‑thinking notes** instead of pretending to be a full LLM stack

> This repo is intentionally light on UI. It is meant to showcase **backend, systems, and product thinking**, not frontend design.

## Tech Stack

- **Runtime**: Node.js + TypeScript
- **Framework**: Express

## Getting Started

```bash
npm install
npm run dev
```

Then hit:

```bash
curl -X POST http://localhost:4001/api/intent \
  -H "Content-Type: application/json" \
  -d '{"prompt": "send 0.05 BTC to my cold wallet"}'
```

You should see a JSON response with:

- Parsed intent type
- Suggested next steps
- Notes about designing for probabilistic LLM outputs

