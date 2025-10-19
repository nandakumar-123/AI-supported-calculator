import React, { useState } from "react";

const AIExplain = ({ expression, result }) => {
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAskAI = async () => {
    if (!expression || !result) return;

    setLoading(true);
    setExplanation("");

    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
          "HTTP-Referer": "http://localhost:5173/",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "deepseek/deepseek-chat-v3.1:free",
          messages: [
            { role: "system", content: "You are a math tutor. Explain calculations clearly step by step." },
            { role: "user", content: `Explain step by step: ${expression} = ${result}` }
          ]
        }),
      });

      const data = await response.json();
      console.log("AI Response:", data);

      const text = data?.choices?.[0]?.message?.content || "No explanation received.";
      setExplanation(text);
    } catch (err) {
      console.error(err);
      setExplanation("Error fetching AI explanation.");
    }

    setLoading(false);
  };

  return (
    <div className="bg-white/10 rounded-2xl p-6 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-white/80 text-sm uppercase">AI Explain</h2>
        <button
          onClick={handleAskAI}
          disabled={loading}
          className="px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30"
        >
          {loading ? "Thinking..." : "Ask AI"}
        </button>
      </div>
      <div className="text-white text-sm whitespace-pre-line">
        {explanation || "Press '=' then Ask AI"}
      </div>
      <div className="mt-4 text-white/40 text-xs">
        Privacy: We only send the final expression and result when you click "Ask AI".
      </div>
    </div>
  );
};

export default AIExplain;