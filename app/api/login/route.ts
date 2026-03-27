import { NextRequest, NextResponse } from "next/server";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { phoneNo, password } = body;

  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    body: JSON.stringify({ telephone: phoneNo, password: password }),
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    return NextResponse.json(
      { error: "Failed to fetch external API" },
      { status: res.status }
    );
  }
  const data = await res.json();
  const token = data.token;
  return NextResponse.json({ token });
}
