import { createServer } from "node:http";
import { config } from "./config.js";
import { prisma } from "./db.js";
import { yoga } from "./yoga.js";

const SHUTDOWN_TIMEOUT_MS = 10_000;

const server = createServer(yoga);

server.listen(config.port, () => {
  console.info(`Server ready at http://localhost:${config.port}${yoga.graphqlEndpoint}`);
});

async function shutdown(signal: NodeJS.Signals): Promise<void> {
  console.info(`${signal} received, shutting down`);

  // Force exit if in-flight requests hang; unref() so this timer alone doesn't keep the process alive.
  setTimeout(() => {
    console.error("Shutdown timed out, forcing exit");
    process.exit(1);
  }, SHUTDOWN_TIMEOUT_MS).unref();

  // Stop accepting connections and wait for in-flight requests to finish.
  await new Promise<void>((resolve) => server.close(() => resolve()));
  // Only then close the DB pool, so no running resolver loses its connection.
  await prisma.$disconnect();
  process.exit(0);
}

process.once("SIGINT", () => void shutdown("SIGINT"));
process.once("SIGTERM", () => void shutdown("SIGTERM"));
