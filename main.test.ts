import assert from "node:assert/strict";
import test from "node:test";

import { LINE } from "./main.ts";

test("entry is a single line", () => {
  assert.equal(typeof LINE, "string");
  assert.ok(LINE.length > 0);
  assert.ok(!LINE.includes("\n"));
  assert.ok(!LINE.includes("\r"));
});

test("entry is at most 140 characters", () => {
  assert.ok(LINE.length <= 140, `length was ${LINE.length}`);
});

test("entry mentions 1% or battery", () => {
  assert.match(LINE, /1%|battery/i);
});
