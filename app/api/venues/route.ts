import { NextRequest, NextResponse } from "next/server";
import { mockVenues } from "@/lib/mock-data";

export async function GET(_request: NextRequest) {
  return NextResponse.json({
    data: mockVenues,
    total: mockVenues.length,
  });
}
