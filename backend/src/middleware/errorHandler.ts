import { NextFunction, Request, Response } from "express";
import { Prisma } from "@prisma/client";
import { ZodError } from "zod";
import { formatZodFieldErrors } from "../validation/requestSchemas";

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({ error: "Route not found" });
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (
    err instanceof SyntaxError &&
    "status" in err &&
    (err as { status?: unknown }).status === 400 &&
    "body" in err
  ) {
    res.status(400).json({ error: "Invalid JSON payload" });
    return;
  }

  if (typeof err === "object" && err !== null) {
    const type = (err as { type?: unknown }).type;
    const status = (err as { status?: unknown }).status;
    if (type === "entity.too.large" || status === 413) {
      res.status(413).json({ error: "Payload too large" });
      return;
    }
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      error: "Validation failed",
      fieldErrors: formatZodFieldErrors(err),
    });
    return;
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2025") {
      res.status(404).json({ error: "Resource not found" });
      return;
    }
    if (err.code === "P2002") {
      res.status(409).json({ error: "Resource already exists" });
      return;
    }
    if (err.code === "P2003") {
      res.status(404).json({ error: "Related resource not found" });
      return;
    }
  }

  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Internal server error" });
}
