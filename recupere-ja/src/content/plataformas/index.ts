/**
 * Registro central das plataformas e resolução do roteiro dinâmico.
 *
 * Para adicionar uma plataforma nova:
 *   1. crie `src/content/plataformas/<nome>.ts` seguindo `PlatformGuide`;
 *   2. inclua o id em `PlatformId` (types.ts);
 *   3. registre-a em `PLATFORMS` abaixo e um ícone em `PlatformIcon`.
 */
import type { DeviceId, PlatformGuide, PlatformId, ResolvedRoute, SituationId } from '../types';
import { google } from './google';
import { outlook } from './outlook';
import { apple } from './apple';
import { facebook } from './facebook';
import { instagram } from './instagram';
import { whatsapp } from './whatsapp';

/** Ordem de exibição = ordem da cartilha (e-mails primeiro). */
export const PLATFORMS: PlatformGuide[] = [google, outlook, apple, facebook, instagram, whatsapp];

export const PLATFORM_BY_ID: Record<PlatformId, PlatformGuide> = {
  google,
  outlook,
  apple,
  facebook,
  instagram,
  whatsapp,
};

/** Opções da pergunta 2 da triagem. */
export const SITUATIONS: { id: SituationId; label: string; hint: string; icon: string }[] = [
  { id: 'consigo', label: 'Ainda consigo entrar', hint: 'Vou expulsar o invasor e blindar a conta', icon: 'login' },
  { id: 'naoConsigo', label: 'Não consigo mais entrar', hint: 'Trocaram a senha, o e-mail ou o telefone', icon: 'lock-alert' },
  { id: 'perdido', label: 'Meu celular foi perdido ou roubado', hint: 'Preciso proteger as contas que estavam nele', icon: 'cellphone-off' },
];

/** Opções da pergunta 3 da triagem. */
export const DEVICES: { id: DeviceId; label: string; icon: string }[] = [
  { id: 'computador', label: 'Computador', icon: 'laptop' },
  { id: 'iphone', label: 'iPhone', icon: 'apple-ios' },
  { id: 'android', label: 'Android', icon: 'android' },
];

export const SITUATION_LABEL: Record<SituationId, string> = {
  consigo: 'Ainda consigo entrar',
  naoConsigo: 'Não consigo mais entrar',
  perdido: 'Meu celular foi perdido ou roubado',
};

export const DEVICE_LABEL: Record<DeviceId, string> = {
  computador: 'Computador',
  iphone: 'iPhone',
  android: 'Android',
};

export function isPlatformId(v: unknown): v is PlatformId {
  return typeof v === 'string' && v in PLATFORM_BY_ID;
}
export function isSituationId(v: unknown): v is SituationId {
  return v === 'consigo' || v === 'naoConsigo' || v === 'perdido';
}
export function isDeviceId(v: unknown): v is DeviceId {
  return v === 'computador' || v === 'iphone' || v === 'android';
}

/** Chave única do roteiro: usada no progresso salvo. */
export function routeKey(p: PlatformId, s: SituationId, d: DeviceId): string {
  return `${p}:${s}:${d}`;
}

/**
 * Monta o roteiro exato para as 3 respostas da triagem.
 * Prioridade: passos específicos do aparelho → passos comuns.
 */
export function resolveRoute(p: PlatformId, s: SituationId, d: DeviceId): ResolvedRoute {
  const platform = PLATFORM_BY_ID[p];
  const guide = platform.situations[s];
  const steps = guide.byDevice?.[d] ?? guide.common ?? [];
  return {
    platform,
    situation: s,
    device: d,
    steps,
    alternative: guide.alternatives?.[d],
    note: guide.note,
    key: routeKey(p, s, d),
  };
}
