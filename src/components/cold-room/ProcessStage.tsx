"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { canRun3D, sectionProgress, stepAt } from "@/lib/cold-room/progress";
import { coldRoomStatus } from "@/lib/cold-room/status";
import { process } from "@/lib/content";
import type { RoomScene } from "./scene";

// When the section holds still and follows the scroll. Must match globals.css.
const HELD = "(prefers-reduced-motion: no-preference)";
const SIZES = "3.0 × 2.4 × 2.2 m";
const degrees = (t: number) => `${t < 0 ? "−" : ""}${Math.abs(t)}°`;

function hasWebGL2() {
  const gl = document.createElement("canvas").getContext("webgl2");
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return Boolean(gl);
}

function allowed() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return canRun3D({
    reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
    saveData: Boolean(connection?.saveData),
    webgl2: hasWebGL2(),
  });
}

/**
 * The page is complete without any of the code in the effect: three stills
 * and three texts. The effect picks the current step while scrolling and, where
 * the browser can draw it, fetches the 3D room and lays it over the stills.
 */
export default function ProcessStage() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bigRef = useRef<HTMLSpanElement>(null);
  const smallRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    if (!wrap || !stage) return;

    const held = matchMedia(HELD);
    let live: { draw(p: number): void; scene: RoomScene; stop(): void } | null = null;
    let near = false;
    let loading = false;
    let broken = false; // after a failure we keep the stills and don't try again
    let gone = false; // the component has left the page
    let drawn = -1;
    let raf = 0;

    const stop = () => {
      live?.stop();
      live = null;
      drawn = -1;
      delete wrap.dataset["3d"];
    };
    const giveUp = () => {
      broken = true;
      stop();
    };

    const update = () => {
      raf = 0;
      if (!held.matches) return;
      const { top, bottom, height } = wrap.getBoundingClientRect();
      const p = sectionProgress(top, height, window.innerHeight);
      wrap.dataset.step = String(stepAt(p));
      const onScreen = bottom > 0 && top < window.innerHeight;
      if (!live || p === drawn || !onScreen) return;
      try {
        live.draw(p);
        drawn = p;
        wrap.dataset["3d"] = "ready";
      } catch {
        giveUp();
      }
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const load = async () => {
      if (live || loading || broken || !near || !held.matches || !allowed()) return;
      loading = true;
      const canvas = document.createElement("canvas");
      try {
        const [{ createRoomTimeline, shownTemp }, { createRoomScene }] = await Promise.all([
          import("@/lib/cold-room/timeline"),
          import("./scene"),
        ]);
        if (gone || !held.matches) return;
        const { state, seek } = createRoomTimeline();
        const scene = createRoomScene(canvas);
        canvas.addEventListener("webglcontextlost", giveUp);
        stage.prepend(canvas);
        const resize = new ResizeObserver(() => {
          if (!stage.clientWidth) return;
          scene.resize(stage.clientWidth, stage.clientHeight);
          drawn = -1;
          update(); // redraw in the same frame, or the canvas flashes empty
        });
        live = {
          scene,
          draw(p) {
            seek(p);
            scene.apply(state);
            const step = stepAt(p);
            const temp = shownTemp(state);
            if (bigRef.current) bigRef.current.textContent = step === 2 ? degrees(temp) : "";
            if (smallRef.current) smallRef.current.textContent = [SIZES, "", coldRoomStatus(temp)][step];
          },
          stop() {
            resize.disconnect();
            canvas.removeEventListener("webglcontextlost", giveUp);
            scene.dispose();
            canvas.remove();
          },
        };
        resize.observe(stage);
      } catch {
        if (!gone) giveUp();
      } finally {
        loading = false;
      }
    };

    // It sits right under the hero, so fetch only once it peeks in: loading any
    // earlier would compete with the hero's opening animation.
    const watcher = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        load();
      },
      { rootMargin: "-1px 0px" },
    );
    const onLayout = () => {
      if (held.matches) load();
      else stop();
      queue();
    };

    watcher.observe(wrap);
    held.addEventListener("change", onLayout);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    queue();
    return () => {
      gone = true;
      watcher.disconnect();
      held.removeEventListener("change", onLayout);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(raf);
      stop();
    };
  }, []);

  return (
    <div ref={wrapRef} className="process-wrap" data-step="0">
      <div className="process-hold">
        <div className="process-steps">
          {process.map((p, i) => (
            <article key={p.step} className="process-step">
              <div className="process-still">
                <Image
                  src={p.still}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 60vw, 90vw"
                  className="object-contain"
                />
                <p className="process-readout" data-readout>
                  <span className="process-temp">{i === 2 ? degrees(-11) : ""}</span>
                  <span className="label">{[SIZES, "", coldRoomStatus(-11)][i]}</span>
                </p>
              </div>
              <div className="process-text">
                <h3 className="text-lg font-medium tracking-[-0.02em]">{p.step}</h3>
                <p>{p.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div ref={stageRef} className="process-stage" data-stage aria-hidden>
          <p className="process-readout" data-readout>
            <span ref={bigRef} className="process-temp" />
            <span ref={smallRef} className="label" />
          </p>
        </div>
        <p className="process-note label text-ink-soft">Illustration, not live data</p>
      </div>
    </div>
  );
}
