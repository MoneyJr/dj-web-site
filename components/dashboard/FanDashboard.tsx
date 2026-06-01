"use client";
import Link from "next/link";
import { mockDJs, mockEvents } from "@/lib/mock-data";
import { useAppStore } from "@/lib/store";
import { Heart, Bell, Users, Calendar, Music, TrendingUp, LogOut } from "lucide-react";
import { EventCard } from "@/components/events/EventCard";
import { DJCard } from "@/components/dj/DJCard";
import { useRouter } from "next/navigation";

interface User { id: string; name: string; email: string; role: string; }

export function FanDashboard({ user }: { user: User }) {
  const { savedEvents, followedDJs, setUser } = useAppStore();
  const router = useRouter();

  const savedEventObjects = mockEvents.filter((e) => savedEvents.includes(e.id));
  const followedDJObjects = mockDJs.filter((d) => followedDJs.includes(d.id));

  const stats = [
    { icon: Heart, label: "Saved Events", value: savedEvents.length, color: "text-pink-400 bg-pink-500/10 border-pink-500/20" },
    { icon: Users, label: "Following", value: followedDJs.length, color: "text-purple-400 bg-purple-500/10 border-purple-500/20" },
    { icon: Bell, label: "Reminders", value: 0, color: "text-amber-400 bg-amber-500/10 border-amber-500/20" },
    { icon: Calendar, label: "Events This Month", value: mockEvents.filter(e => e.status === "UPCOMING").length, color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white" style={{ fontFamily: "Outfit, sans-serif" }}>
            Hey, {user.name.split(" ")[0]} 👋
          </h1>
          <p className="text-slate-500 mt-1">Your fan dashboard</p>
        </div>
        <button
          onClick={() => { setUser(null); router.push("/"); }}
          className="btn-ghost flex items-center gap-2 text-sm"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="glass-card rounded-2xl p-5">
            <div className={`w-9 h-9 rounded-xl border flex items-center justify-center mb-3 ${color}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="text-2xl font-black text-white" style={{ fontFamily: "Outfit, sans-serif" }}>{value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Saved Events */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-slate-200 flex items-center gap-2">
            <Heart className="w-4 h-4 text-pink-400" /> Saved Events
          </h2>
          <Link href="/events" className="text-sm text-purple-400 hover:text-purple-300">Browse more →</Link>
        </div>
        {savedEventObjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedEventObjects.map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        ) : (
          <div className="glass rounded-2xl border border-white/05 p-10 text-center">
            <Heart className="w-8 h-8 text-slate-700 mx-auto mb-2" />
            <p className="text-slate-600 text-sm">No saved events yet.</p>
            <Link href="/events" className="btn-outline text-sm px-4 py-2 mt-4 inline-block">Browse Events</Link>
          </div>
        )}
      </section>

      {/* Followed DJs */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-slate-200 flex items-center gap-2">
            <Users className="w-4 h-4 text-purple-400" /> Following
          </h2>
          <Link href="/djs" className="text-sm text-purple-400 hover:text-purple-300">Discover DJs →</Link>
        </div>
        {followedDJObjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {followedDJObjects.map((dj) => <DJCard key={dj.id} dj={dj} />)}
          </div>
        ) : (
          <div className="glass rounded-2xl border border-white/05 p-10 text-center">
            <Users className="w-8 h-8 text-slate-700 mx-auto mb-2" />
            <p className="text-slate-600 text-sm">Not following any DJs yet.</p>
            <Link href="/djs" className="btn-outline text-sm px-4 py-2 mt-4 inline-block">Browse DJs</Link>
          </div>
        )}
      </section>
    </div>
  );
}
