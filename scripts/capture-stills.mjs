// Remakes the three Process pictures from the real 3D room.
// Run the site first (npm run dev), then: npm run stills
// It overwrites public/process/{blueprint,build,run}.webp and nothing else.
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const SITE = process.argv[2] ?? "http://localhost:3000";
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUT = join(import.meta.dirname, "../public/process");
// 4:3. Lines are always 1 px thick, so a bigger picture means fainter lines on a phone.
const WIDTH = 900;
const HEIGHT = 675;
const QUALITY = 80;

// How far through the scroll each picture is taken (0 to 1).
const SHOTS = { blueprint: 0.17, build: 0.53, run: 252 / 300 };

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// A Chrome with no window and its own empty profile, so yours is never touched.
const profile = mkdtempSync(join(tmpdir(), "stills-"));
const chrome = spawn(CHROME, [
  "--headless=new",
  "--remote-debugging-port=0",
  `--user-data-dir=${profile}`,
  "--no-first-run",
  "--hide-scrollbars",
  "about:blank",
]);

try {
  const port = await new Promise((resolve, reject) => {
    let log = "";
    chrome.on("error", reject);
    chrome.stderr.on("data", (d) => {
      log += d;
      const found = log.match(/ws:\/\/[^:]+:(\d+)/);
      if (found) resolve(found[1]);
    });
  });
  const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const socket = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
  await new Promise((r) => (socket.onopen = r));

  // Send Chrome a command and wait for its answer.
  let id = 0;
  const waiting = new Map();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    waiting.get(message.id)?.(message.result);
  };
  const send = (method, params = {}) =>
    new Promise((r) => {
      waiting.set(++id, r);
      socket.send(JSON.stringify({ id, method, params }));
    });
  const run = async (expression) =>
    (await send("Runtime.evaluate", { expression, returnByValue: true })).result.value;

  // At this window size the picture area is just over 900 px across.
  await send("Emulation.setDeviceMetricsOverride", { width: 1520, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: SITE });

  const scrollTo = (progress) =>
    run(`(() => {
      const wrap = document.querySelector(".process-wrap");
      if (!wrap) return;
      const { top, height } = wrap.getBoundingClientRect();
      scrollTo({ top: scrollY + top + ${progress} * (height - innerHeight), behavior: "instant" });
    })()`);

  let ready = false;
  for (let i = 0; i < 100 && !ready; i++) {
    await wait(200);
    await scrollTo(0.01);
    ready = await run(`document.querySelector(".process-wrap")?.dataset["3d"] === "ready"`);
  }
  if (!ready) throw new Error(`The 3D room never appeared at ${SITE}. Is the site running?`);

  // The words are page text, so they must not be baked into the pictures.
  // See-through background: compression shifts colours a little, and a baked-in
  // page colour would show as a faint box.
  await run(`document.head.insertAdjacentHTML("beforeend",
    "<style>[data-readout]{visibility:hidden} html,body{background:transparent!important}</style>")`);
  await send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });

  mkdirSync(OUT, { recursive: true });
  for (const [name, progress] of Object.entries(SHOTS)) {
    await scrollTo(progress);
    await wait(900); // let the scroll and fades settle
    const box = await run(`(() => {
      const { x, y, width } = document.querySelector("[data-stage]").getBoundingClientRect();
      return { x: Math.round(x + scrollX), y: Math.round(y + scrollY), stage: width };
    })()`);
    if (box.stage < WIDTH) throw new Error(`Picture area is only ${box.stage} px wide; it needs ${WIDTH}.`);
    const { data } = await send("Page.captureScreenshot", {
      format: "webp",
      quality: QUALITY,
      clip: { x: box.x, y: box.y, width: WIDTH, height: HEIGHT, scale: 1 },
    });
    const file = Buffer.from(data, "base64");
    writeFileSync(join(OUT, `${name}.webp`), file);
    console.log(`${name}.webp  ${Math.round(file.length / 1024)} KB`);
  }
} finally {
  const closed = new Promise((r) => chrome.once("close", r));
  chrome.kill();
  await Promise.race([closed, wait(3000)]);
  rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}
process.exit(0);
