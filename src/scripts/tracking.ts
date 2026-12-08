// Conversão: cada clique num botão do WhatsApp vira o evento "clique_whatsapp", com o local do botão.
// Vai para o dataLayer (Google Tag Manager: GA4, Google Ads, Meta, TikTok) e para o Umami, quando ativos.
export function initTracking() {
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLElement>('[data-cta]');
    if (!a) return;
    const local = a.dataset.cta;
    w.dataLayer.push({ event: 'clique_whatsapp', cta_local: local });
    w.umami?.track?.('clique_whatsapp', { local });
  });

  // Lyo: o clique em "levar a conversa para o WhatsApp" dentro do chat conta como o mesmo evento.
  // window.Lyo existe assim que o carregador roda; se ainda não rodou, espera o aviso dele.
  // "Escolher um horário" (agenda) vira o evento "clique_agenda".
  const hookLyo = () => {
    w.Lyo?.on?.('handoff', (e?: { reason?: string }) => {
      w.dataLayer.push({ event: 'clique_whatsapp', cta_local: 'chat-lyo', motivo: e?.reason });
      w.umami?.track?.('clique_whatsapp', { local: 'chat-lyo', motivo: e?.reason });
    });
    w.Lyo?.on?.('booking', (e?: { reason?: string }) => {
      w.dataLayer.push({ event: 'clique_agenda', cta_local: 'chat-lyo', motivo: e?.reason });
      w.umami?.track?.('clique_agenda', { local: 'chat-lyo', motivo: e?.reason });
    });
  };
  if (w.Lyo) hookLyo();
  else addEventListener('lyo:ready', hookLyo, { once: true });
}
