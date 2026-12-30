import { NextResponse } from "next/server";
import { ensureSeeded, getDb } from "@/lib/server/firestoreStore";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await ensureSeeded();
    await getDb().collection("_meta").doc("seed_v1").get();
    return NextResponse.json({ status: "ok", database: "firestore" });
  } catch (err) {
    console.error("Health check failed:", err);
    return NextResponse.json(
      { error: "Database unavailable" },
      { status: 503 }
    );
  }
}
