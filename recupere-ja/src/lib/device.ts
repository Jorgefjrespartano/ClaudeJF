/**
 * Detecta o tipo de aparelho em uso — apenas para SUGERIR a resposta
 * da 3ª pergunta da triagem (a pessoa sempre escolhe).
 */
import { Platform } from 'react-native';
import type { DeviceId } from '../content/types';

export function detectDevice(): DeviceId | null {
  if (Platform.OS === 'ios') return 'iphone';
  if (Platform.OS === 'android') return 'android';
  if (Platform.OS === 'web' && typeof navigator !== 'undefined') {
    const ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/i.test(ua)) return 'iphone';
    if (/Android/i.test(ua)) return 'android';
    if (/Windows|Macintosh|Linux|CrOS/i.test(ua)) return 'computador';
  }
  return null;
}
