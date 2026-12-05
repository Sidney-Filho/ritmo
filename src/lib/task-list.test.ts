import { describe, expect, it } from "vitest";
import { deleteTask, toggleTask, updateTask } from "@/lib/task-list";
import type { Task } from "@/types/task";

const first: Task = {
  id: "a",
  title: "Write report",
  date: "2026-12-07",
  priority: "high",
  estimatedMinutes: 60,
  completed: true,
};
const second: Task = {
  id: "b",
  title: "Call Ana",
  date: "2026-12-07",
  priority: "low",
  estimatedMinutes: 15,
  completed: false,
};

describe("toggleTask", () => {
  it("flips only the chosen task", () => {
    expect(toggleTask([first, second], "b")).toEqual([
      first,
      { ...second, completed: true },
    ]);
  });
});

describe("updateTask", () => {
  const input = {
    title: "Write final report",
    date: "2026-12-08",
    priority: "medium" as const,
    estimatedMinutes: 90,
  };

  it("changes the editable fields and keeps id and completed", () => {
    const [updated, untouched] = updateTask([first, second], "a", input);

    expect(updated).toEqual({ ...input, id: "a", completed: true });
    expect(untouched).toBe(second);
  });

  it("does not modify the original list", () => {
    const tasks = [first, second];

    updateTask(tasks, "a", input);

    expect(tasks).toEqual([first, second]);
  });

  it("ignores an unknown id", () => {
    expect(updateTask([first], "zzz", input)).toEqual([first]);
  });
});

describe("deleteTask", () => {
  it("removes only the chosen task", () => {
    expect(deleteTask([first, second], "a")).toEqual([second]);
  });

  it("ignores an unknown id", () => {
    expect(deleteTask([first], "zzz")).toEqual([first]);
  });
});
