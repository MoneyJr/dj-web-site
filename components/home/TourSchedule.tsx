"use client";
import { useState } from "react";
import { X, ArrowUpRight, Check, MapPin, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

/* ── Tour data ── */
export interface TourDate {
  id:     string;
  date:   string;       // e.g. "2026-07-12"
  day:    string;       // e.g. "SAT"
  city:   string;
  venue:  string;
  country:string;
  artist: string;
  status: "available" | "few_left" | "sold_out";
}

const TOUR_DATES: TourDate[] = [
  { id:"t1",  date:"JUL 12", day:"SAT", city:"Berlin",        venue:"Berghain",             country:"Germany",     artist:"NEON PULSE",     status:"available" },
  { id:"t2",  date:"JUL 19", day:"SAT", city:"Amsterdam",     venue:"Shelter",              country:"Netherlands", artist:"AURORA WAVE",    status:"few_left"  },
  { id:"t3",  date:"AUG 02", day:"SAT", city:"London",        venue:"Fabric",               country:"UK",          artist:"STELLAR DRIFT",  status:"available" },
  { id:"t4",  date:"AUG 09", day:"SAT", city:"Paris",         venue:"Rex Club",             country:"France",      artist:"NEON PULSE",     status:"sold_out"  },
  { id:"t5",  date:"AUG 23", day:"SAT", city:"Detroit",       venue:"Movement Festival",    country:"USA",         artist:"CIRCUIT BREAKER",status:"available" },
  { id:"t6",  date:"SEP 06", day:"SAT", city:"Barcelona",     venue:"Nitsa Club",           country:"Spain",       artist:"AURORA WAVE",    status:"few_left"  },
  { id:"t7",  date:"SEP 20", day:"SAT", city:"Tokyo",         venue:"WOMB",                 country:"Japan",       artist:"STELLAR DRIFT",  status:"available" },
  { id:"t8",  date:"OCT 04", day:"SAT", city:"New York",      venue:"Avant Gardner",        country:"USA",         artist:"CIRCUIT BREAKER",status:"available" },
  { id:"t9",  date:"OCT 18", day:"SAT", city:"Melbourne",     venue:"Revolver Upstairs",    country:"Australia",   artist:"NEON PULSE",     status:"few_left"  },
  { id:"t10", date:"NOV 01", day:"SAT", city:"Warsaw",        venue:"Smolna",               country:"Poland",      artist:"AURORA WAVE",    status:"available" },
];

/* ── Ticket tiers ── */
interface Tier {
  id:    string;
  name:  string;
  price: string;
  perks: string[];
}

const TIERS: Tier[] = [
  { id:"ga",  name:"GENERAL",  price:"€18",  perks:["Entry from 23:00", "Standing area access", "Cloakroom included"] },
  { id:"adv", name:"ADVANCE",  price:"€25",  perks:["Early entry from 22:00", "Reserved rail zone", "1 welcome drink"] },
  { id:"vip", name:"VIP",      price:"€75",  perks:["Entry from 21:00", "VIP lounge & bar", "Artist meet & greet", "Merch pack included"] },
];

const STATUS_MAP = {
  available: { label: "Available",  cls: "text-acid border-acid/30 bg-acid/05"  },
  few_left:  { label: "Few Left",   cls: "text-pink border-pink/30 bg-pink/05"  },
  sold_out:  { label: "Sold Out",   cls: "text-slate-600 border-white/10 bg-transparent opacity-60" },
};

/* ═══════════════════════════════
   TICKET MODAL
═══════════════════════════════ */
function TicketModal({ show, onClose }: { show: TourDate; onClose: () => void }) {
  const [selectedTier, setSelectedTier] = useState<string>("ga");
  const [qty,          setQty]          = useState(1);
  const [purchased,    setPurchased]    = useState(false);
  const tier = TIERS.find(t => t.id === selectedTier)!;

  const handlePurchase = () => {
    setPurchased(true);
    setTimeout(() => { setPurchased(false); setQty(1); onClose(); }, 2200);
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">

        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-[#1a1a22]">
          <div>
            <p className="section-label mb-1">Ticket Booking</p>
            <h2 className="text-white font-display font-black text-xl uppercase tracking-tight" style={{ fontFamily:"Outfit,sans-serif" }}>
              {show.artist}
            </h2>
            <div className="flex items-center gap-3 mt-1.5 text-slate-500 text-xs">
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{show.date} 2026</span>
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{show.venue}, {show.city}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-600 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {purchased ? (
          /* ── Success state ── */
          <div className="p-12 flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-acid/10 border border-acid/30 flex items-center justify-center">
              <Check className="w-8 h-8 text-acid" />
            </div>
            <p className="text-white font-bold text-lg uppercase tracking-wide">Booking Confirmed!</p>
            <p className="text-slate-500 text-sm">Check your email for tickets &amp; QR code.</p>
          </div>
        ) : (
          <div className="p-6 space-y-5">
            {/* Tier selection */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">Select Tier</p>
              <div className="space-y-2">
                {TIERS.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTier(t.id)}
                    className={cn("ticket-tier w-full text-left", selectedTier === t.id && "active")}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-display font-black text-white text-sm uppercase tracking-wide" style={{ fontFamily:"Outfit,sans-serif" }}>
                        {t.name}
                      </span>
                      <span className={cn("font-display font-black text-lg", selectedTier === t.id ? "text-acid" : "text-white")} style={{ fontFamily:"Outfit,sans-serif" }}>
                        {t.price}
                      </span>
                    </div>
                    <ul className="space-y-0.5">
                      {t.perks.map(p => (
                        <li key={p} className="flex items-center gap-1.5 text-xs text-slate-500">
                          <Check className={cn("w-3 h-3 flex-shrink-0", selectedTier === t.id ? "text-acid" : "text-slate-700")} />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">Quantity</p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-9 h-9 border border-[#1a1a22] text-white hover:border-acid/40 transition-colors font-bold text-lg flex items-center justify-center"
                >
                  −
                </button>
                <span className="font-display font-black text-white text-xl w-8 text-center" style={{ fontFamily:"Outfit,sans-serif" }}>
                  {qty}
                </span>
                <button
                  onClick={() => setQty(q => Math.min(8, q + 1))}
                  className="w-9 h-9 border border-[#1a1a22] text-white hover:border-acid/40 transition-colors font-bold text-lg flex items-center justify-center"
                >
                  +
                </button>
                <span className="text-slate-500 text-sm ml-2">max 8 per order</span>
              </div>
            </div>

            {/* Total + CTA */}
            <div className="border-t border-[#1a1a22] pt-5">
              <div className="flex items-baseline justify-between mb-4">
                <span className="text-slate-500 text-sm">Total</span>
                <span className="font-display font-black text-white text-2xl" style={{ fontFamily:"Outfit,sans-serif" }}>
                  {tier.price.replace("€", "")}
                  <span className="text-acid">×{qty}</span>
                  {" = "}
                  €{parseInt(tier.price.replace("€","")) * qty}
                </span>
              </div>
              <button
                onClick={handlePurchase}
                className="btn-acid w-full py-4 text-sm flex items-center justify-center gap-2"
              >
                Confirm &amp; Pay
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <p className="text-center text-xs text-slate-600 mt-3">
                Secure checkout · No hidden fees · Instant e-ticket delivery
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════
   TOUR SCHEDULE SECTION
═══════════════════════════════ */
export function TourSchedule() {
  const [activeModal, setActiveModal] = useState<TourDate | null>(null);
  const [filter,      setFilter]      = useState<string>("all");

  const artists = ["all", ...Array.from(new Set(TOUR_DATES.map(d => d.artist)))];
  const filtered = filter === "all" ? TOUR_DATES : TOUR_DATES.filter(d => d.artist === filter);

  return (
    <section className="py-24 bg-[#050508]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="section-label mb-3">— 2026 World Tour</p>
            <h2 className="section-title text-white">
              Tour<br />
              <span className="text-acid">Schedule</span>
            </h2>
          </div>

          {/* Artist filter pills */}
          <div className="flex flex-wrap gap-2">
            {artists.map(a => (
              <button
                key={a}
                onClick={() => setFilter(a)}
                className={cn(
                  "text-[0.65rem] font-bold uppercase tracking-widest px-3 py-1.5 border transition-all",
                  filter === a
                    ? "border-acid text-acid bg-acid/05"
                    : "border-[#1a1a22] text-slate-500 hover:border-white/20 hover:text-white"
                )}
              >
                {a === "all" ? "All Artists" : a}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="border border-[#1a1a22]">
          {/* Column header */}
          <div className="tour-row border-b border-[#1a1a22] bg-[#0a0a0e]">
            <span className="section-label text-[0.6rem]">Date</span>
            <span className="section-label text-[0.6rem]">Event</span>
            <span className="section-label text-[0.6rem] hidden sm:block">Status</span>
            <span className="section-label text-[0.6rem]">Tickets</span>
          </div>

          {filtered.map((show, i) => {
            const st = STATUS_MAP[show.status];
            return (
              <div key={show.id} className="tour-row group">
                {/* Date */}
                <div>
                  <p className="font-display font-black text-white text-sm" style={{ fontFamily:"Outfit,sans-serif", letterSpacing:"-0.02em" }}>
                    {show.date}
                  </p>
                  <p className="text-slate-600 text-xs font-mono">{show.day}</p>
                </div>

                {/* Event info */}
                <div className="min-w-0">
                  <p className="font-bold text-white text-sm group-hover:text-acid transition-colors truncate">
                    {show.artist}
                  </p>
                  <p className="text-slate-500 text-xs truncate">
                    {show.venue} · {show.city}, {show.country}
                  </p>
                </div>

                {/* Status */}
                <span className={cn("hidden sm:inline-flex items-center text-[0.6rem] font-mono font-bold uppercase tracking-widest border px-2 py-1", st.cls)}>
                  {st.label}
                </span>

                {/* Buy button */}
                {show.status === "sold_out" ? (
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-600">Sold Out</span>
                ) : (
                  <button
                    onClick={() => setActiveModal(show)}
                    className="btn-acid text-xs px-3 py-2 whitespace-nowrap flex items-center gap-1.5"
                  >
                    Buy Ticket
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer note */}
        <p className="text-xs text-slate-600 font-mono mt-6 tracking-wide">
          {filtered.length} dates shown · All times local · Service fees may apply
        </p>
      </div>

      {/* Modal */}
      {activeModal && (
        <TicketModal show={activeModal} onClose={() => setActiveModal(null)} />
      )}
    </section>
  );
}
