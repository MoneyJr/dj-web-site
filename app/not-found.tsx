import Link from "next/link";
import { Music2, ArrowLeft, Zap } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 animated-bg" />
      <div className="absolute inset-0 dot-grid opacity-20" />
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-purple-600/08 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative text-center max-w-md">
        {/* Glitchy 404 */}
        <div className="relative mb-6 inline-block">
          <span
            className="text-[8rem] font-black leading-none gradient-text select-none"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="text-[8rem] font-black leading-none text-purple-500/20 blur-sm select-none"
              style={{ fontFamily: "Outfit, sans-serif", transform: "translate(2px, 2px)" }}
            >
              404
            </span>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-8">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border border-purple-500/20 flex items-center justify-center mx-auto mb-4">
            <Music2 className="w-6 h-6 text-purple-400" />
          </div>
          <h1
            className="text-2xl font-black text-white mb-2"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Lost in the Underground
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed mb-6">
            This page has gone off-grid. Maybe the set ended, or the link you followed doesn't exist.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/" className="btn-primary flex-1 flex items-center justify-center gap-2 py-3">
              <ArrowLeft className="w-4 h-4" />
              Back to BEATFLOW
            </Link>
            <Link href="/events" className="btn-outline flex-1 flex items-center justify-center gap-2 py-3">
              <Zap className="w-4 h-4" />
              Browse Events
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
