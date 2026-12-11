import { builder } from "./builder.js";
// These are side-effect imports. Every module that registers types must be imported here before toSchema(), or its types silently won't appear in the schema.
import "./health/health.js";

export const schema = builder.toSchema();
