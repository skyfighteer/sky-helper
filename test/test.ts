import assert from "node:assert/strict";
import test from "node:test";
import {
  clamp,
  deDuplicateArray,
  hasText,
  hasWhiteSpace,
  mergeArrays
} from "../dist/index.mjs";

test("mergeArrays flattens nested arrays", () => {
  assert.deepEqual(mergeArrays([1, [2]], 3, [[4]]), [1, 2, 3, 4]);
});

test("deDuplicateArray keeps the first occurrence of each item", () => {
  assert.deepEqual(deDuplicateArray([1, 2, 1, 3, 2]), [1, 2, 3]);
});

test("string helpers recognize text and whitespace", () => {
  assert.equal(hasText("  hello  "), true);
  assert.equal(hasText(" \n\t "), false);
  assert.equal(hasWhiteSpace("hello world"), true);
  assert.equal(hasWhiteSpace("helloworld"), false);
});

test("clamp handles bounds in either order", () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-1, 0, 10), 0);
  assert.equal(clamp(11, 0, 10), 10);
  assert.equal(clamp(5, 10, 0), 5);
});
