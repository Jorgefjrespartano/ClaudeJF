/**
 * Capítulo 12 — Ficha de registro do incidente.
 * Campos e providências exatamente como na cartilha.
 * Os dados ficam SOMENTE no aparelho (AsyncStorage / localStorage).
 */

export interface FichaField {
  id: string;
  label: string;
  placeholder?: string;
  multiline?: boolean;
}

export const FICHA_FIELDS: FichaField[] = [
  { id: 'conta', label: 'Conta afetada (plataforma e nome de usuário, e-mail ou número)', placeholder: 'Ex.: Instagram @meuperfil' },
  { id: 'dataHora', label: 'Data e hora em que percebeu o problema', placeholder: 'Ex.: 02/12/2026, 14h30' },
  { id: 'alterado', label: 'O que foi alterado (senha, e-mail, telefone, foto, publicações)', multiline: true },
  { id: 'alertas', label: 'Alertas recebidos das plataformas (remetente, data e hora)', multiline: true },
  { id: 'invasor', label: 'Perfis, números, links ou chaves Pix usados pelo invasor', multiline: true },
  { id: 'pedidos', label: 'Pessoas que receberam pedidos em seu nome e valores transferidos', multiline: true },
];

export const FICHA_CHECKS: { id: string; label: string }[] = [
  { id: 'email', label: 'E-mail principal recuperado e protegido' },
  { id: 'senhas', label: 'Senhas trocadas em aparelho confiável' },
  { id: 'sessoes', label: 'Sessões desconhecidas encerradas' },
  { id: '2fa', label: 'Verificação em duas etapas ativada' },
  { id: 'contatos', label: 'Contatos avisados' },
  { id: 'prints', label: 'Prints e e-mails de alerta guardados' },
  { id: 'banco', label: 'Banco acionado (MED, se houve Pix)' },
  { id: 'operadora', label: 'Operadora acionada (se o chip parou)' },
  { id: 'bo', label: 'Boletim de ocorrência registrado' },
  { id: 'representar', label: 'Desejo de representar manifestado' },
];

export const FICHA_FIELDS_FINAL: FichaField[] = [
  { id: 'boNumero', label: 'Número do boletim de ocorrência e unidade policial' },
  { id: 'protocolo', label: 'Número de protocolo do banco ou da operadora' },
];

export interface FichaData {
  fields: Record<string, string>;
  checks: Record<string, boolean>;
  updatedAt?: string;
}

export const EMPTY_FICHA: FichaData = { fields: {}, checks: {} };
