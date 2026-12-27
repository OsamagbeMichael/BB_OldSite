import assert from "node:assert/strict";
import test from "node:test";
import { canRun3D, sectionProgress, stepAt } from "./progress.ts";

test("progress runs from 0 to 1 while the section is held on screen", () => {
  assert.equal(sectionProgress(0, 4000, 1000), 0);
  assert.equal(sectionProgress(-1500, 4000, 1000), 0.5);
  assert.equal(sectionProgress(-3000, 4000, 1000), 1);
});

test("progress never leaves 0 to 1", () => {
  assert.equal(sectionProgress(500, 4000, 1000), 0);
  assert.equal(sectionProgress(-9999, 4000, 1000), 1);
});

test("a section shorter than the screen stays at 0", () => {
  assert.equal(sectionProgress(0, 800, 1000), 0);
  assert.equal(sectionProgress(-100, 1000, 1000), 0);
});

test("each step gets a third of the scroll", () => {
  assert.deepEqual([0, 0.33, 0.34, 0.66, 0.67, 1].map(stepAt), [0, 0, 1, 1, 2, 2]);
});

test("3D needs every condition", () => {
  const able = { reducedMotion: false, saveData: false, webgl2: true };
  assert.equal(canRun3D(able), true);
  assert.equal(canRun3D({ ...able, reducedMotion: true }), false);
  assert.equal(canRun3D({ ...able, saveData: true }), false);
  assert.equal(canRun3D({ ...able, webgl2: false }), false);
});
