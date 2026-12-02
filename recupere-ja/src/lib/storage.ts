/**
 * Persistência local. Usa AsyncStorage (no web, cai em localStorage).
 * Nada é enviado para servidores: tudo fica no aparelho da pessoa.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

const PREFIX = '@recupereja:';

export const KEYS = {
  settings: 'settings',
  progress: 'progress',
  ficha: 'ficha',
  onboarded: 'onboarded',
  lastRoute: 'lastRoute',
} as const;

export async function loadJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(PREFIX + key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    // Mescla objetos simples para preservar campos novos de versões futuras.
    return isPlainObject(fallback) && isPlainObject(parsed) ? ({ ...fallback, ...parsed } as T) : (parsed as T);
  } catch {
    return fallback;
  }
}

export async function saveJSON(key: string, value: unknown): Promise<void> {
  try {
    await AsyncStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // Armazenamento cheio ou indisponível: o app continua funcionando sem salvar.
  }
}

export async function removeKey(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(PREFIX + key);
  } catch {
    /* ignora */
  }
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}
