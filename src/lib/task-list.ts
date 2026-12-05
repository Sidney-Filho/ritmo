import type { Task, TaskInput } from "@/types/task";

/*
  Pure functions that turn one list of tasks into the next one.
  They never change the list they receive and know nothing about React or
  storage, so they are easy to test and the UI stays simple.
*/

/** Flips the completed flag of one task. */
export function toggleTask(tasks: Task[], id: string): Task[] {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task,
  );
}

/** Replaces the editable fields of one task; its id and completed state stay. */
export function updateTask(tasks: Task[], id: string, input: TaskInput): Task[] {
  return tasks.map((task) => (task.id === id ? { ...task, ...input } : task));
}

/** Removes one task. An unknown id changes nothing. */
export function deleteTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((task) => task.id !== id);
}
