/** 비교용: 꼭 필요한 예시 화면만 한 페이지에 모아 봅니다. VITE_GALLERY=1로 만들 때만 씁니다. */
import { useLanguage } from "../contexts/LanguageContext";
import { SCENES } from "./components/motion-mocks/scenes";
import { Stage } from "./components/motion-mocks/Stage";

const PICK = ["exp-2-4", "exp-4-5", "exp-3-2", "exp-4-1", "exp-1-2", "exp-6-1", "exp-6-2", "exp-6-3", "exp-6-4"];

export default function VisualGallery() {
  const { t } = useLanguage();
  const items = PICK.map((slug) => t.projectCatalog.items.find((x) => x.slug === slug)).filter(
    (x): x is NonNullable<typeof x> => Boolean(x && SCENES[x.slug]),
  );
  return (
    <main className="vg">
      <header className="vg-head">
        <h1>꼭 필요한 비주얼만 모아 보기</h1>
        <p>상세 창에 남길 예시 화면 {items.length}개예요. 번호로 알려 주면 그것만 고칠게요.</p>
      </header>
      <ol className="vg-grid">
        {items.map((it, i) => (
          <li key={it.slug} className="vg-item">
            <h2>
              <span className="vg-num">{i + 1}</span>
              {it.title}
            </h2>
            <p className="vg-text">{it.text}</p>
            <Stage scene={SCENES[it.slug]} />
          </li>
        ))}
      </ol>
    </main>
  );
}
