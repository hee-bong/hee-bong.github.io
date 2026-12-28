// 예시 화면 미리보기 전용 빌드. 사이트 빌드(vite.config.ts)와 따로 돌고, 배포하지 않습니다.
import { defineConfig } from "vite";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  root: path.resolve(__dirname, "src/mockups-preview"),
  base: "./",
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "/tmp/work/mkb",
    emptyOutDir: true,
  },
});
