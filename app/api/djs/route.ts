import { NextRequest, NextResponse } from "next/server";
import { mockDJs, allGenres } from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") || "";
  const genre = searchParams.get("genre") || "";
  const city = searchParams.get("city") || "";
  const sort = searchParams.get("sort") || "followers";

  let djs = [...mockDJs];

  if (search) {
    const q = search.toLowerCase();
    djs = djs.filter(
      (dj) =>
        dj.stageName.toLowerCase().includes(q) ||
        dj.genres.some((g) => g.toLowerCase().includes(q)) ||
        (dj.location || "").toLowerCase().includes(q)
    );
  }

  if (genre) {
    djs = djs.filter((dj) => dj.genres.includes(genre));
  }

  if (city) {
    djs = djs.filter((dj) => (dj.location || "").includes(city));
  }

  djs.sort((a, b) =>
    sort === "followers"
      ? b.followerCount - a.followerCount
      : a.stageName.localeCompare(b.stageName)
  );

  return NextResponse.json({
    data: djs,
    total: djs.length,
    genres: allGenres,
  });
}
