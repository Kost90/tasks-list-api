import type { PrismaClient } from "../generated/prisma/client.js";
import { TaskListsService } from "./tasklists/tasklists.service.js";
import { TasksService } from "./tasks/tasks.service.js";

/** Services available to resolvers through the GraphQL context. */
export type Services = {
  taskListsService: TaskListsService;
  tasksService: TasksService;
};

export function createServices(prisma: PrismaClient): Services {
  return {
    taskListsService: new TaskListsService(prisma),
    tasksService: new TasksService(prisma),
  };
}
