"use client";
import { useState, useMemo } from "react";
import { mockEvents, allGenres, allCities } from "@/lib/mock-data";
import { EventCard } from "@/components/events/EventCard";
import { Search, LayoutGrid, List, SlidersHorizontal, X, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const statusOptions = ["All", "LIVE", "UPCOMING", "PAST"] as const;
type Status = (typeof statusOptions)[number];

export default function EventsPage() {
  const [view,           setView]           = useState<"grid" | "list">("grid");
  const [search,         setSearch]         = useState("");
  const [selectedStatus, setSelectedStatus] = useState<Status>("All");
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedCity,   setSelectedCity]   = useState("");
  const [showFilters,    setShowFilters]    = useState(false);

  const filtered = useMemo(() => {
    let list = [...mockEvents];

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.venueName.toLowerCase().includes(q) ||
          e.venueCity.toLowerCase().includes(q) ||
          e.genreTags.some((g) => g.toLowerCase().includes(q)) ||
          e.djs?.some((d) => d.stageName.toLowerCase().includes(q))
      );
    }

    if (selectedStatus !== "All") {
      list = list.filter((e) => e.status === selectedStatus);
    }

    if (selectedGenres.length > 0) {
      list = list.filter((e) => selectedGenres.some((g) => e.genreTags.includes(g)));
    }

    if (selectedCity) {
      list = list.filter((e) => e.venueCity === selectedCity);
    }

    list.sort((a, b) => {
      if (a.status === "LIVE" && b.status !== "LIVE") return -1;
      if (b.status === "LIVE" && a.status !== "LIVE") return 1;
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    });

    return list;
  }, [search, selectedStatus, selectedGenres, selectedCity]);

  const liveCount = mockEvents.filter((e) => e.status === "LIVE").length;
  const hasFilters = search || selectedStatus !== "All" || selectedGenres.length > 0 || selectedCity;

  const clearFilters = () => {
    setSearch("");
    setSelectedStatus("All");
    setSelectedGenres([]);
    setSelectedCity("");
  };

  return (
    <div className="min-h-screen bg-[#050508]">

      {/* ── Page Header ── */}
      <div className="pt-24 pb-10 border-b border-[#1a1a22] bg-[#050508]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Title row */}
          <div className="flex items-center gap-4 mb-2">
            <h1 className="section-title text-white">
              Event <span className="gradient-text">Discovery</span>
            </h1>
            {liveCount > 0 && (
              <span className="live-badge self-end mb-1">
                <span className="live-dot" />
                {liveCount} LIVE
              </span>
            )}
          </div>
          <p className="section-subtitle mb-8">
            {mockEvents.length} events worldwide
          </p>

          {/* ── Controls row ── */}
          <div className="flex flex-col gap-4">

            {/* Row 1: Search + Filter button + View toggle */}
            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative flex-1 min-w-0">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4a4a60]" />
                <input
                  type="text"
                  placeholder="Search events, DJs, venues…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="input-field pl-10 w-full"
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4a4a60] hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Filter toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  "btn-ghost flex items-center gap-2 px-4 py-2.5 flex-shrink-0 whitespace-nowrap",
                  showFilters && "border-acid/40 text-acid"
                )}
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span className="hidden sm:inline">Filter</span>
                {hasFilters && (
                  <span className="w-1.5 h-1.5 rounded-full bg-acid flex-shrink-0" />
                )}
              </button>

              {/* View toggle */}
              <div className="flex flex-shrink-0 border border-[#1a1a22]">
                <button
                  onClick={() => setView("grid")}
                  className={cn(
                    "p-2.5 transition-all",
                    view === "grid"
                      ? "bg-acid text-[#050508]"
                      : "text-[#4a4a60] hover:text-white bg-[#0c0c10]"
                  )}
                  aria-label="Grid view"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setView("list")}
                  className={cn(
                    "p-2.5 transition-all border-l border-[#1a1a22]",
                    view === "list"
                      ? "bg-acid text-[#050508]"
                      : "text-[#4a4a60] hover:text-white bg-[#0c0c10]"
                  )}
                  aria-label="List view"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Row 2: Status filter tabs — properly spaced */}
            <div className="flex flex-row items-center gap-1 border-b border-[#1a1a22]">
              {statusOptions.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedStatus(s)}
                  className={cn(
                    "px-4 py-2.5 text-xs font-bold uppercase tracking-widest border-b-2 transition-all whitespace-nowrap",
                    selectedStatus === s
                      ? "border-acid text-acid"
                      : "border-transparent text-[#4a4a60] hover:text-white hover:border-white/20"
                  )}
                  style={{ letterSpacing: "0.1em" }}
                >
                  {s}
                  {s === "LIVE" && liveCount > 0 && (
                    <span className="ml-1.5 inline-flex items-center justify-center w-4 h-4 text-[0.6rem] bg-pink text-white rounded-full font-bold">
                      {liveCount}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">

        {/* Advanced filter panel */}
        {showFilters && (
          <div className="bg-[#0c0c10] border border-[#1a1a22] p-6 mb-8">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display font-bold text-white text-sm uppercase tracking-widest"
                style={{ fontFamily: "Outfit, sans-serif" }}>
                Advanced Filters
              </h3>
              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="text-xs text-[#4a4a60] hover:text-acid transition-colors flex items-center gap-1"
                >
                  <X className="w-3 h-3" /> Clear all
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Genres */}
              <div>
                <label className="text-[0.65rem] font-mono font-bold uppercase tracking-[0.2em] text-[#4a4a60] mb-3 block">
                  Genres
                </label>
                <div className="flex flex-wrap gap-2">
                  {allGenres.map((g) => (
                    <button
                      key={g}
                      onClick={() =>
                        setSelectedGenres((prev) =>
                          prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]
                        )
                      }
                      className={cn(
                        "genre-badge cursor-pointer transition-all",
                        selectedGenres.includes(g) &&
                          "bg-acid/10 border-acid/50 text-acid"
                      )}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* City */}
              <div>
                <label className="text-[0.65rem] font-mono font-bold uppercase tracking-[0.2em] text-[#4a4a60] mb-3 block">
                  City
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="input-field"
                >
                  <option value="">All Cities</option>
                  {allCities.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs font-mono text-[#4a4a60] tracking-widest uppercase">
            {filtered.length} event{filtered.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* Cards / Empty state */}
        {filtered.length > 0 ? (
          view === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((event) => (
                <EventCard key={event.id} event={event} view="grid" />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filtered.map((event) => (
                <EventCard key={event.id} event={event} view="list" />
              ))}
            </div>
          )
        ) : (
          <div className="text-center py-24">
            <div className="w-16 h-16 border border-[#1a1a22] flex items-center justify-center mx-auto mb-4">
              <Zap className="w-7 h-7 text-[#2a2a38]" />
            </div>
            <h3 className="text-white font-bold mb-2 uppercase tracking-widest text-sm">No events found</h3>
            <p className="text-sm text-[#4a4a60] mb-6">Try adjusting your search or filters</p>
            <button onClick={clearFilters} className="btn-outline-acid text-xs px-6 py-2.5">
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
