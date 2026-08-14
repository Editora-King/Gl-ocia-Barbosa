import sombras from "@/assets/livro-sombras-raizes.png";
import iguais from "@/assets/livro-iguais-diferentes.png";
import entreMentes from "@/assets/livro-entre-mentes.png";
import curados from "@/assets/livro-curados-libertos.png";
import superando from "@/assets/livro-superando-acao.png";
import mochila from "@/assets/livro-mochila-livros.png";

export type Book = {
  title: string;
  cover: string;
  blurb: string;
  buyUrl: string;
};

export const books: Book[] = [
  {
    title: "Superando em Ação — TDAH e Dislexia",
    cover: superando,
    blurb:
      "O livro-manifesto de Gláucia: acolher, conhecer e superar os rótulos que a infância impôs.",
    buyUrl: "https://loja.infinitepay.io/adri_elias14",
  },
  {
    title: "Sombras e Raízes de uma Mulher",
    cover: sombras,
    blurb: "Um mergulho nas raízes que sustentam — e nas sombras que ensinam a crescer.",
    buyUrl: "https://payment-link-v3.ton.com.br/pl_Yg1mJVpwQj7BA0MsvvH6rOL4l6vak80Z",
  },
  {
    title: "Entre Mentes e Corações",
    cover: entreMentes,
    blurb: "Sobre encontros, afetos e a delicada travessia entre o que se pensa e o que se sente.",
    buyUrl: "https://payment-link-v3.ton.com.br/pl_longz92N3ZkdwZwUNnCjpy0LKAw8av7E",
  },
  {
    title: "Curados e Libertos para Vencer",
    cover: curados,
    blurb: "Romper correntes é possível. Uma obra sobre cura, liberdade e recomeço.",
    buyUrl: "https://payment-link-v3.ton.com.br/pl_xVAegby43N1Dv51c6kiMv2qYa0krwKJ7",
  },
  {
    title: "Iguais mas Diferentes",
    cover: iguais,
    blurb: "Literatura infantil sobre pertencimento, respeito às diferenças e acolhimento.",
    buyUrl: "https://payment-link-v3.ton.com.br/pl_gP18yrzQAKdWolPtBdcRM4DGpR2vMkEY",
  },
  {
    title: "A Garota da Mochila de Livros",
    cover: mochila,
    blurb: "Como ler, sem saber ler: a história que nasceu do próprio desafio da autora.",
    buyUrl: "https://loja.infinitepay.io/adri_elias14",
  },
];

export const links = {
  amazon: "https://a.co/d/aVWhCMV",
  mentoria: "https://wa.me/5562983200863",
  whatsapp: "https://wa.me/5521969699417",
  instagram: "https://www.instagram.com/adrianaeliasrj?igsh=MWR2dDRqMTF4aHRiYw==",
  email: "mailto:adriananarcisoelias@gmail.com",
  loja: "https://loja.infinitepay.io/adri_elias14",
};

/** Público — página original */
export const audience = [
  "Já se sentiu incapaz",
  "Já foi rotulado por limitações",
  "Já teve sua inteligência, valor ou potencial questionados",
  "Carrega traumas da infância",
  "Viveu o peso do julgamento e do medo de se expor",
  "Quer parar de se sabotar e começar a se posicionar",
];

/** Público — página pro / high-ticket */
export const audiencePro = [
  "Carrega rótulos da infância e ainda sente o peso deles na vida adulta",
  "Já teve inteligência, valor ou potencial questionados — e parou de se expor",
  "Tem TDAH, dislexia ou outra limitação e quer transformar isso em força",
  "Está pronta para um processo profundo, sem atalhos e sem superficialidade",
  "Busca posicionamento, voz e presença — não só motivação passageira",
  "Quer mentoria exclusiva com quem viveu a superação na própria pele",
];

export const pillars = [
  {
    title: "Acolher",
    text: "Reconhecer a própria história sem vergonha — o primeiro gesto de cuidado consigo.",
  },
  {
    title: "Conhecer",
    text: "Entender as limitações, os diagnósticos e o que eles realmente significam.",
  },
  {
    title: "Superar",
    text: "Transformar o que limitava em método, propósito e ação consciente.",
  },
];

export const mentorship = {
  eyebrow: "Mentoria exclusiva",
  title: "Um acompanhamento de alto nível para quem decidiu se reposicionar",
  subtitle:
    "Não é curso em massa. É proximidade, método e responsabilidade — para quem está pronta para atravessar o processo com profundidade.",
  includes: [
    "Encontros individuais com direcionamento personalizado",
    "Aplicação do método Superando em AÇÃO na sua realidade",
    "Reconstrução de narrativa, voz e posicionamento",
    "Acompanhamento próximo, com escuta real e cobrança consciente",
  ],
  cta: "Solicitar conversa de mentoria",
  note: "Vagas limitadas. A entrada é por conversa prévia — para garantir alinhamento de expectativa e compromisso.",
};
