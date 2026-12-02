/**
 * Capítulo 5 da cartilha — Facebook.
 */
import type { PlatformGuide } from '../types';

/** Passos 2 a 6 são iguais no iPhone e no Android; só o menu inicial muda. */
const mobileCommon = [
  { n: 2, text: '**Senha e segurança › Alterar senha**: crie uma nova senha e marque a opção de sair de outros dispositivos.' },
  { n: 3, text: '**Senha e segurança › Onde você está conectado**: encerre as sessões desconhecidas.' },
  { n: 4, text: '**Dados pessoais › Informações de contato**: remova e-mails e telefones estranhos.' },
  { n: 5, text: '**Autenticação de dois fatores**: remova métodos que não são seus e ative o seu.' },
  { n: 6, text: 'Ative os **Alertas de login**.' },
];

const altApp =
  'No app, na tela de login, toque em **Esqueceu a senha?** e siga as opções. Se o código não chegar, procure a alternativa de que você não tem mais acesso àquele e-mail ou telefone. O app também dá acesso à central de suporte da Meta.';

export const facebook: PlatformGuide = {
  id: 'facebook',
  chapter: 5,
  name: 'Facebook',
  shortName: 'Facebook',
  intro:
    'No Facebook, o invasor costuma trocar o e-mail e o telefone, ativar a própria autenticação de dois fatores e usar seu perfil para vender produtos falsos ou pedir dinheiro. Desde dezembro de 2025, a Meta reúne a recuperação de Facebook e Instagram numa central de suporte única, com opção de selfie em vídeo.',
  links: [
    { label: 'Conta invadida (Facebook)', display: 'facebook.com/hacked', url: 'https://www.facebook.com/hacked' },
    { label: 'Encontrar sua conta', display: 'facebook.com/login/identify', url: 'https://www.facebook.com/login/identify' },
    { label: 'Central de Contas', display: 'accountscenter.facebook.com', url: 'https://accountscenter.facebook.com' },
    { label: 'Central de Ajuda', display: 'facebook.com/help', url: 'https://www.facebook.com/help' },
  ],
  situations: {
    consigo: {
      byDevice: {
        computador: [
          { id: 'pc1', text: 'Clique na sua foto (canto superior direito) › **Configurações e privacidade › Configurações › Central de Contas**.' },
          { id: 'pc2', text: 'Em **Senha e segurança › Alterar senha**, crie uma senha nova e marque a opção de **sair de outros dispositivos**.' },
          { id: 'pc3', text: 'Em **Senha e segurança › Onde você está conectado**, selecione as sessões que não reconhece e clique em **Sair**.' },
          { id: 'pc4', text: 'Em **Dados pessoais › Informações de contato**, remova e-mails e telefones que não são seus.' },
          { id: 'pc5', text: 'Em **Senha e segurança › Autenticação de dois fatores**, confira se não há um método do invasor. Remova-o e cadastre o seu.' },
          { id: 'pc6', text: 'Ative os **Alertas de login**.' },
          { id: 'pc7', text: 'Revise publicações, anúncios, páginas e mensagens enviadas no período. Se você administra páginas ou contas comerciais, retire administradores estranhos.' },
        ],
        iphone: [
          { id: 'ios1', text: 'Toque em **Menu** (☰, canto inferior direito) › engrenagem **Configurações** › **Central de Contas**.' },
          ...mobileCommon.map((s) => ({ id: `ios${s.n}`, text: s.text })),
        ],
        android: [
          { id: 'and1', text: 'Toque em **Menu** (☰, canto superior direito) › engrenagem **Configurações** › **Central de Contas**.' },
          ...mobileCommon.map((s) => ({ id: `and${s.n}`, text: s.text })),
        ],
      },
    },
    naoConsigo: {
      common: [
        { id: 'n1', text: 'Antes de tudo, abra seu e-mail. Quando o e-mail da conta é trocado, o Facebook avisa o endereço antigo (remetente **security@facebookmail.com**). A mensagem traz um link para proteger a conta ou reverter a alteração. Use-o o quanto antes.' },
        { id: 'n2', text: 'Acesse [facebook.com/hacked](https://www.facebook.com/hacked) e indique que sua conta foi comprometida. Informe o **e-mail ou o telefone antigo**, que era seu.' },
        { id: 'n3', text: 'Se não encontrar a conta, tente [facebook.com/login/identify](https://www.facebook.com/login/identify), buscando por e-mail, telefone ou nome de usuário.' },
        { id: 'n4', text: 'Quando oferecido, faça a **selfie em vídeo**: o sistema compara o vídeo com fotos do seu perfil. Pode ser pedido também um documento com foto.' },
        { id: 'n5', text: 'Use, se possível, um aparelho e uma rede onde você já entrava no Facebook.' },
        { id: 'n6', text: 'Ao recuperar, faça imediatamente os passos de “Ainda consigo entrar”.', goToConsigo: true },
      ],
      alternatives: { iphone: altApp, android: altApp },
    },
    perdido: {
      common: [
        { id: 'p1', text: 'De outro aparelho, entre no Facebook e vá a **Central de Contas › Senha e segurança › Onde você está conectado**. Encerre a sessão do celular perdido.' },
        { id: 'p2', text: 'Troque a senha.' },
        { id: 'p3', text: 'Se não conseguir entrar, use [facebook.com/hacked](https://www.facebook.com/hacked).' },
      ],
    },
  },
  warning: {
    title: 'Atenção',
    paragraphs: [
      'A Meta não cobra para recuperar contas, não atende por WhatsApp e não manda mensagem direta oferecendo ajuda. Perfis, anúncios e comentários que prometem “recuperar sua conta” são golpe.',
      'Mensagens dizendo que sua página “violou direitos autorais” e será removida, com link para “recorrer”, são uma das armadilhas mais comuns para roubar contas.',
    ],
  },
};
