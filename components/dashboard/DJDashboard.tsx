"use client";
import Link from "next/link";
import { mockDJs, mockEvents } from "@/lib/mock-data";
import { useAppStore } from "@/lib/store";
import { Music, Users, Play, TrendingUp, Plus, LogOut, Radio } from "lucide-react";
import { EventCard } from "@/components/events/EventCard";
import { formatDuration, formatFollowers } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface User { id: string; name: string; email: string; role: string; }

export function DJDashboard({ user }: { user: User }) {
  const { setUser } = useAppStore();
  const router = useRouter();

  // Use NEON PULSE as the demo DJ profile
  const dj = mockDJs[0];
  const djEvents = mockEvents.filter((e) => e.djs?.some((d) => d.djId === dj.id));

  const stats = [
    { icon: Users, label: "Followers", value: formatFollowers(dj.followerCount), color: "text-purple-400 bg-purple-500/10 border-purple-500/20" },
    { icon: Music, label: "Tracks", value: dj.tracks.length, color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
    { icon: TrendingUp, label: "Total Plays", value: dj.tracks.reduce((a, t) => a + t.plays, 0).toLocaleString(), color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
    { icon: Radio, label: "Upcoming Gigs", value: djEvents.filter(e => e.status === "UPCOMING").length, color: "text-pink-400 bg-pink-500/10 border-pink-500/20" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white" style={{ fontFamily: "Outfit, sans-serif" }}>
            Artist Dashboard
          </h1>
          <p className="text-slate-500 mt-1">Manage your profile and tracks — demo: {dj.stageName}</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href={`/djs/${dj.slug}`} className="btn-outline text-sm px-4 py-2">View Profile</Link>
          <button onClick={() => { setUser(null); router.push("/"); }} className="btn-ghost flex items-center gap-2 text-sm">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Tracks */}
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-slate-200 flex items-center gap-2">
              <Music className="w-4 h-4 text-cyan-400" /> Your Tracks
            </h2>
            <button className="btn-primary text-xs px-3 py-1.5 flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5" /> Upload Track
            </button>
          </div>
          <div className="space-y-2">
            {dj.tracks.map((track, i) => (
              <div key={track.id} className="timetable-slot">
                <span className="w-6 text-slate-700 text-sm text-center">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-200 text-sm truncate">{track.title}</p>
                  <p className="text-xs text-slate-600">{track.plays.toLocaleString()} plays</p>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-600 font-mono">
                  <span>{formatDuration(track.duration)}</span>
                  <Play className="w-3.5 h-3.5 text-purple-400 cursor-pointer hover:text-purple-300" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Upcoming gigs */}
        <section>
          <h2 className="font-bold text-slate-200 flex items-center gap-2 mb-5">
            <Radio className="w-4 h-4 text-pink-400" /> Upcoming Gigs
          </h2>
          {djEvents.length > 0 ? (
            <div className="space-y-4">
              {djEvents.map((event) => <EventCard key={event.id} event={event} />)}
            </div>
          ) : (
            <div className="glass rounded-2xl border border-white/05 p-10 text-center">
              <p className="text-slate-600 text-sm">No upcoming gigs.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
