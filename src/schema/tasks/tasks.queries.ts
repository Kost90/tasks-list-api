import { builder } from "../builder.js";
import { idSchema } from "../validations.js";

/**
 * Return a cursor-paginated page of tasks for a given list, ordered by position.
 * Can be filtered by completed status.
 */
builder.queryField("tasks", (t) =>
  t.prismaConnection({
    type: "Task",
    cursor: "id",
    args: {
      taskListId: t.arg.id({ required: true, validate: idSchema }),
      completed: t.arg.boolean(),
    },
    resolve: (query, _root, args, ctx) => ctx.services.tasksService.listByTaskList(args, query),
  }),
);

/** Return a task by id. */
builder.queryField("task", (t) =>
  t.prismaField({
    type: "Task",
    args: { id: t.arg.id({ required: true, validate: idSchema }) },
    resolve: (query, _root, args, ctx) => ctx.services.tasksService.getById(args.id, query),
  }),
);
