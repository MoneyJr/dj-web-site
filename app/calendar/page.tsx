"use client";
import { useState } from "react";
import { mockEvents } from "@/lib/mock-data";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Calendar, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const MONTHS   = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const WEEKDAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

export default function CalendarPage() {
  const now = new Date();
  const [year,        setYear]        = useState(now.getFullYear());
  const [month,       setMonth]       = useState(now.getMonth());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const firstDay    = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Map events by "YYYY-MM-DD"
  const eventsByDate: Record<string, typeof mockEvents> = {};
  for (const event of mockEvents) {
    if (!eventsByDate[event.date]) eventsByDate[event.date] = [];
    eventsByDate[event.date].push(event);
  }

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear((y) => y - 1); }
    else setMonth((m) => m - 1);
    setSelectedDay(null);
  };
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear((y) => y + 1); }
    else setMonth((m) => m + 1);
    setSelectedDay(null);
  };

  const getDateKey = (day: number) =>
    `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const selectedEvents = selectedDay ? (eventsByDate[getDateKey(selectedDay)] ?? []) : [];

  const isToday = (day: number) =>
    day === now.getDate() && month === now.getMonth() && year === now.getFullYear();

  // All events this month, sorted
  const monthKey = `${year}-${String(month + 1).padStart(2, "0")}`;
  const monthEvents = Object.entries(eventsByDate)
    .filter(([date]) => date.startsWith(monthKey))
    .sort(([a], [b]) => a.localeCompare(b))
    .flatMap(([, evts]) => evts);

  return (
    <div className="min-h-screen bg-[#050508]">

      {/* ── Page header — fixed pt-24 so it clears the Navbar ── */}
      <div className="pt-24 pb-10 border-b border-[#1a1a22]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="section-label mb-3">— Schedule</p>
          <h1 className="section-title text-white mb-2">
            Event <span className="gradient-text">Calendar</span>
          </h1>
          <p className="section-subtitle">
            All events at a glance — click any date to see what's on
          </p>
        </div>
      </div>

      {/* ── Two-column body ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* ════════════════════════════════
              LEFT COL — Calendar widget
          ════════════════════════════════ */}
          <div className="lg:col-span-7">

            {/* Month navigator */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={prevMonth}
                className="p-2.5 border border-[#1a1a22] text-[#4a4a60] hover:text-white hover:border-acid/30 transition-all"
                aria-label="Previous month"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="text-center">
                <h2
                  className="text-2xl font-black text-white uppercase tracking-tight"
                  style={{ fontFamily: "Outfit, sans-serif", letterSpacing: "-0.02em" }}
                >
                  {MONTHS[month]}
                </h2>
                <p className="text-xs font-mono text-[#4a4a60] tracking-widest mt-0.5">{year}</p>
              </div>

              <button
                onClick={nextMonth}
                className="p-2.5 border border-[#1a1a22] text-[#4a4a60] hover:text-white hover:border-acid/30 transition-all"
                aria-label="Next month"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Calendar grid */}
            <div className="border border-[#1a1a22] bg-[#0c0c10]">
              {/* Weekday headers */}
              <div className="grid grid-cols-7 border-b border-[#1a1a22]">
                {WEEKDAYS.map((d) => (
                  <div
                    key={d}
                    className="text-center py-2.5 text-[0.65rem] font-mono font-bold uppercase tracking-widest text-[#4a4a60]"
                  >
                    <span className="hidden xs:inline">{d}</span>
                    <span className="xs:hidden">{d[0]}</span>
                  </div>
                ))}
              </div>

              {/* Day cells */}
              <div className="grid grid-cols-7">
                {/* Empty offset cells */}
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} className="aspect-square border-b border-r border-[#1a1a22]" />
                ))}

                {/* Day buttons */}
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                  const dateKey  = getDateKey(day);
                  const dayEvents = eventsByDate[dateKey] ?? [];
                  const hasEvent  = dayEvents.length > 0;
                  const hasLive   = dayEvents.some((e) => e.status === "LIVE");
                  const col       = (firstDay + day - 1) % 7;
                  const isLastCol = col === 6;

                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDay(day === selectedDay ? null : day)}
                      className={cn(
                        "calendar-day border-b border-[#1a1a22] min-h-[52px]",
                        !isLastCol && "border-r",
                        hasEvent && "has-event",
                        isToday(day) && "today",
                        selectedDay === day && "selected"
                      )}
                    >
                      <span
                        className={cn(
                          "text-sm font-bold",
                          isToday(day)    ? "text-acid"  :
                          selectedDay === day ? "text-white" : "text-[#888899]"
                        )}
                      >
                        {day}
                      </span>
                      {hasEvent && (
                        <div className="flex gap-0.5 justify-center mt-0.5">
                          {dayEvents.slice(0, 3).map((e, i) => (
                            <span
                              key={i}
                              className={cn(
                                "w-1 h-1 rounded-full",
                                e.status === "LIVE" ? "bg-pink" : "bg-acid"
                              )}
                            />
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 mt-4 text-xs font-mono text-[#4a4a60]">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-acid" />
                Upcoming
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-pink" />
                Live now
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 border border-acid/50 bg-acid/10 inline-block" />
                Today
              </span>
            </div>

            {/* Selected day detail — shown below calendar on mobile, in left col on desktop */}
            {selectedDay && (
              <div className="mt-8 lg:hidden">
                <SelectedDayPanel
                  month={month}
                  selectedDay={selectedDay}
                  year={year}
                  selectedEvents={selectedEvents}
                />
              </div>
            )}
          </div>

          {/* ════════════════════════════════
              RIGHT COL — Events list panel
          ════════════════════════════════ */}
          <div className="lg:col-span-5">

            {/* On desktop — show selected day or month list */}
            <div className="hidden lg:block">
              {selectedDay ? (
                <SelectedDayPanel
                  month={month}
                  selectedDay={selectedDay}
                  year={year}
                  selectedEvents={selectedEvents}
                />
              ) : (
                <MonthEventsList
                  monthEvents={monthEvents}
                  monthName={MONTHS[month]}
                  year={year}
                />
              )}
            </div>

            {/* On mobile — always show month list (selected day is shown below calendar) */}
            <div className="lg:hidden mt-6">
              <MonthEventsList
                monthEvents={monthEvents}
                monthName={MONTHS[month]}
                year={year}
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

/* ────────────────────────────────
   Sub-components
──────────────────────────────── */

function SelectedDayPanel({
  month, selectedDay, year, selectedEvents,
}: {
  month: number;
  selectedDay: number;
  year: number;
  selectedEvents: typeof mockEvents;
}) {
  const MONTHS_LOCAL = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  return (
    <div>
      <div className="flex items-center gap-2 mb-5">
        <Calendar className="w-4 h-4 text-acid" />
        <h3 className="font-display font-black text-white text-base uppercase tracking-tight"
          style={{ fontFamily: "Outfit, sans-serif" }}>
          {MONTHS_LOCAL[month]} {selectedDay}, {year}
        </h3>
      </div>

      {selectedEvents.length > 0 ? (
        <div className="space-y-2">
          {selectedEvents.map((event) => (
            <Link key={event.id} href={`/events/${event.id}`}>
              <div className="timetable-slot group">
                <div className="font-mono text-xs text-[#4a4a60] w-20 flex-shrink-0">
                  {event.startTime}–{event.endTime}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-white text-sm group-hover:text-acid transition-colors truncate">
                    {event.title}
                  </p>
                  <p className="text-xs text-[#4a4a60] truncate">
                    {event.venueName}, {event.venueCity}
                  </p>
                </div>
                {event.status === "LIVE" ? (
                  <span className="live-badge flex-shrink-0">
                    <span className="live-dot" />
                    LIVE
                  </span>
                ) : (
                  <span className="genre-tag flex-shrink-0">
                    {event.genreTags[0]}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border border-[#1a1a22]">
          <Calendar className="w-8 h-8 text-[#2a2a38] mx-auto mb-3" />
          <p className="text-[#4a4a60] text-sm">No events on this date</p>
        </div>
      )}
    </div>
  );
}

function MonthEventsList({
  monthEvents, monthName, year,
}: {
  monthEvents: typeof mockEvents;
  monthName: string;
  year: number;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display font-black text-white text-base uppercase tracking-tight"
          style={{ fontFamily: "Outfit, sans-serif" }}>
          {monthName} <span className="text-acid">{year}</span>
        </h3>
        <span className="text-xs font-mono text-[#4a4a60] tracking-widest">
          {monthEvents.length} event{monthEvents.length !== 1 ? "s" : ""}
        </span>
      </div>

      {monthEvents.length > 0 ? (
        <div className="space-y-2">
          {monthEvents.map((event) => (
            <Link key={event.id} href={`/events/${event.id}`}>
              <div className="flex items-center gap-4 p-4 bg-[#0c0c10] border border-[#1a1a22] hover:border-acid/30 hover:bg-[#111116] transition-all group cursor-pointer">
                {/* Day number */}
                <div className="flex-shrink-0 w-10 text-center">
                  <span className="font-display font-black text-acid text-xl leading-none"
                    style={{ fontFamily: "Outfit, sans-serif" }}>
                    {new Date(event.date + "T00:00:00").getDate()}
                  </span>
                  <p className="text-[0.6rem] font-mono text-[#4a4a60] uppercase tracking-wide mt-0.5">
                    {new Date(event.date + "T00:00:00").toLocaleDateString("en", { weekday: "short" })}
                  </p>
                </div>

                {/* Divider */}
                <div className="w-px h-10 bg-[#1a1a22] flex-shrink-0" />

                {/* Event info */}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-white text-sm group-hover:text-acid transition-colors truncate">
                    {event.title}
                  </p>
                  <p className="text-xs text-[#4a4a60] truncate mt-0.5">
                    {event.startTime} · {event.venueName}
                  </p>
                </div>

                {/* Status badge */}
                <div className="flex-shrink-0">
                  {event.status === "LIVE" ? (
                    <span className="live-badge">
                      <span className="live-dot" />
                      LIVE
                    </span>
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5 text-[#2a2a38] group-hover:text-acid transition-colors" />
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 border border-[#1a1a22]">
          <p className="text-[#4a4a60] text-sm font-mono">No events this month</p>
        </div>
      )}
    </div>
  );
}
