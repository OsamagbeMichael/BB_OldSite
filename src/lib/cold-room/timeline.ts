import { createTimeline } from "animejs";

/**
 * Everything the picture needs, as plain numbers. The timeline changes them;
 * the 3D scene only reads them. Neither knows about the other.
 *
 * Panels go 0 (still only a drawing) to 1 (solid and in place).
 */
export type RoomState = {
  lines: number; // blueprint lines: 1 visible, 0 gone
  turn: number; // which way the room faces, in radians
  floor: number;
  walls: number;
  roof: number;
  unit: number; // cooling unit
  doorPanel: number; // the door arriving, not opening
  door: number; // 0 shut, 1 open
  tempC: number;
};

const COLD = -18;
const WARM = -11;

/** 300 long: Blueprint is 0-100, Build is 100-200, Run is 200-300. */
export function createRoomTimeline(): { state: RoomState; seek(progress: number): void } {
  const state: RoomState = {
    lines: 1,
    turn: -0.6,
    floor: 0,
    walls: 0,
    roof: 0,
    unit: 0,
    doorPanel: 0,
    door: 0,
    tempC: COLD,
  };

  // It never plays by itself: the scroll position decides where it is.
  const timeline = createTimeline({ autoplay: false, defaults: { ease: "inOut(2)" } });

  timeline
    .add(state, { turn: -0.35, duration: 300, ease: "linear" }, 0)
    // Build: panels slide in to fill the drawing, then the lines fade.
    .add(state, { floor: 1, duration: 25 }, 100)
    .add(state, { walls: 1, duration: 35 }, 120)
    .add(state, { roof: 1, duration: 25 }, 150)
    .add(state, { lines: 0, duration: 38 }, 160)
    .add(state, { unit: 1, duration: 20 }, 165)
    .add(state, { doorPanel: 1, duration: 20 }, 175)
    // Run: door opens, it warms up, the door shuts, it cools again.
    .add(state, { door: 1, duration: 20 }, 205)
    .add(state, { tempC: WARM, duration: 30, ease: "linear" }, 220)
    .add(state, { door: 0, duration: 15 }, 255)
    .add(state, { tempC: COLD, duration: 25, ease: "linear" }, 270);

  return {
    state,
    seek: (progress) => {
      timeline.seek(progress * 300);
    },
  };
}

/** The temperature as shown. The alert rule gets this same number, so they always agree. */
export function shownTemp(state: RoomState): number {
  return Math.round(state.tempC);
}
