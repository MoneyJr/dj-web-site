import { NextRequest, NextResponse } from "next/server";
import { mockEvents } from "@/lib/mock-data";

// Simulate saving an event for a user
// In production: check JWT, update DB
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { eventId, notify = false } = body;

    const event = mockEvents.find((e) => e.id === eventId);
    if (!event) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 });
    }

    // In production: save to DB with user ID from JWT
    return NextResponse.json({
      data: {
        eventId,
        notify,
        message: notify
          ? "Event saved. You'll be reminded before it starts!"
          : "Event saved to your profile.",
      },
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const { eventId } = body;

    return NextResponse.json({
      data: { eventId, message: "Event removed from your saved list." },
    });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
