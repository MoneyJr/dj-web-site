import { NextRequest, NextResponse } from "next/server";
import { mockDJs } from "@/lib/mock-data";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const dj = mockDJs.find((d) => d.slug === slug);

  if (!dj) {
    return NextResponse.json({ error: "DJ not found" }, { status: 404 });
  }

  return NextResponse.json({ data: dj });
}
