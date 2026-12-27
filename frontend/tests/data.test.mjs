import { test } from "node:test";
import assert from "node:assert/strict";
import { nearby, debits, total, money } from "../src/service.ts";
test("inclusive calls and excluded control", () => {
  assert.deepEqual(
    nearby(10).map((r) => r.row),
    [12, 19],
  );
  assert.deepEqual(
    nearby(5).map((r) => r.row),
    [19],
  );
});
test("four minute debits", () => {
  assert.deepEqual(
    debits.map((r) => r.row),
    [42, 43],
  );
  assert.equal(money(total(debits)), "₹5,00,000");
});
import { answer, prompts } from "../src/assistant.ts";
test("scripted questions", () => {
  assert.match(answer(prompts[2]).text, /₹5,00,000/);
  assert.match(answer(prompts[3]).text, /do not establish/);
  assert.deepEqual(answer("other").rows, []);
});
