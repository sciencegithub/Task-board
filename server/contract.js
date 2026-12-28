export const STATES = [
  "To do",
  "In progress",
  "Done"
];

export const tasks = [
  {
    id: 1,
    title: "Draft landing page",
    status: "To do",
    created_at: "2026-12-28T10:00:00+05:30"
  },
  {
    id: 2,
    title: "Review copy",
    status: "In progress",
    created_at: "2026-12-28T10:05:00+05:30"
  },
  {
    id: 3,
    title: "Draft landing page",
    status: "To do",
    created_at: "2026-12-28T10:10:00+05:30"
  }
];

export function moveTask(list, id, status) {

  if (!STATES.includes(status)) {
    throw new Error("bad status");
  }

  if (!list.some((t) => t.id === id)) {
    throw new Error("not found");
  }

  return list.map((t) =>
    t.id === id
      ? { ...t, status }
      : t
  );
}