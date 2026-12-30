import { NextResponse } from "next/server";
import {
  getRequestDetail,
  validatePositiveIntId,
} from "@/lib/server/firestoreStore";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id: rawId } = await context.params;
  const id = validatePositiveIntId(rawId);
  if (id === null) {
    return NextResponse.json(
      {
        error: "Invalid request ID",
        fieldErrors: { id: "Request ID must be a positive integer" },
      },
      { status: 400 }
    );
  }

  try {
    const detail = await getRequestDetail(id);
    if (!detail) {
      return NextResponse.json({ error: "Request not found" }, { status: 404 });
    }
    return NextResponse.json({ data: detail }, { status: 200 });
  } catch (err) {
    console.error(`GET /api/requests/${id} failed:`, err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
