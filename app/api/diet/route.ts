import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { age, height, weight, goal } = await req.json();

  try {
    const res = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llama3",
        prompt: `You are a fitness coach. Create a simple daily diet plan for:
        - Age: ${age}
        - Height: ${height} cm
        - Weight: ${weight} kg
        - Goal: ${goal}
        Keep it short, practical, and text-only.`,
      }),
    });

    const reader = res.body?.getReader();
    let result = "";
    if (reader) {
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        try {
          const json = JSON.parse(chunk);
          result += json.response || "";
        } catch {
          result += chunk;
        }
      }
    }

    return NextResponse.json({ plan: result });
  } catch (error) {
    return NextResponse.json({ plan: "❌ Failed to connect to Ollama" });
  }
}
