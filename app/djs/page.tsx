"use client";
import { useState, useMemo } from "react";
import { Search, Filter, SlidersHorizontal, X } from "lucide-react";
import { mockDJs, allGenres, allCities } from "@/lib/mock-data";
import { DJCard } from "@/components/dj/DJCard";
import { cn } from "@/lib/utils";

export default function DJsPage() {
  const [search, setSearch] = useState("");
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [sortBy, setSortBy] = useState<"followers" | "name">("followers");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = [...mockDJs];

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (dj) =>
          dj.stageName.toLowerCase().includes(q) ||
          dj.genres.some((g) => g.toLowerCase().includes(q)) ||
          (dj.location || "").toLowerCase().includes(q)
      );
    }

    if (selectedGenres.length > 0) {
      list = list.filter((dj) =>
        selectedGenres.some((g) => dj.genres.includes(g))
      );
    }

    if (selectedCity) {
      list = list.filter((dj) => (dj.location || "").includes(selectedCity));
    }

    list.sort((a, b) =>
      sortBy === "followers"
        ? b.followerCount - a.followerCount
        : a.stageName.localeCompare(b.stageName)
    );

    return list;
  }, [search, selectedGenres, selectedCity, sortBy]);

  const toggleGenre = (genre: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedGenres([]);
    setSelectedCity("");
  };

  const hasFilters = search || selectedGenres.length > 0 || selectedCity;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="relative py-10 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-white/05 overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="absolute top-0 left-1/3 w-64 h-64 bg-purple-600/08 blur-[80px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto relative">
          <h1 className="section-title text-white mb-2">
            DJ <span className="gradient-text">Directory</span>
          </h1>
          <p className="section-subtitle mb-8">
            {mockDJs.length} artists and counting
          </p>

          {/* Search bar */}
          <div className="flex gap-2 sm:gap-3 max-w-2xl">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search DJs, genres, locations…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field pl-10"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                "btn-ghost flex items-center gap-2 px-3 sm:px-4 flex-shrink-0",
                showFilters && "border-purple-500/40 text-purple-400 bg-purple-500/08"
              )}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filters</span>
              {hasFilters && (
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter panel */}
        {showFilters && (
          <div className="glass-card rounded-2xl p-6 mb-8 animate-fade-in">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold text-slate-200 flex items-center gap-2">
                <Filter className="w-4 h-4 text-purple-400" />
                Filters
              </h3>
              {hasFilters && (
                <button onClick={clearFilters} className="text-xs text-slate-500 hover:text-purple-400 transition-colors flex items-center gap-1">
                  <X className="w-3 h-3" /> Clear all
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Genres */}
              <div>
                <label className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3 block">
                  Genres
                </label>
                <div className="flex flex-wrap gap-2">
                  {allGenres.map((genre) => (
                    <button
                      key={genre}
                      onClick={() => toggleGenre(genre)}
                      className={cn(
                        "genre-badge cursor-pointer transition-all",
                        selectedGenres.includes(genre)
                          ? "bg-purple-500/25 border-purple-500/50 text-purple-300"
                          : ""
                      )}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              {/* City + Sort */}
              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3 block">
                    City / Location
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
                <div>
                  <label className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3 block">
                    Sort By
                  </label>
                  <div className="flex gap-2">
                    {(["followers", "name"] as const).map((s) => (
                      <button
                        key={s}
                        onClick={() => setSortBy(s)}
                        className={cn(
                          "flex-1 py-2 rounded-lg text-sm border transition-all capitalize",
                          sortBy === s
                            ? "border-purple-500/50 bg-purple-500/15 text-purple-300"
                            : "border-white/08 text-slate-500 hover:text-slate-300 hover:border-white/15"
                        )}
                      >
                        {s === "followers" ? "Popularity" : "A–Z"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-slate-500">
            {filtered.length} DJ{filtered.length !== 1 ? "s" : ""} found
          </p>
          {/* Live DJs highlight */}
          {filtered.some((d) => d.isLive) && (
            <span className="live-badge">
              <span className="live-dot" />
              {filtered.filter((d) => d.isLive).length} Live Now
            </span>
          )}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filtered.map((dj) => (
              <DJCard key={dj.id} dj={dj} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <div className="w-16 h-16 rounded-2xl bg-white/03 border border-white/06 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-slate-700" />
            </div>
            <h3 className="text-slate-400 font-semibold mb-2">No DJs found</h3>
            <p className="text-sm text-slate-600">Try adjusting your filters or search terms</p>
            <button onClick={clearFilters} className="btn-outline mt-6 text-sm px-5 py-2">
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
