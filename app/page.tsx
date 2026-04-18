'use client';
import { useState } from "react";

export default function Home() {
  const [amino_acid_sequence, setAminoAcidSequence] = useState("");
  const [organism, setOrganism] = useState("");
  const [prediction_priority, setPredictionPriority] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const accentColor = "hsl(270, 65%, 55%)";

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amino_acid_sequence, organism, prediction_priority }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "No response");
    } catch (e: any) {
      setOutput("Error: " + e.message);
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">AI Protein Structure Predictor</h1>
          <p className="text-gray-400 mb-8">Predict 3D protein structure from amino acid sequence using deep learning.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Amino Acid Sequence</label>
              <textarea value={amino_acid_sequence} onChange={e => setAminoAcidSequence(e.target.value)} rows={4} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-400 resize-none" placeholder="MVLSPADKTNVKAAWGKVGAHAGEYGAEALERMFLSFPTTKTYFPHFDLSH..." />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Organism Source</label>
              <input value={organism} onChange={e => setOrganism(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-400" placeholder="e.g., Homo sapiens, E. coli, Arabidopsis thaliana" />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Prediction Priority</label>
              <select value={prediction_priority} onChange={e => setPredictionPriority(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-violet-400">
                <option value="">Select priority...</option>
                <option value="high">High — Detailed analysis with confidence scores</option>
                <option value="medium">Medium — Balanced speed and accuracy</option>
                <option value="low">Low — Fast preliminary screening</option>
              </select>
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-opacity disabled:opacity-50" style={{ backgroundColor: accentColor }}>
              {loading ? "Predicting Structure..." : "Predict Protein Structure"}
            </button>
          </form>
          {output && (
            <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg">
              <pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}