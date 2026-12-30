import { loadEnv } from "./config/env";
import { app } from "./app";
import { prisma } from "./lib/prisma";

const env = loadEnv();

const server = app.listen(env.port, () => {
  console.log(
    `GetMyServ API listening on http://localhost:${env.port} (${env.nodeEnv})`
  );
});

let shuttingDown = false;

async function shutdown(signal: string): Promise<void> {
  if (shuttingDown) {
    return;
  }
  shuttingDown = true;
  console.log(`Received ${signal}, shutting down gracefully...`);

  server.close(async (closeErr) => {
    if (closeErr) {
      console.error("Error closing HTTP server:", closeErr);
    }
    try {
      await prisma.$disconnect();
    } catch (dbErr) {
      console.error("Error disconnecting Prisma:", dbErr);
    }
    process.exit(closeErr ? 1 : 0);
  });

  setTimeout(() => {
    console.error("Forced shutdown after timeout");
    process.exit(1);
  }, 10_000).unref();
}

process.on("SIGTERM", () => {
  void shutdown("SIGTERM");
});
process.on("SIGINT", () => {
  void shutdown("SIGINT");
});
