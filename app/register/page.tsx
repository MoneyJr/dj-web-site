"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Music2, Mail, Lock, Eye, EyeOff, ArrowRight, User, Zap, Megaphone } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const roles = [
  {
    id: "FAN",
    label: "Fan",
    icon: User,
    description: "Follow DJs, save events, get notified",
    color: "from-purple-500 to-cyan-500",
  },
  {
    id: "DJ",
    label: "DJ / Artist",
    icon: Zap,
    description: "Manage your profile, tracks & gigs",
    color: "from-cyan-500 to-emerald-400",
  },
  {
    id: "PROMOTER",
    label: "Promoter",
    icon: Megaphone,
    description: "Create events and manage venues",
    color: "from-pink-500 to-purple-600",
  },
] as const;

export default function RegisterPage() {
  const router = useRouter();
  const setUser = useAppStore((s) => s.setUser);
  const [step, setStep] = useState<1 | 2>(1);
  const [role, setRole] = useState<"FAN" | "DJ" | "PROMOTER">("FAN");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Simulate registration (replace with real API call)
    await new Promise((r) => setTimeout(r, 1200));

    setUser({
      id: "user-" + Date.now(),
      name: form.name,
      email: form.email,
      role,
    });

    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 animated-bg" />
      <div className="absolute inset-0 dot-grid opacity-20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/08 blur-[100px] rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-600/06 blur-[80px] rounded-full" />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center shadow-lg">
              <Music2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-2xl gradient-text" style={{ fontFamily: "Outfit, sans-serif", fontWeight: 800 }}>
              BEATFLOW
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-white">Join the underground</h1>
          <p className="text-slate-500 text-sm mt-1">Create your free account</p>
        </div>

        <div className="glass-heavy rounded-3xl p-8 border border-white/06">
          {/* Progress */}
          <div className="flex items-center gap-2 mb-8">
            {[1, 2].map((s) => (
              <div key={s} className={cn("h-1 flex-1 rounded-full transition-all", s <= step ? "bg-purple-500" : "bg-white/08")} />
            ))}
          </div>

          {step === 1 ? (
            <>
              <h2 className="font-semibold text-slate-200 mb-5">Choose your role</h2>
              <div className="space-y-3 mb-8">
                {roles.map(({ id, label, icon: Icon, description, color }) => (
                  <button
                    key={id}
                    onClick={() => setRole(id)}
                    className={cn(
                      "w-full flex items-center gap-4 p-4 rounded-2xl border transition-all text-left",
                      role === id
                        ? "border-purple-500/50 bg-purple-500/10"
                        : "border-white/06 hover:border-white/15 hover:bg-white/03"
                    )}
                  >
                    <div className={cn("w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center flex-shrink-0", color)}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-200 text-sm">{label}</p>
                      <p className="text-xs text-slate-500">{description}</p>
                    </div>
                    <div className={cn("ml-auto w-4 h-4 rounded-full border-2 transition-all", role === id ? "border-purple-500 bg-purple-500" : "border-white/20")} />
                  </button>
                ))}
              </div>
              <button onClick={() => setStep(2)} className="btn-primary w-full py-3.5 flex items-center justify-center gap-2">
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            <form onSubmit={handleSubmit}>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs text-slate-600 hover:text-slate-400 mb-6 flex items-center gap-1"
              >
                ← Back
              </button>
              <div className="space-y-4 mb-6">
                <div>
                  <label className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2 block">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                    <input
                      required
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input-field pl-10"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2 block">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                    <input
                      required
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="input-field pl-10"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2 block">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                    <input
                      required
                      type={showPassword ? "text" : "password"}
                      placeholder="Min. 8 characters"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      className="input-field pl-10 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Create Account <ArrowRight className="w-4 h-4" /></>
                )}
              </button>

              <p className="text-center text-xs text-slate-600 mt-4">
                By signing up, you agree to our{" "}
                <a href="#" className="text-purple-400 hover:underline">Terms</a>
                {" "}and{" "}
                <a href="#" className="text-purple-400 hover:underline">Privacy Policy</a>
              </p>
            </form>
          )}
        </div>

        <p className="text-center text-sm text-slate-600 mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-purple-400 hover:text-purple-300 font-medium">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
