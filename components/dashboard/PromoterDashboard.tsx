"use client";
import Link from "next/link";
import { mockEvents, mockVenues } from "@/lib/mock-data";
import { useAppStore } from "@/lib/store";
import { Calendar, MapPin, Plus, TrendingUp, Users, Zap, LogOut, Edit } from "lucide-react";
import { EventCard } from "@/components/events/EventCard";
import { useRouter } from "next/navigation";

interface User { id: string; name: string; email: string; role: string; }

export function PromoterDashboard({ user }: { user: User }) {
  const { setUser } = useAppStore();
  const router = useRouter();

  // Demo: show all events and venues
  const myEvents = mockEvents;
  const myVenues = mockVenues;

  const stats = [
    { icon: Calendar, label: "Active Events", value: myEvents.filter(e => e.status !== "PAST").length, color: "text-purple-400 bg-purple-500/10 border-purple-500/20" },
    { icon: MapPin, label: "Venues", value: myVenues.length, color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20" },
    { icon: Users, label: "Total Artists", value: new Set(myEvents.flatMap(e => e.djs?.map(d => d.djId) ?? [])).size, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
    { icon: TrendingUp, label: "Live Now", value: myEvents.filter(e => e.status === "LIVE").length, color: "text-green-400 bg-green-500/10 border-green-500/20" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-black text-white" style={{ fontFamily: "Outfit, sans-serif" }}>
            Promoter Dashboard
          </h1>
          <p className="text-slate-500 mt-1">Manage your events and venues</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-primary flex items-center gap-2 text-sm px-4 py-2.5">
            <Plus className="w-4 h-4" /> New Event
          </button>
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

      {/* Events */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-slate-200 flex items-center gap-2">
            <Zap className="w-4 h-4 text-purple-400" /> Your Events
          </h2>
          <button className="btn-ghost text-sm flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5" /> Add Event
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {myEvents.map((event) => <EventCard key={event.id} event={event} />)}
        </div>
      </section>

      {/* Venues */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-slate-200 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-cyan-400" /> Your Venues
          </h2>
          <button className="btn-ghost text-sm flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5" /> Add Venue
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {myVenues.map((venue) => (
            <div key={venue.id} className="glass-card rounded-2xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/15 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-cyan-400" />
                </div>
                <button className="text-slate-600 hover:text-slate-400 transition-colors">
                  <Edit className="w-3.5 h-3.5" />
                </button>
              </div>
              <h3 className="font-bold text-slate-200 text-sm mb-1">{venue.name}</h3>
              <p className="text-xs text-slate-600">{venue.city} · Cap. {venue.capacity?.toLocaleString()}</p>
              <Link href={`/venues/${venue.id}`} className="text-xs text-purple-400 hover:text-purple-300 mt-3 block">
                View page →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
