import { Column, Heading, Meta, Text } from "@once-ui-system/core";
import { baseURL } from "@/resources";
import { localeAlternates, localizedPath, requestLocale } from "@/utils/localeServer";

const copy = {
  pt: {
    title: "Carta editorial",
    description: "Como os ensaios, imagens e projetos deste espaço são concebidos e mantidos.",
    intro: "Este não é um arquivo de respostas prontas. É um lugar para observar, com calma, as perguntas que continuam depois que a tela se apaga.",
    sections: [
      ["Autoria e intenção", "Os textos publicados aqui são autorais e nascem de experiências, leituras, pesquisa e imaginação. Tecnologia, identidade, memória, amor e criação aparecem como pontos de partida — nunca como fórmulas para capturar atenção."],
      ["Processo", "Cada ensaio passa por escrita, revisão e tradução cuidadosa para preservar ritmo, nuance e sentido entre português e inglês. Quando uma obra visual acompanha um texto, ela é apresentada como parte da narrativa, com contexto e crédito adequados."],
      ["Curadoria", "Publicar menos é uma escolha editorial. O compromisso é manter o acervo legível, corrigir informações quando necessário e retirar rascunhos que não representam mais o trabalho. Novos textos são incluídos quando acrescentam uma perspectiva genuína à conversa."],
      ["Independência", "Links externos, ferramentas e publicidade — quando presentes — não determinam as conclusões dos textos. Anúncios são identificados, ficam fora do início da leitura e não substituem a experiência principal."],
    ],
  },
  en: {
    title: "Editorial note",
    description: "How the essays, images, and projects in this space are conceived and maintained.",
    intro: "This is not an archive of ready-made answers. It is a place to observe, slowly, the questions that remain after the screen goes dark.",
    sections: [
      ["Authorship and intent", "The texts published here are original and grow from lived experience, reading, research, and imagination. Technology, identity, memory, love, and making are starting points — never formulas for capturing attention."],
      ["Process", "Each essay is written, revised, and carefully translated to preserve rhythm, nuance, and meaning between Portuguese and English. When a visual work accompanies a text, it is presented as part of the narrative, with context and appropriate credit."],
      ["Curation", "Publishing less is an editorial choice. The commitment is to keep the archive readable, correct information when needed, and remove drafts that no longer represent the work. New texts are added when they bring a genuine perspective to the conversation."],
      ["Independence", "External links, tools, and advertising — when present — do not determine the conclusions of the texts. Ads are identified, stay away from the beginning of reading, and never replace the main experience."],
    ],
  },
} as const;

export async function generateMetadata() {
  const locale = await requestLocale();
  const page = copy[locale];
  return {
    ...Meta.generate({ title: page.title, description: page.description, baseURL, path: localizedPath("/editorial", locale) }),
    alternates: localeAlternates("/editorial"),
  };
}

export default async function EditorialPage() {
  const locale = await requestLocale();
  const page = copy[locale];
  return <Column as="article" maxWidth="s" gap="xl" paddingY="24"><Column gap="m"><Heading as="h1" variant="display-strong-l">{page.title}</Heading><Text variant="heading-default-m" onBackground="neutral-weak">{page.intro}</Text></Column>{page.sections.map(([title, body]) => <Column key={title} gap="s"><Heading as="h2" variant="heading-strong-l">{title}</Heading><Text variant="body-default-m" onBackground="neutral-weak">{body}</Text></Column>)}</Column>;
}
