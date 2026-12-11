function requireEnv(name: string): string {
  const value = process.env[name];

  if (value === undefined || value.trim() === "") {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function parsePort(raw: string | undefined): number {
  const port = Number(raw ?? "4000");
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid PORT: ${raw}`);
  }
  return port;
}

export const config = Object.freeze({
  nodeEnv: requireEnv("NODE_ENV"),
  databaseUrl: requireEnv("DATABASE_URL"),
  port: parsePort(process.env.PORT),
});
