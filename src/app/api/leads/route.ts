import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, phone, employees, type, message } = body;

    if (!name || !email || !company || !phone || !employees || !type) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Log for now — wire to HubSpot, Salesforce, or email service in production
    console.info("[AVISOFT Lead]", {
      type,
      name,
      email,
      company,
      phone,
      employees,
      message: message ?? "",
      at: new Date().toISOString(),
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
