// ============================================================
// CONFIGURAÇÃO CENTRAL DA OFERTA
// Edite tudo por aqui: textos, preços, links, bônus, instrutor.
// ============================================================

export const CHECKOUT = {
  BASIC_CHECKOUT_URL: "https://checkout.kitpro.store/VCCL1O8SD8R0",
  PRO_CHECKOUT_URL: "https://checkout.kitpro.store/VCCL1O8SD8QW",
  // Upsell exibido ao clicar no Plano Básico: Profissional com desconto.
  UPSELL_PRO_CHECKOUT_URL: "https://checkout.kitpro.store/VCCL1O8SD8QX",
};

export const WIVEN_CHECKOUT = {
  BASIC_CHECKOUT_URL: "https://checkout.wiven.com.br/checkout/cmxfaon5n00fs01pnwl0hiq7g?offer=HWVUZK3",
  UPSELL_PRO_CHECKOUT_URL: "https://checkout.wiven.com.br/checkout/cmxfaon5n00fs01pnwl0hiq7g?offer=X6FL8GW",
  PRO_CHECKOUT_URL: "https://checkout.wiven.com.br/checkout/cmxfaon5n00fs01pnwl0hiq7g?offer=1HF7HJG",
};

export const UPSELL = {
  ativo: true,
  badge: "OFERTA ESPECIAL",
  headline: "Espere! Só mais 1 minuto",
  subheadline:
    "Antes de finalizar pelo Plano Básico, que tal levar a formação completa com desconto?",
  precoOriginal: "R$27,90",
  precoOferta: "R$18,90",
  economia: "R$9,00",
  vantagem: "Por apenas R$8,90 a mais que o Básico, você leva certificado, materiais de apoio, guias e os 10 bônus.",
  ctaAceitar: "QUERO O PROFISSIONAL POR R$18,90",
  ctaRecusar: "Não, quero só o Básico por R$10,00",
};

export const PRODUTO = {
  nome: "Formação Mecânico Automotivo",
  totalAulas: "80+",
  headline:
    "Aprenda Mecânica Automotiva do Zero com Mais de 80 Videoaulas Práticas",
  subheadline:
    "Aprenda sobre motores, freios, suspensão, injeção eletrônica e diagnóstico automotivo, mesmo sem experiência. Estude pelo celular, no seu ritmo, com acesso vitalício.",
  ctaPrincipal: "QUERO COMEÇAR AGORA",
  microtexto: "Acesso imediato • Compra segura • Garantia de 7 dias",
};

export const DESTAQUES_HERO = [
  "80+ AULAS EM VÍDEO",
  "ACESSO VITALÍCIO",
  "ACESSO IMEDIATO",
  "CERTIFICADO DE CONCLUSÃO NO PLANO PROFISSIONAL",
];

export const BENEFICIOS = [
  {
    icone: "video",
    titulo: "80+ videoaulas práticas",
    texto: "Aprenda sobre motores, freios, suspensão e diagnóstico com aulas em vídeo.",
  },
  {
    icone: "wrench",
    titulo: "Do zero ao avançado",
    texto: "Comece sem experiência e avance passo a passo, no seu ritmo.",
  },
  {
    icone: "list",
    titulo: "Materiais de apoio",
    texto: "Conte com apostilas, guias e checklists para reforçar o aprendizado.",
  },
  {
    icone: "infinity",
    titulo: "Acesso vitalício",
    texto: "Assista pelo celular ou computador e reveja as aulas sempre que precisar.",
  },
];

export const PARA_QUEM = [
  "Quem nunca trabalhou com mecânica",
  "Quem quer aprender uma nova habilidade",
  "Pessoas interessadas em trabalhar na área automotiva",
  "Auxiliares e ajudantes de oficina",
  "Quem deseja ampliar seus conhecimentos sobre carros",
  "Quem quer entender melhor a manutenção do próprio veículo",
];

export const JORNADA = [
  {
    numero: "01",
    titulo: "FUNDAMENTOS",
    texto: "Entenda os princípios básicos da mecânica automotiva.",
  },
  {
    numero: "02",
    titulo: "SISTEMAS",
    texto: "Conheça os principais sistemas e componentes do veículo.",
  },
  {
    numero: "03",
    titulo: "MANUTENÇÃO",
    texto: "Aprenda conceitos e procedimentos relacionados à manutenção.",
  },
  {
    numero: "04",
    titulo: "DIAGNÓSTICO",
    texto:
      "Desenvolva conhecimentos para identificar problemas e compreender processos de diagnóstico.",
  },
  {
    numero: "05",
    titulo: "APLICAÇÃO",
    texto: "Transforme o conhecimento estudado em uma habilidade prática.",
  },
];

// Materiais do Plano Profissional. Edite/renomeie conforme o que for confirmado.
export const MATERIAIS = [
  "Aulas em vídeo",
  "Materiais de apoio",
  "Apostilas",
  "Guias",
  "Checklists",
  "Materiais complementares",
];

// BÔNUS — preencher com os nomes e descrições reais quando definidos.
export const BONUS: { titulo: string; descricao: string }[] = [
  { titulo: "[Bônus 1 — a definir]", descricao: "[Descrição do bônus]" },
  { titulo: "[Bônus 2 — a definir]", descricao: "[Descrição do bônus]" },
  { titulo: "[Bônus 3 — a definir]", descricao: "[Descrição do bônus]" },
];

export const MOTIVOS = [
  "Cuidar melhor do próprio veículo",
  "Compreender problemas mecânicos com mais clareza",
  "Desenvolver uma nova habilidade prática",
  "Buscar oportunidades na área automotiva",
  "Futuramente utilizar o conhecimento em serviços, conforme experiência e prática",
];

export const PLANOS = {
  basico: {
    titulo: "Plano Básico",
    subtitulo: "Para quem quer começar",
    precoAncora: "De R$99,00 por",
    preco: "R$10,00",
    itens: [
      "80+ aulas em vídeo",
      "Conteúdo 100% online",
      "Acesso vitalício",
    ],
    naoInclui: [],
    cta: "COMEÇAR PELO BÁSICO",
    url: CHECKOUT.BASIC_CHECKOUT_URL,
  },
  profissional: {
    badge: "MAIS VENDIDO",
    titulo: "Plano Profissional",
    subtitulo: "Formação completa + materiais exclusivos",
    precoAncora: "De R$147,00 por",
    preco: "R$27,90",
    itens: [
      "80+ aulas em vídeo",
      "Certificado de conclusão",
      "Acesso vitalício",
      "Materiais de apoio",
      "Bônus",
    ],
    cta: "QUERO O PLANO PROFISSIONAL",
    url: CHECKOUT.PRO_CHECKOUT_URL,
    diferenca: "R$17,90",
    recomendacao:
      "Nossa recomendação para quem quer aproveitar a formação completa.",
  },
};

export const GARANTIA = {
  titulo: "7 DIAS DE GARANTIA",
  texto:
    "Você pode avaliar o conteúdo dentro do período de garantia e solicitar reembolso conforme as condições da compra.",
};

import certificadoProfissional from "@/assets/certificado-profissional.webp.asset.json";
import instrutorFoto from "@/assets/instrutor-novo.webp.asset.json";


export const INSTRUTOR = {
  titulo: "Conheça seu Instrutor",
  nome: "João Emanuel",
  foto: instrutorFoto.url,
  bio: "Profissional da área automotiva com 16 anos de experiência no mercado, João Emanuel reúne conhecimento prático em mecânica, manutenção e diagnóstico de veículos.",
  experiencia:
    "Nesta formação, ele compartilha esse conhecimento de forma simples, direta e passo a passo, pensando especialmente em quem está começando do zero.",
  selos: ["16 anos de experiência", "Conteúdo prático", "Ensino direto"],
};

// DEPOIMENTOS — inserir apenas provas reais.
export const DEPOIMENTOS: { nome: string; texto: string; foto?: string }[] = [];

export const FAQ = [
  {
    p: "Preciso ter experiência para começar?",
    r: "Não. A formação foi pensada para quem está começando do zero, com aulas organizadas em uma sequência progressiva.",
  },
  {
    p: "Como recebo o acesso?",
    r: "O acesso é liberado imediatamente após a confirmação da compra, chega diretamente no email cadastrado o acesso ao curso.",
  },
  {
    p: "Posso assistir pelo celular?",
    r: "Sim. As aulas podem ser assistidas pelo celular, tablet ou computador.",
  },
  {
    p: "Por quanto tempo tenho acesso?",
    r: "O acesso é vitalício: você pode rever as aulas sempre que precisar.",
  },
  {
    p: "O curso possui certificado?",
    r: "O certificado de conclusão está incluído no Plano Profissional.",
  },
  {
    p: "Qual a diferença entre o Básico e o Profissional?",
    r: "O Básico dá acesso às 80+ aulas em vídeo, com acesso imediato e vitalício. O Profissional inclui tudo isso e ainda certificado de conclusão, materiais de apoio, guias complementares e bônus exclusivos.",
  },
  {
    p: "Como funciona a garantia de 7 dias?",
    r: "Você pode avaliar o conteúdo dentro do período de garantia e solicitar reembolso conforme as condições da compra.",
  },
];

export const CTA_FINAL = {
  headline: "Comece hoje a desenvolver uma nova habilidade",
  subheadline:
    "Acesse a Formação Mecânico Automotivo e comece suas primeiras aulas.",
  cta: "QUERO COMEÇAR AGORA",
  microtexto: "Acesso imediato • Acesso vitalício • Garantia de 7 dias",
};

export const PROFISSIONAL = {
  titulo: "Profissional",
  subheadline: "Aprenda uma profissão que está presente em todas as cidades",
  descricao:
    "Com a Formação Mecânico Automotivo, você desenvolve uma base prática para cuidar melhor do seu veículo e começar a buscar oportunidades na área.",
  imagem: certificadoProfissional.url,
  alt: "Certificado profissionalizante da Formação Mecânico Automotivo",
};
