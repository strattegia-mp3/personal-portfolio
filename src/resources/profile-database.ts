import linkedInSnapshot from "./linkedin-profile.generated.json";

type LocalizedValue = {
  pt: string;
  en: string;
};

/**
 * Base editorial do perfil.
 *
 * O snapshot do LinkedIn fornece somente campos autorizados pela API oficial.
 * Os demais dados permanecem aqui, sob controle do portfólio, para manter a
 * biografia rica, bilíngue e independente de limitações de terceiros.
 */
export const PROFILE_DATABASE = {
  links: {
    linkedIn: "https://www.linkedin.com/in/victor-jrocha",
  },
  linkedIn: linkedInSnapshot,
  headline: {
    pt:
      linkedInSnapshot.profile.headline ||
      "Desenvolvedor Full Stack, fundador da MythMirror e criador de produtos digitais de impacto.",
    en:
      linkedInSnapshot.profile.headline ||
      "Full Stack Developer, MythMirror founder, and builder of digital products with impact.",
  } satisfies LocalizedValue,
  about: {
    pt: [
      "Sou movido pela curiosidade e pela paixão de resolver problemas complexos através da tecnologia. Como estudante de Ciência da Computação e CEO da MythMirror, lidero iniciativas que buscam democratizar o acesso à educação, saúde e finanças.",
      "Minha base técnica foi construída no CEMI Gama, onde conquistei o 1º lugar no Empreendedor do Futuro (Sebrae-2022) e destaque em robótica. Hoje, aprofundo-me em IA, Segurança Cibernética e Arquitetura de Software.",
    ],
    en: [
      "I am driven by curiosity and a passion for solving complex problems through technology. As a Computer Science student and CEO of MythMirror, I lead initiatives aimed at democratizing access to education, health, and finance.",
      "My technical foundation was built at CEMI Gama, where I won 1st Place in the Entrepreneur of the Future award (Sebrae-2022) and excelled in robotics. Today, I deepen my knowledge in AI, Cybersecurity, and Software Architecture.",
    ],
  } satisfies Record<"pt" | "en", string[]>,
  career: {
    pt: {
      workTitle: "Experiência Profissional",
      educationTitle: "Formação Acadêmica",
      skillsTitle: "Arsenal Tecnológico",
      experiences: [
        { company: "RenderUp", timeframe: "Mar 2026 - Presente", role: "Co-founder & Head de Tecnologia e Automação", achievements: ["Responsável por toda a infraestrutura tecnológica e governança de TI da agência de pós-produção e motion design.", "Implementação de automações usando IA e Prompt Engineering, otimizando desde o onboarding até a renderização final.", "Estruturação de fluxos de trabalho ágeis para escalabilidade e qualidade visual de excelência."] },
        { company: "MythMirror", timeframe: "Jan 2023 - Presente", role: "Sócio Fundador & CEO", achievements: ["Liderança estratégica na criação de ecossistemas digitais de impacto: Orpheus (música), Midas (finanças), Athens (educação) e Asclepius (saúde).", "Gestão completa do ciclo de desenvolvimento de produtos com metodologias ágeis para entregar soluções acessíveis e inovadoras.", "Coordenação de equipes multidisciplinares unindo desenvolvimento Full Stack com visão de negócios e responsabilidade social."] },
        { company: "SL Desenv. e Qualidade de Software", timeframe: "Jan 2026 - Mai 2026", role: "Estagiário em Automação de Testes (QA)", achievements: ["Desenvolvimento e manutenção de scripts de testes automatizados em .NET (C#) com Selenium WebDriver e NUnit.", "Aplicação de BDD escrevendo cenários em Gherkin e executando-os via Reqnroll, alinhando regras de negócio e cobertura técnica.", "Automação de rotinas operacionais e otimização de desempenho e acessibilidade das plataformas."] },
        { company: "SL Desenv. e Qualidade de Software", timeframe: "Maio 2023 - Dez 2023", role: "Desenvolvedor Full Stack Júnior", achievements: ["Desenvolvimento Backend intensivo e criação de APIs RESTful com integração nativa ao MongoDB.", "Arquitetura de duas aplicações completas com React.js e TailwindCSS, com otimização de performance em PWAs."] },
      ],
      education: [
        { name: "Ciência da Computação - Estácio", description: "Bacharelado em Ciência da Computação (2025-2029). Foco em IA, Ciência de Dados, Computação em Nuvem e Engenharia de Software." },
        { name: "Ensino Médio Técnico em Informática - CEMI Gama", description: "Ensino Médio Técnico em Informática (2021-2023). Premiações: 1º Lugar Empreendedor do Futuro (Sebrae), 2º Lugar EXPOCEMI, 3º Lugar Torneio Interescolar de Robótica." },
      ],
      skills: [
        { title: "Desenvolvimento & Arquitetura", description: "Domínio de stack moderna para aplicações escaláveis e robustas.", tags: ["JavaScript", "TypeScript", "C#", "Python", "Java", "React.js", "Node.js", "TailwindCSS", "POO", "Arquitetura de Sistemas"] },
        { title: "Qualidade & Automação (QA)", description: "Garantia de estabilidade, testes e automação de processos inteligentes.", tags: ["Cypress", "Selenium WebDriver", "NUnit", "BDD / Gherkin", "Inteligência Artificial", "Prompt Engineering", "Automação Operacional"] },
        { title: "Dados, Redes & Infraestrutura", description: "Gestão de dados e hardware para suporte a decisões inteligentes.", tags: ["MongoDB", "SQL", "Git/GitHub", "Linux", "Redes & Hardware", "Maker & Impressão 3D"] },
        { title: "Gestão & Soft Skills", description: "Liderança e metodologias para impulsionar a inovação.", tags: ["Empreendedorismo", "Liderança", "Gestão de Projetos", "Metodologias Ágeis", "Resolução de Problemas", "Comunicação Efetiva"] },
      ],
    },
    en: {
      workTitle: "Work Experience",
      educationTitle: "Education",
      skillsTitle: "Tech Arsenal",
      experiences: [
        { company: "RenderUp", timeframe: "Mar 2026 - Present", role: "Co-founder & Head of Technology", achievements: ["Responsible for the entire technological infrastructure and IT governance of the post-production and motion design agency.", "Implemented process automations using AI and Prompt Engineering, optimizing workflows from onboarding to final rendering.", "Structured agile workflows to guarantee scalability and visual excellence."] },
        { company: "MythMirror", timeframe: "Jan 2023 - Present", role: "Founder & CEO", achievements: ["Strategic leadership in creating digital impact ecosystems: Orpheus (music), Midas (finance), Athens (education), and Asclepius (health).", "Full product lifecycle management with agile methodologies to deliver accessible and innovative solutions.", "Coordination of multidisciplinary teams merging Full Stack development with business acumen and social responsibility."] },
        { company: "SL Desenv. e Qualidade de Software", timeframe: "Jan 2026 - May 2026", role: "QA Test Automation Intern", achievements: ["Developed and maintained automated test scripts in .NET (C#) with Selenium WebDriver and NUnit.", "Applied BDD by writing Gherkin scenarios and executing them via Reqnroll, ensuring alignment between business rules and technical coverage.", "Automated operational routines and optimized performance and accessibility of the platforms."] },
        { company: "SL Desenv. e Qualidade de Software", timeframe: "May 2023 - Dec 2023", role: "Junior Full Stack Developer", achievements: ["Intensive Backend development and RESTful API creation with native MongoDB integration.", "Architecture of two complete applications using React.js and TailwindCSS with PWA performance optimization."] },
      ],
      education: [
        { name: "Computer Science - Estácio", description: "B.S. in Computer Science (2025-2029). Focus on AI, Data Science, Cloud Computing, and Software Engineering." },
        { name: "IT Technical High School - CEMI Gama", description: "Technical High School in IT (2021-2023). Awards: 1st Place Entrepreneur of the Future (Sebrae), 2nd Place EXPOCEMI, 3rd Place Interschool Robotics Tournament." },
      ],
      skills: [
        { title: "Development & Architecture", description: "Mastery of modern stacks for scalable and robust applications.", tags: ["JavaScript", "TypeScript", "C#", "Python", "Java", "React.js", "Node.js", "TailwindCSS", "OOP", "System Architecture"] },
        { title: "Quality & Automation (QA)", description: "Ensuring stability through testing and intelligent process automation.", tags: ["Cypress", "Selenium WebDriver", "NUnit", "BDD / Gherkin", "Artificial Intelligence", "Prompt Engineering", "Operational Automation"] },
        { title: "Data, Networks & Infrastructure", description: "Data and hardware management to support intelligent decisions.", tags: ["MongoDB", "SQL", "Git/GitHub", "Linux", "Networking & Hardware", "Maker & 3D Printing"] },
        { title: "Management & Soft Skills", description: "Leadership and methodologies to drive innovation.", tags: ["Entrepreneurship", "Leadership", "Project Management", "Agile Methodologies", "Problem Solving", "Effective Communication"] },
      ],
    },
  },
  source: {
    pt: "Dados profissionais complementados pelo LinkedIn.",
    en: "Professional data enriched with LinkedIn.",
  } satisfies LocalizedValue,
} as const;

export type ProfileLocale = keyof typeof PROFILE_DATABASE.headline;
