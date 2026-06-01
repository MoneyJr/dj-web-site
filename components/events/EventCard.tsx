"use client";
import Link from "next/link";
import { Calendar, MapPin, Clock, Ticket, Zap } from "lucide-react";
import { formatShortDate, getDaysUntil, cn } from "@/lib/utils";
import { useAppStore } from "@/lib/store";
import { Heart } from "lucide-react";

interface EventCardProps {
  event: {
    id: string;
    title: string;
    date: string;
    startTime: string;
    endTime: string;
    venueName: string;
    venueCity: string;
    genreTags: string[];
    image?: string;
    price?: number;
    status: string;
    djs?: { stageName: string }[];
  };
  view?: "grid" | "list";
}

const statusConfig = {
  LIVE: { label: "LIVE NOW", className: "live-badge" },
  UPCOMING: { label: "UPCOMING", className: "genre-badge cyan" },
  PAST: { label: "PAST", className: "genre-badge text-slate-600 border-white/08 bg-transparent" },
  CANCELLED: { label: "CANCELLED", className: "genre-badge text-red-500 border-red-500/20 bg-red-500/08" },
};

const cardGradients = [
  "from-purple-900/40 to-cyan-900/20",
  "from-cyan-900/40 to-emerald-900/20",
  "from-pink-900/40 to-purple-900/20",
  "from-amber-900/30 to-pink-900/20",
  "from-emerald-900/30 to-cyan-900/20",
  "from-violet-900/40 to-pink-900/20",
];

export function EventCard({ event, view = "grid" }: EventCardProps) {
  const { savedEvents, toggleSaveEvent } = useAppStore();
  const isSaved = savedEvents.includes(event.id);
  const daysUntil = getDaysUntil(event.date);
  const status = statusConfig[event.status as keyof typeof statusConfig] || statusConfig.UPCOMING;
  const gradIdx = event.id.charCodeAt(event.id.length - 1) % cardGradients.length;

  if (view === "list") {
    return (
      <Link href={`/events/${event.id}`}>
        <div className="event-card flex items-start sm:items-center gap-3 sm:gap-4 p-3 sm:p-4 hover:cursor-pointer">
          {/* Date block */}
          <div className="flex-shrink-0 w-12 sm:w-16 text-center pt-0.5">
            <div className="text-xl sm:text-2xl font-black text-purple-400" style={{ fontFamily: "Outfit, sans-serif" }}>
              {new Date(event.date).getDate()}
            </div>
            <div className="text-xs text-slate-500 uppercase tracking-wide">
              {new Date(event.date).toLocaleString("default", { month: "short" })}
            </div>
          </div>

          {/* Divider */}
          <div className="w-px self-stretch bg-white/06 flex-shrink-0" />

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start sm:items-center gap-2 mb-1 flex-wrap">
              <h3 className="font-bold text-slate-200 truncate text-sm sm:text-base">{event.title}</h3>
              <span className={`${status.className} flex-shrink-0`}>{status.label}</span>
            </div>
            <div className="flex flex-col xs:flex-row xs:items-center xs:gap-3 gap-0.5 text-xs text-slate-500">
              <span className="flex items-center gap-1 truncate"><MapPin className="w-3 h-3 flex-shrink-0" />{event.venueName}, {event.venueCity}</span>
              <span className="hidden xs:flex items-center gap-1"><Clock className="w-3 h-3" />{event.startTime} – {event.endTime}</span>
            </div>
          </div>

          {/* Genres — only md+ */}
          <div className="hidden md:flex gap-1.5 flex-shrink-0">
            {event.genreTags.slice(0, 2).map((g) => (
              <span key={g} className="genre-badge">{g}</span>
            ))}
          </div>

          {/* Price + Save */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {event.price != null && (
              <span className="text-sm font-semibold text-slate-300 hidden sm:inline">${event.price}</span>
            )}
            <button
              onClick={(e) => { e.preventDefault(); toggleSaveEvent(event.id); }}
              className={cn(
                "p-1.5 rounded-lg transition-all",
                isSaved ? "text-pink-400 bg-pink-500/10" : "text-slate-600 hover:text-pink-400 hover:bg-pink-500/10"
              )}
            >
              <Heart className={cn("w-4 h-4", isSaved && "fill-current")} />
            </button>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/events/${event.id}`}>
      <div className="event-card group">
        {/* Image / gradient header */}
        <div className={cn("relative h-36 sm:h-44 bg-gradient-to-br", cardGradients[gradIdx])}>
          <div className="absolute inset-0 dot-grid opacity-30" />

          {/* Status badge */}
          <div className="absolute top-3 left-3">
            {event.status === "LIVE" ? (
              <span className="live-badge">
                <span className="live-dot" />
                LIVE NOW
              </span>
            ) : (
              <span className={status.className}>{status.label}</span>
            )}
          </div>

          {/* Save button */}
          <button
            onClick={(e) => { e.preventDefault(); toggleSaveEvent(event.id); }}
            className={cn(
              "absolute top-3 right-3 p-2 rounded-xl glass transition-all",
              isSaved ? "text-pink-400" : "text-slate-500 hover:text-pink-400"
            )}
          >
            <Heart className={cn("w-4 h-4", isSaved && "fill-current")} />
          </button>

          {/* Countdown */}
          {event.status === "UPCOMING" && daysUntil <= 14 && (
            <div className="absolute bottom-3 right-3 glass rounded-lg px-2.5 py-1 text-xs font-mono text-cyan-400">
              {daysUntil === 0 ? "TODAY" : `${daysUntil}d away`}
            </div>
          )}

          {/* Title overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3
              className="font-black text-white text-lg leading-tight group-hover:text-purple-200 transition-colors"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              {event.title}
            </h3>
          </div>
        </div>

        {/* Card body */}
        <div className="p-4">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
            <Calendar className="w-3 h-3" />
            <span>{formatShortDate(event.date)}</span>
            <span>·</span>
            <Clock className="w-3 h-3" />
            <span>{event.startTime}</span>
          </div>

          <div className="flex items-center gap-1.5 mb-3 text-xs text-slate-400">
            <MapPin className="w-3 h-3 text-slate-600" />
            <span className="truncate">{event.venueName}, {event.venueCity}</span>
          </div>

          {/* DJ lineup */}
          {event.djs && event.djs.length > 0 && (
            <div className="flex items-center gap-1.5 mb-3 text-xs text-slate-500">
              <Zap className="w-3 h-3 text-purple-500" />
              <span className="truncate">{event.djs.map((d) => d.stageName).join(" · ")}</span>
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between mt-2">
            <div className="flex gap-1.5 flex-wrap">
              {event.genreTags.slice(0, 2).map((g) => (
                <span key={g} className="genre-badge">{g}</span>
              ))}
            </div>
            {event.price != null && (
              <div className="flex items-center gap-1 text-sm font-bold text-slate-300">
                <Ticket className="w-3.5 h-3.5 text-purple-400" />
                ${event.price}
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
