"use client";
import { use } from "react";
import { notFound } from "next/navigation";
import { mockDJs, mockEvents } from "@/lib/mock-data";
import { formatFollowers, formatDuration } from "@/lib/utils";
import { useAppStore } from "@/lib/store";
import { useState } from "react";
import Link from "next/link";
import {
  Users,
  Heart,
  Play,
  Pause,
  ExternalLink,
  Link2,
  Globe,
  Music,
  MapPin,
  Calendar,
  Radio,
  Share2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { EventCard } from "@/components/events/EventCard";

export default function DJProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const dj = mockDJs.find((d) => d.slug === slug);
  if (!dj) return notFound();

  const djEvents = mockEvents.filter((e) =>
    e.djs?.some((d) => d.djId === dj.id)
  );

  return <DJProfileClient dj={dj} events={djEvents} />;
}

function DJProfileClient({ dj, events }: { dj: typeof mockDJs[0]; events: typeof mockEvents }) {
  const { followedDJs, toggleFollowDJ, setAudioPlaying, audioPlaying } = useAppStore();
  const isFollowed = followedDJs.includes(dj.id);
  const [playingTrack, setPlayingTrack] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"tracks" | "events" | "about">("tracks");

  const avatarColors = [
    "from-purple-600 to-cyan-500",
    "from-cyan-500 to-emerald-400",
    "from-pink-500 to-purple-600",
    "from-amber-500 to-pink-500",
    "from-emerald-400 to-cyan-500",
    "from-violet-600 to-pink-500",
  ];
  const colorIdx = dj.id.charCodeAt(dj.id.length - 1) % avatarColors.length;

  const handlePlay = (trackId: string) => {
    if (playingTrack === trackId) {
      setPlayingTrack(null);
    } else {
      setPlayingTrack(trackId);
      setAudioPlaying(trackId);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Banner */}
      <div className="relative h-72 overflow-hidden">
        <div className={cn("absolute inset-0 bg-gradient-to-br opacity-60", avatarColors[colorIdx])} />
        <div className="absolute inset-0 line-grid opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-transparent" />

        {/* Glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-96 h-96 rounded-full bg-purple-600/20 blur-[100px]" />
        </div>
      </div>

      {/* Profile section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-20 mb-8 flex flex-col sm:flex-row items-start sm:items-end gap-6">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div
              className={cn(
                "w-32 h-32 rounded-3xl bg-gradient-to-br flex items-center justify-center text-5xl font-black text-white shadow-2xl border-4 border-[#050507]",
                avatarColors[colorIdx]
              )}
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              {dj.stageName[0]}
            </div>
            {dj.isLive && (
              <div className="absolute -top-2 -right-2">
                <span className="live-badge text-[0.65rem] px-2 py-1">
                  <span className="live-dot" />
                  LIVE
                </span>
              </div>
            )}
          </div>

          {/* Name + actions */}
          <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1
                className="text-3xl sm:text-4xl font-black text-white leading-tight"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                {dj.stageName}
              </h1>
              <div className="flex flex-wrap items-center gap-3 mt-2">
                {dj.location && (
                  <span className="flex items-center gap-1 text-sm text-slate-500">
                    <MapPin className="w-3.5 h-3.5" />
                    {dj.location}
                  </span>
                )}
                <span className="flex items-center gap-1 text-sm text-slate-500">
                  <Users className="w-3.5 h-3.5" />
                  {formatFollowers(dj.followerCount)} followers
                </span>
              </div>
              {/* Genres */}
              <div className="flex flex-wrap gap-2 mt-3">
                {dj.genres.map((g) => (
                  <span key={g} className="genre-badge">{g}</span>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => toggleFollowDJ(dj.id)}
                className={cn(
                  "flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all",
                  isFollowed
                    ? "bg-pink-500/15 border border-pink-500/30 text-pink-400 hover:bg-pink-500/25"
                    : "btn-primary"
                )}
              >
                <Heart className={cn("w-4 h-4", isFollowed && "fill-current")} />
                {isFollowed ? "Following" : "Follow"}
              </button>
              <button className="btn-ghost p-2.5" title="Share">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Social links */}
        <div className="flex items-center gap-3 mb-8">
          {dj.soundcloudUrl && (
            <a href={dj.soundcloudUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 glass px-4 py-2 rounded-xl text-sm text-slate-400 hover:text-orange-400 hover:border-orange-400/20 transition-all border border-white/05">
              <Radio className="w-3.5 h-3.5" />
              SoundCloud
            </a>
          )}
          {dj.spotifyUrl && (
            <a href={dj.spotifyUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 glass px-4 py-2 rounded-xl text-sm text-slate-400 hover:text-green-400 hover:border-green-400/20 transition-all border border-white/05">
              <Music className="w-3.5 h-3.5" />
              Spotify
            </a>
          )}
          {dj.instagram && (
            <a href="#" className="glass p-2.5 rounded-xl text-slate-500 hover:text-pink-400 hover:border-pink-400/20 transition-all border border-white/05">
              <Link2 className="w-4 h-4" />
            </a>
          )}
          {dj.twitter && (
            <a href="#" className="glass p-2.5 rounded-xl text-slate-500 hover:text-sky-400 hover:border-sky-400/20 transition-all border border-white/05">
              <Globe className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 border-b border-white/06">
          {(["tracks", "events", "about"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-5 py-3 text-sm font-semibold capitalize transition-all border-b-2 -mb-px",
                activeTab === tab
                  ? "border-purple-500 text-purple-400"
                  : "border-transparent text-slate-500 hover:text-slate-300"
              )}
            >
              {tab}
              {tab === "events" && events.length > 0 && (
                <span className="ml-2 px-1.5 py-0.5 rounded-full text-xs bg-purple-500/15 text-purple-400">
                  {events.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === "tracks" && (
          <div className="space-y-2 pb-32">
            {dj.tracks.map((track, i) => (
              <div
                key={track.id}
                className="timetable-slot group cursor-pointer"
                onClick={() => handlePlay(track.id)}
              >
                <div className="w-8 text-center text-sm text-slate-600 group-hover:hidden">
                  {i + 1}
                </div>
                <button className="w-8 h-8 rounded-lg bg-purple-500/15 flex items-center justify-center text-purple-400 hidden group-hover:flex flex-shrink-0">
                  {playingTrack === track.id ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5 ml-0.5" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <p className={cn("font-medium text-sm", playingTrack === track.id ? "text-purple-400" : "text-slate-200")}>
                    {track.title}
                  </p>
                  <p className="text-xs text-slate-600">{track.plays.toLocaleString()} plays</p>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-600 font-mono">
                  <span>{formatDuration(track.duration)}</span>
                </div>
              </div>
            ))}
            {dj.tracks.length === 0 && (
              <p className="text-slate-600 text-center py-12">No tracks uploaded yet.</p>
            )}
          </div>
        )}

        {activeTab === "events" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-32">
            {events.length > 0 ? (
              events.map((event) => <EventCard key={event.id} event={event} />)
            ) : (
              <p className="text-slate-600 col-span-full text-center py-12">No upcoming events.</p>
            )}
          </div>
        )}

        {activeTab === "about" && (
          <div className="max-w-2xl pb-32">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="font-semibold text-slate-200 mb-4 flex items-center gap-2">
                <Music className="w-4 h-4 text-purple-400" />
                Biography
              </h3>
              <p className="text-slate-400 leading-relaxed">{dj.bio}</p>

              <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/05">
                <div>
                  <p className="text-xs text-slate-600 uppercase tracking-wider mb-1">Genres</p>
                  <div className="flex flex-wrap gap-1.5">
                    {dj.genres.map((g) => <span key={g} className="genre-badge">{g}</span>)}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-600 uppercase tracking-wider mb-1">Based in</p>
                  <p className="text-slate-300 text-sm">{dj.location || "Global"}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
