/**
 * Capítulo 2 da cartilha — Google e Gmail.
 * Conteúdo conferido na edição revisada em novembro de 2026.
 */
import type { PlatformGuide } from '../types';

export const google: PlatformGuide = {
  id: 'google',
  chapter: 2,
  name: 'Google e Gmail',
  shortName: 'Google / Gmail',
  intro:
    'A conta do Google guarda o Gmail, as fotos, o YouTube, os contatos e, no Android, o próprio celular. Quem toma essa conta costuma usá-la para redefinir as senhas de todo o resto. Por isso ela é a primeira a ser recuperada.',
  links: [
    { label: 'Recuperar conta do Google', display: 'g.co/recover', url: 'https://g.co/recover' },
    { label: 'Verificação de segurança', display: 'myaccount.google.com/security-checkup', url: 'https://myaccount.google.com/security-checkup' },
    { label: 'Painel de segurança', display: 'myaccount.google.com/security', url: 'https://myaccount.google.com/security' },
    { label: 'Contatos de recuperação', display: 'g.co/recovery-contacts', url: 'https://g.co/recovery-contacts' },
    { label: 'Encontre meu dispositivo (Android)', display: 'google.com/android/find', url: 'https://www.google.com/android/find' },
  ],
  situations: {
    consigo: {
      byDevice: {
        computador: [
          { id: 'pc1', text: 'Digite [myaccount.google.com](https://myaccount.google.com) na barra do navegador. Não use links recebidos por e-mail ou mensagem.' },
          { id: 'pc2', text: 'Faça a **Verificação de segurança** ([myaccount.google.com/security-checkup](https://myaccount.google.com/security-checkup)) e siga cada alerta amarelo ou vermelho.' },
          { id: 'pc3', text: 'Em **Segurança**, vá a **Como você faz login no Google › Senha** e crie uma senha nova, longa e que você nunca usou.' },
          { id: 'pc4', text: 'Ainda em **Segurança**, abra **Seus dispositivos › Gerenciar todos os dispositivos**. Em cada aparelho que você não reconhece, clique em **Sair**.' },
          { id: 'pc5', text: 'Confira o **telefone de recuperação** e o **e-mail de recuperação**. Apague o que não for seu e cadastre os seus.' },
          { id: 'pc6', text: 'Abra **Atividade recente de segurança** e anote data, hora e local de qualquer acesso estranho. Isso servirá de prova.' },
          { id: 'pc7', text: 'No Gmail, clique na engrenagem › **Ver todas as configurações**. Revise as abas **Encaminhamento e POP/IMAP** (desative encaminhamentos que você não criou), **Filtros e endereços bloqueados** (apague filtros estranhos) e **Contas e importação › Conceder acesso à sua conta** (remova quem não deveria estar ali).' },
          { id: 'pc8', text: 'Na área de **Segurança**, revise os aplicativos e serviços de terceiros com acesso à conta e remova os suspeitos.' },
          { id: 'pc9', text: 'Ative a **Verificação em duas etapas** e crie uma **chave de acesso** (a passkey, que dispensa senha e resiste a sites falsos).' },
        ],
        iphone: [
          { id: 'ios1', text: 'Abra o app **Gmail** ou **Google**, toque na sua foto e escolha **Gerenciar sua Conta do Google**. Se preferir, digite [myaccount.google.com](https://myaccount.google.com) no Safari.' },
          { id: 'ios2', text: 'Na aba **Segurança**, faça a **Verificação de segurança**.' },
          { id: 'ios3', text: 'Troque a senha em **Como você faz login no Google › Senha**.' },
          { id: 'ios4', text: 'Em **Seus dispositivos**, encerre a sessão de qualquer aparelho estranho.' },
          { id: 'ios5', text: 'Confira telefone e e-mail de recuperação.' },
          { id: 'ios6', text: 'Para revisar filtros e encaminhamentos do Gmail, abra [gmail.com](https://mail.google.com) no Safari, toque em **aA › Solicitar site para computador** e revise as configurações.' },
          { id: 'ios7', text: 'Ative a **Verificação em duas etapas** e crie uma **chave de acesso** (ela fica guardada nas Senhas do iPhone).' },
        ],
        android: [
          { id: 'and1', text: 'Abra **Configurações** do celular › **Google** › **Gerenciar sua Conta do Google** e toque na aba **Segurança**.' },
          { id: 'and2', text: 'Toque em **Verificação de segurança** e resolva cada alerta indicado.' },
          { id: 'and3', text: 'Em **Como você faz login no Google › Senha**, crie uma senha nova e exclusiva.' },
          { id: 'and4', text: 'Em **Seus dispositivos**, toque no aparelho desconhecido e escolha **Sair**.' },
          { id: 'and5', text: 'Confira telefone e e-mail de recuperação e remova o que não for seu.' },
          { id: 'and6', text: 'Os filtros e encaminhamentos do Gmail não aparecem no aplicativo. Abra [gmail.com](https://mail.google.com) no navegador, ative **Versão para computador** no menu do navegador e revise as abas **Encaminhamento e POP/IMAP**, **Filtros e endereços bloqueados** e **Contas e importação**.' },
          { id: 'and7', text: 'Ative a **Verificação em duas etapas** e crie uma **chave de acesso** neste celular.' },
        ],
      },
    },
    naoConsigo: {
      common: [
        { id: 'n1', text: 'Procure, no seu e-mail de recuperação e nas mensagens SMS, o alerta de segurança que o Google enviou quando a senha ou o telefone foram trocados. Use a opção do próprio alerta para informar que **não foi você**. Muitas vezes isso basta para reverter a mudança.' },
        { id: 'n2', text: 'Use um aparelho, um navegador e uma rede (o Wi-Fi de casa, por exemplo) onde você **já costumava entrar** nessa conta. O Google confia mais em ambientes conhecidos.' },
        { id: 'n3', text: 'Acesse [g.co/recover](https://g.co/recover) e informe o endereço de e-mail ou o telefone da conta.' },
        { id: 'n4', text: 'Responda a **todas** as perguntas, sem pular nenhuma. Se não lembrar a resposta exata, dê o palpite mais próximo. Na senha, informe a última de que você se lembra.' },
        { id: 'n5', text: 'Se você tinha **contatos de recuperação** configurados, escolha essa opção. A pessoa de confiança confirma um código no aparelho dela, sem ter acesso à sua conta.' },
        { id: 'n6', text: 'Quando pedirem um e-mail para contato, informe um endereço ao qual você tenha acesso agora.' },
        { id: 'n7', text: 'Se a primeira tentativa falhar, volte a tentar no mesmo aparelho e na mesma rede, com respostas coerentes. Trocar de aparelho a cada tentativa atrapalha.' },
        { id: 'n8', text: 'Ao recuperar, faça imediatamente os passos de “Ainda consigo entrar”.', goToConsigo: true },
      ],
      alternatives: {
        iphone: 'No iPhone, você pode iniciar pelo app Gmail: na tela de login, toque em **Esqueceu a senha?**.',
        android: 'No celular Android, você também pode iniciar pela tela de login: **Configurações › Contas (ou Senhas e contas) › Adicionar conta › Google › Esqueceu o e-mail?** ou **Esqueceu a senha?**.',
      },
    },
    perdido: {
      common: [
        { id: 'p1', text: 'De outro aparelho, acesse [myaccount.google.com](https://myaccount.google.com) › **Segurança** › **Seus dispositivos**, toque no celular perdido e escolha **Sair**.' },
        { id: 'p2', text: 'Troque a senha da conta do Google.' },
        { id: 'p3', text: 'Se o celular era Android, acesse [google.com/android/find](https://www.google.com/android/find) para tocar, bloquear ou apagar o aparelho. Se era iPhone, use [icloud.com/find](https://www.icloud.com/find).' },
        { id: 'p4', text: 'Ligue para a operadora e peça o bloqueio do chip. Assim ninguém recebe seus códigos por SMS.' },
      ],
    },
  },
  warning: {
    title: 'Atenção',
    paragraphs: [
      'O Google não tem atendimento telefônico para recuperar contas pessoais e nunca liga para pedir códigos. Quem oferece esse “serviço” está aplicando golpe.',
      'Não é possível cadastrar contatos de recuperação durante a recuperação. Configure-os agora, enquanto tudo está bem.',
    ],
  },
};
