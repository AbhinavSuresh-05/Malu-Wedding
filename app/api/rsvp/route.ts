import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

interface RsvpPayload {
  name: string;
  attending: "Yes, joyfully accepting" | "Regretfully declining";
  guests: number;
  message: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<RsvpPayload>;
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const attending =
      body.attending === "Regretfully declining"
        ? "Regretfully declining"
        : "Yes, joyfully accepting";
    const parsedGuests = Number(body.guests);
    const guests =
      attending === "Regretfully declining"
        ? 0
        : Number.isFinite(parsedGuests) && parsedGuests >= 1
          ? Math.min(15, Math.floor(parsedGuests))
          : 1;
    const message =
      typeof body.message === "string" ? body.message.trim().slice(0, 800) : "";

    if (!name) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name." },
        { status: 400 }
      );
    }

    const submittedAtIst = new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }).format(new Date());

    const record = {
      timestamp: submittedAtIst,
      name,
      attending,
      guests,
      message,
    };

    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();

    if (webhookUrl) {
      const sheetRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
        redirect: "follow",
      });

      if (!sheetRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: "Could not save to Google Sheets. Please try again.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, destination: "google_sheets" });
    }

    // Local preview storage when GOOGLE_SHEETS_WEBHOOK_URL is not yet set
    try {
      const localPath = path.join(process.cwd(), "rsvp-submissions.local.json");
      let existing: Array<typeof record> = [];
      try {
        const raw = await fs.readFile(localPath, "utf8");
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) existing = parsed;
      } catch {
        // File does not exist yet
      }
      existing.push(record);
      await fs.writeFile(localPath, JSON.stringify(existing, null, 2), "utf8");
    } catch {
      // Read-only filesystem fallback (e.g. serverless without env configured)
    }

    return NextResponse.json({
      ok: true,
      destination: "local_preview",
      record,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
