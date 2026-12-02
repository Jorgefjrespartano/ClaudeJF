/**
 * Textos institucionais, links de engajamento e aviso legal.
 * Centralizados aqui para facilitar revisão jurídica e atualizações.
 */

export const APP_NAME = 'Recupere Já';
export const APP_STORE_NAME = 'Recupere Já – Delegado Jorge Figueiredo';

export const INSTAGRAM_HANDLE = 'delegadojorgefigueiredo';
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;

/**
 * Endereço público do app (loja ou site). Preencha quando publicar —
 * ele é incluído na mensagem de compartilhamento.
 * Ex.: 'https://recupereja.com.br' ou o link da Play Store.
 */
export const APP_PUBLIC_URL = 'https://recupere-ja.vercel.app';

export const CARTILHA_SITE = { display: 'recupereminhaconta.com.br', url: 'https://recupereminhaconta.com.br' };

export const CREDITS =
  'Conteúdo orientativo baseado na cartilha do Delegado Higor Vinicius Nogueira Jorge · Apoiado e divulgado pelo Delegado Jorge Figueiredo';

export const LEGAL_NOTICE =
  'Este aplicativo tem caráter orientativo e não substitui o atendimento da autoridade policial nem a assessoria jurídica. Os caminhos foram baseados na cartilha ‘Recupere Minha Conta’ (edição novembro 2026). Reprodução para fins educativos e sem fins lucrativos.';

export const MENU_DISCLAIMER =
  'As empresas mudam o nome de menus e botões com frequência. Se um item não aparecer exatamente com o nome citado, procure a opção equivalente na mesma área de segurança da conta. A lógica dos passos continua valendo.';

export const SUCCESS_MESSAGE =
  'Parabéns! Agora proteja-se e ajude outras pessoas compartilhando este app. Siga @delegadojorgefigueiredo para receber alertas diários de golpes.';

export function shareMessage(): string {
  const link = APP_PUBLIC_URL ? `\n${APP_PUBLIC_URL}` : '';
  return (
    'Teve uma conta invadida ou perdeu o acesso? O app gratuito “Recupere Já” mostra o passo a passo oficial para recuperar Google, Outlook, Apple, Facebook, Instagram e WhatsApp — sem pagar nada a ninguém.' +
    link +
    `\nSiga @${INSTAGRAM_HANDLE} para receber alertas de golpes.`
  );
}
