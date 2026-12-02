/**
 * “Alertas recentes” — espaço para conteúdo do Delegado Jorge Figueiredo.
 *
 * Hoje os alertas são embutidos (funcionam offline). Para publicar sem
 * atualizar o app nas lojas, basta futuramente apontar `ALERTS_FEED_URL`
 * para um JSON com o mesmo formato de `Alert[]` — a tela já tenta buscar
 * esse feed e, se falhar, mostra os alertas embutidos.
 */

export interface Alert {
  id: string;
  date: string; // AAAA-MM-DD
  title: string;
  text: string;
  tag: 'golpe' | 'dica' | 'aviso';
}

/** Deixe vazio enquanto não houver feed remoto. */
export const ALERTS_FEED_URL = '';

export const BUILTIN_ALERTS: Alert[] = [
  {
    id: 'codigo-engano',
    date: '2026-11-28',
    tag: 'golpe',
    title: '“Te mandei um código sem querer”',
    text: 'Esse código é o da SUA conta. Quem repassa entrega o WhatsApp ou o Instagram ao golpista. Nunca repasse códigos.',
  },
  {
    id: 'falso-recuperador',
    date: '2026-11-21',
    tag: 'golpe',
    title: 'Perfis que “recuperam contas” mediante pagamento',
    text: 'A recuperação oficial é gratuita. “Hackers do bem” que cobram são golpistas — às vezes os mesmos que invadiram a conta.',
  },
  {
    id: 'pix-med',
    date: '2026-11-14',
    tag: 'dica',
    title: 'Fez Pix para golpista? Peça o MED já',
    text: 'Acione o seu banco imediatamente e peça o Mecanismo Especial de Devolução. A chance de reaver o dinheiro cai a cada hora.',
  },
];
