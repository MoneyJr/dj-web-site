import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { mockDJs, mockVenues } from "@/lib/mock-data";
import { DJCard } from "@/components/dj/DJCard";
import { TourSchedule } from "@/components/home/TourSchedule";

/* Shared container — used in every section */
const C = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full";

export default function HomePage() {
  const residents = mockDJs.slice(0, 6);
  const liveNow   = mockDJs.find((d) => d.isLive);

  return (
    <div className="min-h-screen bg-[#050508]">

      {/* ════════════════════════════════════════
          HERO
      ════════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#050508]">

        {/* Decorative backgrounds — absolute, never affect layout */}
        <div className="absolute inset-0 line-grid opacity-30 pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] rounded-full bg-[#c8ff00] opacity-[0.025] blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-[#ff2d78] opacity-[0.035] blur-[100px] pointer-events-none" />

        {/* Hero content — strictly inside the shared container */}
        <div className={`${C} relative pt-28 pb-24`}>

          {/* Live pill */}
          {liveNow && (
            <Link
              href={`/djs/${liveNow.slug}`}
              className="inline-flex items-center gap-3 mb-10 group"
            >
              <span className="live-badge">
                <span className="live-dot" />
                LIVE NOW
              </span>
              <span className="text-sm text-slate-400 group-hover:text-white transition-colors font-mono">
                {liveNow.stageName} — performing live
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#4a4a60] group-hover:text-acid group-hover:translate-x-1 transition-all" />
            </Link>
          )}

          {/* Headline */}
          <h1
            className="font-display font-black text-white uppercase mb-6 leading-[0.92]"
            style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: "clamp(3rem, 9vw, 8rem)",
              letterSpacing: "-0.04em",
            }}
          >
            Music<br />
            <span style={{ color: "#c8ff00" }}>Agency</span><br />
            &amp; Artists
          </h1>

          {/* Description */}
          <p className="text-slate-400 text-lg max-w-lg leading-relaxed mb-12 font-light">
            Premium electronic music management. We represent the world's
            most forward-thinking DJs — from underground clubs to global stages.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3">
            <Link
              href="/events"
              className="btn-acid px-8 py-4 text-sm flex items-center gap-2"
            >
              View Tour Dates
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/register"
              className="btn-outline-white px-8 py-4 text-sm flex items-center gap-2"
            >
              Book an Artist
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Stats strip */}
          <div className="flex flex-wrap gap-x-12 gap-y-6 mt-20 pt-10 border-t border-[#1a1a22]">
            {[
              { val: "50+",  label: "Resident Artists" },
              { val: "120+", label: "Yearly Shows"     },
              { val: "30+",  label: "Countries"        },
              { val: "15Y",  label: "Experience"       },
            ].map(({ val, label }) => (
              <div key={label}>
                <p
                  className="font-display font-black text-white text-3xl"
                  style={{ fontFamily: "Outfit, sans-serif", letterSpacing: "-0.03em" }}
                >
                  {val}
                </p>
                <p className="text-xs font-mono text-slate-500 tracking-widest uppercase mt-1">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-25 pointer-events-none">
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#c8ff00]" />
          <span className="text-[0.55rem] font-mono tracking-[0.25em] uppercase" style={{ color: "#c8ff00" }}>
            Scroll
          </span>
        </div>
      </section>

      {/* ════════════════════════════════════════
          GENRE MARQUEE
      ════════════════════════════════════════ */}
      <div className="border-y border-[#1a1a22] py-3.5 overflow-hidden bg-[#08080c]">
        <div className="marquee-track">
          {[
            "TECHNO","MINIMAL","EBM","DARK ELECTRO",
            "DEEP HOUSE","AMBIENT","INDUSTRIAL","PROGRESSIVE",
            "TECHNO","MINIMAL","EBM","DARK ELECTRO",
            "DEEP HOUSE","AMBIENT","INDUSTRIAL","PROGRESSIVE",
          ].map((g, i) => (
            <span key={i} className="flex items-center gap-12 flex-shrink-0">
              <span className="text-xs font-mono font-bold tracking-[0.3em] uppercase text-[#2a2a38]">
                {g}
              </span>
              <span className="text-[#c8ff00] text-xs">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════════════
          RESIDENT ARTISTS
      ════════════════════════════════════════ */}
      <section className="py-24 bg-[#050508]">
        <div className={C}>

          {/* Section header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <p className="section-label mb-3">— Roster</p>
              <h2 className="section-title text-white">
                Resident<br />
                <span style={{ color: "#c8ff00" }}>Artists</span>
              </h2>
            </div>
            <Link
              href="/djs"
              className="btn-outline-white text-xs px-5 py-2.5 flex items-center gap-2 self-start sm:self-auto whitespace-nowrap"
            >
              Full Roster
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Artist grid — clean gap, no background trick */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {residents.map((dj, i) => (
              <DJCard key={dj.id} dj={dj} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          TOUR SCHEDULE
      ════════════════════════════════════════ */}
      <TourSchedule />

      {/* ════════════════════════════════════════
          ABOUT
      ════════════════════════════════════════ */}
      <section className="py-24 bg-[#07070b] border-y border-[#1a1a22]">
        <div className={C}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Left — text */}
            <div>
              <p className="section-label mb-4">— About Us</p>
              <h2 className="section-title text-white mb-6">
                Where Underground<br />
                Meets{" "}
                <span style={{ color: "#c8ff00" }}>Excellence</span>
              </h2>
              <p className="text-slate-400 leading-relaxed mb-4">
                Founded in Berlin, BEATFLOW represents a curated selection of
                electronic music artists who define the contemporary underground
                sound. We handle bookings, production, press, and international
                touring for our roster of 50+ artists.
              </p>
              <p className="text-slate-500 text-sm leading-relaxed mb-10">
                From intimate club nights to festival main stages — we connect
                our artists with the right audiences, at the right moments,
                in the right spaces.
              </p>
              <Link
                href="/register"
                className="btn-acid px-6 py-3.5 text-sm flex items-center gap-2 w-fit"
              >
                Work With Us
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Right — services grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: "01", title: "Artist Management",  desc: "Full career management from branding to bookings" },
                { num: "02", title: "Tour Production",    desc: "End-to-end logistics across 30+ countries" },
                { num: "03", title: "Press & Promotion",  desc: "Targeted PR campaigns and media placements" },
                { num: "04", title: "Label Services",     desc: "Release strategy, distribution and sync licensing" },
              ].map(({ num, title, desc }) => (
                <div
                  key={num}
                  className="p-6 bg-[#0c0c10] border border-[#1a1a22] hover:border-[#2a2a38] transition-colors"
                >
                  <p className="number-badge mb-4">{num}</p>
                  <h4
                    className="font-display font-black text-white text-sm uppercase mb-2"
                    style={{ fontFamily: "Outfit, sans-serif", letterSpacing: "-0.01em" }}
                  >
                    {title}
                  </h4>
                  <p className="text-xs text-[#4a4a60] leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          PARTNER VENUES
      ════════════════════════════════════════ */}
      <section className="py-24 bg-[#050508]">
        <div className={C}>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <p className="section-label mb-3">— Partners</p>
              <h2 className="section-title text-white">
                Partner<br />
                <span style={{ color: "#c8ff00" }}>Venues</span>
              </h2>
            </div>
            <Link
              href="/venues"
              className="btn-outline-white text-xs px-5 py-2.5 flex items-center gap-2 self-start sm:self-auto whitespace-nowrap"
            >
              All Venues
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Venue cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {mockVenues.slice(0, 4).map((venue, i) => {
              const GRADS = [
                "from-[#120820] to-[#050508]",
                "from-[#041a14] to-[#050508]",
                "from-[#1a0610] to-[#050508]",
                "from-[#14100a] to-[#050508]",
              ];
              return (
                <Link key={venue.id} href={`/venues/${venue.id}`} className="group block">
                  <div className="relative h-52 overflow-hidden bg-[#0c0c10] border border-[#1a1a22] group-hover:border-[#c8ff00]/40 transition-all duration-300">
                    {/* Gradient bg */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${GRADS[i]}`}
                    />
                    {/* Grid pattern */}
                    <div className="absolute inset-0 line-grid opacity-20" />
                    {/* Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#050508] to-transparent">
                      <h3
                        className="font-display font-black text-white text-sm uppercase group-hover:text-[#c8ff00] transition-colors truncate"
                        style={{ fontFamily: "Outfit, sans-serif", letterSpacing: "-0.01em" }}
                      >
                        {venue.name}
                      </h3>
                      <div className="flex items-center gap-1 text-xs text-[#4a4a60] mt-0.5">
                        <MapPin className="w-2.5 h-2.5" />
                        {venue.city}
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          CTA BANNER
      ════════════════════════════════════════ */}
      <section className="py-20 bg-[#c8ff00]">
        <div className={C}>
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">

            {/* Heading */}
            <h2
              className="font-display font-black text-[#050508] uppercase max-w-lg"
              style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "clamp(2rem, 4.5vw, 3.75rem)",
                letterSpacing: "-0.04em",
                lineHeight: 0.95,
              }}
            >
              Ready to<br />
              Book an Artist?
            </h2>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#050508] text-white font-display font-black text-xs uppercase tracking-widest hover:bg-[#111116] transition-colors whitespace-nowrap"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                Send Booking Inquiry
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/events"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-[#050508] border-2 border-[#050508]/25 font-display font-black text-xs uppercase tracking-widest hover:bg-[#050508]/08 transition-colors whitespace-nowrap"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                View Upcoming Shows
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
