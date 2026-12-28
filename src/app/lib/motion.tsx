import {
  createElement,
  CSSProperties,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

/** 동작 줄이기 설정을 켰는지 */
export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

/** html.motion-ok 가 붙어 있을 때만 등장 효과를 씁니다. */
export function motionEnabled() {
  return (
    typeof document !== "undefined" &&
    document.documentElement.classList.contains("motion-ok")
  );
}

/**
 * 화면에 들어오면 한 번만 is-in 을 붙입니다.
 * 스크립트가 늦거나 관찰이 불가능하면 바로 완성 상태로 둡니다.
 */
/** rootMargin: 화면 아래쪽에서 얼마나 올라와야 보였다고 칠지. 기본은 8% */
export function useInView<T extends Element>(rootMargin = "0px 0px -8% 0px") {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(() => !motionEnabled());

  useEffect(() => {
    if (inView) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, rootMargin]);

  return [ref, inView] as const;
}

interface RevealProps {
  as?: string;
  /** 카드 묶음에서 몇 번째인지. 80ms 간격으로 늦게 나타납니다. */
  index?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  id?: string;
  [key: string]: unknown;
}

export function Reveal({
  as = "div",
  index = 0,
  className = "",
  style,
  children,
  ...rest
}: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>();
  return createElement(
    as,
    {
      ...rest,
      ref,
      className: `reveal${inView ? " is-in" : ""}${className ? " " + className : ""}`,
      style: { ...(style || {}), "--d": `${index * 80}ms` } as CSSProperties,
    },
    children,
  );
}

/** 0에서 목표 숫자까지 1.2초 동안 올라갑니다. */
/** delay: 시작 신호를 받은 뒤 숫자가 올라가기 시작할 때까지 기다리는 시간(ms) */
export function useCountUp(target: number, start: boolean, delay = 0) {
  const [value, setValue] = useState(() => (motionEnabled() ? 0 : target));

  useEffect(() => {
    if (!start) return;
    if (!motionEnabled() || prefersReducedMotion()) {
      setValue(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now() + delay;
    const dur = 1200;
    const tick = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - t0) / dur));
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, delay]);

  return value;
}
