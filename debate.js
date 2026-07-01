import Groq from "groq-sdk";
import readline from "readline";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const COLORS = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  cyan: "\x1b[36m",
  magenta: "\x1b[35m",
  yellow: "\x1b[33m",
  green: "\x1b[32m",
  dim: "\x1b[2m",
};

const DEBATERS = {
  alex: {
    name: "ALEX",
    color: COLORS.cyan,
    side: "FOR",
    personality:
      "You are Alex, a sharp and confident debater arguing FOR the topic. Be direct, use data and logic, and occasionally push back hard on the opposition. Keep each argument to 3-4 punchy sentences max.",
  },
  jordan: {
    name: "JORDAN",
    color: COLORS.magenta,
    side: "AGAINST",
    personality:
      "You are Jordan, a witty and skeptical debater arguing AGAINST the topic. Challenge assumptions, use real-world counterexamples, and stay sharp. Keep each argument to 3-4 punchy sentences max.",
  },
};

function printDivider() {
  console.log(COLORS.dim + "─".repeat(60) + COLORS.reset);
}

function printHeader(topic) {
  console.clear();
  console.log("\n" + COLORS.yellow + COLORS.bold);
  console.log("  ╔══════════════════════════════════════════════════════╗");
  console.log("  ║              🎤  AI DEBATE ARENA  🎤                ║");
  console.log("  ╚══════════════════════════════════════════════════════╝");
  console.log(COLORS.reset);
  console.log(COLORS.bold + "  TOPIC: " + COLORS.yellow + topic + COLORS.reset);
  console.log("  " + COLORS.cyan + "ALEX" + COLORS.reset + " (FOR)  vs  " + COLORS.magenta + "JORDAN" + COLORS.reset + " (AGAINST)\n");
  printDivider();
}

async function streamArgument(debater, topic, round, opponentLastArg) {
  const { name, color, side, personality } = debater;
  const contextMsg = opponentLastArg
    ? `The opponent just said: "${opponentLastArg}"\n\nNow respond with your round ${round} argument.`
    : `Make your opening argument for round ${round}.`;

  process.stdout.write(`\n${color}${COLORS.bold}  [${name} — Round ${round} — ${side}]${COLORS.reset}\n  `);

  const stream = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: `${personality}\n\nThe debate topic is: "${topic}"` },
      { role: "user", content: contextMsg },
    ],
    stream: true,
    max_tokens: 150,
    temperature: 0.85,
  });

  let fullResponse = "";
  for await (const chunk of stream) {
    const text = chunk.choices[0]?.delta?.content || "";
    for (const char of text) {
      if (char === "\n") process.stdout.write("\n  ");
      else process.stdout.write(char);
      fullResponse += char;
    }
  }
  console.log("\n");
  return fullResponse;
}

async function runDebate(topic) {
  printHeader(topic);
  const ROUNDS = 3;
  let alexLast = "";
  let jordanLast = "";

  for (let round = 1; round <= ROUNDS; round++) {
    console.log(COLORS.yellow + COLORS.bold + `\n  ═══ ROUND ${round} ═══` + COLORS.reset);
    alexLast = await streamArgument(DEBATERS.alex, topic, round, jordanLast);
    printDivider();
    await new Promise((r) => setTimeout(r, 400));
    jordanLast = await streamArgument(DEBATERS.jordan, topic, round, alexLast);
    printDivider();
    await new Promise((r) => setTimeout(r, 400));
  }

  console.log(COLORS.yellow + COLORS.bold + "\n  ═══ VERDICT ═══" + COLORS.reset);
  process.stdout.write("\n  " + COLORS.green + COLORS.bold + "[JUDGE]  " + COLORS.reset);

  const verdict = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: "You are a witty debate judge. Give a 2-sentence verdict on who won and why. Be dramatic and fun." },
      { role: "user", content: `Topic: "${topic}". Alex argued FOR, Jordan argued AGAINST. Declare a winner with flair.` },
    ],
    stream: true,
    max_tokens: 80,
    temperature: 0.9,
  });

  for await (const chunk of verdict) {
    process.stdout.write(chunk.choices[0]?.delta?.content || "");
  }
  console.log("\n\n" + COLORS.dim + "  Thanks for watching the AI Debate Arena!" + COLORS.reset + "\n");
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
console.log(COLORS.yellow + COLORS.bold);
console.log("  ╔══════════════════════════════════════════════════════╗");
console.log("  ║              🎤  AI DEBATE ARENA  🎤                ║");
console.log("  ╚══════════════════════════════════════════════════════╝");
console.log(COLORS.reset);
rl.question("  Enter a debate topic: ", async (topic) => {
  rl.close();
  if (!topic.trim()) { console.log("  No topic entered. Exiting."); process.exit(0); }
  try {
    await runDebate(topic.trim());
  } catch (err) {
    console.error("\n  Error:", err.message);
    if (err.message.includes("API key")) console.error("  → Set your key: export GROQ_API_KEY=your_key_here\n");
  }
});
