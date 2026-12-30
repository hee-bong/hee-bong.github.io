/**
 * 움직이는 예시 화면의 공통 틀.
 * - 높이 340px로 고정해 움직이는 동안 상세 창 높이가 바뀌지 않습니다.
 * - 화면에 보일 때만 시간이 흐르고, 상세 창을 다시 열면(새로 그려지면) 처음부터 시작합니다.
 * - 멈춤 버튼으로 세우고 다시 움직일 수 있습니다. 동작 줄이기를 켜면 완성된 장면에서 멈춰 있습니다.
 * - 장면은 "지금이 한 바퀴 중 몇 ms인지(t)"만 받아 그립니다. 마지막 2초는 완성된 장면에서 쉬는 시간입니다.
 */
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Pause, Play } from "../mockups/icons";
import { prefersReducedMotion } from "../../lib/motion";
import "../mockups/mock.css";
import "./motion-mocks.css";

export interface SceneProps {
  /** 한 바퀴 안의 시간(ms) */
  t: number;
}

export interface SceneDef {
  /** 한 바퀴 길이(ms). 마지막 2초는 완성된 장면에서 멈춰 있는 시간입니다. */
  loop: number;
  /** 완성된 장면이 보이는 시각(ms). 동작 줄이기와 멈춤에서 씁니다. */
  done: number;
  alt: string;
  render: (p: SceneProps) => ReactNode;
}

const LABELS = { sample: "예시 화면", pause: "움직임 멈추기", play: "움직임 다시 보기" };

export function Stage({ scene }: { scene: SceneDef }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = prefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [t, setT] = useState(reduced ? scene.done : 0);
  const tRef = useRef(t);

  // 화면에 보이는지
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver((es) => setVisible(es.some((e) => e.isIntersecting)), {
      threshold: 0.3,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // 시간 흐르게 하기
  useEffect(() => {
    if (reduced || paused || !visible) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      tRef.current = (tRef.current + dt) % scene.loop;
      setT(tRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, paused, visible, scene.loop]);

  return (
    <figure ref={ref} className="mk mm-stage">
      <figcaption className="sr-only">{scene.alt}</figcaption>
      <span className="mm-sample mk-meta">{LABELS.sample}</span>
      {!reduced && (
        <button
          type="button"
          className="mm-pause"
          aria-pressed={paused}
          aria-label={paused ? LABELS.play : LABELS.pause}
          title={paused ? LABELS.play : LABELS.pause}
          onClick={() => setPaused((v) => !v)}
        >
          {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
        </button>
      )}
      <div className="mm-scene" aria-hidden="true">
        {scene.render({ t })}
      </div>
    </figure>
  );
}

/* ---------- 장면을 만들 때 쓰는 도구 ---------- */

/** start에서 end 사이의 진행 정도(0~1) */
export function seg(t: number, start: number, end: number) {
  if (t <= start) return 0;
  if (t >= end) return 1;
  return (t - start) / (end - start);
}

/** 부드럽게 멈추는 곡선 */
export function ease(p: number) {
  return 1 - Math.pow(1 - p, 3);
}

/** 버튼이 at에서 살짝 눌렸다 올라옵니다. */
export function pressed(t: number, at: number) {
  return t >= at && t < at + 180;
}

/** start부터 한 글자씩 나타나는 글자 */
export function typed(text: string, t: number, start: number, perChar: number) {
  if (t < start) return "";
  return text.slice(0, Math.min(text.length, Math.floor((t - start) / perChar) + 1));
}
