"use client";
import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, ArrowLeft } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="relative text-center max-w-md">
        <div className="glass-card rounded-3xl p-8">
          <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-6 h-6 text-red-400" />
          </div>
          <h1
            className="text-xl font-black text-white mb-2"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Something went wrong
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed mb-6">
            An unexpected error occurred. Try refreshing or go back to the home page.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={reset}
              className="btn-primary flex-1 flex items-center justify-center gap-2 py-3"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
            <Link href="/" className="btn-ghost flex-1 flex items-center justify-center gap-2 py-3">
              <ArrowLeft className="w-4 h-4" />
              Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
