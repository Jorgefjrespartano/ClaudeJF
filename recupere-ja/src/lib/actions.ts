/**
 * Ações externas: abrir links no navegador do sistema e compartilhar.
 */
import { Alert, Linking, Platform, Share } from 'react-native';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, shareMessage } from '../content/config';

/** Abre um endereço oficial no navegador do sistema (nunca em WebView interna). */
export async function openExternal(url: string): Promise<void> {
  try {
    if (Platform.OS === 'web') {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    await Linking.openURL(url);
  } catch {
    Alert.alert('Não foi possível abrir', `Digite o endereço no navegador:\n${url}`);
  }
}

/** Abre o perfil do Delegado: tenta o app do Instagram e cai no navegador. */
export async function openInstagram(): Promise<void> {
  if (Platform.OS !== 'web') {
    const appUrl = `instagram://user?username=${INSTAGRAM_HANDLE}`;
    try {
      if (await Linking.canOpenURL(appUrl)) {
        await Linking.openURL(appUrl);
        return;
      }
    } catch {
      /* segue para o navegador */
    }
  }
  await openExternal(INSTAGRAM_URL);
}

/**
 * Compartilhamento genérico de texto.
 * Web: Web Share API quando existe; senão copia para a área de transferência.
 */
export async function shareText(message: string, title = 'Recupere Já'): Promise<void> {
  if (Platform.OS === 'web') {
    const nav = typeof navigator !== 'undefined' ? (navigator as Navigator) : undefined;
    try {
      if (nav?.share) {
        await nav.share({ title, text: message });
        return;
      }
      await nav?.clipboard?.writeText(message);
      window.alert('Texto copiado! Cole no WhatsApp, Instagram ou onde quiser.');
    } catch {
      /* usuário cancelou */
    }
    return;
  }
  try {
    await Share.share({ message, title });
  } catch {
    /* usuário cancelou */
  }
}

export function shareApp(): Promise<void> {
  return shareText(shareMessage(), 'Recupere Já – app gratuito');
}

/** Confirmação simples que funciona no nativo e no web. */
export function confirmAction(title: string, message: string, onConfirm: () => void): void {
  if (Platform.OS === 'web') {
    if (window.confirm(`${title}\n\n${message}`)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Cancelar', style: 'cancel' },
    { text: 'Confirmar', style: 'destructive', onPress: onConfirm },
  ]);
}
