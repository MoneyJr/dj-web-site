"use client";
import { useRouter } from "next/navigation";
import { Link2, AtSign, ExternalLink, Users } from "lucide-react";
import { formatFollowers } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface DJCardProps {
  dj: {
    id:             string;
    stageName:      string;
    slug:           string;
    genres:         string[];
    location?:      string;
    followerCount:  number;
    isLive:         boolean;
    instagram?:     string;
    twitter?:       string;
    soundcloudUrl?: string;
    spotifyUrl?:    string;
  };
  index?:     number;
  className?: string;
}

/* Per-card gradient header backgrounds */
const BG_GRADIENTS = [
  "from-[#0f0820] via-[#1a0e35] to-[#050508]",
  "from-[#041a12] via-[#0a2018] to-[#050508]",
  "from-[#1a0610] via-[#280d1a] to-[#050508]",
  "from-[#12100a] via-[#201c0e] to-[#050508]",
  "from-[#060f1a] via-[#0d1828] to-[#050508]",
  "from-[#180420] via-[#2a0830] to-[#050508]",
];

/* Per-card accent square colour */
const ACCENT_COLORS = [
  "bg-violet-500",
  "bg-emerald-400",
  "bg-pink-500",
  "bg-amber-400",
  "bg-cyan-400",
  "bg-purple-500",
];

export function DJCard({ dj, index = 0, className }: DJCardProps) {
  const router   = useRouter();
  const bgIdx    = index % BG_GRADIENTS.length;
  const accent   = ACCENT_COLORS[bgIdx];
  const initial  = dj.stageName[0].toUpperCase();
  const cardHref = `/djs/${dj.slug}`;

  /* Navigate to DJ profile — only when the click is NOT on a social button */
  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("[data-social]")) return; // block navigation for social btns
    router.push(cardHref);
  };

  /* Open social URL in new tab from a button element (no nested <a>) */
  const openSocial = (e: React.MouseEvent, url: string) => {
    e.stopPropagation();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      role="link"
      tabIndex={0}
      aria-label={`View ${dj.stageName} profile`}
      onClick={handleCardClick}
      onKeyDown={(e) => e.key === "Enter" && router.push(cardHref)}
      className={cn("dj-card group cursor-pointer", className)}
      style={{ outline: "none" }}
    >
      {/* ── Visual header ── */}
      <div
        className={cn(
          "relative h-52 bg-gradient-to-br overflow-hidden",
          BG_GRADIENTS[bgIdx]
        )}
      >
        {/* Grid pattern */}
        <div className="absolute inset-0 line-grid opacity-25" />

        {/* Giant background initial */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          aria-hidden
        >
          <span
            className="font-display font-black leading-none text-white"
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: "8rem",
              opacity: 0.05,
            }}
          >
            {initial}
          </span>
        </div>

        {/* Bottom row — avatar square + follower count */}
        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between px-5 pb-5">
          <div className="relative">
            {/* Coloured avatar square */}
            <div
              className={cn(
                "w-14 h-14 flex items-center justify-center font-display font-black text-2xl text-black",
                accent
              )}
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              {initial}
            </div>
            {/* LIVE badge */}
            {dj.isLive && (
              <div className="absolute -top-1 -right-1">
                <span className="live-badge" style={{ fontSize: "0.55rem", padding: "0.2rem 0.4rem" }}>
                  <span className="live-dot" />
                  LIVE
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Users className="w-3 h-3" />
            <span className="font-mono">{formatFollowers(dj.followerCount)}</span>
          </div>
        </div>

        {/* Hover overlay */}
        <div className="dj-card-overlay" />

        {/* Social buttons — <button> not <a>, so no nested anchor */}
        <div className="dj-card-socials" data-social>
          {dj.instagram && (
            <button
              data-social
              type="button"
              title="Instagram"
              onClick={(e) =>
                openSocial(e, `https://instagram.com/${dj.instagram!.replace("@", "")}`)
              }
              className="w-8 h-8 bg-[#111116] border border-[#1a1a22] flex items-center justify-center text-slate-400 hover:text-acid hover:border-acid/30 transition-all"
            >
              <AtSign className="w-3.5 h-3.5" />
            </button>
          )}
          {dj.twitter && (
            <button
              data-social
              type="button"
              title="X / Twitter"
              onClick={(e) =>
                openSocial(e, `https://twitter.com/${dj.twitter!.replace("@", "")}`)
              }
              className="w-8 h-8 bg-[#111116] border border-[#1a1a22] flex items-center justify-center text-slate-400 hover:text-acid hover:border-acid/30 transition-all"
            >
              <Link2 className="w-3.5 h-3.5" />
            </button>
          )}
          {dj.soundcloudUrl && (
            <button
              data-social
              type="button"
              title="SoundCloud"
              onClick={(e) => openSocial(e, dj.soundcloudUrl!)}
              className="w-8 h-8 bg-[#111116] border border-[#1a1a22] flex items-center justify-center text-slate-400 hover:text-acid hover:border-acid/30 transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* ── Info footer ── */}
      <div className="p-5 border-t border-[#1a1a22]">
        <h3
          className="font-display font-black text-white group-hover:text-acid transition-colors text-base uppercase truncate mb-1.5"
          style={{ fontFamily: "Outfit, sans-serif", letterSpacing: "-0.02em" }}
        >
          {dj.stageName}
        </h3>

        {dj.location && (
          <p className="text-xs text-[#4a4a60] font-mono mb-3 truncate">{dj.location}</p>
        )}

        <div className="flex flex-wrap gap-1.5">
          {dj.genres.slice(0, 2).map((g) => (
            <span key={g} className="genre-tag">{g}</span>
          ))}
          {dj.genres.length > 2 && (
            <span className="genre-tag" style={{ color: "#2a2a38" }}>
              +{dj.genres.length - 2}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
