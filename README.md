# 🎤 AI Debate Arena

**Two AI agents. One topic. Three rounds. A verdict.**

AI Debate Arena is a terminal-based multi-agent simulation where two LLM-driven personas — **Alex** (arguing FOR) and **Jordan** (arguing AGAINST) — debate any topic you give them in real time, followed by a judge that delivers a verdict based on argument strength.

```
  ╔══════════════════════════════════════════════════════╗
  ║              🎤  AI DEBATE ARENA  🎤                ║
  ╚══════════════════════════════════════════════════════╝

  TOPIC: AI will eliminate software engineering jobs in 10 years
  ALEX (FOR)  vs  JORDAN (AGAINST)
```

## How it works

1. You enter any debate topic via the CLI prompt
2. Two independent agent personas — Alex and Jordan — are given opposing stances on the same topic
3. Across 3 rounds, each agent generates a rebuttal that directly responds to its opponent's previous argument, rather than repeating pre-scripted points
4. After round 3, a third "Judge" agent reviews the full transcript and delivers a verdict, explaining which side argued more convincingly and why
5. Output is rendered in the terminal with color-coded speakers and formatted round dividers for readability

## Why this is interesting

Most single-prompt LLM demos show one model responding to one query. This project simulates a **structured multi-agent interaction** — each agent maintains awareness of the conversation history and is prompted to engage with the opponent's specific claims, not just restate its own position. It's a small-scale example of designing prompts and control flow for multi-turn, role-based agent behavior rather than one-shot completions.

## Tech stack

| Layer | Tool |
|---|---|
| LLM inference | [Groq API](https://groq.com/) |
| Runtime | Node.js |
| Interface | Terminal CLI (`readline`) |

## Getting started

```bash
git clone https://github.com/dikshakushwah04/AI-DEBATE-ARENA-.git
cd AI-DEBATE-ARENA-
npm install
export GROQ_API_KEY=your_key_here
node debate.js
```

You'll be prompted to enter a topic, then the debate runs automatically through all 3 rounds and the final verdict.

## Notes

- Requires a free [Groq API key](https://console.groq.com/keys)
- The API key is read from the `GROQ_API_KEY` environment variable — it is never hardcoded or stored in the repo
- Debate quality and verdict outcomes vary by topic and are generated fresh each run — there's no fixed "winner" logic, the judge reasons over the actual arguments produced

## About

Built by [Diksha Kushwah](https://github.com/dikshakushwah04) as an exploration of multi-agent prompt design and structured LLM-to-LLM interaction.
