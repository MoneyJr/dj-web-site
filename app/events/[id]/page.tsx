"use client";
import { use } from "react";
import { notFound } from "next/navigation";
import { mockEvents, mockVenues } from "@/lib/mock-data";
import { formatEventDate, getDaysUntil } from "@/lib/utils";
import { useAppStore } from "@/lib/store";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Ticket,
  Heart,
  Bell,
  BellRing,
  ArrowLeft,
  Zap,
  Users,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const cardGradients = [
  "from-purple-900/60 to-cyan-900/40",
  "from-cyan-900/60 to-emerald-900/40",
  "from-pink-900/60 to-purple-900/40",
  "from-amber-900/50 to-pink-900/40",
  "from-emerald-900/40 to-cyan-900/30",
  "from-violet-900/60 to-pink-900/40",
];

export default function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const event = mockEvents.find((e) => e.id === id);
  if (!event) return notFound();

  const venue = mockVenues.find((v) => v.id === event.venueId);
  return <EventDetailClient event={event} venue={venue} />;
}

function EventDetailClient({
  event,
  venue,
}: {
  event: (typeof mockEvents)[0];
  venue: (typeof mockVenues)[0] | undefined;
}) {
  const { savedEvents, toggleSaveEvent } = useAppStore();
  const isSaved = savedEvents.includes(event.id);
  const [notifyEnabled, setNotifyEnabled] = useState(false);
  const [notifySuccess, setNotifySuccess] = useState(false);
  const daysUntil = getDaysUntil(event.date);
  const gradIdx = event.id.charCodeAt(event.id.length - 1) % cardGradients.length;

  const now = new Date();
  const djsWithStatus = event.djs?.map((slot) => {
    const [sh, sm] = slot.setStart.split(":").map(Number);
    const [eh, em] = slot.setEnd.split(":").map(Number);
    const startH = sh * 60 + sm;
    const endH = eh < sh ? (eh + 24) * 60 + em : eh * 60 + em;
    const nowH = now.getHours() * 60 + now.getMinutes();
    const isActive = event.status === "LIVE" && nowH >= startH && nowH < endH;
    return { ...slot, isActive };
  }) ?? [];

  const handleNotify = () => {
    setNotifyEnabled(true);
    setNotifySuccess(true);
    setTimeout(() => setNotifySuccess(false), 3000);
  };

  return (
    <div className="min-h-screen">
      {/* Back nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-purple-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Events
        </Link>
      </div>

      {/* Hero */}
      <div
        className={`relative h-80 mt-4 mx-4 sm:mx-6 lg:mx-8 rounded-3xl overflow-hidden bg-gradient-to-br ${cardGradients[gradIdx]}`}
      >
        <div className="absolute inset-0 line-grid opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/50 to-transparent" />

        {/* Status */}
        <div className="absolute top-5 left-5">
          {event.status === "LIVE" ? (
            <span className="live-badge text-sm px-3 py-1.5">
              <span className="live-dot" />
              LIVE NOW
            </span>
          ) : event.status === "UPCOMING" ? (
            <span className="genre-badge cyan text-sm px-3 py-1">
              {daysUntil === 0 ? "TODAY" : `${daysUntil} days away`}
            </span>
          ) : null}
        </div>

        {/* Title */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex flex-wrap gap-2 mb-3">
            {event.genreTags.map((g) => <span key={g} className="genre-badge">{g}</span>)}
          </div>
          <h1
            className="text-3xl sm:text-5xl font-black text-white leading-tight"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            {event.title}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="font-semibold text-slate-200 mb-3">About this event</h2>
              <p className="text-slate-400 leading-relaxed">{event.description}</p>
            </div>

            {/* Timetable */}
            {event.djs && event.djs.length > 0 && (
              <div>
                <h2 className="font-semibold text-slate-200 mb-4 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-purple-400" />
                  Set Times — Timetable
                </h2>
                <div className="space-y-2">
                  {djsWithStatus
                    .sort((a, b) => a.order - b.order)
                    .map((slot) => (
                      <div
                        key={slot.djId}
                        className={cn("timetable-slot", slot.isActive && "active")}
                      >
                        {/* Time */}
                        <div className="flex flex-col items-center min-w-[80px]">
                          <span className="font-mono text-sm font-semibold text-slate-300">
                            {slot.setStart}
                          </span>
                          <div className="w-px h-3 bg-white/10 my-0.5" />
                          <span className="font-mono text-xs text-slate-600">
                            {slot.setEnd}
                          </span>
                        </div>

                        {/* DJ name */}
                        <div className="flex-1">
                          <Link
                            href={`/djs/${slot.stageName.toLowerCase().replace(/\s+/g, "-")}`}
                            className={cn(
                              "font-semibold hover:text-purple-400 transition-colors",
                              slot.isActive ? "text-green-400" : "text-slate-200"
                            )}
                          >
                            {slot.stageName}
                          </Link>
                        </div>

                        {slot.isActive && (
                          <span className="live-badge text-xs">
                            <span className="live-dot" />
                            ON NOW
                          </span>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Map */}
            {venue && (
              <div>
                <h2 className="font-semibold text-slate-200 mb-4 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-purple-400" />
                  Venue Location
                </h2>
                <div className="rounded-2xl overflow-hidden border border-white/06" style={{ height: 300 }}>
                  <iframe
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(venue.address + ", " + venue.city)}&output=embed&z=15`}
                    style={{ filter: "invert(90%) hue-rotate(180deg)" }}
                    title="Venue map"
                  />
                </div>
                <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{venue.address}, {venue.city}</span>
                  <a
                    href={`https://maps.google.com?q=${encodeURIComponent(venue.address + ", " + venue.city)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto flex items-center gap-1 text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    Directions <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Event details card */}
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/20 flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-purple-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-600 uppercase tracking-wider">Date</p>
                  <p className="text-sm text-slate-200 font-medium">{formatEventDate(event.date)}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/15 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-cyan-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-600 uppercase tracking-wider">Time</p>
                  <p className="text-sm text-slate-200 font-medium">{event.startTime} – {event.endTime}</p>
                </div>
              </div>

              {venue && (
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/15 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 uppercase tracking-wider">Venue</p>
                    <Link href={`/venues/${venue.id}`} className="text-sm text-slate-200 font-medium hover:text-purple-400 transition-colors">
                      {venue.name}
                    </Link>
                    <p className="text-xs text-slate-600">{venue.city}</p>
                  </div>
                </div>
              )}

              {event.djs && (
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-pink-500/10 border border-pink-500/15 flex items-center justify-center">
                    <Users className="w-4 h-4 text-pink-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 uppercase tracking-wider">Artists</p>
                    <p className="text-sm text-slate-200 font-medium">{event.djs.length} DJs</p>
                  </div>
                </div>
              )}

              {event.price != null && (
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/15 flex items-center justify-center">
                    <Ticket className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 uppercase tracking-wider">Ticket Price</p>
                    <p className="text-sm text-slate-200 font-medium">${event.price}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-3">
              {event.ticketUrl && (
                <a
                  href={event.ticketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full text-center py-3.5 flex items-center justify-center gap-2"
                >
                  <Ticket className="w-4 h-4" />
                  Get Tickets {event.price ? `— $${event.price}` : ""}
                </a>
              )}

              <button
                onClick={() => toggleSaveEvent(event.id)}
                className={cn(
                  "w-full py-3 rounded-xl border font-semibold text-sm flex items-center justify-center gap-2 transition-all",
                  isSaved
                    ? "bg-pink-500/10 border-pink-500/30 text-pink-400"
                    : "border-white/08 text-slate-400 hover:border-purple-500/30 hover:text-purple-400 hover:bg-purple-500/05"
                )}
              >
                <Heart className={cn("w-4 h-4", isSaved && "fill-current")} />
                {isSaved ? "Saved" : "Save Event"}
              </button>

              <button
                onClick={handleNotify}
                className={cn(
                  "w-full py-3 rounded-xl border font-semibold text-sm flex items-center justify-center gap-2 transition-all",
                  notifyEnabled
                    ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                    : "border-white/08 text-slate-400 hover:border-amber-500/30 hover:text-amber-400 hover:bg-amber-500/05"
                )}
              >
                {notifyEnabled ? <BellRing className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
                {notifySuccess ? "Reminder set! ✓" : notifyEnabled ? "Reminder On" : "Remind Me"}
              </button>
            </div>

            {/* Venue info */}
            {venue && (
              <div className="glass-card rounded-2xl p-5">
                <h3 className="font-semibold text-slate-300 text-sm mb-3">About the Venue</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">{venue.description}</p>
                <Link
                  href={`/venues/${venue.id}`}
                  className="text-sm text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1.5"
                >
                  View Venue Page <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
