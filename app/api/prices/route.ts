import { NextRequest, NextResponse } from "next/server";
import { Price } from "../../../network/api.types";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function GET(req: NextRequest) {
  const min = Number(req.nextUrl.searchParams.get("min") || 0);
  const max = Number(req.nextUrl.searchParams.get("max") || 100);

  if (!BASE_URL) {
    return NextResponse.json(
      { error: "API base URL not configured" },
      { status: 500 }
    );
  }

  const res = await fetch(`${BASE_URL}/market/get_favourite_prices`);
  if (!res.ok) {
    return NextResponse.json(
      { error: "Failed to fetch external API" },
      { status: res.status }
    );
  }

  const data: Price[] = await res.json();

  const filtered = data.filter(
    (item: Price) => item.average >= min && item.average <= max
  );

  return NextResponse.json(filtered);
}
