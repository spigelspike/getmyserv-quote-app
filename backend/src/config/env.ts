import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  PORT: z
    .string()
    .optional()
    .default("4000")
    .transform((value) => Number(value))
    .refine(
      (port) => Number.isInteger(port) && port > 0 && port <= 65535,
      "PORT must be a valid integer between 1 and 65535"
    ),
  CORS_ORIGIN: z.string().optional().default("http://localhost:3000"),
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .optional()
    .default("development"),
});

export interface EnvConfig {
  databaseUrl: string;
  port: number;
  corsOrigins: string[];
  nodeEnv: "development" | "test" | "production";
}

export function loadEnv(): EnvConfig {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new Error(`Invalid environment configuration: ${details}`);
  }

  const corsOrigins = parsed.data.CORS_ORIGIN.split(",")
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  return {
    databaseUrl: parsed.data.DATABASE_URL,
    port: parsed.data.PORT,
    corsOrigins: corsOrigins.length > 0 ? corsOrigins : ["http://localhost:3000"],
    nodeEnv: parsed.data.NODE_ENV,
  };
}
