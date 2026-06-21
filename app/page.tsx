"use client";

import { useState } from "react";

interface Analysis {
  summary: string;
  pros: string[];
  cons: string[];
  seoScore: number;
  audience: string;
  marketing: string;
}

export default function Home() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);

  const analyze = async () => {
    if (!input.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: input,
        }),
      });

      const data = await res.json();

      console.log(data);

      setAnalysis(data);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-5xl font-bold mb-2">
          AI Product Intelligence
        </h1>

        <p className="text-slate-400 mb-8">
          Analyze products using AI
        </p>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <textarea
            rows={5}
            placeholder="Paste product details..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 outline-none"
          />

          <button
            onClick={analyze}
            disabled={loading}
            className="mt-4 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold"
          >
            {loading ? "Analyzing..." : "Analyze Product"}
          </button>
        </div>

        {analysis && (
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            <div className="bg-slate-900 p-6 rounded-2xl">
              <h2 className="text-xl font-bold mb-3">
                Product Summary
              </h2>
              <p>{analysis.summary}</p>
            </div>

        

            <div className="bg-slate-900 p-6 rounded-2xl">
              <h2 className="text-xl font-bold mb-3">
                Pros
              </h2>

              <ul className="space-y-2">
                {analysis.pros?.map((pro, index) => (
                  <li key={index}>✅ {pro}</li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl">
              <h2 className="text-xl font-bold mb-3">
                Cons
              </h2>

              <ul className="space-y-2">
                {analysis.cons?.map((con, index) => (
                  <li key={index}>❌ {con}</li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl">
              <h2 className="text-xl font-bold mb-3">
                Target Audience
              </h2>

              <p>{analysis.audience}</p>
            </div>

            <div className="bg-slate-900 p-6 rounded-2xl">
              <h2 className="text-xl font-bold mb-3">
                Marketing Ideas
              </h2>

              <p>{analysis.marketing}</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}