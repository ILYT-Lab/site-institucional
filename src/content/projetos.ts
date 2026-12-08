// Projetos da seção Portfólio. Para adicionar um: salve a imagem (16:10, de preferência 3200×2000) em
// src/assets/projetos e inclua um item aqui. "url" é opcional: com ela, o modal mostra "Ver online".
import type { ImageMetadata } from 'astro';
import fluxo from '../assets/projetos/fluxo.png';
import chave from '../assets/projetos/chave.png';
import ritmo from '../assets/projetos/ritmo.png';
import casasReformas from '../assets/projetos/casas-reformas.png';
import vigaMestra from '../assets/projetos/viga-mestra.png';
import casaViva from '../assets/projetos/casa-viva.png';

export type Projeto = { nome: string; tipo: string; descricao: string; imagem: ImageMetadata; url?: string };

export const sistemas: Projeto[] = [
  { nome: 'Fluxo', tipo: 'Sistema de pedidos e entregas', descricao: 'Pedidos, estoque, rotas de entrega e faturamento do dia em um só painel, no computador e no celular.', imagem: fluxo },
  { nome: 'Chave', tipo: 'CRM com atendimento por IA', descricao: 'Funil de clientes para imobiliárias, com IA que responde no WhatsApp, sugere imóveis e agenda visitas com o corretor.', imagem: chave },
  { nome: 'Ritmo', tipo: 'Aplicativo de agendamento', descricao: 'App para estúdios de pilates e yoga: o aluno vê as aulas, reserva em um toque e recebe um lembrete antes de começar.', imagem: ritmo },
];

export const sites: Projeto[] = [
  { nome: 'Casas & Reformas', tipo: 'Landing page de obras', descricao: 'Página para construtora de casas em condomínio: o visitante troca de modelo, vê fachada e planta mobiliada e confere reformas em antes e depois.', imagem: casasReformas, url: 'https://ilyt-modelo-lp-001-casas-e-reformas.vercel.app/' },
  { nome: 'Viga Mestra', tipo: 'Landing page de engenharia', descricao: 'Página para escritório de engenharia civil, com simulador que monta o resumo do serviço em três perguntas, do projeto estrutural ao laudo.', imagem: vigaMestra, url: 'https://ilyt-modelo-lp-002-engenharia-civil.vercel.app/' },
  { nome: 'Casa Viva', tipo: 'Landing page de arquitetura', descricao: 'Página para estúdio de arquitetura e interiores, com antes e depois para arrastar, galeria de projetos por tipo e materiais de cada ambiente.', imagem: casaViva, url: 'https://ilyt-modelo-lp-003-arquitetura-residencial.vercel.app/' },
];
