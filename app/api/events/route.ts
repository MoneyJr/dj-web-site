import { NextRequest, NextResponse } from "next/server";
import { mockEvents } from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") || "";
  const status = searchParams.get("status") || "";
  const genre = searchParams.get("genre") || "";
  const city = searchParams.get("city") || "";

  let events = [...mockEvents];

  if (search) {
    const q = search.toLowerCase();
    events = events.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.venueName.toLowerCase().includes(q) ||
        e.venueCity.toLowerCase().includes(q) ||
        e.genreTags.some((g) => g.toLowerCase().includes(q)) ||
        e.djs?.some((d) => d.stageName.toLowerCase().includes(q))
    );
  }

  if (status && status !== "All") {
    events = events.filter((e) => e.status === status);
  }

  if (genre) {
    events = events.filter((e) => e.genreTags.includes(genre));
  }

  if (city) {
    events = events.filter((e) => e.venueCity === city);
  }

  // Sort: LIVE first, then by date
  events.sort((a, b) => {
    if (a.status === "LIVE" && b.status !== "LIVE") return -1;
    if (b.status === "LIVE" && a.status !== "LIVE") return 1;
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });

  return NextResponse.json({
    data: events,
    total: events.length,
    liveCount: events.filter((e) => e.status === "LIVE").length,
  });
}
