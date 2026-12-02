/**
 * Capítulo 3 da cartilha — E-mail Outlook e Hotmail (contas Microsoft).
 * Os passos são os mesmos em qualquer aparelho (sempre pelo navegador).
 */
import type { PlatformGuide } from '../types';

export const outlook: PlatformGuide = {
  id: 'outlook',
  chapter: 3,
  name: 'E-mail Outlook e Hotmail',
  shortName: 'Outlook / Hotmail',
  intro:
    'Contas @outlook.com, @hotmail.com e @live.com são contas Microsoft. Elas também dão acesso ao Windows, ao OneDrive, ao Teams pessoal e ao Xbox.',
  links: [
    { label: 'Redefinir senha', display: 'account.live.com/password/reset', url: 'https://account.live.com/password/reset' },
    { label: 'Formulário de recuperação', display: 'account.live.com/acsr', url: 'https://account.live.com/acsr' },
    { label: 'Segurança da conta', display: 'account.microsoft.com/security', url: 'https://account.microsoft.com/security' },
    { label: 'Atividade de entrada', display: 'account.live.com/activity', url: 'https://account.live.com/activity' },
  ],
  situations: {
    consigo: {
      common: [
        { id: 'c1', text: 'Digite [account.microsoft.com/security](https://account.microsoft.com/security) no navegador. No celular, use o navegador. Os aplicativos do Outlook não exibem todas as opções.' },
        { id: 'c2', text: 'Abra a **Atividade de entrada** ([account.live.com/activity](https://account.live.com/activity)). Para cada acesso que não foi seu, use a opção de **proteger a conta** e anote data, hora e local.' },
        { id: 'c3', text: 'Troque a senha por uma nova, longa e exclusiva.' },
        { id: 'c4', text: 'Em **Opções de entrada** ou **Opções de segurança avançadas**, remova telefones, e-mails e aplicativos de verificação que não são seus.' },
        { id: 'c5', text: 'Se aparecer a opção de **sair de todos os dispositivos**, use-a. A troca de senha já derruba a maior parte das sessões.' },
        { id: 'c6', text: 'Abra [outlook.com](https://outlook.com) no navegador. Em **Configurações › Email**, revise **Regras** e apague as que você não criou. Revise também **Encaminhamento** e desative-o se não for seu. Invasores usam isso para copiar seus e-mails em silêncio.' },
        { id: 'c7', text: 'Ative a **verificação em duas etapas** e, se possível, uma **chave de acesso**.' },
      ],
    },
    naoConsigo: {
      common: [
        { id: 'n1', text: 'Use um aparelho e uma rede onde você já entrava nessa conta.' },
        { id: 'n2', text: 'Acesse [account.live.com/password/reset](https://account.live.com/password/reset), informe o endereço e tente receber o código no telefone ou e-mail de segurança.' },
        { id: 'n3', text: 'Se o invasor trocou esses dados, escolha a opção de que você não tem acesso a eles. O sistema levará ao **formulário de recuperação** ([account.live.com/acsr](https://account.live.com/acsr)).' },
        { id: 'n4', text: 'Informe um **e-mail de contato diferente**, ao qual você tenha acesso. A resposta da Microsoft chegará ali.' },
        { id: 'n5', text: 'Preencha o máximo que puder: senhas antigas, nomes completos de contatos com quem trocou e-mails, assuntos de mensagens recentes, dados de cobrança e serviços usados (Xbox, OneDrive, Skype antigo). Quanto mais detalhes certos, maior a chance.' },
        { id: 'n6', text: 'Se for recusado, tente de novo com informações mais completas. A Microsoft limita a dois envios por dia.' },
        { id: 'n7', text: 'Ao recuperar, faça imediatamente os passos de “Ainda consigo entrar”.', goToConsigo: true },
      ],
    },
    perdido: {
      common: [
        { id: 'p1', text: 'De outro aparelho, troque a senha em [account.microsoft.com/security](https://account.microsoft.com/security).' },
        { id: 'p2', text: 'Remova o aparelho perdido em [account.microsoft.com/devices](https://account.microsoft.com/devices).' },
        { id: 'p3', text: 'Peça à operadora o bloqueio do chip.' },
      ],
    },
  },
  warning: {
    title: 'Atenção',
    paragraphs: [
      'O suporte da Microsoft não consegue redefinir a senha por telefone ou por chat. Para contas invadidas, o caminho oficial é o formulário de recuperação.',
      'Contas sem acesso por muito tempo podem ser encerradas. Entre periodicamente nas contas que ainda usa.',
    ],
  },
};
