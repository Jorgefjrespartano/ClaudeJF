/**
 * Ajustes exclusivos da versão web (PWA):
 *  - manifesto para “Adicionar à tela inicial”;
 *  - service worker para funcionar offline;
 *  - metadados de cor e idioma.
 * No iOS/Android nativos este arquivo não é usado.
 */
export function setupWeb(): void {
  if (typeof document === 'undefined') return;

  document.documentElement.lang = 'pt-BR';

  const addHead = (tag: string, attrs: Record<string, string>) => {
    const sel = Object.entries(attrs)
      .filter(([k]) => k === 'name' || k === 'rel')
      .map(([k, v]) => `[${k}="${v}"]`)
      .join('');
    if (sel && document.head.querySelector(`${tag}${sel}`)) return;
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  };

  addHead('link', { rel: 'manifest', href: '/manifest.json' });
  addHead('meta', { name: 'theme-color', content: '#0B2E4F' });
  addHead('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
  addHead('meta', { name: 'apple-mobile-web-app-title', content: 'Recupere Já' });
  addHead('link', { rel: 'apple-touch-icon', href: '/icon-192.png' });
  addHead('meta', {
    name: 'description',
    content:
      'Guia gratuito e oficial para recuperar contas invadidas ou perdidas: Google, Outlook, Apple, Facebook, Instagram e WhatsApp.',
  });

  const secure = location.protocol === 'https:' || location.hostname === 'localhost';
  if ('serviceWorker' in navigator && secure && process.env.NODE_ENV === 'production') {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      /* sem SW o app continua funcionando on-line */
    });
  }
}
