// Dados da empresa usados no site inteiro (rodapé, botões, SEO, dados estruturados).
// Campo vazio = não aparece no site.
export const site = {
  name: 'ILYT',
  url: 'https://ilyt.com.br',
  portfolio: '/portfolio',
  tagline: 'Tecnologia sob medida para o seu negócio.',
  city: 'Belo Horizonte',
  region: 'MG',
  regionName: 'Minas Gerais',
  email: 'contato@ilyt.com.br',
  phoneDisplay: '(31) 98387-1700',
  phoneE164: '+5531983871700',
  whatsapp: '5531983871700',
  whatsappMessage: 'Olá! Vim pelo site da ILYT e quero pedir um diagnóstico gratuito.',
  cnpj: '', // preencher quando o registro sair
  legalResponsible: 'Fabricio Camargo', // responsável pelos dados (LGPD) enquanto não houver CNPJ
  founder: { name: 'Fabricio Camargo', role: 'Fundador da ILYT' },
  social: {
    instagram: '',
    linkedin: '',
  },
  // Medição e anúncios. Vazio = desligado. Com o Clarity ou o GTM preenchido, o aviso de cookies passa a aparecer.
  analytics: {
    umamiSrc: 'https://analytics.ilyt.com.br/script.js', // Umami no Coolify (sem cookies, sem aviso)
    umamiWebsiteId: 'c42026b6-48da-45b4-9f97-3f8a55afcc78',
    clarityId: 'zq042m3ats', // Microsoft Clarity (mapa de calor e gravações): só carrega depois do "Aceitar"
    gtmId: '', // ex.: GTM-XXXXXXX (anúncios: GA4, Google Ads, Meta, TikTok), só depois do "Aceitar"
  },
  // Lyo, assistente de IA (projeto em D:\ILYT\Lyo). Com os dois preenchidos, o chat substitui o botão
  // flutuante do WhatsApp. Vazio = volta o botão. Vêm de variáveis de build para trocar teste/produção sem mexer aqui.
  lyo: {
    src: import.meta.env.PUBLIC_LYO_SRC ?? '', // ex.: https://lyo.ilyt.com.br/w/v1/lyo.js
    key: import.meta.env.PUBLIC_LYO_KEY ?? '', // chave pública (pk_live_… / pk_test_…), não é segredo
  },
} as const;

export const whatsappUrl = (message: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
