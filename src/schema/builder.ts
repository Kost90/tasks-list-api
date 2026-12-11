import SchemaBuilder from "@pothos/core";
import PrismaPlugin from "@pothos/plugin-prisma";
import ValidationPlugin from "@pothos/plugin-validation";
import { config } from "../config.js";
import type { Context } from "../context.js";
import { BadUserInputError } from "../errors.js";
import type PrismaTypes from "../generated/pothos-prisma-types.js";
import { getDatamodel } from "../generated/pothos-prisma-types.js";

export const builder = new SchemaBuilder<{
  PrismaTypes: PrismaTypes;
  Context: Context;
}>({
  plugins: [PrismaPlugin, ValidationPlugin],
  prisma: {
    client: (ctx) => ctx.prisma,
    dmmf: getDatamodel(),
    onUnusedQuery: config.nodeEnv === "production" ? null : "warn",
  },
  validation: {
    validationError: (failure) =>
      new BadUserInputError("Invalid input", {
        details: { issues: failure.issues },
      }),
  },
});

builder.queryType({});
