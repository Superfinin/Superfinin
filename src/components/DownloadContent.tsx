"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function DownloadContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  if (!token) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="text-5xl mb-4">🔗</div>
        <h1 className="text-2xl font-bold text-stone-900 mb-3">
          Invalid download link
        </h1>
        <p className="text-stone-500 mb-6">
          This link is missing a token. Please use the link from your purchase
          confirmation email.
        </p>
        <a
          href="mailto:hello@showerprintsc.co"
          className="text-emerald-600 underline"
        >
          Contact support
        </a>
      </div>
    );
  }

  const downloadUrl = `/api/download?token=${encodeURIComponent(token)}`;

  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <div className="text-6xl mb-6">📥</div>
      <h1 className="text-3xl font-bold text-stone-900 mb-4">
        Ready to download!
      </h1>
      <p className="text-stone-600 mb-8 leading-relaxed">
        Click the button below to download your printable PDF. This link will
        expire 48 hours after purchase.
      </p>

      <a
        href={downloadUrl}
        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-10 py-4 rounded-xl text-lg transition-colors inline-block mb-6"
        download
      >
        Download PDF →
      </a>

      <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 text-sm text-stone-600 text-left mb-8">
        <p className="font-semibold text-stone-800 mb-2">
          Printing recommendations:
        </p>
        <ul className="space-y-1">
          <li>• Print on cardstock (65 lb+) for best results</li>
          <li>• Use &quot;actual size&quot; or &quot;fit to page&quot; in printer settings</li>
          <li>• Colour printing recommended</li>
          <li>• Works at FedEx, Staples, Office Depot, or at home</li>
        </ul>
      </div>

      <Link
        href="/shop"
        className="text-emerald-600 font-semibold hover:text-emerald-700"
      >
        ← Browse more games
      </Link>
    </div>
  );
}
