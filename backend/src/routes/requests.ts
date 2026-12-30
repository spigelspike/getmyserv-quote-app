import { Router } from "express";
import type { Prisma } from "@prisma/client";
import { prisma } from "../lib/prisma";
import {
  getGroupForCategory,
  type QuoteItem,
  type RequestDetail,
  type RequestItem,
} from "../constants/domain";
import {
  createQuoteSchema,
  createRequestSchema,
  formatZodFieldErrors,
  parseCategoryFilter,
  parseGroupFilter,
  parsePositiveIntId,
  parseSearchQuery,
} from "../validation/requestSchemas";

export const requestsRouter = Router();

function toQuoteItem(quote: {
  id: number;
  requestId: number;
  providerName: string;
  amountAed: number;
  message: string;
  createdAt: Date;
}): QuoteItem {
  return {
    id: quote.id,
    requestId: quote.requestId,
    providerName: quote.providerName,
    amountAed: quote.amountAed,
    message: quote.message,
    createdAt: quote.createdAt.toISOString(),
  };
}

function toRequestItem(row: {
  id: number;
  title: string;
  category: string;
  categoryGroup: string;
  budgetAed: number;
  city: string;
  createdAt: Date;
  _count: { quotes: number };
}): RequestItem {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    categoryGroup: row.categoryGroup,
    budgetAed: row.budgetAed,
    city: row.city,
    quoteCount: row._count.quotes,
    createdAt: row.createdAt.toISOString(),
  };
}

requestsRouter.get("/", async (req, res, next) => {
  try {
    const groupResult = parseGroupFilter(req.query.group);
    if (!groupResult.ok) {
      res.status(400).json({
        error: "Invalid category group",
        fieldErrors: { group: groupResult.message },
      });
      return;
    }

    const categoryResult = parseCategoryFilter(req.query.category);
    if (!categoryResult.ok) {
      res.status(400).json({
        error: "Invalid category filter",
        fieldErrors: { category: categoryResult.message },
      });
      return;
    }

    const searchQuery = parseSearchQuery(req.query.q);

    const where: Prisma.RequestWhereInput = {};
    if (groupResult.group) {
      where.categoryGroup = groupResult.group;
    }
    if (categoryResult.category) {
      where.category = categoryResult.category;
    }
    if (searchQuery) {
      where.OR = [
        { title: { contains: searchQuery, mode: "insensitive" } },
        { category: { contains: searchQuery, mode: "insensitive" } },
        { categoryGroup: { contains: searchQuery, mode: "insensitive" } },
        { city: { contains: searchQuery, mode: "insensitive" } },
      ];
    }

    const rows = await prisma.request.findMany({
      where: Object.keys(where).length > 0 ? where : undefined,
      include: {
        _count: {
          select: { quotes: true },
        },
      },
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    });

    res.status(200).json({
      data: rows.map(toRequestItem),
    });
  } catch (err) {
    next(err);
  }
});

requestsRouter.get("/:id", async (req, res, next) => {
  try {
    const id = parsePositiveIntId(req.params.id);
    if (id === null) {
      res.status(400).json({
        error: "Invalid request ID",
        fieldErrors: { id: "Request ID must be a positive integer" },
      });
      return;
    }

    const row = await prisma.request.findUnique({
      where: { id },
      include: {
        _count: {
          select: { quotes: true },
        },
        quotes: {
          orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        },
      },
    });

    if (!row) {
      res.status(404).json({ error: "Request not found" });
      return;
    }

    const detail: RequestDetail = {
      ...toRequestItem(row),
      quotes: row.quotes.map(toQuoteItem),
    };

    res.status(200).json({ data: detail });
  } catch (err) {
    next(err);
  }
});

requestsRouter.post("/", async (req, res, next) => {
  try {
    const parsed = createRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Validation failed",
        fieldErrors: formatZodFieldErrors(parsed.error),
      });
      return;
    }

    const categoryGroup = getGroupForCategory(parsed.data.category);

    const created = await prisma.request.create({
      data: {
        title: parsed.data.title,
        category: parsed.data.category,
        categoryGroup,
        budgetAed: parsed.data.budgetAed,
        city: parsed.data.city,
      },
      include: {
        _count: {
          select: { quotes: true },
        },
      },
    });

    res.status(201).json({ data: toRequestItem(created) });
  } catch (err) {
    next(err);
  }
});

requestsRouter.post("/:id/quotes", async (req, res, next) => {
  try {
    const requestId = parsePositiveIntId(req.params.id);
    if (requestId === null) {
      res.status(400).json({
        error: "Invalid request ID",
        fieldErrors: { id: "Request ID must be a positive integer" },
      });
      return;
    }

    const parsed = createQuoteSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Validation failed",
        fieldErrors: formatZodFieldErrors(parsed.error),
      });
      return;
    }

    const result = await prisma.$transaction(async (tx) => {
      const existing = await tx.request.findUnique({
        where: { id: requestId },
        select: { id: true },
      });
      if (!existing) {
        return null;
      }

      const quote = await tx.quote.create({
        data: {
          requestId,
          providerName: parsed.data.providerName,
          amountAed: parsed.data.amountAed,
          message: parsed.data.message,
        },
      });

      const quoteCount = await tx.quote.count({
        where: { requestId },
      });

      return { quote, quoteCount };
    });

    if (!result) {
      res.status(404).json({ error: "Request not found" });
      return;
    }

    res.status(201).json({
      data: toQuoteItem(result.quote),
      quoteCount: result.quoteCount,
    });
  } catch (err) {
    next(err);
  }
});
