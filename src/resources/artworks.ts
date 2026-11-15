export type ArtworkLocaleCopy = {
  title: string;
  description: string;
  reflection: string;
  alt: string;
};

export type Artwork = {
  slug: string;
  src: string;
  orientation: "horizontal" | "vertical" | "square";
  pt: ArtworkLocaleCopy;
  en: ArtworkLocaleCopy;
};

const CURATED_ARTWORKS: Artwork[] = [
  {
    slug: "caos-gentil",
    src: "/images/gallery/gentle-chaos.webp",
    orientation: "vertical",
    pt: {
      title: "Caos gentil",
      description: "Camadas de cor que deixam a desordem respirar sem precisar resolvê-la.",
      reflection: "Há paisagens internas que não pedem mapa. Nesta composição, a matéria se desloca como memória: escura, mineral, atravessada por pequenos rios de cor. O gesto não procura dominar o acaso; procura permanecer tempo suficiente para que ele revele um ritmo.",
      alt: "Composição abstrata vertical em roxo, ocre, azul e preto, com formas fluidas",
    },
    en: {
      title: "Gentle chaos",
      description: "Layers of colour that let disorder breathe without needing to resolve it.",
      reflection: "Some inner landscapes do not ask for a map. In this composition, matter moves like memory: dark, mineral, crossed by small rivers of colour. The gesture does not try to command chance; it stays with it long enough for a rhythm to emerge.",
      alt: "Vertical abstract composition in purple, ochre, blue, and black with fluid forms",
    },
  },
  {
    slug: "mare-verdejante",
    src: "/images/gallery/greenish-tide.webp",
    orientation: "vertical",
    pt: {
      title: "Maré verdejante",
      description: "Uma superfície que alterna profundidade, brilho e a ameaça tranquila de se mover outra vez.",
      reflection: "A pintura nasce perto da borda: onde o amarelo encontra o verde, a superfície deixa de ser fundo e se torna acontecimento. A textura guarda a insistência do toque, como se a imagem ainda estivesse decidindo entre avançar e recuar.",
      alt: "Detalhe de pintura abstrata verde e amarela com textura visível de tela",
    },
    en: {
      title: "Greenish tide",
      description: "A surface that alternates depth, glow, and the quiet threat of moving again.",
      reflection: "The painting begins near the edge: where yellow meets green, the surface stops being background and becomes an event. Its texture keeps the insistence of touch, as if the image were still deciding whether to advance or retreat.",
      alt: "Detail of a green and yellow abstract painting with visible canvas texture",
    },
  },
  {
    slug: "amanhecer-gentil",
    src: "/images/gallery/gentle-dawn.webp",
    orientation: "vertical",
    pt: {
      title: "Amanhecer gentil",
      description: "Uma luz que não invade: ela se anuncia devagar, dentro de um campo escuro.",
      reflection: "O amanhecer desta obra não é uma promessa absoluta. Ele é uma abertura pequena, quase tímida, entre curvas profundas. A cor sugere que clarear não significa apagar a noite — significa aprender a carregá-la de outro modo.",
      alt: "Pintura abstrata vertical em azul escuro, amarelo e violeta, com forma luminosa central",
    },
    en: {
      title: "Gentle dawn",
      description: "A light that does not arrive all at once: it slowly announces itself inside a dark field.",
      reflection: "The dawn in this work is not an absolute promise. It is a small, almost shy opening between deep curves. The colour suggests that brightening does not mean erasing the night — it means learning to carry it differently.",
      alt: "Vertical abstract painting in dark blue, yellow, and violet with a luminous central form",
    },
  },
  {
    slug: "nectar-de-estilhacos",
    src: "/images/gallery/nectar-of-smithereens.webp",
    orientation: "square",
    pt: {
      title: "Néctar de estilhaços",
      description: "Um encontro entre temperaturas opostas, sem a obrigação de se tornarem harmonia.",
      reflection: "Vermelho e azul se aproximam até que a fronteira entre eles se torne mais importante do que cada lado. A obra observa o intervalo: esse lugar em que a diferença não precisa ser consertada para continuar produzindo presença.",
      alt: "Pintura abstrata quadrada em gradiente de vermelho, azul e verde suave",
    },
    en: {
      title: "Nectar of smithereens",
      description: "A meeting of opposite temperatures, with no obligation to become harmony.",
      reflection: "Red and blue draw close until the boundary between them matters more than either side. The work attends to the interval: the place where difference does not need to be fixed in order to keep producing presence.",
      alt: "Square abstract painting with a soft red, blue, and green gradient",
    },
  },
  {
    slug: "quando-os-ceus-se-abrem",
    src: "/images/gallery/the-skies-open.webp",
    orientation: "vertical",
    pt: {
      title: "Quando os céus se abrem",
      description: "Uma paisagem sem horizonte fixo, onde a cor parece cair e florescer ao mesmo tempo.",
      reflection: "As manchas não descrevem um lugar; elas criam a sensação de atravessá-lo. Há algo de geológico e algo de íntimo nesse encontro de verde, laranja e violeta: uma lembrança de que todo terreno, inclusive o emocional, é feito de camadas.",
      alt: "Pintura abstrata vertical com campos de verde, laranja, amarelo e violeta",
    },
    en: {
      title: "When the skies open",
      description: "A landscape without a fixed horizon, where colour seems to fall and bloom at once.",
      reflection: "The marks do not describe a place; they create the feeling of moving through one. There is something geological and something intimate in the meeting of green, orange, and violet: a reminder that every terrain, including an emotional one, is made of layers.",
      alt: "Vertical abstract painting with fields of green, orange, yellow, and violet",
    },
  },
  {
    slug: "amor-em-decomposicao",
    src: "/images/gallery/decaying-love.webp",
    orientation: "vertical",
    pt: {
      title: "Amor em decomposição",
      description: "Formas que se aproximam, se desfazem e ainda deixam calor na imagem.",
      reflection: "A obra não tenta congelar o afeto no seu instante mais bonito. Ela aceita que vínculos também escorrem, se sobrepõem e mudam de contorno. O que permanece não é uma figura inteira, mas a delicada evidência de que houve encontro.",
      alt: "Pintura abstrata vertical com formas fluidas em azul, rosa, amarelo e violeta",
    },
    en: {
      title: "Decaying love",
      description: "Forms that come close, come undone, and still leave warmth in the image.",
      reflection: "The work does not try to freeze affection at its most beautiful moment. It accepts that bonds also run, overlap, and change outline. What remains is not a complete figure, but the delicate evidence that there was an encounter.",
      alt: "Vertical abstract painting with fluid forms in blue, pink, yellow, and violet",
    },
  },
  {
    slug: "floresta-violeta",
    src: "/images/gallery/purple-forest.webp",
    orientation: "vertical",
    pt: {
      title: "Floresta violeta",
      description: "Uma paisagem sugerida por ângulos, sombra e uma cor que se recusa a ser apenas fundo.",
      reflection: "A floresta aqui não é um cenário para atravessar depressa. Ela se oferece como uma dúvida de formas: algo entre abrigo e distância. O violeta não explica o escuro; ele o torna habitável.",
      alt: "Pintura abstrata vertical em violeta e azul com formas angulares",
    },
    en: {
      title: "Purple forest",
      description: "A landscape suggested through angles, shadow, and a colour that refuses to be mere background.",
      reflection: "The forest here is not scenery to cross in a hurry. It offers itself as a question of forms: something between shelter and distance. Violet does not explain the dark; it makes it inhabitable.",
      alt: "Vertical abstract painting in violet and blue with angular forms",
    },
  },
  {
    slug: "cerejeiras",
    src: "/images/gallery/sakuras.webp",
    orientation: "vertical",
    pt: {
      title: "Cerejeiras",
      description: "Ramos, flores e cor como uma pausa breve diante do que não dura.",
      reflection: "Há imagens que não tentam vencer o tempo; elas só registram sua passagem com gentileza. As flores aparecem como pequenos sinais de atenção, lembrando que o efêmero não é menos intenso por ser breve.",
      alt: "Pintura vertical de cerejeiras em tons de rosa e azul",
    },
    en: {
      title: "Cherry blossoms",
      description: "Branches, flowers, and colour as a brief pause before what does not last.",
      reflection: "Some images do not try to defeat time; they simply notice its passage with gentleness. The flowers appear as small acts of attention, reminding us that the ephemeral is not less intense for being brief.",
      alt: "Vertical painting of cherry blossom trees in pink and blue tones",
    },
  },
  {
    slug: "tons-de-vermelho",
    src: "/images/gallery/shades-of-red.webp",
    orientation: "square",
    pt: {
      title: "Tons de vermelho",
      description: "Linhas quentes se cruzam sobre uma superfície escura, como se guardassem um pulso.",
      reflection: "O vermelho não chega como resposta: ele vibra, se acumula e cria tensão. Entre ouro, sombra e matéria, a obra pergunta quanto de intensidade uma imagem pode conter antes de se tornar silêncio.",
      alt: "Pintura abstrata quadrada escura com linhas vermelhas e douradas",
    },
    en: {
      title: "Shades of red",
      description: "Warm lines cross a dark surface as though they were keeping a pulse.",
      reflection: "Red does not arrive as an answer: it vibrates, gathers, and creates tension. Between gold, shadow, and matter, the work asks how much intensity an image can hold before it becomes silence.",
      alt: "Dark square abstract painting with red and gold lines",
    },
  },
  {
    slug: "lasers-suaves",
    src: "/images/gallery/soft-lasers.webp",
    orientation: "square",
    pt: {
      title: "Lasers suaves",
      description: "Pétalas e luzes se desfazem em uma composição que prefere sugerir a afirmar.",
      reflection: "O olhar encontra flores, mas elas não permanecem estáveis por muito tempo. A imagem deixa que a forma oscile entre natureza e abstração, como se a delicadeza fosse menos uma aparência do que uma maneira de perceber.",
      alt: "Pintura abstrata quadrada com pétalas azul-claro e luzes suaves",
    },
    en: {
      title: "Soft lasers",
      description: "Petals and lights come undone in a composition that would rather suggest than declare.",
      reflection: "The eye finds flowers, but they do not remain stable for long. The image lets form move between nature and abstraction, as if delicacy were less an appearance than a way of paying attention.",
      alt: "Square abstract painting with pale blue petals and soft lights",
    },
  },
  {
    slug: "lobo-a-espreita",
    src: "/images/gallery/wolf-on-the-prowl.webp",
    orientation: "vertical",
    pt: {
      title: "Lobo à espreita",
      description: "Uma silhueta dourada interrompe o escuro sem quebrar a sua vigília.",
      reflection: "A figura do lobo surge como atenção concentrada, não como ameaça. Em vez de explicar o que observa, a obra sustenta a pausa anterior ao movimento — esse instante em que o mundo parece ouvir a si mesmo.",
      alt: "Silhueta dourada de lobo sobre fundo escuro",
    },
    en: {
      title: "Wolf on the prowl",
      description: "A golden silhouette interrupts the dark without breaking its watchfulness.",
      reflection: "The wolf appears as concentrated attention rather than threat. Instead of explaining what it sees, the work holds the pause before movement — the instant when the world seems to listen to itself.",
      alt: "Golden wolf silhouette on a dark background",
    },
  },
  {
    slug: "caos-calculado",
    src: "/images/gallery/calculated-chaos.webp",
    orientation: "vertical",
    pt: {
      title: "Caos calculado",
      description: "Geometrias imperfeitas dividem a tela sem eliminar o imprevisto.",
      reflection: "Ordem e acaso não aparecem como rivais. Eles se atravessam, cedem espaço e deixam marcas um no outro. A composição trata a estrutura não como prisão, mas como uma forma de dar contorno ao que insiste em escapar.",
      alt: "Pintura abstrata vertical com formas geométricas em vermelho-terra e verde",
    },
    en: {
      title: "Calculated chaos",
      description: "Imperfect geometries divide the canvas without eliminating the unforeseen.",
      reflection: "Order and chance do not appear as rivals. They cross, make room, and leave marks on one another. The composition treats structure not as a prison, but as a way of giving shape to what keeps escaping.",
      alt: "Vertical abstract painting with geometric forms in earthy red and green",
    },
  },
];

function catalogueArtwork(
  slug: string,
  src: string,
  orientation: Artwork["orientation"],
  pt: ArtworkLocaleCopy,
  en: ArtworkLocaleCopy,
): Artwork {
  return { slug, src, orientation, pt, en };
}

const CATALOGUE_ARTWORKS: Artwork[] = [
  catalogueArtwork("dream-theater-i", "/images/gallery/dream-theater.webp", "vertical", { title: "Dream Theater I", description: "Luz, palco e presença capturados no intervalo entre som e memória.", reflection: "Uma fotografia de show não tenta conter a música. Ela conserva a tensão de um instante que já se moveu, deixando que luz e sombra continuem tocando fora do enquadramento.", alt: "Fotografia vertical de um show do Dream Theater" }, { title: "Dream Theater I", description: "Light, stage, and presence held in the interval between sound and memory.", reflection: "A concert photograph does not try to contain music. It keeps the tension of an instant already in motion, letting light and shadow continue playing beyond the frame.", alt: "Vertical photograph from a Dream Theater concert" }),
  catalogueArtwork("dream-theater-ii", "/images/gallery/dream-theater2.webp", "vertical", { title: "Dream Theater II", description: "Outra perspectiva de uma noite em que o som reorganiza o espaço.", reflection: "A segunda imagem não repete a primeira: ela desloca o olhar. O palco deixa de ser somente lugar e se torna uma atmosfera compartilhada por quem escuta.", alt: "Segunda fotografia vertical de um show do Dream Theater" }, { title: "Dream Theater II", description: "Another perspective on a night when sound rearranges space.", reflection: "The second image does not repeat the first: it shifts the gaze. The stage stops being only a place and becomes an atmosphere shared by those who listen.", alt: "Second vertical photograph from a Dream Theater concert" }),
  catalogueArtwork("flor-em-aflicao", "/images/gallery/distressed-flower.webp", "vertical", { title: "Flor em aflição", description: "Texturas escuras e cor viva sustentam uma flor que não busca delicadeza fácil.", reflection: "A flor não aparece como ornamento. Ela é matéria em conflito: algo que floresce enquanto carrega a marca do ambiente que a cerca.", alt: "Flor abstrata com texturas escuras e coloridas" }, { title: "Distressed flower", description: "Dark textures and vivid colour hold a flower that does not seek easy delicacy.", reflection: "The flower does not appear as ornament. It is matter in conflict: something that blooms while carrying the mark of its surroundings.", alt: "Abstract flower with dark and colourful textures" }),
  catalogueArtwork("amanhecer-gentil-ii", "/images/gallery/gentle-dawn2.webp", "vertical", { title: "Amanhecer gentil II", description: "Formas verticais em tons suaves ensaiam uma passagem entre repouso e começo.", reflection: "Há manhãs que chegam por pequenos deslocamentos. A pintura acompanha esse ritmo: cor que sobe, se demora e abre espaço para o que ainda não recebeu nome.", alt: "Abstração vertical em tons pastel com formas fluidas" }, { title: "Gentle dawn II", description: "Vertical forms in soft tones rehearse a passage between rest and beginning.", reflection: "Some mornings arrive through small shifts. The painting follows that rhythm: colour that rises, lingers, and makes room for what has not yet been named.", alt: "Vertical pastel abstract with flowing forms" }),
  catalogueArtwork("mare-verdejante-ii", "/images/gallery/greenish-tide2.webp", "vertical", { title: "Maré verdejante II", description: "Verde e azul se acumulam como uma corrente que prefere contornar a borda.", reflection: "A maré desta obra não obedece a uma linha reta. Ela cria caminhos por aproximação, lembrando que movimento também pode ser uma forma paciente de insistência.", alt: "Pintura abstrata verde e azul com texturas marmorizadas" }, { title: "Greenish tide II", description: "Green and blue gather like a current that prefers to follow the edge.", reflection: "The tide in this work does not follow a straight line. It makes paths by approach, reminding us that movement can also be a patient form of insistence.", alt: "Green and blue abstract painting with marbled textures" }),
  catalogueArtwork("circulos-em-alerta", "/images/gallery/jojo-nknb.webp", "vertical", { title: "Círculos em alerta", description: "Uma superfície escura é atravessada por sinais vermelhos que recusam permanecer silenciosos.", reflection: "Os círculos surgem como pontos de vigília. Eles não explicam o que anunciam; apenas transformam o escuro em campo de atenção.", alt: "Tela abstrata escura com detalhes circulares vermelhos" }, { title: "Circles on watch", description: "A dark surface is crossed by red signals that refuse to remain silent.", reflection: "The circles appear as points of watchfulness. They do not explain what they announce; they simply turn darkness into a field of attention.", alt: "Dark abstract canvas with red circular details" }),
  catalogueArtwork("eco-de-horror", "/images/gallery/junji-ito.webp", "vertical", { title: "Eco de horror", description: "Cor e distorção se encontram em uma imagem que olha de volta para quem a observa.", reflection: "A referência ao imaginário do horror não é só ameaça. Ela cria curiosidade pelo estranho: aquilo que perturba porque parece reconhecer algo íntimo.", alt: "Pôster colorido inspirado em mangá de horror" }, { title: "Echo of horror", description: "Colour and distortion meet in an image that looks back at its viewer.", reflection: "The reference to horror imagery is not only a threat. It creates curiosity about the strange: what unsettles because it seems to recognise something intimate.", alt: "Colourful poster inspired by horror manga" }),
  catalogueArtwork("pasteis-abstratos", "/images/gallery/abstract-pastels.webp", "vertical", { title: "Pastéis abstratos", description: "Geometrias suaves dividem a imagem sem endurecer a sua atmosfera.", reflection: "Mesmo quando a forma é definida, ela não se fecha. Os tons pastel deixam que a composição mantenha uma espécie de respiração entre uma figura e outra.", alt: "Pintura abstrata com formas geométricas em tons pastel" }, { title: "Abstract pastels", description: "Soft geometries divide the image without hardening its atmosphere.", reflection: "Even when form is defined, it does not close in. Pastel tones let the composition keep a kind of breath between one figure and another.", alt: "Abstract painting with geometric shapes in pastel tones" }),
  catalogueArtwork("ceu-abstrato", "/images/gallery/abstract-sky.webp", "square", { title: "Céu abstrato", description: "Um gradiente atmosférico suspende vermelho e azul em uma mesma distância.", reflection: "O céu deixa de ser paisagem e vira temperatura. A cor sugere uma hora impossível, guardada entre o fim de algo e a possibilidade de recomeçar.", alt: "Gradiente abstrato quadrado em vermelho e azul" }, { title: "Abstract sky", description: "An atmospheric gradient suspends red and blue at the same distance.", reflection: "The sky stops being landscape and becomes temperature. Colour suggests an impossible hour, held between an ending and the possibility of beginning again.", alt: "Square abstract gradient in red and blue" }),
  catalogueArtwork("caos-belo-ii", "/images/gallery/beautiful-chaos2.webp", "horizontal", { title: "Caos belo II", description: "Texturas laranja e azul entram em colisão sem perder luminosidade.", reflection: "O caos não é tratado como falha. Ele é uma maneira de reunir forças diferentes em uma mesma superfície, sem exigir que todas concordem.", alt: "Pintura abstrata horizontal em laranja e azul com texturas dinâmicas" }, { title: "Beautiful chaos II", description: "Orange and blue textures collide without losing luminosity.", reflection: "Chaos is not treated as failure. It is a way to gather different forces on one surface without requiring them all to agree.", alt: "Horizontal abstract painting in orange and blue with dynamic textures" }),
  catalogueArtwork("flores-belas", "/images/gallery/beautiful-flowers.webp", "horizontal", { title: "Flores belas", description: "Pétalas azuis aproximam calma e movimento sobre um fundo luminoso.", reflection: "A beleza aqui não é uma pausa vazia. Ela é um exercício de atenção: perceber como a suavidade também pode ter direção e densidade.", alt: "Pintura horizontal de flores azuis sobre fundo claro" }, { title: "Beautiful flowers", description: "Blue petals bring calm and movement together on a luminous ground.", reflection: "Beauty here is not an empty pause. It is an exercise in attention: noticing how softness can also have direction and density.", alt: "Horizontal painting of blue flowers on a light background" }),
  catalogueArtwork("caos-belo", "/images/gallery/beautiful-chaos.webp", "vertical", { title: "Caos belo", description: "Quadrados vermelhos e dourados se sobrepõem como restos de uma arquitetura afetiva.", reflection: "A repetição não busca ordem perfeita. Ela aceita falhas, sobreposições e lacunas, como se a imagem soubesse que toda estrutura também guarda uma história de ruína.", alt: "Pintura abstrata escura com quadrados vermelhos e dourados" }, { title: "Beautiful chaos", description: "Red and gold squares overlap like remnants of an emotional architecture.", reflection: "Repetition does not seek perfect order. It accepts flaws, overlaps, and gaps, as if the image knew that every structure also holds a history of ruin.", alt: "Dark abstract painting with red and gold squares" }),
  catalogueArtwork("silhuetas-dancantes", "/images/gallery/dancing-silhouettes.webp", "vertical", { title: "Silhuetas dançantes", description: "Recortes circulares e azul profundo sugerem corpos em movimento sem fixá-los.", reflection: "A dança aparece sem coreografia visível. O que importa é a relação entre vazio e presença, entre aquilo que se mostra e aquilo que continua atravessando a imagem.", alt: "Obra abstrata azul-escura com recortes circulares" }, { title: "Dancing silhouettes", description: "Circular cut-outs and deep blue suggest bodies in motion without fixing them in place.", reflection: "Dance appears without visible choreography. What matters is the relation between emptiness and presence, between what is shown and what keeps moving through the image.", alt: "Dark blue abstract artwork with circular cut-outs" }),
  catalogueArtwork("calma-em-decomposicao", "/images/gallery/decaying-calm.webp", "vertical", { title: "Calma em decomposição", description: "Verde e violeta encontram uma serenidade que já começa a se desfazer.", reflection: "A calma não é ausência de mudança. Ela pode ser o instante em que ainda não entendemos que algo se deslocou — e, por isso, a obra permanece delicadamente inquieta.", alt: "Pintura abstrata escura com texturas verdes e violetas" }, { title: "Decaying calm", description: "Green and violet meet in a serenity that has already begun to come undone.", reflection: "Calm is not the absence of change. It can be the instant when we do not yet understand that something has shifted — which is why the work remains delicately restless.", alt: "Dark abstract painting with green and purple textures" }),
  catalogueArtwork("azul-profundo", "/images/gallery/deep-blue.webp", "vertical", { title: "Azul profundo", description: "Um centro luminoso emerge de um campo azul como uma pergunta sem urgência.", reflection: "O azul sustenta distância, enquanto o brilho convida a aproximar. Entre os dois, a imagem constrói um lugar para contemplar sem precisar resolver.", alt: "Composição abstrata azul com orbe luminoso central" }, { title: "Deep blue", description: "A luminous centre emerges from a blue field like a question without urgency.", reflection: "Blue holds distance while the glow invites closeness. Between them, the image makes a place to contemplate without needing to resolve.", alt: "Blue abstract composition with a glowing central orb" }),
  catalogueArtwork("absorcao-delirante", "/images/gallery/delirious-absorption.webp", "vertical", { title: "Absorção delirante", description: "Verde, amarelo e laranja escorrem por uma superfície que parece não ter borda.", reflection: "A absorção não é passividade. Ela é o excesso de estar dentro de alguma coisa, quando cor e matéria deixam de ser cenário e passam a ocupar o pensamento.", alt: "Pintura abstrata com texturas fluidas em verde, amarelo e laranja" }, { title: "Delirious absorption", description: "Green, yellow, and orange flow across a surface that seems to have no edge.", reflection: "Absorption is not passivity. It is the excess of being inside something, when colour and matter stop being scenery and begin to occupy thought.", alt: "Abstract painting with flowing green, yellow, and orange textures" }),
  catalogueArtwork("devorador-de-sentimentos", "/images/gallery/devourer-feelings.webp", "vertical", { title: "Devorador de sentimentos", description: "Linhas fluidas em marrom e violeta registram uma emoção antes que ela encontre linguagem.", reflection: "Há afetos que chegam como correnteza, sem forma estável para serem contados. A obra acompanha essa força sem domesticá-la, aceitando o que ela tem de estranho e vivo.", alt: "Pintura abstrata marrom e violeta com linhas fluidas" }, { title: "Devourer of feelings", description: "Fluid brown and purple lines register an emotion before it finds language.", reflection: "Some feelings arrive like a current, without stable form to be told. The work follows that force without domesticating it, accepting what is strange and alive in it.", alt: "Brown and purple abstract painting with fluid lines" }),
  catalogueArtwork("olhar-por-frestas", "/images/gallery/look-through-holes.webp", "vertical", { title: "Olhar por frestas", description: "A escuridão se abre em recortes ovais, oferecendo passagem sem revelar tudo.", reflection: "Ver não é possuir uma imagem inteira. As frestas lembram que toda percepção deixa algo de fora — e que esse limite também pode ser uma forma de mistério.", alt: "Obra abstrata escura com recortes ovais" }, { title: "Looking through holes", description: "Darkness opens into oval cut-outs, offering passage without revealing everything.", reflection: "To see is not to possess a whole image. The openings remind us that every perception leaves something out — and that this limit can also be a form of mystery.", alt: "Dark abstract artwork with oval cut-outs" }),
  catalogueArtwork("olhar-as-sombras", "/images/gallery/look-at-shadows.webp", "vertical", { title: "Olhar as sombras", description: "Pinceladas verdes se acumulam até que a profundidade passe a existir como sensação.", reflection: "As sombras não são ausência de luz; elas são outro modo de luz permanecer. A obra pede um olhar demorado, disposto a encontrar camadas onde antes havia somente escuro.", alt: "Pintura abstrata verde-escura com pinceladas em camadas" }, { title: "Look at shadows", description: "Green brushstrokes gather until depth exists as a sensation.", reflection: "Shadows are not the absence of light; they are another way for light to remain. The work asks for a slower gaze, willing to find layers where there once seemed to be only dark.", alt: "Deep green abstract painting with layered brushstrokes" }),
];

export const ARTWORKS = [...CURATED_ARTWORKS, ...CATALOGUE_ARTWORKS];

export const getArtworkBySlug = (slug: string) =>
  ARTWORKS.find((artwork) => artwork.slug === slug);

export const getArtworkBySource = (src: string) =>
  ARTWORKS.find((artwork) => artwork.src === src);
