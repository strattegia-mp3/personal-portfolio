import { Line, Row, Text } from "@once-ui-system/core";
import type { ContentTranslation } from "@/types";
import { PERSON, SOCIAL, PATHS, OG_IMAGE, GALLERY_IMAGES } from "./shared";
import { PROFILE_DATABASE } from "../profile-database";

export const en: ContentTranslation = {
  person: {
    ...PERSON,
    role: PROFILE_DATABASE.headline.en,
    languages: ["Portuguese", "English", "Spanish"],
  },
  social: [...SOCIAL],
  newsletter: {
    display: true,
    title: <>A letter for thinking through the digital</>,
    description: (
      <>
        Occasional essays and notes on technology, identity, memory, and
        making — for those who believe innovation can be a more human practice.
      </>
    ),
  },
  home: {
    path: PATHS.home,
    image: OG_IMAGE,
    label: "Home",
    title: "Home",
    seoTitle: "Victor Rocha | Software Developer",
    description:
      "Victor Rocha's Portfolio: Bridging Computer Science, innovation, and purpose to build the future.",
    headline: (
      <>
        Transforming lines of code into social impact and scalable innovation.
      </>
    ),
    subline: (
      <>
        Hi, I&apos;m Victor. Founder of MythMirror and a Full Stack Developer
        passionate about solving real-world problems. I combine robust software
        engineering with strategic vision to create solutions that transform
        lives.
      </>
    ),
    featured: {
      display: true,
      title: (
        <Row gap="12" vertical="center">
          <strong className="ml-4">Featured</strong>{" "}
          <Line background="brand-alpha-strong" vert height="20" />
          <Text marginRight="4" onBackground="brand-medium">
            Meet RenderUp
          </Text>
        </Row>
      ),
      href: "/work/renderup",
    },
  },
  about: {
    path: PATHS.about,
    label: "About",
    title: "My Journey",
    seoTitle: "About | Victor Rocha",
    description:
      "The path of an entrepreneur and computer scientist in the making, focused on accessible technology.",
    tableOfContent: { display: true, subItems: false },
    avatar: { display: true },
    calendar: { display: true, link: "https://cal.com/victor-rocha" },
    intro: {
      display: true,
      title: "Who I Am",
      description: (
        <>
          {PROFILE_DATABASE.about.en[0]}
          <br />
          <br />
          {PROFILE_DATABASE.about.en[1]}
        </>
      ),
    },
    work: {
      display: true,
      title: PROFILE_DATABASE.career.en.workTitle,
      experiences: PROFILE_DATABASE.career.en.experiences.map((experience) => ({
        ...experience,
        achievements: [...experience.achievements],
        images: [],
      })),
    },
    studies: {
      display: true,
      title: PROFILE_DATABASE.career.en.educationTitle,
      institutions: PROFILE_DATABASE.career.en.education.map((institution) => ({
        ...institution,
      })),
    },
    technical: {
      display: true,
      title: PROFILE_DATABASE.career.en.skillsTitle,
      skills: PROFILE_DATABASE.career.en.skills.map((skill) => ({
        ...skill,
        tags: skill.tags.map((name) => ({ name })),
        images: [],
      })),
    },
    github: {
      display: true,
      username: "strattegia-mp3", // Seu username
      title: "GitHub Activity",
      contributions: "contributions this year",
      repos: "Featured Repositories",
      stars: "stars",
      forks: "forks",
      noDesc: "No description available.",
      error: "Could not load GitHub data.",
      viewAll: "View all on GitHub",
      less: "Less",
      more: "More",
    },
  },
  blog: {
    path: PATHS.blog,
    label: "Blog",
    title: "Articles & Thoughts",
    seoTitle: "Blog | Victor Rocha",
    description: "A space where I share my general thoughts and learnings.",
  },
  work: {
    path: PATHS.work,
    label: "Projects",
    title: "Selected Portfolio",
    seoTitle: "Projects | Victor Rocha",
    description:
      "A showcase of the solutions I have developed, from concept to implementation.",
  },
  gallery: {
    path: PATHS.gallery,
    label: "Gallery",
    title: "Private Photo Gallery",
    seoTitle: "Gallery | Victor Rocha",
    description: "Moments that deserved to be photographed on my journey.",
    images: [...GALLERY_IMAGES],
  },
  chat: {
    fab: "Chat with Tori",
    fabTooltip: "Chat with Tori",
    title: "Chat with Tori",
    subtitle: "Ask about Victor's career and projects",
    placeholder: "Ask a question…",
    send: "Send",
    close: "Close chat",
    error: "Something went wrong. Woof! Try again.",
    poweredBy: "Powered by Gemini · May make mistakes",
    welcomeTitle: "Hi! 👋 I'm Tori.",
    welcomeSubtitle:
      "I can answer questions about Victor's experience, projects and skills.",
    suggestions: [
      "What technologies does Victor know?",
      "Tell me about MythMirror startup",
      "Does Victor know React?",
      "How to get in touch with him?",
      "What are Victor's hobbies?",
      "Tell me about his work at RenderUp",
      "Does Victor work with AI?",
      "Tell me about his social projects.",
    ],
  },
};
