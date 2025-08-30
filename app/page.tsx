"use client";

import { useState } from "react";

export default function Home() {
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [goal, setGoal] = useState("");
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setPlan("");

    const res = await fetch("/api/diet", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ age, height, weight, goal }),
    });

    const data = await res.json();
    setPlan(data.plan);
    setLoading(false);
  }

  return (
    <div
      style={{
        fontFamily: "Poppins, Arial, sans-serif",
        minHeight: "100vh",
        background: "black",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "600px",
          background: "#111",
          borderRadius: "18px",
          boxShadow: "0 0 25px rgba(0,255,180,0.3)",
          padding: "35px",
          color: "white",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "25px",
            fontSize: "28px",
            background: "linear-gradient(90deg, #00ffcc, #ff00cc)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          🥗 Personalized Diet Planner
        </h1>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "15px" }}
        >
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
            style={{
              padding: "14px",
              border: "1px solid #444",
              borderRadius: "12px",
              fontSize: "16px",
              background: "#1a1a1a",
              color: "white",
              outline: "none",
            }}
          />

          <input
            type="number"
            placeholder="Height (cm)"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            required
            style={{
              padding: "14px",
              border: "1px solid #444",
              borderRadius: "12px",
              fontSize: "16px",
              background: "#1a1a1a",
              color: "white",
              outline: "none",
            }}
          />

          <input
            type="number"
            placeholder="Weight (kg)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            required
            style={{
              padding: "14px",
              border: "1px solid #444",
              borderRadius: "12px",
              fontSize: "16px",
              background: "#1a1a1a",
              color: "white",
              outline: "none",
            }}
          />

          <input
            type="text"
            placeholder="Goal (e.g. Lose weight, Gain muscle)"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            required
            style={{
              padding: "14px",
              border: "1px solid #444",
              borderRadius: "12px",
              fontSize: "16px",
              background: "#1a1a1a",
              color: "white",
              outline: "none",
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "15px",
              fontSize: "16px",
              border: "none",
              borderRadius: "14px",
              background: loading
                ? "linear-gradient(90deg, #555, #777)"
                : "linear-gradient(90deg, #00ffcc, #ff00cc)",
              color: "white",
              fontWeight: "bold",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "transform 0.2s, box-shadow 0.2s",
              boxShadow: loading
                ? "none"
                : "0 0 15px rgba(0,255,200,0.6), 0 0 25px rgba(255,0,200,0.4)",
            }}
          >
            {loading ? "⚡ Generating..." : "✨ Get My Diet Plan"}
          </button>
        </form>

        {plan && (
          <div
            style={{
              marginTop: "25px",
              padding: "20px",
              background: "#1e1e1e",
              borderRadius: "14px",
              border: "1px solid #333",
              whiteSpace: "pre-wrap",
              lineHeight: "1.6",
              color: "#e0e0e0",
              boxShadow: "0 0 15px rgba(0,255,180,0.3)",
            }}
          >
            <h2
              style={{
                marginBottom: "12px",
                fontSize: "20px",
                background: "linear-gradient(90deg, #ff9a9e, #fad0c4)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              📋 Your Diet Plan
            </h2>
            {plan}
          </div>
        )}
      </div>
    </div>
  );
}
