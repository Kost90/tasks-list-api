import { builder } from "../builder.js";

builder.prismaObject("Task", {
  name: "Task",
  fields: (t) => ({
    id: t.exposeID("id"),
    title: t.exposeString("title"),
    completed: t.exposeBoolean("completed"),
    position: t.exposeInt("position"),
    taskListId: t.exposeID("taskListId"),
    taskList: t.relation("taskList"),
    createdAt: t.expose("createdAt", { type: "DateTime" }),
    updatedAt: t.expose("updatedAt", { type: "DateTime" }),
  }),
});
