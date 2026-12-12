import { builder } from "../builder.js";

/** Return all task lists (without their tasks), oldest first. */
builder.queryField("taskLists", (t) =>
  t.prismaField({
    type: ["TaskList"],
    resolve: (query, _root, _args, ctx) => ctx.services.taskListsService.getTaskLists(query),
  }),
);
