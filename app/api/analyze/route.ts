import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const apiUrl = process.env.FACE_API_URL ?? "https://staging.calora.uz/api/face/analyze";
    const token = process.env.FACE_API_TOKEN; // optional

    const outForm = new FormData();
    outForm.append("File", file, file.name || "selfie.jpg");

    const headers: Record<string, string> = {
      accept: "text/plain",
      "Accept-Language": "UZ",
    };
    // Send auth only if a token is configured (the staging API also works without it)
    if (token) headers.Authorization = `Bearer ${token}`;

    const upstream = await fetch(apiUrl, {
      method: "POST",
      headers,
      body: outForm,
    });

    const text = await upstream.text();

    if (!upstream.ok) {
      return NextResponse.json(
        { error: `Upstream error ${upstream.status}`, detail: text },
        { status: upstream.status }
      );
    }

    // Try to parse as JSON — the API accepts text/plain but body is often JSON
    try {
      const json = JSON.parse(text);
      return NextResponse.json(json, { status: 200 });
    } catch {
      // Return as structured plain text wrapper so the client always gets JSON
      return NextResponse.json({ raw: text }, { status: 200 });
    }
  } catch (err) {
    console.error("[analyze]", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
