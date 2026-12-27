import * as THREE from "three";
import type { RoomState } from "@/lib/cold-room/timeline";

// The cold room, built from plain boxes. Sizes are in metres.
// It only draws the numbers it is given: all the timing lives in timeline.ts.
const W = 3;
const H = 2.2;
const D = 2.4;
const T = 0.1; // panel thickness
const DOOR_W = 0.9;
const DOOR_H = 1.9;
const SLIDE = 0.8; // how far away a panel starts
const DOOR_OPEN = THREE.MathUtils.degToRad(100);

const BONE = 0xeceeea;
const BONE_2 = 0xe1e4df;
const INK = 0x0f1724;
const INK_SOFT = 0x4a5262;
const COBALT = 0x2340d9;

type Group = "floor" | "walls" | "roof" | "unit" | "doorPanel";
type Vec = [number, number, number];

const sideW = (W - DOOR_W) / 2; // front wall either side of the doorway
const wallH = H - 2 * T; // walls stand on the floor and carry the roof
const wallY = H / 2;

// size, centre when in place, and the direction it slides in from
const PARTS: { group: Group; size: Vec; at: Vec; from: Vec }[] = [
  { group: "floor", size: [W, T, D], at: [0, T / 2, 0], from: [0, -1, 0] },
  { group: "walls", size: [W, wallH, T], at: [0, wallY, -(D - T) / 2], from: [0, 0, -1] },
  { group: "walls", size: [T, wallH, D - 2 * T], at: [-(W - T) / 2, wallY, 0], from: [-1, 0, 0] },
  { group: "walls", size: [T, wallH, D - 2 * T], at: [(W - T) / 2, wallY, 0], from: [1, 0, 0] },
  { group: "walls", size: [sideW, wallH, T], at: [-(DOOR_W + sideW) / 2, wallY, (D - T) / 2], from: [0, 0, 1] },
  { group: "walls", size: [sideW, wallH, T], at: [(DOOR_W + sideW) / 2, wallY, (D - T) / 2], from: [0, 0, 1] },
  { group: "walls", size: [DOOR_W, wallH - DOOR_H, T], at: [0, T + (wallH + DOOR_H) / 2, (D - T) / 2], from: [0, 0, 1] },
  { group: "roof", size: [W, T, D], at: [0, H - T / 2, 0], from: [0, 1, 0] },
  { group: "unit", size: [1.1, 0.4, 0.7], at: [0.6, H + 0.2, -0.3], from: [0, 1, 0] },
];

const COLOURS: Record<Group, number> = {
  floor: INK_SOFT,
  walls: BONE,
  roof: BONE_2,
  unit: INK_SOFT,
  doorPanel: COBALT,
};

/** Width, depth and height lines, each with a small tick at both ends. */
function sizeLines(): THREE.BufferGeometry {
  const gap = 0.22;
  const tick = 0.07;
  const x = W / 2;
  const z = D / 2;
  const p: number[] = [];
  const line = (...points: number[]) => p.push(...points);
  // width, in front of the room
  line(-x, 0, z + gap, x, 0, z + gap);
  line(-x, 0, z + gap - tick, -x, 0, z + gap + tick, x, 0, z + gap - tick, x, 0, z + gap + tick);
  // depth, along the right side
  line(x + gap, 0, -z, x + gap, 0, z);
  line(x + gap - tick, 0, -z, x + gap + tick, 0, -z, x + gap - tick, 0, z, x + gap + tick, 0, z);
  // height, at the front left corner
  line(-x - gap, 0, z, -x - gap, H, z);
  line(-x - gap - tick, 0, z, -x - gap + tick, 0, z, -x - gap - tick, H, z, -x - gap + tick, H, z);
  return new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
}

/** Two fan rings on the front of the cooling unit. */
function fanRings(): THREE.BufferGeometry {
  const p: number[] = [];
  const point = (cx: number, i: number) => {
    const a = (i / 40) * Math.PI * 2;
    p.push(cx + Math.cos(a) * 0.14, Math.sin(a) * 0.14, 0.352);
  };
  for (const cx of [-0.25, 0.25]) {
    for (let i = 0; i < 40; i++) {
      point(cx, i);
      point(cx, i + 1);
    }
  }
  return new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
}

export type RoomScene = {
  apply(state: RoomState): void;
  resize(width: number, height: number): void;
  dispose(): void;
};

export function createRoomScene(canvas: HTMLCanvasElement): RoomScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 4 / 3, 0.1, 50);
  const room = new THREE.Group();
  scene.add(room);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xaab0b8, 2.9));
  const sun = new THREE.DirectionalLight(0xffffff, 1.1);
  sun.position.set(-2.5, 5, 6);
  scene.add(sun);

  const blueprint = new THREE.LineBasicMaterial({ color: COBALT, transparent: true });
  const fan = new THREE.LineBasicMaterial({ color: BONE, transparent: true });

  // One solid and one edge material per group. Fading a THREE.Group does
  // nothing, so the opacity has to be set on the materials themselves.
  const solid = {} as Record<Group, THREE.MeshStandardMaterial>;
  const edge = {} as Record<Group, THREE.LineBasicMaterial>;
  for (const group of Object.keys(COLOURS) as Group[]) {
    solid[group] = new THREE.MeshStandardMaterial({ color: COLOURS[group], roughness: 0.9, transparent: true });
    edge[group] = new THREE.LineBasicMaterial({ color: INK, transparent: true });
  }

  const panel = (group: Group, box: THREE.BufferGeometry) => {
    const mesh = new THREE.Mesh(box, solid[group]);
    mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(box), edge[group]));
    return mesh;
  };

  const moving = PARTS.map(({ group, size, at, from }) => {
    const box = new THREE.BoxGeometry(...size);
    const drawing = new THREE.LineSegments(new THREE.EdgesGeometry(box), blueprint);
    drawing.position.set(...at);
    const mesh = panel(group, box);
    if (group === "unit") {
      drawing.add(new THREE.LineSegments(fanRings(), blueprint));
      mesh.add(new THREE.LineSegments(fanRings(), fan));
    }
    room.add(drawing, mesh);
    return { group, mesh, at: new THREE.Vector3(...at), from: new THREE.Vector3(...from) };
  });

  // The door turns around its left edge, so it hangs from a pivot there.
  const doorBox = new THREE.BoxGeometry(DOOR_W, DOOR_H, 0.08);
  const doorAt = new THREE.Vector3(-DOOR_W / 2, T, D / 2 - T / 2);
  const pivot = new THREE.Group();
  const door = panel("doorPanel", doorBox);
  door.position.set(DOOR_W / 2, DOOR_H / 2, 0);
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.34, 0.07), solid.walls);
  handle.position.set(DOOR_W / 2 - 0.13, 0, 0.07);
  door.add(handle);
  pivot.add(door);
  const doorDrawing = new THREE.LineSegments(new THREE.EdgesGeometry(doorBox), blueprint);
  doorDrawing.position.copy(doorAt).add(door.position);
  room.add(pivot, doorDrawing, new THREE.LineSegments(sizeLines(), blueprint));

  return {
    apply(state) {
      room.rotation.y = state.turn;
      blueprint.opacity = state.lines;
      blueprint.visible = state.lines > 0;
      fan.opacity = state.unit;
      for (const group of Object.keys(COLOURS) as Group[]) {
        const v = state[group];
        solid[group].opacity = v;
        solid[group].transparent = v < 1; // solid panels must hide what is behind them
        edge[group].opacity = v * 0.35;
      }
      for (const { group, mesh, at, from } of moving) {
        mesh.visible = state[group] > 0;
        mesh.position.copy(at).addScaledVector(from, SLIDE * (1 - state[group]));
      }
      pivot.visible = state.doorPanel > 0;
      pivot.position.copy(doorAt);
      pivot.position.z += SLIDE * (1 - state.doorPanel);
      pivot.rotation.y = -DOOR_OPEN * state.door;
      renderer.render(scene, camera);
    },

    resize(width, height) {
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // Step back until the whole room fits, whichever side is tighter.
      const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const distance = Math.max(4.3 / (2 * half), 5 / (2 * half * camera.aspect));
      camera.position.set(0, 1.1 + distance * 0.24, distance);
      camera.lookAt(0, 1.05, 0);
      camera.updateProjectionMatrix();
    },

    dispose() {
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments) o.geometry.dispose();
      });
      blueprint.dispose();
      fan.dispose();
      for (const group of Object.keys(COLOURS) as Group[]) {
        solid[group].dispose();
        edge[group].dispose();
      }
      renderer.dispose();
      // Hand the graphics memory back now, unless the browser already took it.
      if (!renderer.getContext().isContextLost()) renderer.forceContextLoss();
    },
  };
}
