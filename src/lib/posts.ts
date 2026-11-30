export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string; ref: string }
  | { type: "steps"; items: { title: string; text: string }[] };

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: string;
  verse: string;
  readMinutes: number;
  date: string;
  blocks: Block[];
  question: string;
};

export const posts: Post[] = [
  {
    slug: "lampada-para-os-meus-pes",
    title: "Lâmpada para os meus pés é a tua palavra",
    description:
      "Como a Palavra de Deus, iluminada pelo Espírito Santo, guia, sustenta e transforma o crente no dia a dia.",
    category: "Palavra de Deus",
    verse: "Salmo 119.105",
    readMinutes: 7,
    date: "2026-11-30",
    question:
      "Qual versículo da Bíblia já foi uma luz para você num momento difícil? Conte nos comentários.",
    blocks: [
      { type: "p", text: "Já aconteceu de você abrir a Bíblia, ler um capítulo inteiro e fechar sem lembrar de nada?" },
      { type: "p", text: "Você ama a Deus, vai aos cultos, ora. Mas a leitura parece seca e corrida. E surge a pergunta: por que a Bíblia não fala comigo como fala com os outros?" },
      { type: "quote", text: "Lâmpada para os meus pés é a tua palavra, e luz para o meu caminho.", ref: "Salmo 119.105" },
      { type: "h2", text: "Uma lâmpada nas mãos de quem caminhava no escuro" },
      { type: "p", text: "O Salmo 119 é o maior capítulo da Bíblia, organizado em 22 estrofes, uma para cada letra do alfabeto hebraico. É como se o autor dissesse: de A a Z, a tua Palavra é tudo para mim." },
      { type: "p", text: "Ele não escreveu numa vida tranquila. Fala de príncipes que o perseguiam (v. 23) e de laços armados para fazê-lo cair (v. 110)." },
      { type: "p", text: "Nos tempos bíblicos, quem viajava à noite levava uma lamparina de barro. Ela não iluminava o horizonte, só o próximo passo. Deus nem sempre mostra o mapa inteiro, mas a Palavra sempre ilumina o passo de hoje." },
      { type: "h2", text: "A Palavra é viva" },
      { type: "quote", text: "Porque a palavra de Deus é viva, e eficaz, e mais penetrante do que qualquer espada de dois gumes.", ref: "Hebreus 4.12" },
      { type: "p", text: "No deserto, Jesus respondeu ao tentador três vezes: \"Está escrito\" (Mateus 4.1-11). A vitória espiritual não vem de gritar mais alto, e sim de estar firmado no que Deus já disse." },
      { type: "h2", text: "O Espírito Santo acende a lâmpada" },
      { type: "p", text: "O mesmo Espírito que inspirou as Escrituras (2 Timóteo 3.16) é quem nos faz entendê-las (João 14.26). Sem Ele, a leitura vira só letra; com Ele, a letra ganha vida (2 Coríntios 3.6)." },
      { type: "p", text: "Avivamento sem a Palavra vira só emoção. Palavra sem o Espírito vira só religião. Os discípulos de Emaús disseram: \"Porventura não ardia em nós o nosso coração?\" (Lucas 24.32)." },
      { type: "h2", text: "Perseverar quando a leitura parece seca" },
      { type: "p", text: "\"Escondi a tua palavra no meu coração\" (Salmo 119.11). A semente não brota no mesmo dia, mas no tempo certo dá fruto. O versículo lido numa terça comum pode ser o que o Espírito trará à memória no dia da prova." },
      { type: "steps", items: [
        { title: "Ore antes de abrir a Bíblia", text: "\"Desvenda os meus olhos, para que veja as maravilhas da tua lei\" (Salmo 119.18)." },
        { title: "Leia pouco, com o coração", text: "Escolha um versículo, anote e leve com você durante o dia." },
        { title: "Compartilhe o que Deus falou", text: "Conte a um irmão ou no grupo de oração (Colossenses 3.16)." },
      ] },
      { type: "p", text: "Talvez seu caminho esteja escuro agora. Deus não prometeu iluminar todo o horizonte, mas ser luz para o próximo passo. Volte para a Palavra e deixe o azeite do Espírito acender a sua lâmpada outra vez." },
    ],
  },
  {
    slug: "orar-sempre-e-nunca-desfalecer",
    title: "Orar sempre e nunca desfalecer",
    description:
      "A parábola da viúva persistente e o chamado de Jesus para uma vida de oração perseverante, cheia de fé e do Espírito.",
    category: "Oração",
    verse: "Lucas 18.1",
    readMinutes: 5,
    date: "2026-11-23",
    question: "Por qual causa você está perseverando em oração? Compartilhe para que possamos orar juntos.",
    blocks: [
      { type: "p", text: "Você já orou tanto por algo que pensou em parar? Jesus conhecia esse cansaço, e por isso contou uma história." },
      { type: "quote", text: "E contou-lhes também uma parábola sobre o dever de orar sempre, e nunca desfalecer.", ref: "Lucas 18.1" },
      { type: "h2", text: "Uma viúva diante de um juiz injusto" },
      { type: "p", text: "Na época, a viúva era símbolo de fragilidade: sem marido, sem renda, sem voz. O juiz não temia a Deus nem respeitava ninguém. Mesmo assim, ela voltou de novo e de novo, até ser atendida." },
      { type: "p", text: "Jesus não compara Deus ao juiz; Ele contrasta. Se até um juiz injusto atende, quanto mais o Pai que ama os seus escolhidos (v. 7)." },
      { type: "h2", text: "O Espírito nos ajuda a orar" },
      { type: "p", text: "Quando faltam palavras, \"o mesmo Espírito intercede por nós com gemidos inexprimíveis\" (Romanos 8.26). A oração perseverante não depende da nossa força, mas da ajuda dEle." },
      { type: "steps", items: [
        { title: "Marque um horário fixo", text: "Dez minutos por dia, no mesmo lugar, durante esta semana." },
        { title: "Anote seus pedidos", text: "Registre também as respostas. Isso alimenta a fé." },
        { title: "Ore com alguém", text: "Combine com um irmão de orar juntos uma vez na semana." },
      ] },
      { type: "p", text: "Não desista. O tempo de Deus não é atraso. Continue batendo à porta: o Pai ouve." },
    ],
  },
  {
    slug: "eis-que-cedo-venho",
    title: "Eis que cedo venho",
    description:
      "A esperança na volta de Cristo como fonte de consolo, santidade e urgência missionária para a Igreja hoje.",
    category: "Volta de Cristo",
    verse: "1 Tessalonicenses 4.16-18",
    readMinutes: 5,
    date: "2026-11-16",
    question: "Como a esperança da volta de Jesus muda a forma como você vive hoje?",
    blocks: [
      { type: "p", text: "A igreja de Tessalônica chorava seus mortos e se perguntava: o que será deles quando Cristo voltar? Paulo responde com uma das promessas mais consoladoras da Bíblia." },
      { type: "quote", text: "Porque o mesmo Senhor descerá do céu com alarido, e com voz de arcanjo, e com a trombeta de Deus; e os que morreram em Cristo ressuscitarão primeiro.", ref: "1 Tessalonicenses 4.16" },
      { type: "h2", text: "Uma esperança que consola" },
      { type: "p", text: "Paulo não nega a dor do luto, mas diz que não choramos \"como os demais, que não têm esperança\" (v. 13). A morte não tem a última palavra." },
      { type: "h2", text: "Uma esperança que santifica" },
      { type: "p", text: "\"Qualquer que nele tem esta esperança purifica-se a si mesmo\" (1 João 3.3). Quem espera o Noivo cuida das vestes." },
      { type: "h2", text: "Uma esperança que envia" },
      { type: "p", text: "O Espírito foi derramado para que fôssemos testemunhas até os confins da terra (Atos 1.8-11). Esperar a volta de Jesus é trabalhar enquanto é dia." },
      { type: "steps", items: [
        { title: "Leia 1 Tessalonicenses 4 e 5", text: "Anote o que muda na sua forma de ver o futuro." },
        { title: "Console alguém", text: "Visite ou ligue para quem está de luto (v. 18)." },
        { title: "Fale de Jesus", text: "Ore por uma pessoa e compartilhe o evangelho com ela nesta semana." },
      ] },
      { type: "p", text: "Maranata! Ora vem, Senhor Jesus. Que Ele nos encontre vigiando, servindo e cheios de esperança." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
