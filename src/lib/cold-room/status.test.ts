import assert from "node:assert/strict";
import test from "node:test";
import { coldRoomStatus } from "./status.ts";

test("-18 is cold enough: OK", () => {
  assert.equal(coldRoomStatus(-18), "OK");
});

test("-11 is too warm: Alert", () => {
  assert.equal(coldRoomStatus(-11), "Alert");
});

test("-15 is exactly on the limit: still OK", () => {
  assert.equal(coldRoomStatus(-15), "OK");
});

test("-14 is just past the limit: Alert", () => {
  assert.equal(coldRoomStatus(-14), "Alert");
});
