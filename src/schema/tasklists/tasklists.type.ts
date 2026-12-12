import { builder } from "../builder.js";

builder.prismaObject("TaskList", {
  name: "TaskList",
  fields: (t) => ({
    id: t.exposeID("id"),
    title: t.exposeString("title"),
    taskCount: t.relationCount("tasks"),
    createdAt: t.expose("createdAt", { type: "DateTime" }),
    updatedAt: t.expose("updatedAt", { type: "DateTime" }),
  }),
});
