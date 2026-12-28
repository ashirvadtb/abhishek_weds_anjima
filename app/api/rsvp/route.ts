import { NextRequest, NextResponse } from "next/server";

// In production swap this with Supabase / Airtable / Resend
// See README for instructions.
const store: any[] = [];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, attending, guests, message } = body;

    if (!name || attending === undefined) {
      return NextResponse.json(
        { error: "Name and attendance are required." },
        { status: 400 }
      );
    }

    const entry = {
      id: Date.now().toString(),
      name: name.trim(),
      phone: phone?.trim() ?? "",
      attending,
      guests: guests ?? 1,
      message: message?.trim() ?? "",
      createdAt: new Date().toISOString(),
    };

    store.push(entry);
    console.log("RSVP received:", entry);

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Server error." }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ count: store.length, rsvps: store });
}
