"use client";

import { useState } from "react";

export default function HolidayBuyButton({ label = "Get My Holiday Pack — $399" }: { label?: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/holiday-checkout", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError("Something went wrong. Please try again.");
        setLoading(false);
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={handleClick}
        disabled={loading}
        className="bg-amber-500 hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-gray-950 font-bold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg shadow-amber-900/30 w-full sm:w-auto"
      >
        {loading ? "Redirecting to checkout…" : label}
      </button>
      {error && <p className="text-red-400 text-sm">{error}</p>}
    </div>
  );
}
