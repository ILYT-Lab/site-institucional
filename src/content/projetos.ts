// Projetos da seção Portfólio. Para adicionar um: salve a imagem (16:10, de preferência 3200×2000) em
// src/assets/projetos e inclua um item aqui. "url" é opcional: com ela, o modal mostra "Ver online".
import type { ImageMetadata } from 'astro';
import controlmoney from '../assets/projetos/controlmoney.png';
import ilytCrm from '../assets/projetos/ilyt-crm.png';
import ritmo from '../assets/projetos/ritmo.png';
import casasReformas from '../assets/projetos/casas-reformas.png';
import vigaMestra from '../assets/projetos/viga-mestra.png';
import casaViva from '../assets/projetos/casa-viva.png';

export type Projeto = { nome: string; tipo: string; descricao: string; imagem: ImageMetadata; url?: string };

export const sistemas: Projeto[] = [
  { nome: 'ControlMoney', tipo: 'Controle financeiro online', descricao: 'Contas, cartões e parcelas da família em um só lugar, com o gasto de cada pessoa e o que já está comprometido nos próximos meses.', imagem: controlmoney, url: 'https://controlmoney.com.br' },
  { nome: 'ILYT CRM', tipo: 'CRM de vendas com WhatsApp', descricao: 'Funil de vendas, conversas do WhatsApp e relatórios no mesmo sistema. Cada vendedor abre o dia sabendo quem espera resposta e qual é o próximo passo.', imagem: ilytCrm },
  { nome: 'Ritmo', tipo: 'Aplicativo de agendamento', descricao: 'App para estúdios de pilates e yoga: o aluno vê as aulas, reserva em um toque e recebe um lembrete antes de começar.', imagem: ritmo },
];

export const sites: Projeto[] = [
  { nome: 'Casas & Reformas', tipo: 'Landing page de obras', descricao: 'Página para construtora de casas em condomínio: o visitante troca de modelo, vê fachada e planta mobiliada e confere reformas em antes e depois.', imagem: casasReformas, url: 'https://lp.ilyt.com.br/portfolio/casas-e-reformas/' },
  { nome: 'Viga Mestra', tipo: 'Landing page de engenharia', descricao: 'Página para escritório de engenharia civil, com simulador que monta o resumo do serviço em três perguntas, do projeto estrutural ao laudo.', imagem: vigaMestra, url: 'https://lp.ilyt.com.br/portfolio/engenharia-civil/' },
  { nome: 'Casa Viva', tipo: 'Landing page de arquitetura', descricao: 'Página para estúdio de arquitetura e interiores, com antes e depois para arrastar, galeria de projetos por tipo e materiais de cada ambiente.', imagem: casaViva, url: 'https://lp.ilyt.com.br/portfolio/arquitetura-residencial/' },
];
