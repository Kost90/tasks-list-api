import { builder } from "../builder.js";

builder.queryField("health", (t) =>
  t.string({
    description: "Health check. Returns 'I'm alive.' when the server is up.",
    resolve: () => "I'm alive.",
  }),
);
