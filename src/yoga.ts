import { createYoga } from "graphql-yoga";
import { config } from "./config.js";
import type { Context } from "./context.js";
import { prisma } from "./db.js";
import { schema } from "./schema/index.js";

const isProduction = config.nodeEnv === "production";

export const yoga = createYoga<Record<string, unknown>, Context>({
  schema,
  context: () => ({ prisma }),
  graphqlEndpoint: "/graphql",
  graphiql: !isProduction,
  landingPage: false,
  // Unexpected errors (including Prisma errors) are replaced with "Unexpected error.";
  // errors thrown as GraphQLError (e.g. AppError) are passed through to the client.
  maskedErrors: true,
});
