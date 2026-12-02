/**
 * Capítulo 6 da cartilha — Instagram.
 */
import type { PlatformGuide } from '../types';

const mobileSteps = (prefix: string, reviewText: string) => [
  { id: `${prefix}1`, text: 'Vá ao seu perfil › menu ☰ (canto superior direito) › **Central de Contas**.' },
  { id: `${prefix}2`, text: '**Senha e segurança › Alterar senha**: crie uma senha nova e exclusiva.' },
  { id: `${prefix}3`, text: '**Senha e segurança › Onde você está conectado**: encerre as sessões que não reconhece.' },
  { id: `${prefix}4`, text: '**Dados pessoais › Informações de contato**: remova e-mails e telefones estranhos.' },
  { id: `${prefix}5`, text: '**Autenticação de dois fatores**: remova métodos do invasor e ative o seu.' },
  { id: `${prefix}6`, text: reviewText },
];

const altApp =
  'No app, na tela de login, toque em **Esqueceu a senha?**, informe seu usuário e, se o código não chegar, procure a opção de mais ajuda ou de que você não consegue redefinir a senha.';

export const instagram: PlatformGuide = {
  id: 'instagram',
  chapter: 6,
  name: 'Instagram',
  shortName: 'Instagram',
  intro:
    'No Instagram, o invasor troca e-mail e telefone, ativa a própria autenticação de dois fatores e, muitas vezes, oferece falsos investimentos aos seus seguidores. A Meta mantém um caminho específico para contas invadidas e aceita selfie em vídeo como prova de identidade.',
  links: [
    { label: 'Conta invadida (Instagram)', display: 'instagram.com/hacked', url: 'https://www.instagram.com/hacked' },
    { label: 'Central de Contas', display: 'accountscenter.instagram.com', url: 'https://accountscenter.instagram.com' },
    { label: 'Central de Ajuda', display: 'help.instagram.com', url: 'https://help.instagram.com' },
  ],
  situations: {
    consigo: {
      byDevice: {
        computador: [
          { id: 'pc1', text: 'Acesse [instagram.com](https://www.instagram.com) › **Mais** (☰, canto inferior esquerdo) › **Configurações** › **Central de Contas**.' },
          { id: 'pc2', text: '**Senha e segurança › Alterar senha**.' },
          { id: 'pc3', text: '**Onde você está conectado**: encerre sessões desconhecidas.' },
          { id: 'pc4', text: '**Dados pessoais › Informações de contato**: remova o que não for seu.' },
          { id: 'pc5', text: '**Autenticação de dois fatores**: ative a sua e remova a do invasor.' },
        ],
        iphone: mobileSteps(
          'ios',
          'Revise posts, stories e mensagens enviadas. Se algo foi publicado em seu nome, apague e avise os seguidores.',
        ),
        android: mobileSteps('and', 'Revise posts, stories e mensagens enviadas.'),
      },
    },
    naoConsigo: {
      common: [
        { id: 'n1', text: 'Abra seu e-mail primeiro. Quando o e-mail da conta é alterado, o Instagram envia ao endereço antigo uma mensagem de **security@mail.instagram.com** com a opção de reverter a alteração ou proteger a conta. Use-a imediatamente.' },
        { id: 'n2', text: 'Acesse [instagram.com/hacked](https://www.instagram.com/hacked) (funciona no celular e no computador) e escolha a opção de conta invadida.' },
        { id: 'n3', text: 'Informe o nome de usuário e o e-mail ou telefone antigo. O sistema enviará um código ou indicará outra forma de verificação.' },
        { id: 'n4', text: 'Se for oferecida a **selfie em vídeo**, faça em local iluminado, sem óculos escuros ou boné, virando o rosto conforme as instruções. Ela só funciona se a conta tiver fotos em que você aparece.' },
        { id: 'n5', text: 'Se for conta comercial, podem ser pedidos dados do negócio. Tenha-os à mão.' },
        { id: 'n6', text: 'Ao recuperar, faça imediatamente os passos de “Ainda consigo entrar”.', goToConsigo: true },
      ],
      alternatives: { iphone: altApp, android: altApp },
    },
    perdido: {
      common: [
        { id: 'p1', text: 'De outro aparelho, entre e vá a **Central de Contas › Senha e segurança › Onde você está conectado**. Encerre a sessão do celular perdido.' },
        { id: 'p2', text: 'Troque a senha.' },
        { id: 'p3', text: 'Se não conseguir entrar, use [instagram.com/hacked](https://www.instagram.com/hacked).' },
      ],
    },
  },
  warning: {
    title: 'Atenção',
    paragraphs: [
      'Ninguém do Instagram vai falar com você por mensagem direta, WhatsApp ou comentário. “Hackers do bem” e “recuperadores” que cobram por isso são golpistas, e às vezes os mesmos que invadiram a conta.',
      'Promessas de selo azul, de patrocínio ou de “verificação de conta” com link para fazer login são armadilhas frequentes.',
    ],
  },
};
