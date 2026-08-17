import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";

interface MockUser {
  id: string;
  name: string;
  email: string;
  password: string;
  phone: string | null;
  country: string | null;
  role: string;
  isActive: boolean;
  createdAt: string;
}

const MOCK_USERS: MockUser[] = [
  {
    id: "user1",
    name: "Ahmed Al-Rashid",
    email: "ahmed@example.com",
    password: "$2a$10$hashedpasswordplaceholder1",
    phone: "+971501234567",
    country: "UAE",
    role: "CUSTOMER",
    isActive: true,
    createdAt: "2026-01-15T10:00:00Z",
  },
  {
    id: "user2",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    password: "$2a$10$hashedpasswordplaceholder2",
    phone: "+447911123456",
    country: "UK",
    role: "CUSTOMER",
    isActive: true,
    createdAt: "2026-03-22T14:30:00Z",
  },
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password, phone, country } = body;

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return Response.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string") {
      return Response.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    if (!password || typeof password !== "string") {
      return Response.json(
        { error: "Password is required" },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return Response.json(
        { error: "Password must be at least 8 characters long" },
        { status: 400 }
      );
    }

    const existingUser = MOCK_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (existingUser) {
      return Response.json(
        { error: "An account with this email already exists" },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser: MockUser = {
      id: `user${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: hashedPassword,
      phone: phone || null,
      country: country || null,
      role: "CUSTOMER",
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    MOCK_USERS.push(newUser);

    const { password: _, ...userWithoutPassword } = newUser;

    return Response.json(
      { user: userWithoutPassword, message: "Account created successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/auth/register error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
