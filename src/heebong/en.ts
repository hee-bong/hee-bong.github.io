import { ko } from "./ko";
// 영어 문구. 한국어(ko.ts)와 같은 사실만 담습니다. 예시 화면(목업) 안의 글자는 한국어 그대로입니다.
// 대표 프로젝트 문구 (한국어와 같은 순서: 해외 사이트, 통합 계정, 학습 플랫폼, 웨비나)
const PROJECTS = [{"title": "Unifying scattered overseas sites into one", "summary": "Brought sites that were split by product and country into a single structure.", "problem": "More than 8 product sites were run separately, and country sites were split as well. The products and contact channels people could see differed by country and language.", "decision": "Even on the same English site, each country needed to see different content. So I set visibility rules by the visitor's country, not by language.", "work": "Planned the unified information architecture, the country visibility rules and the contact paths. Set the launch order by weighing the overseas subsidiaries' requests against development capacity.", "result": "It became one site operated in Korean, English, Japanese and Spanish. It later expanded to the North and South American sites."}, {"title": "Unifying per-service accounts into one email account", "summary": "Designed, by user type, how existing users move over to the new login.", "problem": "Each product and service had its own way to log in, so one person had to manage several accounts.", "decision": "Split the migration into three paths depending on whether users had verified information and whether they were domestic or overseas. During the transition, both the old ID and email login were allowed.", "work": "Redesigned sign-in, sign-up, account recovery, profile editing and account deletion. Also defined how to handle exceptions, such as an email that is already in use.", "result": "Guided users through emails, pop-ups and FAQs while tracking the migration, and opened the new account platform in July 2023."}, {"title": "A learning platform for submitting assignments and earning certificates", "period": "2026.02-Present", "summary": "Built a flow where learners don't stop at watching videos but practice hands-on and earn a certificate.", "problem": "When only videos were offered, users had little reason to log in or come back.", "decision": "Split the launch so assignments opened first and quizzes and courses came later, weighing marketing impact against what could be built.", "work": "Planned the flow from finding an assignment to submission, expert review, revision requests and certificate issuance. Also defined what users and operators can do at each status.", "result": "Launched assignments in August 2026, and quizzes and courses in December."}, {"title": "Revamping the webinar content platform", "period": "2026.02-Present", "summary": "Made videos browsable by several criteria, and reorganized how staff manage content at the same time.", "problem": "It started with a request from the marketing team to follow webinar sign-ups in the customer management tool. Looking closer, a change in a speaker's job title meant editing every post, and recommended content was picked by hand each time.", "decision": "Instead of only connecting the requested sign-up form, I brought the way content is managed into the same revamp.", "work": "Brought content and speaker information into one place and built filters for field, product, region and level. Content on similar topics is now recommended automatically.", "result": "Opened in three phases, and provided training and guides so the Japan and Australia subsidiaries could publish content themselves. When video playback was blocked in one country, set up an alternative way to watch within a day."}];

export const en = {
  ...ko,
  meta: { title: "Hee Sung Kim | Product Manager" },
  nav: {
    ...ko.nav,
    home: "Home",
    feedback: "Feedback",
    menuLabel: "Go to section",
    languageLabel: "Language",
    links: [
      { id: "projects", label: "Projects" },
      { id: "feedback", label: "What colleagues say" },
      { id: "career", label: "Career and contact" },
    ],
  },
  home: { role: "Product Manager", name: "Hee Sung Kim" },
  hero: {
    ...ko.hero,
    role: "Product Manager",
    name: "Hee Sung Kim",
    headline: "I plan global web services.",
    headlineBreakAfter: 0,
    headlineMobileBreakAfter: 0,
    headlineIcons: { 1: "pencil", 2: "globe", 3: "browser" } as Record<number, "globe" | "browser" | "pencil">,
    ctaProjects: "View projects",
  },
  glance: {
    ...ko.glance,
    title: "At a glance",
    items: [
      { num: 5, unit: "+ years", plus: true, label: "planning global web services", full: "5+ years planning global web services", graphic: "bar" },
      { num: 10, unit: "+ countries", plus: true, label: "aligning overseas subsidiaries", full: "10+ countries of overseas subsidiaries, aligning their requests", graphic: "dots" },
      { num: 4, unit: " languages", plus: false, label: "on one brand site", full: "4 languages on a brand site I planned", graphic: "langs" },
    ],
  },
  projects: {
    title: "Featured projects",
    open: "View details",
    close: "Close",
    labels: {"problem": "Problem", "decision": "Decision", "work": "What I did", "result": "Result", "figure": "Figure"},
    items: ko.projects.items.map((it, i) => ({ ...it, ...PROJECTS[i] })),
  },
  otherProjects: {
    title: "Other projects",
    companyAbout: {"MIDAS IT": "A company that makes engineering software for analyzing and designing structures such as buildings, bridges and ground", "elago Korea": "A brand that makes cases and accessories for Apple and Samsung devices"} as Record<string, string>,
    aboutLabel: "About",
    items: [
      { company: "MIDAS IT", name: "Company-wide operations tool", period: "2022.07-2023.07", text: "Planned an internal tool to manage members, products and terms in one place." },
      { company: "MIDAS IT", name: "Engineer community", period: "2024.09-2026.02", text: "Based on research with more than 60 structural engineers, planned a portfolio feature that shows their careers and AI content recommendation scenarios, and took it to the beta stage." },
      { company: "MIDAS IT", name: "Participatory campaign improvements", period: "2026.10", text: "Analyzed visit data, proposed ten improvements and applied them myself." },
      { company: "MIDAS IT", name: "Event page redesign", period: "2026.11", text: "Turned a page built around large banners into one where events are found by calendar and search, and compared four weeks before and after." },
      { company: "elago Korea", name: "Amazon France marketplace", period: "2020.05-2021.05", text: "Managed ads, promotions and product listings, and worked with local influencers in English and French." },
    ],
  },
  feedback: {
    ...ko.feedback,
    title: "What colleagues say",
    subtitle: "Feedback I received while working with many teams",
    total: "Total",
    count: "pieces of feedback",
    anonymous: "Anonymous",
    more: "Show more",
    less: "Show less",
  },
  feedbackHighlights: {
    0: "Embraces new challenges and changes with a fearless and positive mindset",
    1: "contributes greatly to the team's development by presenting innovative ideas",
    2: "influence across the broadest range of areas",
    3: "by far the most polished proposal I've received to date",
    4: "what it means to work well and with finesse",
    5: "brought about natural, positive interactions",
    6: "find a way to solve it, act on it and deliver an output",
    7: "always thinking from the customer's point of view",
    8: "working together to achieve results",
    9: "central to performance impact",
    10: "works proactively in alignment with team goals",
    11: "Quickly identifies what's needed",
    12: "communicates with evidence",
    13: "harmoniously integrate different perspectives",
    14: "where diligent effort meets a bright personality, pursuing both efficiency and enjoyment",
    15: "professional approach to planning with purposeful content that's persuasive",
  } as Record<number, string>,
  career: {
    ...ko.career,
    title: "Career and contact",
    experienceTitle: "Experience",
    educationTitle: "Education",
    languagesTitle: "Languages",
    contactTitle: "Contact",
    present: "Present",
    linkedInLabel: "View profile",
    emailLabel: "Email",
    experience: [
      { company: "MIDAS IT", role: "Product Manager", start: "2021.08", end: null as string | null },
      { company: "elago Korea", role: "Europe Marketing Manager", start: "2020.05", end: "2021.05" as string | null },
    ],
    education: [
      { school: "Hankuk University of Foreign Studies", detail: "Double major in French Interpretation and Translation, and Business Administration" },
      { school: "Université Lumière Lyon 2", schoolFr: "", detail: "Exchange student" },
    ],
    languages: [
      { lang: "English", cert: "OPIc IH" },
      { lang: "French", cert: "DELF B2" },
    ],
  },
  footer: { backToTop: "Back to top" },
  feedbackData: [
    {
      feedback:
        "Strives to immerse in work and positively influence team members through attitude and approach to foster comfortable collaboration. Embraces new challenges and changes with a fearless and positive mindset.",
      date: "2026",
    },
    {
      feedback:
        "Despite a heavy workload, effectively resolves assigned tasks and contributes greatly to the team's development by presenting innovative ideas.",
      date: "2026",
    },
    {
      feedback:
        "Demonstrates influence across the broadest range of areas in team planning and development. It's impressive how they lead proactively while balancing foundational collaboration work with core planning responsibilities.",
      date: "2026",
    },
    {
      feedback:
        "In the process of planning new features and improving existing ones, demonstrates precise customer understanding and rigorous consideration, creating results with high user perspective and completeness. This is by far the most polished proposal I've received to date.",
      date: "2026",
    },
    {
      feedback:
        "Exemplifies what it means to work well and with finesse. Excels in teamwork and collaboration, with a remarkably positive energy that's truly impressive.",
      date: "2026",
    },
    {
      feedback:
        "Throughout our collaboration, you actively supported us while considering each other's goals and outcomes, and it was impressive how you brought about natural, positive interactions.",
      date: "2026",
    },
    {
      feedback:
        "Whatever situation or issue comes up, you find a way to solve it, act on it and deliver an output. That always stands out to me!",
      date: "2026",
    },
    {
      feedback:
        "You care about both the details and the overall consistency, and it was impressive how you raise the quality by doing the necessary parts yourself. Above all, your way of collaborating, always thinking from the customer's point of view to find ways to improve, was very positive.",
      date: "2026",
    },
    {
      feedback:
        "Always approaches challenging tasks with a positive mindset. It was a joy working together to achieve results thanks to Heesung's bright disposition.",
      date: "2025",
    },
    {
      feedback:
        "Has the most significant impact on practical outcomes, from project management and issue tracking onwards. Impressive to see someone who is central to performance impact while fulfilling their responsibilities to the end.",
      date: "2025",
    },
    {
      feedback:
        "Actively contributes across diverse areas of team responsibilities, empathizes with colleagues' challenges, and works proactively in alignment with team goals.",
      date: "2025",
    },
    {
      feedback:
        "Quickly identifies what's needed and leads tasks meticulously and proactively.",
      date: "2025",
    },
    {
      feedback:
        "Leverages marketing expertise to derive various performance-oriented conclusions in ongoing projects. Proactively identifies and effectively fulfills their role in tasks. Maintains a positive attitude in communication, focuses on others' opinions, and supports them in achieving their own results. Views tasks from a broad perspective and performs a key role in problem-solving. Makes efforts to judge objectively for decision-making and communicates with evidence.",
      date: "2024",
    },
    {
      feedback:
        "Based on diligence, thoroughly carries out assigned tasks and energizes the team atmosphere with a bright and positive attitude. Excels in affability, communicates smoothly with diverse team members, and plays a central role in collaboration. Your positive energy naturally spreads during meetings and project execution, keeping everyone motivated toward our goals. You demonstrate the ability to respect others' opinions and harmoniously integrate different perspectives, fostering unity among team members even in complex projects.",
      date: "2024",
    },
    {
      feedback:
        "A planner to emulate, where diligent effort meets a bright personality, pursuing both efficiency and enjoyment in the planning process.",
      date: "2024",
    },
    {
      feedback:
        "Your commitment to fully accepting and perfectly executing assigned tasks has been exemplary. It was positive to see you not only handling planning but also managing sprint schedules and continuing to diligently carry out previous team responsibilities with a sense of accountability. Furthermore, your professional approach to planning with purposeful content that's persuasive was truly excellent.",
      date: "2024",
    },
  ],
};
