import { NextRequest, NextResponse } from "next/server";
import { mockDJs } from "@/lib/mock-data";

// Follow / Unfollow a DJ
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { djId } = body;

    const dj = mockDJs.find((d) => d.id === djId);
    if (!dj) {
      return NextResponse.json({ error: "DJ not found" }, { status: 404 });
    }

    // In production: save to follows table, increment follower count
    return NextResponse.json({
      data: {
        djId,
        stageName: dj.stageName,
        followerCount: dj.followerCount + 1,
        message: `You are now following ${dj.stageName}!`,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const { djId } = body;

    const dj = mockDJs.find((d) => d.id === djId);
    if (!dj) {
      return NextResponse.json({ error: "DJ not found" }, { status: 404 });
    }

    return NextResponse.json({
      data: {
        djId,
        followerCount: Math.max(0, dj.followerCount - 1),
        message: `Unfollowed ${dj.stageName}.`,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
