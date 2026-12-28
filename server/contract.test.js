import test from "node:test";
import assert from "node:assert/strict";

import { tasks, moveTask } from "./contract.js";

test("only the chosen ID moves after a reverse", () => {

  const next = moveTask(
    [...tasks].reverse(),
    3,
    "Done"
  );

  assert.equal(
    next.find((t) => t.id === 3).status,
    "Done"
  );

  assert.equal(
    next.find((t) => t.id === 1).status,
    "To do"
  );
});

test("invalid status is rejected", () => {

  assert.throws(
    () => moveTask(tasks, 1, "Later"),
    /bad status/
  );
});

test("unknown ID is rejected", () => {

  assert.throws(
    () => moveTask(tasks, 99, "Done"),
    /not found/
  );
});