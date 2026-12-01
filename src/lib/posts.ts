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

  {
    slug: "como-preparar-sermao-biblico-passo-a-passo",
    title: "Como preparar um sermão bíblico passo a passo",
    description: "Guia prático para preparar uma pregação fiel às Escrituras, com oração, contexto, esboço e aplicação pentecostal.",
    category: "Pregação", verse: "2 Timóteo 2.15", readMinutes: 12, date: "2026-12-01",
    question: "Qual parte da preparação do sermão mais desafia você hoje?",
    blocks: [
      { type: "p", text: "Preparar um sermão não começa com uma frase de efeito, mas com a Bíblia aberta e o coração diante de Deus. O pregador cristão serve à Palavra e às pessoas que a ouvirão. Na tradição pentecostal, dependemos do Espírito Santo, que ilumina, consola e capacita a igreja; essa dependência caminha junto com estudo cuidadoso. Orar não substitui ler o contexto, e estudar não substitui buscar a direção de Deus. O alvo é comunicar com fidelidade o que a passagem ensina, apontar para Cristo e ajudar os ouvintes a responderem com fé." },
      { type: "quote", text: "Procura apresentar-te a Deus aprovado, como obreiro que não tem de que se envergonhar, que maneja bem a palavra da verdade.", ref: "2 Timóteo 2.15" },
      { type: "h2", text: "1. Ore, escolha a passagem e leia o contexto" },
      { type: "p", text: "Defina um tempo de oração e peça sabedoria, amor e sensibilidade pastoral. Leia a passagem várias vezes, em voz alta e, quando possível, em mais de uma tradução confiável. Observe quem fala, a quem, em que situação e qual problema está sendo tratado. Leia os parágrafos próximos para não separar uma frase do argumento. Anote palavras repetidas, contrastes, ordens, promessas e conectivos. Pergunte o que o texto significava para os primeiros ouvintes. Só então considere como aquela verdade alcança a igreja hoje. Esse caminho protege contra interpretações apressadas e aplicações que parecem espirituais, mas não nascem da passagem." },
      { type: "h2", text: "2. Escreva a ideia central em uma frase" },
      { type: "p", text: "Resuma o ensino principal com uma frase completa. O tema pode ser amplo, como fé ou esperança; a ideia central afirma algo específico sobre esse tema a partir do texto. Pergunte: o que o autor bíblico está dizendo e por que isso importa? Depois, escreva o propósito da mensagem: o que os ouvintes devem compreender, crer ou praticar? Uma tese clara mantém introdução, desenvolvimento e conclusão unidos. Se cada parte parece caminhar para um lado, simplifique o esboço e volte à passagem. Não é preciso dizer tudo o que você sabe em um único sermão." },
      { type: "h2", text: "3. Organize os pontos e explique o texto" },
      { type: "p", text: "Escolha dois a quatro movimentos que acompanhem a progressão da passagem. Para cada ponto, explique o que o texto diz, mostre sua importância e ofereça uma aplicação concreta. Use palavras simples e defina termos teológicos pouco conhecidos. Uma ilustração breve pode esclarecer uma ideia, mas não deve ocupar o lugar da exposição bíblica. Evite acumular referências sem explicar a relação delas com o argumento. As transições também ajudam: diga ao ouvinte como uma verdade leva à seguinte. Um esboço não precisa rimar nem parecer sofisticado; deve ser fiel, claro e fácil de acompanhar." },
      { type: "h2", text: "4. Aplique com cuidado e esperança" },
      { type: "p", text: "A aplicação não é uma bronca genérica. Ela mostra como a verdade bíblica toca decisões, relacionamentos, sofrimento, serviço e esperança. Considere pessoas em diferentes momentos: quem está começando na fé, quem enfrenta luto, quem precisa corrigir uma atitude e quem está cansado. Não prometa que todo problema desaparecerá imediatamente, nem use culpa ou pressão para produzir respostas emocionais. O evangelho anuncia graça e chama à transformação. Se o assunto for delicado, ofereça caminhos de conversa e acompanhamento pastoral. A pregação deve confrontar quando necessário, consolar quando necessário e sempre tratar as pessoas com dignidade." },
      { type: "h2", text: "5. Prepare-se para pregar, não para atuar" },
      { type: "p", text: "Revise as referências, corte repetições e pratique em voz alta. Use anotações legíveis, com a tese e os pontos principais. Calcule o tempo sem correr. Na hora, fale com convicção e mansidão; não confunda volume com unção. Esteja atento à congregação e aberto à direção do Espírito, mantendo o fio da mensagem. Na experiência pentecostal, os dons são para edificação e devem ser exercidos com amor e discernimento. Evite atribuir ao Senhor uma afirmação que o texto não sustenta ou constranger alguém no apelo. A responsabilidade do pregador inclui verdade, caráter e cuidado." },
      { type: "steps", items: [
        { title: "Leia e observe", text: "Anote contexto, ideia central, palavras importantes e propósito pastoral." },
        { title: "Escreva o esboço", text: "Desenvolva cada ponto com explicação bíblica, aplicação e transição." },
        { title: "Revise em voz alta", text: "Simplifique, confira referências e ajuste o tempo." },
      ] },
      { type: "h2", text: "Uma rotina simples para crescer" },
      { type: "p", text: "Distribua o preparo em mais de um dia: leitura e oração; estudo do contexto; redação do esboço; revisão e prática. Guarde suas anotações por passagem e registre dúvidas para conversar com um pastor ou professor confiável. Comentários e ferramentas ajudam, mas devem ser conferidos à luz da Bíblia. Depois de pregar, peça uma avaliação específica: a mensagem ficou clara? O texto foi explicado? A aplicação foi cuidadosa? Aprender com retorno respeitoso é parte do ministério, não sinal de fracasso." },
      { type: "p", text: "Se você busca uma trilha organizada para estudar o ministério da pregação, conheça o Curso Manual Completo Pregador Vocacionado: https://go.hotmart.com/M107871308V. Confira conteúdo, preço, formato e condições na página oficial antes de decidir. O curso pode apoiar seus estudos, mas não substitui a Bíblia, a comunhão da igreja, a orientação pastoral ou a ação do Espírito Santo." },
    ],
  },
  {
    slug: "como-montar-esboco-de-pregacao-pentecostal",
    title: "Como montar um esboço de pregação pentecostal",
    description: "Aprenda a transformar uma passagem bíblica em um esboço claro, cristocêntrico e aberto à direção do Espírito Santo.",
    category: "Pregação", verse: "Atos 2.14-41", readMinutes: 11, date: "2026-12-01",
    question: "Que tipo de esboço ajuda você a acompanhar uma mensagem bíblica?",
    blocks: [
      { type: "p", text: "Um esboço é um mapa para servir à mensagem, não uma fórmula que substitui a direção de Deus. Em Atos 2, Pedro se levanta depois do derramamento do Espírito, explica o acontecimento pelas Escrituras e anuncia Jesus. Há fervor, mas também conteúdo, raciocínio e chamado à resposta. Esse equilíbrio ensina que a pregação pentecostal pode ser cheia de expectativa espiritual e, ao mesmo tempo, cuidadosamente preparada. Um esboço claro ajuda a congregação a ouvir, compreender e lembrar a Palavra." },
      { type: "quote", text: "Varões judeus e todos os que habitais em Jerusalém, seja-vos isto notório, e escutai as minhas palavras.", ref: "Atos 2.14" },
      { type: "h2", text: "Comece pela passagem, não pelo título" },
      { type: "p", text: "Escolha uma unidade bíblica e leia-a inteira, incluindo os parágrafos próximos. Observe o gênero: narrativa, salmo, parábola e carta têm características diferentes. Pergunte o que acontece, quem participa, qual problema aparece e o que o texto revela sobre Deus. Um título atraente pode ajudar a comunicar, mas não deve controlar a interpretação. Primeiro compreenda a passagem; depois encontre palavras simples que expressem seu foco. Se uma ideia do esboço não puder ser ligada ao texto, retire-a ou explique melhor essa ligação." },
      { type: "h2", text: "Escreva a tese e o propósito" },
      { type: "p", text: "A tese é uma afirmação curta sobre o que a passagem ensina. Em Atos 2, Pedro explica o derramamento do Espírito pelas Escrituras e proclama Jesus como Senhor e Cristo. Uma tese possível: Deus cumpre sua promessa, derrama seu Espírito e chama todos a responder a Cristo. O propósito pastoral diz o que você espera que os ouvintes compreendam ou pratiquem. Essa clareza impede que o sermão vire uma coleção de pensamentos interessantes sem direção comum." },
      { type: "h2", text: "Organize dois a quatro movimentos" },
      { type: "p", text: "Os pontos podem acompanhar a progressão do texto: a promessa é explicada pelas Escrituras; Jesus é anunciado como crucificado e ressuscitado; os ouvintes são chamados ao arrependimento. Para cada movimento, explique o texto, mostre sua importância e aplique a verdade à vida. Use transições que indiquem a relação entre os pontos. Não há necessidade de forçar rimas ou palavras repetidas. A estrutura mais útil é aquela que é fiel à passagem e fácil de seguir para quem está ouvindo pela primeira vez." },
      { type: "h2", text: "Una fervor, clareza e discernimento" },
      { type: "p", text: "Na tradição pentecostal, buscamos a capacitação do Espírito para testemunhar, consolar e edificar. Isso não exige teatralidade nem improvisação permanente. O pregador pode orar por sensibilidade e adaptar o ritmo quando percebe que precisa explicar melhor, sem abandonar a mensagem central. Dons e impressões devem ser tratados com humildade, amor e discernimento comunitário. Não use uma suposta revelação para pressionar alguém ou fazer promessas que Deus não garantiu. A liberdade do culto serve à edificação da igreja." },
      { type: "h2", text: "Introdução, conclusão e apelo" },
      { type: "p", text: "A introdução apresenta uma pergunta ou necessidade que a passagem responde; evite histórias longas que atrasem a leitura bíblica. A conclusão retoma a tese e convida a uma resposta coerente, como crer, perdoar, perseverar ou buscar ajuda. Um apelo deve ser claro e pastoral, sem manipulação, ameaça ou constrangimento. Explique o que acontecerá em seguida e permita que as pessoas procurem a liderança em particular. A mensagem cristã chama à decisão, mas respeita a dignidade de cada ouvinte." },
      { type: "steps", items: [
        { title: "Texto", text: "Delimite a passagem e compreenda o contexto." },
        { title: "Tese", text: "Resuma o ensino em uma frase e defina o propósito." },
        { title: "Movimentos", text: "Organize pontos com explicação, aplicação e transições." },
        { title: "Resposta", text: "Conclua com um convite compreensível e sem pressão." },
      ] },
      { type: "p", text: "Modelo para preencher: passagem ______; contexto ______; ideia central ______; propósito ______. Ponto 1: o que o texto revela e como isso se aplica? Ponto 2: como o argumento avança? Ponto 3, se necessário: qual promessa, advertência ou resposta encerra a unidade? Acrescente uma ilustração curta e uma pergunta de reflexão. Leia em voz alta e peça a alguém que explique a mensagem com suas palavras. Se ficar confusa, simplifique." },
      { type: "p", text: "Para estudar métodos de preparação e comunicação bíblica, conheça o Curso Manual Completo Pregador Vocacionado: https://go.hotmart.com/M107871308V. Confira os detalhes na página oficial e avalie se o material serve ao seu momento. Formação é apoio ao estudo e não substitui Bíblia, igreja local ou acompanhamento pastoral." },
    ],
  },
  {
    slug: "como-pregar-pela-primeira-vez-sem-medo",
    title: "Como pregar pela primeira vez sem deixar o medo dominar",
    description: "Orientação bíblica e prática para preparar sua primeira pregação, organizar as ideias e servir a igreja com confiança humilde.",
    category: "Pregação", verse: "Êxodo 4.10-12", readMinutes: 10, date: "2026-12-01",
    question: "O que mais causa insegurança quando você pensa em falar diante da igreja?",
    blocks: [
      { type: "p", text: "Pensar em pregar pela primeira vez pode trazer alegria e ansiedade juntas. A voz treme, as mãos ficam frias e surgem perguntas: e se eu esquecer tudo? E se alguém criticar? A Bíblia não trata o medo como prova automática de falta de fé. Moisés expressou sua dificuldade para falar, Jeremias sentiu-se jovem demais, e Timóteo recebeu encorajamento. Deus chama pessoas reais e também as prepara por meio de estudo, comunidade e dependência. Você não precisa esperar sentir confiança perfeita para começar a servir com responsabilidade." },
      { type: "quote", text: "Vai, pois, agora, e eu serei com a tua boca e te ensinarei o que hás de falar.", ref: "Êxodo 4.12" },
      { type: "h2", text: "Converse com a liderança e entenda o contexto" },
      { type: "p", text: "Confirme quanto tempo terá, qual é o propósito do culto e se existe uma passagem indicada. Converse com o pastor ou líder sobre sua preparação. Isso não diminui seu chamado; ajuda você a servir com ordem e cuidado. Se ainda não recebeu convite, busque oportunidades proporcionais à experiência, como uma breve reflexão em grupo pequeno, sempre com acompanhamento. Não use um momento público para resolver conflitos pessoais ou promover suas ideias sem alinhamento com a igreja." },
      { type: "h2", text: "Prepare uma mensagem, não uma apresentação perfeita" },
      { type: "p", text: "Escolha uma passagem curta e compreenda seu contexto. Escreva uma ideia central, dois ou três pontos e uma aplicação concreta. Use palavras que você usaria numa conversa respeitosa. Não imite o pregador que admira; sua voz amadurece com prática. Inclua apenas ilustrações que esclarecem o texto. Confira referências e remova frases bonitas que não acrescentam sentido. Uma mensagem honesta e bem preparada serve melhor do que uma performance cheia de efeitos." },
      { type: "h2", text: "Use anotações simples e treine em voz alta" },
      { type: "p", text: "Leve uma folha com letra grande, poucos tópicos e referências completas. Escreva a abertura e a conclusão por extenso se isso trouxer segurança; use palavras-chave no desenvolvimento. Pratique a transição entre os pontos. Em vez de decorar cada frase, entenda a sequência das ideias. Se perder o fio, faça uma pausa, consulte as notas e retome a tese. Alguns segundos de silêncio parecem muito mais longos para quem está no púlpito do que para quem escuta." },
      { type: "h2", text: "Cuide do corpo e lembre-se de quem você serve" },
      { type: "p", text: "Organize Bíblia e anotações na véspera, chegue cedo e respire lentamente antes de começar. Fale um pouco mais devagar do que o habitual e olhe para diferentes partes da congregação. Se a ansiedade for intensa e persistente, buscar apoio profissional pode ser sábio; fé e cuidado emocional caminham juntos. Pregar não é provar que você merece o microfone. É ajudar pessoas a compreender a Palavra. Não confunda volume com unção nem reações do público com medida do seu valor." },
      { type: "steps", items: [
        { title: "Antes", text: "Confirme o tempo, escolha a passagem e converse com a liderança." },
        { title: "Preparando", text: "Escreva a ideia central, organize os pontos e revise as referências." },
        { title: "No dia", text: "Chegue cedo, ore, respire e mantenha as notas à mão." },
      ] },
      { type: "h2", text: "Aprenda depois de pregar" },
      { type: "p", text: "Peça uma avaliação específica a alguém maduro: a mensagem ficou clara? O texto foi explicado? O tempo foi adequado? Evite interpretar cada expressão facial como crítica. Reconheça o que funcionou e escolha um ponto concreto para melhorar. Pregação amadurece com leitura, oração, serviço e retorno respeitoso. Seu primeiro sermão não precisa definir toda a sua trajetória ministerial." },
      { type: "p", text: "O Curso Manual Completo Pregador Vocacionado pode ser uma trilha de estudos para quem deseja compreender melhor a preparação e a comunicação da mensagem. Confira conteúdo e condições: https://go.hotmart.com/M107871308V. O curso não garante oportunidades nem elimina todo nervosismo; pode apoiar seu aprendizado junto com a Bíblia e a orientação da igreja." },
    ],
  },
  {
    slug: "pregacao-com-uncao-e-estudo-biblico",
    title: "Pregação com unção e estudo bíblico: como caminhar em equilíbrio",
    description: "Veja como oração, preparo bíblico e dependência do Espírito Santo se unem numa pregação pentecostal saudável.",
    category: "Pregação", verse: "Atos 6.4", readMinutes: 11, date: "2026-12-01",
    question: "Como sua igreja equilibra oração, estudo bíblico e cuidado com quem ouve?",
    blocks: [
      { type: "p", text: "Às vezes se pergunta se a pregação deve ser espontânea ou cuidadosamente preparada, como se fosse necessário escolher entre as duas coisas. Os apóstolos perseveravam na oração e no ministério da Palavra. A tradição pentecostal confessa que o Espírito Santo continua agindo e capacitando a igreja; essa convicção pode aprofundar o estudo, não torná-lo desnecessário. A unção não substitui a verdade bíblica, e a técnica, sozinha, não produz vida espiritual. O pregador serve melhor quando ora, estuda, ama as pessoas e permanece ensinável." },
      { type: "quote", text: "Mas nós perseveraremos na oração e no ministério da palavra.", ref: "Atos 6.4" },
      { type: "h2", text: "O Espírito capacita para edificar e testemunhar" },
      { type: "p", text: "A Bíblia apresenta o Espírito como Consolador, Mestre e aquele que capacita a igreja para testemunhar de Cristo. O pregador não controla o Espírito nem fabrica sua presença por volume, música ou urgência artificial. Ele busca a Deus, anuncia as Escrituras e confia que o Senhor trabalha no coração. Essa postura protege tanto a reverência quanto a liberdade cristã. Os dons são dados para edificação e precisam ser exercidos com amor, humildade e discernimento comunitário." },
      { type: "h2", text: "Estudo sério é serviço espiritual" },
      { type: "p", text: "Ler o contexto, comparar traduções e revisar fontes são atos de amor ao próximo. Uma interpretação descuidada pode ferir pessoas, produzir culpa desnecessária ou sustentar promessas que o texto não faz. Anote perguntas e reconheça quando não sabe uma resposta. Consulte pastores e materiais confiáveis, conferindo as conclusões no conjunto das Escrituras. Ferramentas podem iluminar questões históricas e linguísticas, mas não substituem discernimento, oração ou responsabilidade." },
      { type: "h2", text: "Espontaneidade com discernimento" },
      { type: "p", text: "Durante a mensagem, talvez seja necessário explicar melhor um ponto, reduzir um exemplo ou dar atenção a uma necessidade pastoral. Essa sensibilidade pode ser valiosa, desde que preserve a verdade central e a segurança da congregação. Não use impressões para constranger alguém, revelar assuntos privados ou garantir resultados em nome de Deus. Uma palavra deve ser examinada com humildade. A liberdade do culto não elimina o cuidado com o próximo; ela busca edificar a igreja." },
      { type: "h2", text: "Marcas de uma pregação saudável" },
      { type: "p", text: "Uma mensagem saudável explica a passagem, apresenta Cristo, fala a verdade com graça e ajuda a comunidade a responder. Não usa testemunhos inventados, ameaças ou pressão financeira. Não promete cura ou prosperidade como resultado garantido para todos. Pode chamar ao arrependimento com seriedade e também oferecer oração, conversa pastoral e acompanhamento. A linguagem considera visitantes, pessoas com deficiência, enlutados e quem está começando a ler a Bíblia. Acessibilidade e acolhimento fazem parte do serviço cristão." },
      { type: "steps", items: [
        { title: "Palavra", text: "Interprete a passagem no contexto e confira as referências." },
        { title: "Oração", text: "Busque direção, amor, coragem e sensibilidade pastoral." },
        { title: "Comunidade", text: "Converse com a liderança e receba avaliação humilde." },
      ] },
      { type: "h2", text: "Como corrigir desequilíbrios" },
      { type: "p", text: "Se você prepara muito conteúdo, mas fala de modo distante, acrescente aplicação concreta e escuta pastoral. Se improvisa tudo e perde o fio, reserve tempo para estudar e escrever uma tese. Se associa unção apenas a manifestações visíveis, volte ao fruto do Espírito e ao propósito de edificar. Se evita qualquer espontaneidade por medo, amadureça o discernimento com supervisão. O crescimento ocorre em comunidade, sem comparação com vídeos editados ou pregadores experientes." },
      { type: "p", text: "Quem deseja aprofundar fundamentos do ministério pode conhecer o Curso Manual Completo Pregador Vocacionado: https://go.hotmart.com/M107871308V. Verifique a grade, o formato, o investimento e as condições na página oficial. É uma opção de estudo; não promete resultados espirituais automáticos nem substitui o acompanhamento da igreja." },
    ],
  },
  {
    slug: "curso-de-pregacao-como-escolher-formacao",
    title: "Curso de pregação: como escolher uma formação para pregadores",
    description: "O que avaliar antes de escolher um curso de pregação, comparar conteúdos e investir no desenvolvimento ministerial.",
    category: "Formação de Pregadores", verse: "Provérbios 18.15", readMinutes: 10, date: "2026-12-01",
    question: "Qual habilidade de pregação você quer desenvolver primeiro: interpretação, esboço ou comunicação?",
    blocks: [
      { type: "p", text: "Quem deseja pregar costuma procurar um curso para organizar os estudos e aprender a comunicar a Bíblia com clareza. Há formações em homilética, exposição bíblica, comunicação e ministério pastoral. Antes de comprar, defina seu objetivo, verifique o conteúdo e entenda as condições. Um curso pode ser útil, mas não confirma sozinho um chamado, não garante convite ao púlpito e não substitui a vida em comunidade." },
      { type: "h2", text: "Defina o que você precisa aprender" },
      { type: "p", text: "Você tem dificuldade para encontrar a ideia central de uma passagem? Precisa estruturar um esboço, falar com clareza ou controlar o tempo? Talvez queira estudar ética ministerial, contexto bíblico ou cuidado pastoral. Escreva suas prioridades e compare com o conteúdo oferecido. Evite decidir apenas por uma propaganda emocionante ou por promessa de sucesso rápido. A formação deve responder a necessidades reais e fazer sentido para sua etapa de caminhada." },
      { type: "h2", text: "O que conferir antes de pagar" },
      { type: "p", text: "Leia a grade das aulas e observe se os temas estão descritos com clareza. Confira quem ensina, se há amostras, qual é o formato, se existe suporte e por quanto tempo o acesso fica disponível. Veja preço, parcelamento, política de reembolso e canais de atendimento na página oficial. Não compartilhe dados de pagamento fora do ambiente seguro da plataforma. Se uma informação importante não estiver clara, procure esclarecimento antes de comprar." },
      { type: "h2", text: "Critérios para uma formação responsável" },
      { type: "p", text: "Observe se o curso incentiva leitura contextual da Bíblia, interpretação cuidadosa, centralidade de Cristo e aplicação pastoral. Uma formação madura reconhece seus limites e não promete que uma fórmula produzirá unção. O púlpito é responsabilidade, não palco de autopromoção. Procure conteúdos sobre estrutura, comunicação acessível, ética e dependência de Deus. A qualidade também aparece no modo como a formação encoraja o estudante a permanecer ligado à igreja local." },
      { type: "h2", text: "Curso, mentoria e prática na igreja" },
      { type: "p", text: "Um curso oferece conteúdo organizado; uma mentoria pode dar acompanhamento; a igreja local oferece comunhão, serviço e discernimento comunitário. Essas experiências se complementam, mas têm papéis diferentes. Converse com sua liderança sobre seus objetivos e oportunidades de praticar. Comece em contextos adequados à sua experiência, como estudos bíblicos ou grupos pequenos, quando houver autorização. Não use certificado como pressão para receber uma posição. O serviço cristão amadurece com caráter, fidelidade e cuidado." },
      { type: "steps", items: [
        { title: "Compare", text: "Confira grade, formato, instrutores, suporte e condições oficiais." },
        { title: "Avalie", text: "Veja se atende suas prioridades e cabe no orçamento." },
        { title: "Aplique", text: "Pratique com orientação da liderança e feedback respeitoso." },
      ] },
      { type: "h2", text: "Como aproveitar melhor as aulas" },
      { type: "p", text: "Reserve horários curtos e regulares. Tenha Bíblia, caderno e uma passagem para praticar. Depois de cada módulo, aplique um conceito preparando um esboço real; anote dúvidas para conversar com alguém confiável. Revise depois de alguns dias e observe se suas mensagens ficaram mais claras. Não tente consumir tudo de uma vez. O objetivo é aprender, praticar e receber orientação, não colecionar aulas concluídas." },
      { type: "h2", text: "Uma opção para conhecer" },
      { type: "p", text: "O Curso Manual Completo Pregador Vocacionado é uma opção para quem deseja estudar preparação e ministério da pregação. Confira apresentação, programa, formato, preço e condições diretamente na página: https://go.hotmart.com/M107871308V. Este é um link de afiliado; se você comprar por ele, este conteúdo pode receber comissão, sem custo adicional indicado ao comprador. A página oficial da Hotmart traz as informações atualizadas. Avalie com calma se o material serve às suas necessidades." },
      { type: "p", text: "Uma formação é uma ferramenta. O desenvolvimento de um pregador também inclui oração, leitura bíblica, caráter, serviço, escuta e correção. Escolha com discernimento, pratique com responsabilidade e mantenha Cristo no centro da mensagem." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
