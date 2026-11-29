// Kept apart from actions.ts: a "use server" file may only export async functions.
export type FormState = {
  status: "idle" | "success" | "error";
  message: string | null;
  fieldErrors: Record<string, string>;
  values: Record<string, string>;
};

export const idleState: FormState = {
  status: "idle",
  message: null,
  fieldErrors: {},
  values: {},
};
