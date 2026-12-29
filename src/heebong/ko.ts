export const ko = {
  meta: {
    title: "김희성 | Product Manager",
  },
  nav: {
    home: "홈",
    feedback: "피드백",
    menuLabel: "섹션 이동",
    languageLabel: "언어 선택",
    links: [
      { id: "projects", label: "대표 프로젝트" },
      { id: "how-i-work", label: "일하는 방식" },
      { id: "feedback", label: "동료의 이야기" },
      { id: "career", label: "경력과 연락처" },
    ],
  },
  home: {
    role: "Product Manager",
    name: "Hee Sung Kim",
  },
  hero: {
    role: "Product Manager",
    name: "김희성",
    nameEn: "Hee Sung Kim",
    headline: "글로벌 웹 서비스를 기획합니다.",
    // 한 줄 소개를 두 줄로 나눌 위치 (앞에서 몇 번째 단어 뒤에서 줄바꿈)
    headlineBreakAfter: 0,
    // 모바일에서만 "서비스를" 다음에 줄을 바꿉니다.
    headlineMobileBreakAfter: 3, // 0이면 억지로 줄을 바꾸지 않고 폭에 맞춰 자연스럽게 넘깁니다.
    // 단어 뒤에 붙는 작은 아이콘 (단어 순서 0부터): 글로벌 뒤 지구본, 웹 뒤 브라우저, 서비스를 뒤 연필
    headlineIcons: { 0: "globe", 1: "browser", 2: "pencil" } as Record<number, "globe" | "browser" | "pencil">,
    ctaProjects: "프로젝트 보기",
    ctaLinkedIn: "LinkedIn",
    linkedInUrl: "https://www.linkedin.com/in/kimheesung/",
  },
  glance: {
    title: "한눈에 보기",
    // 4개 언어 칩: 대표 프로젝트 1의 결과 문장에 나온 네 언어
    langs: ["한국어", "English", "日本語", "Español"],
    // 화면에는 큰 숫자와 짧은 설명으로, 화면 읽기 도구에는 full 문장으로 읽힙니다.
    items: [
      { num: 5, unit: "년", plus: true, label: "글로벌 웹 서비스 기획", full: "5년 넘게 글로벌 웹 서비스를 기획", graphic: "bar" },
      { num: 10, unit: "개국", plus: true, label: "해외 법인과 요구 조율", full: "10개국 이상의 해외 법인과 요구를 조율", graphic: "dots" },
      { num: 4, unit: "개 언어", plus: false, label: "브랜드 사이트 운영 기획", full: "4개 언어로 운영하는 브랜드 사이트를 기획", graphic: "langs" },
    ],
  },
  projects: {
    title: "대표 프로젝트",
    open: "자세히 보기",
    close: "닫기",
    labels: {
      problem: "문제",
      decision: "판단",
      work: "한 일",
      result: "결과",
      figure: "그림",
    },
    items: [
      {
        slug: "global-site",
        icon: "globe",
        title: "흩어진 해외 사이트를 하나로 통합",
        period: "2021.12-2024.09",
        summary: "제품과 나라마다 나뉘어 있던 사이트를 하나의 구조로 모았습니다.",
        problem:
          "제품 사이트가 8개 이상 따로 운영되고 국가별 사이트도 나뉘어 있었습니다. 나라와 언어에 따라 볼 수 있는 제품과 문의 창구가 달랐습니다.",
        decision:
          "같은 영어 사이트를 보더라도 나라마다 보여 줄 내용이 달랐습니다. 그래서 언어가 아니라 접속한 국가를 기준으로 노출 조건을 정했습니다.",
        work:
          "통합 정보 구조와 국가별 노출 기준, 문의 경로를 기획했습니다. 해외 법인의 요구와 개발 여력을 함께 놓고 출시 순서를 정했습니다.",
        result:
          "한국어, 영어, 일본어, 스페인어로 운영하는 하나의 사이트가 되었습니다. 이후 북미와 남미 사이트까지 넓혔습니다.",
        figure: "merge",
      },
      {
        slug: "learning-platform",
        icon: "badge",
        title: "과제를 제출하고 인증받는 학습 플랫폼",
        period: "2026.02-현재",
        summary: "영상을 보는 데서 끝나지 않고, 직접 실습하고 인증서를 받는 흐름을 만들었습니다.",
        problem: "영상만 제공할 때는 사용자가 로그인하거나 다시 방문할 이유가 부족했습니다.",
        decision:
          "과제형을 먼저 열고 퀴즈와 코스는 뒤에 여는 순서로 나누었습니다. 마케팅 효과와 개발할 수 있는 범위를 함께 따져 정했습니다.",
        work:
          "과제 탐색부터 제출, 전문가 검토, 보완 요청, 인증서 발급까지의 흐름을 기획했습니다. 상태마다 사용자와 운영자가 할 수 있는 일도 정했습니다.",
        result: "2026년 8월에 과제형을, 12월에 퀴즈와 코스를 출시했습니다.",
        figure: "flow",
      },
      {
        slug: "webinar-platform",
        icon: "play",
        title: "웨비나 콘텐츠 플랫폼 개편",
        period: "2026.02-현재",
        summary:
          "영상을 여러 기준으로 골라 볼 수 있게 바꾸면서, 담당자가 콘텐츠를 관리하는 방식도 함께 정리했습니다.",
        problem:
          "웨비나 신청 내역을 고객 관리 도구에서 이어 보고 싶다는 마케팅팀의 요청에서 시작했습니다. 살펴보니 연사의 직함이 바뀌면 게시글마다 고쳐야 했고, 추천 콘텐츠도 매번 사람이 골랐습니다.",
        decision: "요청받은 신청 폼만 연결하지 않고, 콘텐츠를 관리하는 방식까지 같은 개편에 담았습니다.",
        work:
          "콘텐츠와 연사 정보를 한곳에 모으고 분야, 제품, 지역, 난이도 필터를 만들었습니다. 주제가 비슷한 콘텐츠는 자동으로 추천되게 했습니다.",
        result:
          "세 단계로 나누어 열었고, 일본과 호주 법인이 콘텐츠를 직접 등록할 수 있도록 교육과 가이드를 제공했습니다. 한 국가에서 영상 재생이 막혔을 때는 하루 만에 대체 시청 경로를 마련했습니다.",
        figure: "filter",
      },
      {
        slug: "event-calendar",
        icon: "calendar",
        title: "날짜로 찾는 행사 페이지",
        period: "2026.11",
        summary: "큰 배너 중심이던 페이지를 캘린더와 검색으로 찾는 페이지로 바꾸었습니다.",
        problem: "큰 배너가 중심이라 날짜를 기준으로 행사를 찾기 어려운 구조였습니다.",
        decision:
          "배포하기 전에 가설 다섯 가지와 판정 기준을 먼저 정했습니다.",
        work:
          "캘린더, 필터, 검색을 기획하고 행사 상태가 날짜에 맞춰 자동으로 바뀌게 했습니다. 아이디어 발굴부터 배포까지 맡았습니다.",
        result:
          "개편 전후를 4주씩 비교해 미리 정한 기준으로 판정했습니다. 기대에 못 미친 항목도 결과에 그대로 남겼습니다.",
        figure: "calendar",
      },
    ],
  },
  figures: {
    example: "예시 화면",
    merge: {
      caption: "나라와 제품마다 따로 있던 사이트가 하나의 구조로 모입니다.",
      languages: ["한국어", "영어", "일본어", "스페인어"],
    },
    flow: {
      caption: "탐색에서 인증까지 네 단계로 이어지는 흐름",
      steps: ["탐색", "제출", "검토", "인증"],
    },
    filter: {
      caption: "필터를 고르면 목록이 좁혀집니다. 실제 데이터가 아닌 예시입니다.",
      groups: [
        { key: "field", label: "분야", options: ["설계", "해석"] },
        { key: "product", label: "제품", options: ["제품 A", "제품 B"] },
        { key: "region", label: "지역", options: ["아시아", "유럽"] },
        { key: "level", label: "난이도", options: ["입문", "심화"] },
      ],
      items: [
        { title: "예시 웨비나 1", field: "설계", product: "제품 A", region: "아시아", level: "입문" },
        { title: "예시 웨비나 2", field: "해석", product: "제품 B", region: "유럽", level: "심화" },
        { title: "예시 웨비나 3", field: "설계", product: "제품 B", region: "유럽", level: "입문" },
        { title: "예시 웨비나 4", field: "해석", product: "제품 A", region: "아시아", level: "심화" },
        { title: "예시 웨비나 5", field: "설계", product: "제품 A", region: "유럽", level: "심화" },
        { title: "예시 웨비나 6", field: "해석", product: "제품 B", region: "아시아", level: "입문" },
      ],
      all: "전체",
      count: "개",
      empty: "조건에 맞는 예시가 없습니다.",
    },
    calendar: {
      caption: "날짜를 누르면 행사 목록이 바뀝니다. 행사 이름은 예시입니다.",
      weekdays: ["일", "월", "화", "수", "목", "금", "토"],
      dayLabel: "일",
      empty: "이 날짜에는 예시 행사가 없습니다.",
      events: [
        { day: 4, title: "예시 행사 A" },
        { day: 4, title: "예시 행사 B" },
        { day: 11, title: "예시 행사 C" },
        { day: 18, title: "예시 행사 D" },
        { day: 18, title: "예시 행사 E" },
        { day: 25, title: "예시 행사 F" },
      ],
    },
  },
  // 대표 프로젝트 카드의 작은 화면 그림에 쓰는 예시 문구 (실제 데이터 아님)
  mini: {
    site: {
      nav: ["제품", "자료", "문의"],
      lang: "한국어",
      langs: ["한국어", "English", "日本語", "Español"],
      title: "하나의 사이트에서 모든 제품을",
      products: ["제품 A", "제품 B", "제품 C"],
    },
    learn: {
      title: "과제 진행 상태",
      steps: ["과제 탐색", "제출", "전문가 검토", "인증서 발급"],
      done: "완료",
      badge: "인증 완료",
    },
    webinar: {
      chips: ["설계", "제품 A", "아시아", "입문"],
      items: [
        { title: "예시 웨비나 1", meta: "설계, 입문" },
        { title: "예시 웨비나 2", meta: "설계, 심화" },
      ],
    },
    event: {
      month: "예시 달력",
      weekdays: ["일", "월", "화", "수", "목", "금", "토"],
      selected: 11,
      items: [
        { time: "10:00", title: "예시 행사 A" },
        { time: "14:00", title: "예시 행사 B" },
      ],
    },
  },
  otherProjects: {
    title: "그 밖의 프로젝트",
    // 회사 이름 옆 툴팁에 뜨는 한 줄 설명 (각 회사 공식 소개를 바탕으로 정리)
    companyAbout: {
      마이다스아이티: "건물, 교량, 지반 같은 구조물을 해석하고 설계하는 엔지니어링 소프트웨어를 만드는 회사",
      엘라고코리아: "애플과 삼성 기기용 케이스와 액세서리를 만드는 브랜드",
    } as Record<string, string>,
    aboutLabel: "회사 소개",
    items: [
      {
        company: "마이다스아이티",
        name: "통합 계정 전환",
        period: "2022.11-2023.07",
        text: "서비스마다 다르던 로그인 계정을 이메일 하나로 바꾸고, 사용자 유형별 전환 경로와 안내를 설계했습니다.",
      },
      {
        company: "마이다스아이티",
        name: "전사 운영 도구",
        period: "2022.07-2023.07",
        text: "회원과 상품, 약관을 한곳에서 관리하는 내부 도구를 기획했습니다.",
      },
      {
        company: "마이다스아이티",
        name: "엔지니어 커뮤니티",
        period: "2024.09-2026.02",
        text: "구조 엔지니어 60명 이상의 리서치를 바탕으로 경력을 보여 주는 포트폴리오 기능과 AI 콘텐츠 추천 시나리오를 기획했고, 베타 단계까지 진행했습니다.",
      },
      {
        company: "마이다스아이티",
        name: "참여형 캠페인 개선",
        period: "2026.10",
        text: "방문 데이터를 분석해 개선안 열 가지를 제안하고 직접 반영했습니다.",
      },
      {
        company: "엘라고코리아",
        name: "Amazon France 마켓 운영",
        period: "2020.05-2021.05",
        text: "광고와 프로모션, 상품 정보를 관리하고 현지 인플루언서와 영어, 프랑스어로 협업했습니다.",
      },
    ],
  },
  howIWork: {
    title: "일하는 방식",
    items: [
      {
        icon: "layers",
        lead: "서로 다른 요구를 같은 기준으로 정리합니다.",
        example: "해외 법인마다 다른 요청을 공통 구조와 국가별 예외로 나누어 하나의 사이트에 담았습니다.",
      },
      {
        icon: "search",
        lead: "운영 속 불편을 먼저 찾습니다.",
        example:
          "해외 법인이 고객용 자료 목록을 엑셀로 주고받는 모습을 보고, 담당자가 직접 관리할 수 있는 자료 사이트를 만들었습니다.",
      },
      {
        icon: "ruler",
        lead: "결과를 보기 전에 기준을 정합니다.",
        example: "행사 페이지를 배포하기 전에 가설과 판정 기준을 적고, 4주 뒤 그대로 평가했습니다.",
      },
    ],
  },
  feedback: {
    title: "동료의 이야기",
    subtitle: "여러 팀과 협업하며 받은 소중한 피드백들입니다",
    total: "총",
    count: "개의 피드백",
    anonymous: "익명",
    more: "더 보기",
    less: "접기",
  },
  // 먼저 보여 줄 피드백 다섯 개 (feedbackData 순서 번호, 브리프 5번)
  featuredFeedback: [2, 3, 4, 5, 12],
  // 긴 피드백에서 형광펜으로 강조할 구절 (feedbackData 순서 번호: 원문 그대로의 구절)
  feedbackHighlights: {
    0: "새로운 과제나 변화에 대해 두려움 없이 긍정적으로 받아들입니다",
    2: "가장 많은 영역에서 영향력을 펼치고",
    3: "지금까지 전달받은 기획안 중에서도 단연 완성도가 높은 기획안",
    6: "성과 영향에 가장 핵심적인 인물",
    9: "근거를 가지고 소통함",
    10: "서로 다른 관점을 조화롭게 수렴하는 능력",
    12: "설득력 있는 기획을 하는 전문적인 모습",
  } as Record<number, string>,
  career: {
    title: "경력과 연락처",
    experienceTitle: "경력",
    educationTitle: "학력",
    languagesTitle: "언어",
    contactTitle: "연락처",
    present: "현재",
    experience: [
      { company: "마이다스아이티", role: "Product Manager", start: "2021.08", end: null as string | null },
      { company: "엘라고코리아", role: "Europe Marketing Manager", start: "2020.05", end: "2021.05" as string | null },
    ],
    education: [
      { school: "한국외국어대학교", detail: "프랑스어통번역, 경영학 이중전공" },
      { school: "프랑스 리옹 2대학교", schoolFr: "Université Lumière Lyon 2", detail: "교환학생" },
    ],
    languages: [
      { lang: "영어", cert: "OPIc IH" },
      { lang: "프랑스어", cert: "DELF B2" },
    ],
    contact: "LinkedIn",
    linkedInLabel: "프로필 보기",
    emailLabel: "이메일",
    email: "dubudubum@gmail.com",
  },
  footer: {
    backToTop: "맨 위로",
  },
  feedbackData: [
    {
      feedback:
        "일에 몰입하고자 하며, 팀원들이 더 편안하게 협업할 수 있도록 태도와 방식에서도 좋은 영향을 주기 위해 노력합니다. 새로운 과제나 변화에 대해 두려움 없이 긍정적으로 받아들입니다.",
      date: "2026",
    },
    {
      feedback:
        "하는 일이 많음에도 불구하고 맡은 업무들을 잘 해결하고, 좋은 아이디어를 제시하여 팀의 발전에 큰 기여를 하고 있습니다.",
      date: "2026",
    },
    {
      feedback:
        "팀의 기획과 개발 전반에 걸쳐 가장 많은 영역에서 영향력을 펼치고 있으며, 팀원들과 협력하기 위한 기반 작업과 핵심 기획 업무를 병행하며 주도적으로 일하는 모습이 인상적입니다.",
      date: "2026",
    },
    {
      feedback:
        "새로운 기능을 기획하고 기존 기능을 개선하는 과정에서 고객을 정확히 이해하고 치열하게 고민하여, 사용자 관점과 완성도가 높은 결과물을 만들어냅니다. 지금까지 전달받은 기획안 중에서도 단연 완성도가 높은 기획안이라고 생각합니다.",
      date: "2026",
    },
    {
      feedback:
        "일을 잘하는 것이 무엇인지, 센스 있게 일한다는 것이 어떤 것인지 잘 보여줍니다. 팀워크와 협업에서도 뛰어나며, 긍정적인 에너지가 매우 인상적입니다.",
      date: "2026",
    },
    {
      feedback:
        "어려운 업무에도 항상 긍정적인 생각으로 임하는 모습이 좋아요. 희성님의 밝음이 있기에 성과를 함께 만들어 나가는 과정이 즐거웠습니다.",
      date: "2025",
    },
    {
      feedback:
        "프로젝트 관리, 이슈 관리부터 시작하여 실무 성과에까지 가장 많은 영향을 끼칩니다. 성과 영향에 가장 핵심적인 인물이면서, 본인의 책임을 끝까지 다하는 모습이 인상적입니다.",
      date: "2025",
    },
    {
      feedback:
        "팀의 다양한 업무 영역에서 모두 활약하고 있으며 동료들의 어려움을 같이 고민하고 있음. 팀 목표에 잘 정렬되어 주도적으로 일하고 있음.",
      date: "2025",
    },
    {
      feedback: "필요한 부분들에 대해서 빠르게 캐치하고 업무를 꼼꼼히 주도적으로 잘 진행합니다.",
      date: "2025",
    },
    {
      feedback:
        "진행하고 있는 과제들에 마케팅적인 역량을 활용하여 다양한 성과 중심적 결론을 도출해냄. 과제를 진행함에 있어 본인의 역할을 스스로 찾아내고 잘 대응함. 소통 과정에서 긍정적인 자세와 상대방의 의견을 집중하고 자신의 결과를 만들어 낼 수 있도록 지원함. 폭넓은 시각으로 과제를 바라보고 문제 해결에서 역할을 수행함. 의사결정을 위해 객관적으로 판단하려고 노력하고 근거를 가지고 소통함.",
      date: "2024",
    },
    {
      feedback:
        "성실함을 기반으로 맡은 업무를 철저히 수행하며, 매사에 밝고 긍정적인 태도로 팀 분위기를 활기차게 만들어 주십니다. 친화력이 뛰어나 다양한 팀원과 원활히 소통하며, 협업의 중심 역할을 하고 계세요. 긍정적인 에너지는 회의나 프로젝트 진행 중에도 자연스럽게 퍼져, 모두가 동기를 잃지 않고 목표를 향해 나아가게 합니다. 또한 상대방의 의견을 존중하며 서로 다른 관점을 조화롭게 수렴하는 능력을 발휘해, 복잡한 프로젝트에서도 구성원 간의 화합을 이끌어내시는 것 같아요.",
      date: "2024",
    },
    {
      feedback:
        "성실한 노력과 밝은 성격이 만나, 기획 과정의 효율성과 즐거움을 동시에 추구하는 본받고 싶은 기획자입니다.",
      date: "2024",
    },
    {
      feedback:
        "맡은 일에 대해 모두 수긍하면서 완벽하게 해내려고 노력하는 모습이 귀감이 되었습니다. 기획 뿐만 아니라 스프린트 일정을 관리한다거나, 이전 팀에서 맡은 업무를 불만 없이 책임감으로 지금도 열심히 해내는 모습이 긍정적이었습니다. 또한, 기획 내용에 자신의 목적성이 들어가 있어 설득력 있는 기획을 하는 전문적인 모습까지 정말 좋았습니다.",
      date: "2024",
    },
  ],
};
