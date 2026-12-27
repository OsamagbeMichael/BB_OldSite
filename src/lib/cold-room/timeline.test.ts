import assert from "node:assert/strict";
import test from "node:test";
import { createRoomTimeline, shownTemp, type RoomState } from "./timeline.ts";

const panels = ["floor", "walls", "roof", "unit", "doorPanel"] as const;
const fields = ["lines", "turn", ...panels, "door", "tempC"] as const;

// Anime adds a hidden key to the object, so compare our own fields only.
const near = (a: RoomState, b: RoomState) => {
  for (const f of fields) {
    assert.ok(Math.abs(a[f] - b[f]) < 0.001, `${f}: ${a[f]} should be ${b[f]}`);
  }
};

test("start: only a drawing, shut and cold", () => {
  const { state, seek } = createRoomTimeline();
  seek(0);
  assert.equal(state.lines, 1);
  for (const p of panels) assert.equal(state[p], 0, p);
  assert.equal(state.door, 0);
  assert.equal(state.tempC, -18);
});

test("start is right even before the first seek", () => {
  const { state } = createRoomTimeline();
  assert.equal(state.lines, 1);
  assert.equal(state.tempC, -18);
});

test("alert moment: solid, door open, -11", () => {
  const { state, seek } = createRoomTimeline();
  seek(252 / 300);
  assert.equal(state.lines, 0);
  for (const p of panels) assert.equal(state[p], 1, p);
  assert.equal(state.door, 1);
  assert.equal(state.tempC, -11);
});

test("end: solid, shut and cold again", () => {
  const { state, seek } = createRoomTimeline();
  seek(1);
  assert.equal(state.lines, 0);
  for (const p of panels) assert.equal(state[p], 1, p);
  assert.equal(state.door, 0);
  assert.equal(state.tempC, -18);
});

test("jumping around always lands on the same picture", () => {
  const jumpy = createRoomTimeline();
  for (const target of [0.5, 0.6, 0.75, 0.84, 0.95, 1, 0]) {
    jumpy.seek(1);
    jumpy.seek(0);
    jumpy.seek(target);
    const fresh = createRoomTimeline();
    fresh.seek(target);
    near(jumpy.state, fresh.state);
  }
});

test("the shown temperature is a whole number", () => {
  const { state } = createRoomTimeline();
  assert.equal(shownTemp({ ...state, tempC: -14.6 }), -15);
});
