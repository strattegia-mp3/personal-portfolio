import { Line, Row, Text } from "@once-ui-system/core";
import type { ContentTranslation } from "@/types";
import { PERSON, SOCIAL, PATHS, OG_IMAGE, GALLERY_IMAGES } from "./shared";
import { PROFILE_DATABASE } from "../profile-database";

export const pt: ContentTranslation = {
  person: {
    ...PERSON,
    role: PROFILE_DATABASE.headline.pt,
    languages: ["Português", "Inglês", "Espanhol"],
  },
  social: [...SOCIAL],
  newsletter: {
    display: true,
    title: <>Uma carta para pensar o digital</>,
    description: (
      <>
        Ensaios e notas ocasionais sobre tecnologia, identidade, memória e
        criação — para quem acredita que inovar também pode ser uma prática
        mais humana.
      </>
    ),
  },
  home: {
    path: PATHS.home,
    image: OG_IMAGE,
    label: "Início",
    title: "Início",
    seoTitle: "Victor Rocha | Desenvolvedor de Software",
    description:
      "Portfólio de Victor Rocha: Unindo Ciência da Computação, inovação e propósito para construir o futuro.",
    headline: (
      <>
        Transformando linhas de código em impacto social e inovação escalável.
      </>
    ),
    subline: (
      <>
        Olá, sou o Victor. Fundador da MythMirror e Desenvolvedor Full Stack
        apaixonado por resolver problemas reais. Combino engenharia de software
        robusta com visão estratégica para criar soluções que transformam vidas.
      </>
    ),
    featured: {
      display: true,
      title: (
        <Row gap="12" vertical="center">
          <strong className="ml-4">Destaque</strong>{" "}
          <Line background="brand-alpha-strong" vert height="20" />
          <Text marginRight="4" onBackground="brand-medium">
            Conheça a RenderUp
          </Text>
        </Row>
      ),
      href: "/work/renderup",
    },
  },
  about: {
    path: PATHS.about,
    label: "Sobre",
    title: "Minha Jornada",
    seoTitle: "Sobre | Victor Rocha",
    description:
      "A trajetória de um empreendedor e cientista da computação em formação, focado em tecnologia acessível.",
    tableOfContent: { display: true, subItems: false },
    avatar: { display: true },
    calendar: { display: true, link: "https://cal.com/victor-rocha" },
    intro: {
      display: true,
      title: "Quem sou eu",
      description: (
        <>
          {PROFILE_DATABASE.about.pt[0]}
          <br />
          <br />
          {PROFILE_DATABASE.about.pt[1]}
        </>
      ),
    },
    work: {
      display: true,
      title: PROFILE_DATABASE.career.pt.workTitle,
      experiences: PROFILE_DATABASE.career.pt.experiences.map((experience) => ({
        ...experience,
        achievements: [...experience.achievements],
        images: [],
      })),
    },
    studies: {
      display: true,
      title: PROFILE_DATABASE.career.pt.educationTitle,
      institutions: PROFILE_DATABASE.career.pt.education.map((institution) => ({
        ...institution,
      })),
    },
    technical: {
      display: true,
      title: PROFILE_DATABASE.career.pt.skillsTitle,
      skills: PROFILE_DATABASE.career.pt.skills.map((skill) => ({
        ...skill,
        tags: skill.tags.map((name) => ({ name })),
        images: [],
      })),
    },
    github: {
      display: true,
      username: "strattegia-mp3",
      title: "Atividade no GitHub",
      contributions: "contribuições neste ano",
      repos: "Repositórios em Destaque",
      stars: "estrelas",
      forks: "forks",
      noDesc: "Sem descrição disponível.",
      error: "Não foi possível carregar dados do GitHub.",
      viewAll: "Ver todos no GitHub",
      less: "Menos",
      more: "Mais",
    },
  },
  blog: {
    path: PATHS.blog,
    label: "Blog",
    title: "Artigos & Pensamentos",
    seoTitle: "Blog | Victor Rocha",
    description:
      "Espaço onde compartilho meus pensamentos e aprendizados gerais.",
  },
  work: {
    path: PATHS.work,
    label: "Projetos",
    title: "Portfólio Selecionado",
    seoTitle: "Projetos | Victor Rocha",
    description:
      "Uma vitrine das soluções que desenvolvi, do conceito à implementação.",
  },
  gallery: {
    path: PATHS.gallery,
    label: "Galeria",
    title: "Galeria Particular de Fotografias",
    seoTitle: "Galeria | Victor Rocha",
    description: "Momentos que mereceram fotografias em minha jornada.",
    images: [...GALLERY_IMAGES],
  },
  chat: {
    fab: "Chat com Tori",
    fabTooltip: "Converse com Tori",
    title: "Chat com Tori",
    subtitle: "Pergunte sobre a carreira e projetos do Victor",
    placeholder: "Faça uma pergunta…",
    send: "Enviar",
    close: "Fechar chat",
    error: "Algo deu errado. Au-au! Tente novamente.",
    poweredBy: "Powered by Gemini · Pode cometer erros",
    welcomeTitle: "Olá! 👋 Sou a Tori.",
    welcomeSubtitle:
      "Posso responder perguntas sobre experiência, projetos e habilidades do Victor.",
    suggestions: [
      "Quais tecnologias Victor domina?",
      "Me fale sobre a startup MythMirror",
      "Victor tem experiência com React?",
      "Como entrar em contato com ele?",
      "Quais são os hobbies do Victor?",
      "Qual é a experiência dele na RenderUp?",
      "O Victor trabalha com Inteligência Artificial?",
      "Me fale sobre os projetos sociais dele.",
    ],
  },
};
