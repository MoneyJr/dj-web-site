"use client";
import { use } from "react";
import { mockVenues, mockEvents } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, Users, Globe, ArrowLeft, ExternalLink, Calendar } from "lucide-react";
import { EventCard } from "@/components/events/EventCard";

const gradients = [
  "from-purple-900/60 to-cyan-900/40",
  "from-cyan-900/60 to-emerald-900/40",
  "from-pink-900/60 to-purple-900/40",
  "from-amber-900/50 to-pink-900/40",
];

export default function VenueDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const venue = mockVenues.find((v) => v.id === id);
  if (!venue) return notFound();

  const venueIdx = mockVenues.indexOf(venue);
  const venueEvents = mockEvents.filter((e) => e.venueId === venue.id);

  return (
    <div className="min-h-screen">
      {/* Back */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Link href="/venues" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-purple-400 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Venues
        </Link>
      </div>

      {/* Banner */}
      <div className={`relative h-72 mt-4 mx-4 sm:mx-6 lg:mx-8 rounded-3xl overflow-hidden bg-gradient-to-br ${gradients[venueIdx % gradients.length]}`}>
        <div className="absolute inset-0 line-grid opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/40 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <h1
            className="text-4xl sm:text-5xl font-black text-white leading-tight"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            {venue.name}
          </h1>
          <div className="flex items-center gap-1.5 text-slate-400 mt-2">
            <MapPin className="w-4 h-4" />
            <span>{venue.address}, {venue.city}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="glass-card rounded-2xl p-6">
              <h2 className="font-semibold text-slate-200 mb-3">About</h2>
              <p className="text-slate-400 leading-relaxed">{venue.description}</p>
            </div>

            {/* Map */}
            <div>
              <h2 className="font-semibold text-slate-200 mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-purple-400" />
                Location
              </h2>
              <div className="rounded-2xl overflow-hidden border border-white/06" style={{ height: 320 }}>
                <iframe
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(venue.address + ", " + venue.city)}&output=embed&z=15`}
                  style={{ filter: "invert(90%) hue-rotate(180deg)" }}
                  title={`${venue.name} location`}
                />
              </div>
              <div className="flex items-center justify-between mt-3">
                <span className="text-sm text-slate-500 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {venue.address}, {venue.city}
                </span>
                <a
                  href={`https://maps.google.com?q=${encodeURIComponent(venue.address + ", " + venue.city)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1.5 transition-colors"
                >
                  Get Directions <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Events at this venue */}
            <div>
              <h2 className="font-semibold text-slate-200 mb-5 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-purple-400" />
                Events at {venue.name}
              </h2>
              {venueEvents.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {venueEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 glass rounded-2xl border border-white/05">
                  <p className="text-slate-600 text-sm">No upcoming events at this venue</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h3 className="font-semibold text-slate-200">Venue Details</h3>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/20 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-purple-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-600 uppercase tracking-wider">Address</p>
                  <p className="text-sm text-slate-200">{venue.address}</p>
                  <p className="text-sm text-slate-400">{venue.city}, {venue.country}</p>
                </div>
              </div>

              {venue.capacity && (
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/15 flex items-center justify-center">
                    <Users className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 uppercase tracking-wider">Capacity</p>
                    <p className="text-sm text-slate-200">{venue.capacity.toLocaleString()} people</p>
                  </div>
                </div>
              )}

              {venue.website && (
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/15 flex items-center justify-center">
                    <Globe className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 uppercase tracking-wider">Website</p>
                    <a
                      href={venue.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      Visit website ↗
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-pink-500/10 border border-pink-500/15 flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-pink-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-600 uppercase tracking-wider">Events</p>
                  <p className="text-sm text-slate-200">{venueEvents.length} scheduled</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
