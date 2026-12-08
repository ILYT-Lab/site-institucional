// Medição. Cada evento vai para o Umami (sem cookies, mede todo mundo) e para o dataLayer
// (Google Tag Manager, que só carrega depois que o visitante aceita os cookies).
// Funil: entrou → passou_hero → viu_projetos → abriu_projeto → chegou_final → clique_whatsapp.
type EventData = Record<string, string | number | undefined>;

export function track(event: string, data?: EventData) {
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...data });
  w.umami?.track?.(event, data);
}

export function initTracking() {
  const w = window as any;

  // Conversão: cada clique num botão do WhatsApp vira "clique_whatsapp", com o local do botão.
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLElement>('[data-cta]');
    if (!a) return;
    const local = a.dataset.cta;
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event: 'clique_whatsapp', cta_local: local });
    w.umami?.track?.('clique_whatsapp', { local });
  });

  // Etapas do funil por rolagem, uma vez por visita. IntersectionObserver não lê medidas da página
  // (não pesa no primeiro desenho) e já roda depois dele, dentro do boot().
  const once = (selector: string, event: string, when: 'leave' | 'enter') => {
    const el = document.querySelector(selector);
    if (!el || !('IntersectionObserver' in window)) return;
    let seen = false; // "leave": só conta a saída depois de a seção ter estado visível
    const io = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      if (when === 'enter' && entry.isIntersecting) { track(event); io.disconnect(); }
      if (when === 'leave') {
        if (entry.isIntersecting) seen = true;
        else if (seen) { track(event); io.disconnect(); }
      }
    }, { threshold: when === 'enter' ? 0.25 : 0 });
    io.observe(el);
  };
  once('#hero', 'passou_hero', 'leave');
  once('#projetos', 'viu_projetos', 'enter');
  once('#contato', 'chegou_final', 'enter');

  // Lyo: o clique em "levar a conversa para o WhatsApp" dentro do chat conta como o mesmo evento.
  // window.Lyo existe assim que o carregador roda; se ainda não rodou, espera o aviso dele.
  // "Escolher um horário" (agenda) vira o evento "clique_agenda".
  const hookLyo = () => {
    w.Lyo?.on?.('open', () => track('abriu_chat'));
    w.Lyo?.on?.('handoff', (e?: { reason?: string }) => {
      w.dataLayer.push({ event: 'clique_whatsapp', cta_local: 'chat-lyo', motivo: e?.reason });
      w.umami?.track?.('clique_whatsapp', { local: 'chat-lyo', motivo: e?.reason });
    });
    w.Lyo?.on?.('booking', (e?: { reason?: string }) => track('clique_agenda', { local: 'chat-lyo', motivo: e?.reason }));
  };
  if (w.Lyo) hookLyo();
  else addEventListener('lyo:ready', hookLyo, { once: true });
}
