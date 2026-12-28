/**
 * 예시 화면을 칸 너비에 맞게 보여 줍니다.
 * - 칸이 기준 너비보다 넓으면 원래 크기 그대로 둡니다.
 * - 좁으면 비율을 지킨 채 줄입니다.
 * - fluidBelow보다 좁으면 줄이지 않고 그대로 넣어, 예시 화면이 모바일 배치로 바뀌게 합니다.
 * - minScale이 있으면 그보다 작게 줄이지 않고, 넘치는 오른쪽은 잘라 냅니다(썸네일용).
 */
import { type ReactNode, useLayoutEffect, useRef, useState } from "react";

export function Scaled({
  width,
  height,
  fluidBelow,
  minScale,
  children,
}: {
  width: number;
  height: number;
  fluidBelow?: number;
  minScale?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => setW(el.clientWidth);
    read();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const fluid = fluidBelow !== undefined && w !== null && w < fluidBelow;
  const fit = w === null ? 1 : Math.min(1, w / width);
  const scale = minScale ? Math.max(minScale, fit) : fit;

  return (
    <div ref={ref} className="mk-scaled" style={fluid ? undefined : { height: height * scale }}>
      {fluid ? (
        children
      ) : (
        <div
          style={{
            width,
            height,
            transform: scale < 1 ? `scale(${scale})` : undefined,
            transformOrigin: "top left",
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}
