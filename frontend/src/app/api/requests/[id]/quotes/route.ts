import { NextRequest, NextResponse } from "next/server";
import {
  createQuoteDoc,
  validateCreateQuoteBody,
  validatePositiveIntId,
} from "@/lib/server/firestoreStore";

export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id: rawId } = await context.params;
  const requestId = validatePositiveIntId(rawId);
  if (requestId === null) {
    return NextResponse.json(
      {
        error: "Invalid request ID",
        fieldErrors: { id: "Request ID must be a positive integer" },
      },
      { status: 400 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const parsed = validateCreateQuoteBody(body);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: "Validation failed", fieldErrors: parsed.fieldErrors },
      { status: 400 }
    );
  }

  try {
    const result = await createQuoteDoc(requestId, parsed.data);
    if (!result) {
      return NextResponse.json({ error: "Request not found" }, { status: 404 });
    }
    return NextResponse.json(
      { data: result.quote, quoteCount: result.quoteCount },
      { status: 201 }
    );
  } catch (err) {
    console.error(`POST /api/requests/${requestId}/quotes failed:`, err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
