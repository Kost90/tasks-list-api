import { mapPrismaError, NotFoundError } from "../../errors.js";
import type { Prisma, PrismaClient, Task } from "../../generated/prisma/client.js";

type TaskQuery = Pick<Prisma.TaskFindManyArgs, "include" | "select">;
type TaskPageQuery = Pick<
  Prisma.TaskFindManyArgs,
  "include" | "select" | "take" | "skip" | "cursor"
>;

type ListByTaskListInput = {
  taskListId: string;
  completed?: boolean | null;
};

export class TasksService {
  private readonly _prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this._prisma = prisma;
  }

  /** Return a page of tasks of a list, ordered by position. */
  async listByTaskList(input: ListByTaskListInput, query: TaskPageQuery = {}): Promise<Task[]> {
    try {
      return await this._prisma.task.findMany({
        ...query,
        where: {
          taskListId: input.taskListId,
          completed: input.completed ?? undefined,
        },
        orderBy: { position: "asc" },
      });
    } catch (error) {
      throw mapPrismaError(error, { entity: "TaskList", id: input.taskListId });
    }
  }

  /** Return a task by id. */
  async getById(id: string, query: TaskQuery = {}): Promise<Task> {
    try {
      const task = await this._prisma.task.findUnique({
        ...query,
        where: { id },
      });

      if (!task) throw new NotFoundError("Task", id);
      return task;
    } catch (error) {
      throw mapPrismaError(error, { entity: "Task", id });
    }
  }
}
