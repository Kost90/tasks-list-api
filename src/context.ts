import type { PrismaClient } from "./generated/prisma/client.js";
import type { Services } from "./services/index.js";
export type Context = { prisma: PrismaClient; services: Services };
