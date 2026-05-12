"use client";

import { useState } from "react";
import UploadBox from "../components/UploadBox";
import ResultCard from "../components/ResultCard";

export default function Page() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    setLoading(true);
    const res = await fetch("/api/analyze", {
      method: "POST",
      body: JSON.stringify({ text: input }),
    });

    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      
      <h1 className="text-3xl font-bold mb-6">
        📘 AI Assignment Checker
      </h1>

      <UploadBox value={input} setValue={setInput} />

      <button
        onClick={analyze}
        className="mt-4 px-6 py-2 bg-blue-600 rounded-lg hover:bg-blue-700"
      >
        {loading ? "Analyzing..." : "Analyze Assignment"}
      </button>

      {result && <ResultCard result={result} />}
    </div>
  );
}