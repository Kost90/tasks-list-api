import { mapPrismaError } from "../../errors.js";
import type { Prisma, PrismaClient, TaskList } from "../../generated/prisma/client.js";

type TaskListsQuery = Pick<Prisma.TaskListDefaultArgs, "select" | "include">;

export class TaskListsService {
  private readonly _prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this._prisma = prisma;
  }

  /** Return all task lists, oldest first. */
  async getTaskLists(query: TaskListsQuery = {}): Promise<TaskList[]> {
    try {
      return await this._prisma.taskList.findMany({
        ...query,
        orderBy: { createdAt: "asc" },
      });
    } catch (error) {
      throw mapPrismaError(error, { entity: "TaskList" });
    }
  }
}
