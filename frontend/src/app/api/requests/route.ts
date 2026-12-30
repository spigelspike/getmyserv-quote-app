import { NextRequest, NextResponse } from "next/server";
import {
  createRequestDoc,
  listRequests,
  validateCategoryFilter,
  validateCreateRequestBody,
  validateGroupFilter,
} from "@/lib/server/firestoreStore";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const groupCheck = validateGroupFilter(req.nextUrl.searchParams.get("group"));
    if (!groupCheck.ok) {
      return NextResponse.json(
        {
          error: "Invalid category group",
          fieldErrors: { group: groupCheck.message },
        },
        { status: 400 }
      );
    }

    const catCheck = validateCategoryFilter(
      req.nextUrl.searchParams.get("category")
    );
    if (!catCheck.ok) {
      return NextResponse.json(
        {
          error: "Invalid category filter",
          fieldErrors: { category: catCheck.message },
        },
        { status: 400 }
      );
    }

    const rawQ = req.nextUrl.searchParams.get("q");
    const q = rawQ ? rawQ.trim().slice(0, 80) || null : null;

    const data = await listRequests({
      group: groupCheck.value,
      category: catCheck.value,
      q,
    });

    return NextResponse.json({ data }, { status: 200 });
  } catch (err) {
    console.error("GET /api/requests failed:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const parsed = validateCreateRequestBody(body);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: "Validation failed", fieldErrors: parsed.fieldErrors },
      { status: 400 }
    );
  }

  try {
    const created = await createRequestDoc(parsed.data);
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/requests failed:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
