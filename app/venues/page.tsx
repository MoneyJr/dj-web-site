import { mockVenues } from "@/lib/mock-data";
import Link from "next/link";
import { MapPin, Users, Globe } from "lucide-react";

const gradients = [
  "from-purple-900/60 to-cyan-900/40",
  "from-cyan-900/60 to-emerald-900/40",
  "from-pink-900/60 to-purple-900/40",
  "from-amber-900/50 to-pink-900/40",
];

export default function VenuesPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="relative py-16 px-4 sm:px-6 lg:px-8 border-b border-white/05 overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="max-w-7xl mx-auto relative">
          <h1 className="section-title text-white mb-2">
            Venue <span className="gradient-text">Directory</span>
          </h1>
          <p className="section-subtitle">{mockVenues.length} legendary spaces</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {mockVenues.map((venue, i) => (
            <Link key={venue.id} href={`/venues/${venue.id}`}>
              <div className="glass-card rounded-2xl overflow-hidden cursor-pointer group">
                {/* Visual header */}
                <div className={`h-52 bg-gradient-to-br ${gradients[i % gradients.length]} relative`}>
                  <div className="absolute inset-0 line-grid opacity-25" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#13131e] to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h2
                      className="text-2xl font-black text-white group-hover:text-purple-200 transition-colors"
                      style={{ fontFamily: "Outfit, sans-serif" }}
                    >
                      {venue.name}
                    </h2>
                    <div className="flex items-center gap-1.5 text-sm text-slate-400 mt-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{venue.city}, {venue.country}</span>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5">
                  <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 mb-4">
                    {venue.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-xs text-slate-600">
                      {venue.capacity && (
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          Cap. {venue.capacity.toLocaleString()}
                        </span>
                      )}
                      {venue.website && (
                        <span className="flex items-center gap-1">
                          <Globe className="w-3 h-3" />
                          Website
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-purple-400 font-medium group-hover:text-purple-300">
                      View venue →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
