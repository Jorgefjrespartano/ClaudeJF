/**
 * Capítulo 4 da cartilha — Conta Apple e iCloud.
 */
import type { PlatformGuide } from '../types';

export const apple: PlatformGuide = {
  id: 'apple',
  chapter: 4,
  name: 'Conta Apple e iCloud',
  shortName: 'Apple / iCloud',
  intro:
    'A antiga “ID Apple” hoje se chama Conta Apple. Ela controla o iCloud, as fotos, os backups, o e-mail @icloud.com e o recurso Buscar, que localiza e bloqueia o iPhone.',
  links: [
    { label: 'Redefinir senha (iForgot)', display: 'iforgot.apple.com', url: 'https://iforgot.apple.com' },
    { label: 'Gerenciar Conta Apple', display: 'account.apple.com', url: 'https://account.apple.com' },
    { label: 'Buscar iPhone', display: 'icloud.com/find', url: 'https://www.icloud.com/find' },
    { label: 'Suporte da Apple', display: 'support.apple.com/pt-br', url: 'https://support.apple.com/pt-br' },
  ],
  situations: {
    consigo: {
      byDevice: {
        computador: [
          { id: 'pc1', text: 'No Mac: **Ajustes do Sistema › seu nome › Iniciar Sessão e Segurança › Alterar Senha**.' },
          { id: 'pc2', text: 'Em qualquer computador: acesse [account.apple.com](https://account.apple.com), entre e abra **Iniciar Sessão e Segurança**.' },
          { id: 'pc3', text: 'Revise telefones confiáveis e e-mails, e remova o que não for seu.' },
          { id: 'pc4', text: 'Em **Dispositivos**, remova aparelhos desconhecidos.' },
          { id: 'pc5', text: 'Em [icloud.com/mail](https://www.icloud.com/mail), abra a engrenagem › **Configurações** e revise **Regras** e **Encaminhamento**.' },
        ],
        iphone: [
          { id: 'ios1', text: 'Abra **Ajustes** › toque no **seu nome** › **Iniciar Sessão e Segurança** › **Alterar Senha**.' },
          { id: 'ios2', text: 'Na mesma tela, confira os **números de telefone confiáveis** e o e-mail. Remova o que não for seu.' },
          { id: 'ios3', text: 'Volte para a tela do seu nome e role até a **lista de dispositivos**. Toque em qualquer aparelho que você não reconhece e escolha **Remover da Conta**.' },
          { id: 'ios4', text: 'Em **Iniciar Sessão e Segurança › Recuperação da Conta**, adicione um **contato de recuperação** (alguém de confiança com aparelho Apple).' },
          { id: 'ios5', text: 'Ative a **Proteção de Dispositivo Roubado** em **Ajustes › Face ID e Código**.' },
          { id: 'ios6', text: 'Se usa o e-mail @icloud.com, revise as regras e o encaminhamento em [icloud.com/mail](https://www.icloud.com/mail), no computador.' },
        ],
        android: [
          { id: 'and1', text: 'Abra o navegador e acesse [account.apple.com](https://account.apple.com).' },
          { id: 'and2', text: 'Em **Iniciar Sessão e Segurança**, troque a senha e revise telefones e e-mails.' },
          { id: 'and3', text: 'Em **Dispositivos**, remova aparelhos que você não reconhece.' },
        ],
      },
    },
    naoConsigo: {
      common: [
        { id: 'n1', text: 'Se você tem outro aparelho Apple ainda conectado à conta (iPad, Mac), use-o: em **Ajustes › seu nome › Iniciar Sessão e Segurança › Alterar Senha**. É o caminho mais rápido.' },
        { id: 'n2', text: 'Se não tem, use o aparelho Apple de um familiar: no app **Suporte da Apple**, procure **Redefinir senha** e a opção de ajudar outra pessoa. Seus dados não ficam salvos no aparelho dele.' },
        { id: 'n3', text: 'Pelo computador ou por qualquer navegador, acesse [iforgot.apple.com](https://iforgot.apple.com) e informe o e-mail ou o telefone da conta.' },
        { id: 'n4', text: 'Se você tinha **contato de recuperação**, peça que ele gere o código no aparelho dele e informe esse código.' },
        { id: 'n5', text: 'Se você criou uma **chave de recuperação** (28 caracteres), tenha a chave e um telefone confiável em mãos. Com a chave ativada, a Apple não consegue fazer a recuperação comum por você.' },
        { id: 'n6', text: 'Se nada disso funcionar, o sistema oferece a **recuperação da conta**, com período de espera de alguns dias. Volte ao [iforgot.apple.com](https://iforgot.apple.com) para acompanhar o prazo e evite usar aparelhos ainda conectados à conta durante a espera.' },
        { id: 'n7', text: 'Ao recuperar, faça imediatamente os passos de “Ainda consigo entrar”.', goToConsigo: true },
      ],
    },
    perdido: {
      common: [
        { id: 'p1', text: 'De outro aparelho, acesse [icloud.com/find](https://www.icloud.com/find), selecione o iPhone e ative o **Modo Perdido**. O aparelho fica bloqueado e mostra seu contato.' },
        { id: 'p2', text: '**Não remova o iPhone da conta** enquanto quiser localizá-lo. A remoção desativa o Bloqueio de Ativação.' },
        { id: 'p3', text: 'Troque a senha da Conta Apple em [account.apple.com](https://account.apple.com).' },
        { id: 'p4', text: 'Peça à operadora o bloqueio do chip e anote o **IMEI** (está na caixa ou na nota fiscal) para o boletim de ocorrência.' },
      ],
    },
  },
  warning: {
    title: 'Atenção',
    paragraphs: [
      'A Apple não liga para pedir códigos e não encurta o período de espera da recuperação. Quem prometer isso está mentindo.',
      'A chave de recuperação aumenta a segurança, mas, se você a perder junto com os aparelhos, a conta pode ficar inacessível para sempre. Guarde-a impressa em local seguro.',
    ],
  },
};
