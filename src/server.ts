import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

type IntentType = "payment" | "crypto_transfer" | "balance" | "unknown";

interface ParsedIntent {
  type: IntentType;
  raw: string;
}

function parseIntent(prompt: string): ParsedIntent {
  const lower = prompt.toLowerCase();
  if (lower.includes("send") || lower.includes("pay")) {
    if (lower.includes("btc") || lower.includes("eth") || lower.includes("usdt") || lower.includes("wallet")) {
      return { type: "crypto_transfer", raw: prompt };
    }
    return { type: "payment", raw: prompt };
  }
  if (lower.includes("balance") || lower.includes("how much do i have")) {
    return { type: "balance", raw: prompt };
  }
  return { type: "unknown", raw: prompt };
}

app.get("/", (_req, res) => {
  res.json({
    name: "LLM Payment & Crypto Agent",
    status: "ok",
    message: "Use POST /api/intent with { prompt: string } to simulate an LLM decision."
  });
});

app.post("/api/intent", (req, res) => {
  const { prompt } = req.body ?? {};

  if (!prompt || typeof prompt !== "string") {
    return res.status(400).json({ error: "prompt (string) is required" });
  }

  const parsed = parseIntent(prompt);

  const systemThinkingNotes = [
    "Always validate that the instruction matches allowed rails and business rules.",
    "Separate user intent from how the system executes the flow.",
    "Prefer shaping the allowed actions over blindly following the text.",
    "Design for probabilistic LLM outputs, not deterministic strings."
  ];

  res.json({
    prompt,
    parsed,
    nextSteps:
      parsed.type === "payment"
        ? [
            "Confirm fiat currency, amount, and counterparty.",
            "Run KYC/AML checks before executing payment.",
            "Route through the configured payment processor."
          ]
        : parsed.type === "crypto_transfer"
        ? [
            "Confirm chain (e.g., Ethereum, Solana, Lightning).",
            "Normalize amount and asset (e.g., USDC, BTC).",
            "Simulate transaction and gas / fee impact before sending."
          ]
        : parsed.type === "balance"
        ? [
            "Aggregate balances across custodial and non‑custodial accounts.",
            "Include pending authorizations and holds.",
            "Return a user‑friendly summary with disclaimers."
          ]
        : [
            "Ask clarifying questions rather than guessing.",
            "Refuse instructions that are ambiguous or unsafe."
          ],
    systemThinkingNotes
  });
});

const port = process.env.PORT || 4001;
app.listen(port, () => {
  console.log(`LLM Payment & Crypto Agent listening on http://localhost:${port}`);
});

