
/* =====================================================================
   NOSSA HISTÓRIA — CONTEÚDO EDITÁVEL
   ===================================================================== */

window.SITE = {

  /* 1) DATAS E NOMES */
  casal: {
    nome1: "Lorrayne",
    nome2: "Lucas",
    inicio: "2025-12-18T00:00:00"
  },

  /* 2) TELA DE BOAS-VINDAS */
  capa: {
    foto: "images/capa.jpg",
    legenda: "Lorrayne & Lucas · 18.12.2025",
    titulo: "Nossa história",
    frase: "365 dias de nós, e uma vida inteira pela frente",
    botao: "Entrar na nossa história"
  },

  /* 3) GALERIA — 37 FOTOS */
  galeria: Array.from({ length: 37 }, (_, i) => {
    const legendas = [
      "O dia em que tudo começou a fazer sentido",
      "Meu sorriso favorito",
      "Nosso primeiro passeio juntos",
      "Do seu lado, tudo fica leve",
      "Rindo de qualquer bobagem",
      "Meu lugar preferido é com você",
      "Mais uma página do nosso diário"
    ];

    return {
      foto: `images/foto-${i + 1}.jpg`,
      legenda: legendas[i] || "Mais uma lembrança especial nossa ❤️"
    };
  }),

linhaDoTempo: [
  {
    data: "Nosso começo",
    titulo: "Quando nos conhecemos",
    texto: "Uma lembrança especial do começo da nossa história.",
    foto: "images/foto-1.jpg"
  },
  {
    data: "Nosso primeiro encontro",
    titulo: "O começo de tudo",
    texto: "Um dos momentos que guardarei para sempre.",
    foto: "images/foto-2.jpg"
  },
  {
    data: "Uma lembrança nossa",
    titulo: "Nosso primeiro beijo",
    texto: "Um momento que ficou guardado no meu coração.",
    foto: "images/foto-3.jpg"
  },
  {
    data: "18 de dezembro de 2025",
    titulo: "O início do nosso namoro",
    texto: "O dia em que eu e você viramos nós.",
    foto: "images/foto-18.jpg"
  },
  {
    data: "Nossas memórias",
    titulo: "Momentos inesquecíveis",
    texto: "Cada segundo ao seu lado se transforma em uma lembrança especial.",
    foto: "images/foto-21.jpg"
  },
  {
    data: "18 de dezembro de 2026",
    titulo: "Nosso primeiro aniversário",
    texto: "Um ano inteiro de nós. E ainda temos uma vida inteira pela frente!",
    foto: "images/foto-6.jpg"
  }
],

  /* 5) CARTA DE AMOR */
  carta: {
    abertura: "Meu amor,",
    paragrafos: [
      "Eu comecei essa carta várias vezes e apaguei todas. Não por falta do que dizer, mas porque nenhuma palavra parece grande o bastante para o que eu sinto por você. Então vou escrever do jeito que eu falaria se estivesse aí, de frente pra você, com a voz meio tremida: simples e de verdade.",
      "Um ano atrás eu não imaginava que alguém pudesse tornar os meus dias tão mais leves. Hoje eu percebo que o que mais me encanta em você não são as grandes coisas, são as pequenas: o seu jeito de me olhar quando acha que eu não estou vendo, a forma como você me escuta, a calma que eu sinto só de saber que você está por perto.",
      "Você me ensinou que amar também é ter paciência, é rir de bobagem, é ficar em silêncio juntos e achar isso confortável. Ao seu lado eu me sinto mais corajosa, mais inteira, mais eu. Obrigada por me escolher nos dias fáceis e, principalmente, nos dias em que eu não estava fácil de amar.",
      "Eu sei que a gente ainda tem muito para viver, muitos lugares para conhecer, muitos planos para tirar do papel, muitas fotos para tirar e outras tantas para guardar só na memória. E eu quero viver cada uma dessas coisas com você.",
      "Se eu pudesse voltar no tempo e reviver esse primeiro ano, eu não mudaria nada. Nem os nervosos do começo, nem os dias difíceis, nem os cansaços. Tudo isso foi parte do caminho que me trouxe até aqui, até você.",
      "Obrigada por ser meu lar, meu melhor amigo e a minha maior alegria. Eu te amo hoje mais do que ontem, e amanhã ainda mais."
    ],
    despedida: "Sempre sua,",
    assinatura: "Lorrayne"
  },

  /* 6) ABRA QUANDO... */
  envelopes: [
    {
      rotulo: "Abra quando sentir minha falta",
      mensagem: "Fecha os olhos por um segundo e respira fundo. Eu estou aí, em cada lembrança nossa, em cada risada que a gente já dividiu. A saudade é só o amor querendo atravessar a distância. Já já eu estou de volta nos seus braços."
    },
    {
      rotulo: "Abra quando precisar sorrir",
      mensagem: "Lembra de alguma bobagem que a gente já fez junto? Pois é. Agora sorri! Você tem um dos sorrisos mais bonitos do mundo e eu sou a pessoa mais sortuda por poder ver isso de pertinho."
    },
    {
      rotulo: "Abra quando quiser lembrar de nós",
      mensagem: "A gente começou com um 'oi' e hoje tem um ano de histórias. Cada foto, cada conversa, cada abraço está guardado aqui. Volte na galeria, releia nossa linha do tempo e lembre: nada disso foi sorte, foi escolha, a nossa."
    },
    {
      rotulo: "Abra quando precisar de carinho",
      mensagem: "Vem cá. Recebe aqui um abraço bem apertado, desses que ficam. Você não precisa dar conta de tudo sozinho: eu estou do seu lado, sempre. Respira. Vai passar. E eu vou estar aqui quando passar."
    },
    {
      rotulo: "Abra quando estiver com o dia pesado",
      mensagem: "Você é mais forte do que imagina, e eu tenho muito orgulho do homem que você é. Descanse um pouquinho, tome uma água, e lembre que amanhã é um novo dia. E que no fim dele eu quero saber de tudo."
    }
  ],

  /* 7) NOSSA MÚSICA */
  musica: {
    arquivo: "music/nossa-musica.mp3",
    titulo: "Nossa música",
    subtitulo: "A trilha sonora do nosso primeiro ano",
    observacao: "Toque no play e deixe a música embalar a leitura"
  },

  /* 8) SURPRESA FINAL */
  surpresa: {
    chamada: "Ainda tem mais uma coisa...",
    instrucao: "Toque no presente para abrir",
    declaracao: "Se eu pudesse escolher novamente, escolheria você. Em todas as versões da minha vida.",
    final: "Feliz nosso primeiro ano, meu amor. Que essa seja apenas a primeira de muitas histórias que ainda vamos viver. Eu te amo! ❤️"
  }
};
