import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";

// In-memory user store for demo — replace with Prisma DB calls in production
const users: Array<{
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  role: string;
}> = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, name, role } = body;

    if (!email || !password || !name || !role) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existing = users.find((u) => u.email === email);
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists" },
        { status: 409 }
      );
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    const user = {
      id: `user-${Date.now()}`,
      email,
      passwordHash,
      name,
      role: role as "FAN" | "DJ" | "PROMOTER",
    };

    users.push(user);

    // Return user without password hash
    const { passwordHash: _, ...safeUser } = user;
    return NextResponse.json({ data: safeUser }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const user = users.find((u) => u.email === email);
    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const { passwordHash: _, ...safeUser } = user;
    return NextResponse.json({ data: safeUser });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
