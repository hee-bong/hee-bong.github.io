import { createRoot } from "react-dom/client";
import App from "./app/App.tsx";
import VisualGallery from "./app/VisualGallery.tsx";
import { LanguageProvider } from "./contexts/LanguageContext.tsx";
import "./styles/index.css";

// 등장 효과는 스크립트가 실행되고, 동작 줄이기가 꺼져 있을 때만 켭니다.
// 이 클래스가 없으면 모든 내용이 처음부터 보입니다.
const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
if (!reduce && typeof IntersectionObserver !== "undefined") {
  document.documentElement.classList.add("motion-ok");
}

createRoot(document.getElementById("root")!).render(
  <LanguageProvider>
    {import.meta.env.VITE_GALLERY === "1" ? <VisualGallery /> : <App />}
  </LanguageProvider>
);
