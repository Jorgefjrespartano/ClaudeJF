/**
 * Capítulo 7 da cartilha — WhatsApp.
 * Particularidade: a conta está presa ao chip; não há senha para redefinir.
 */
import type { PlatformGuide } from '../types';

export const whatsapp: PlatformGuide = {
  id: 'whatsapp',
  chapter: 7,
  name: 'WhatsApp',
  shortName: 'WhatsApp',
  intro:
    'A conta do WhatsApp está presa ao número do chip. Não existe senha para redefinir: quem confirma o código de seis dígitos enviado por SMS passa a controlar a conta. A recuperação, portanto, depende sempre de você ter o chip com o seu número.',
  links: [
    { label: 'Central de Ajuda do WhatsApp', display: 'faq.whatsapp.com', url: 'https://faq.whatsapp.com' },
    { label: 'Contato com o suporte', display: 'whatsapp.com/contact', url: 'https://www.whatsapp.com/contact' },
    { label: 'Segurança no WhatsApp', display: 'whatsapp.com/security', url: 'https://www.whatsapp.com/security' },
  ],
  situations: {
    consigo: {
      byDevice: {
        computador: [
          { id: 'pc1', text: 'O WhatsApp no computador (WhatsApp Web ou aplicativo) é apenas um **dispositivo conectado** ao celular. A segurança da conta se resolve sempre no celular.' },
          { id: 'pc2', text: 'No celular, abra **Dispositivos conectados** e desconecte qualquer computador que não seja seu.' },
          { id: 'pc3', text: 'No computador que você usa, saia do WhatsApp Web quando terminar, sobretudo em máquinas compartilhadas ou do trabalho.' },
        ],
        iphone: [
          { id: 'ios1', text: 'Abra a aba **Configurações** (em algumas versões, a aba com a sua foto) › **Dispositivos conectados**. Desconecte as sessões que não reconhece.' },
          { id: 'ios2', text: 'Em **Configurações › Conta › Confirmação em duas etapas**, ative. Nas versões recentes, ela usa uma senha no lugar do antigo PIN.' },
          { id: 'ios3', text: 'Em **Configurações › Conta › Endereço de e-mail**, cadastre um e-mail.' },
          { id: 'ios4', text: 'Em **Configurações › Conta › Chaves de acesso**, crie uma chave de acesso.' },
          { id: 'ios5', text: 'Em **Configurações › Privacidade**, limite foto e dados a **Meus contatos**.' },
        ],
        android: [
          { id: 'and1', text: 'Toque nos três pontinhos (⋮) › **Dispositivos conectados**. Toque em cada sessão que não reconhece e escolha **Desconectar**.' },
          { id: 'and2', text: 'Vá a **⋮ › Configurações › Conta › Confirmação em duas etapas** e ative. Nas versões recentes, ela usa uma senha no lugar do antigo PIN de seis dígitos.' },
          { id: 'and3', text: 'Em **Configurações › Conta › Endereço de e-mail**, cadastre um e-mail. Ele permite redefinir a senha das duas etapas.' },
          { id: 'and4', text: 'Em **Configurações › Conta › Chaves de acesso**, crie uma **chave de acesso**. Ela protege a entrada com a biometria do próprio celular.' },
          { id: 'and5', text: 'Em **Configurações › Privacidade**, limite quem vê sua foto e seus dados a **Meus contatos**. Isso dificulta o golpe do falso parente.' },
        ],
      },
    },
    naoConsigo: {
      byDevice: {
        computador: [
          { id: 'pc1', text: 'Não é possível recuperar o WhatsApp pelo computador. A recuperação só acontece no celular, com o chip do seu número.' },
          { id: 'pc2', text: 'Pelo computador, você pode escrever ao suporte em [whatsapp.com/contact](https://www.whatsapp.com/contact), informando o número no formato internacional (+55, DDD e número), e avisar seus contatos por outros canais.' },
          { id: 'pc3', text: 'Assim que tiver o chip em mãos, siga os passos do iPhone ou do Android.' },
        ],
        iphone: [
          { id: 'ios1', text: 'Confirme que o chip com seu número está no iPhone e recebendo SMS. Se o chip parou de funcionar de repente, ligue para a operadora: pode ter havido **troca indevida do chip**.' },
          { id: 'ios2', text: 'Abra o WhatsApp (se preciso, reinstale pela **App Store**) e informe seu número.' },
          { id: 'ios3', text: 'Digite o código de seis dígitos recebido por SMS ou ligação. Neste momento, quem estava usando sua conta é **desconectado**.' },
          { id: 'ios4', text: 'Se o app pedir uma senha (ou PIN) de confirmação em duas etapas que você não criou, toque em **Esqueceu?**. Com e-mail cadastrado, você recebe o link de redefinição. Sem ele, será preciso esperar **7 dias**. O invasor, de todo modo, já foi desconectado.' },
          { id: 'ios5', text: 'Se o código não chegar, espere o tempo indicado e peça uma ligação.' },
          { id: 'ios6', text: 'Ao entrar, faça imediatamente os passos de “Ainda consigo entrar” e avise seus contatos.', goToConsigo: true },
        ],
        android: [
          { id: 'and1', text: 'Confirme que o chip com seu número está no celular e recebendo SMS. Se o chip parou de funcionar de repente, ligue para a operadora: pode ter havido **troca indevida do chip**, golpe em que alguém transfere seu número para outro chip.' },
          { id: 'and2', text: 'Abra o WhatsApp (se preciso, reinstale pela **Google Play**) e informe seu número.' },
          { id: 'and3', text: 'Digite o código de seis dígitos recebido por SMS ou ligação. Neste momento, quem estava usando sua conta é **desconectado**.' },
          { id: 'and4', text: 'Se o app pedir uma senha (ou PIN) de confirmação em duas etapas que você não criou, o invasor a ativou. Toque em **Esqueceu?**. Se houver e-mail seu cadastrado, chegará um link de redefinição. Se não houver, será preciso esperar **7 dias** para entrar sem ela. Mesmo assim, o invasor já perdeu o acesso.' },
          { id: 'and5', text: 'Se o código não chegar, espere o tempo indicado e peça uma ligação. **Nunca peça a alguém que repasse um código.**' },
          { id: 'and6', text: 'Ao entrar, faça imediatamente os passos de “Ainda consigo entrar” e avise seus contatos.', goToConsigo: true },
        ],
      },
    },
    perdido: {
      common: [
        { id: 'p1', text: 'Ligue para a operadora e peça o bloqueio do chip e **um chip novo com o mesmo número**. Esse é o passo mais importante.' },
        { id: 'p2', text: 'Envie e-mail para [support@whatsapp.com](mailto:support@whatsapp.com?subject=Perdido%2FRoubado%3A%20Por%20favor%2C%20desative%20minha%20conta) com o assunto **“Perdido/Roubado: Por favor, desative minha conta”** e, no corpo, seu número no formato internacional: +55 (DDD) número. A conta é desativada temporariamente. Se ela não for reativada em 30 dias, será excluída de vez, por isso providencie logo o chip novo.' },
        { id: 'p3', text: 'Com o chip novo em outro aparelho, entre no WhatsApp com seu número. Isso também reativa a conta.' },
        { id: 'p4', text: 'Bloqueie ou apague o aparelho: Android em [google.com/android/find](https://www.google.com/android/find); iPhone em [icloud.com/find](https://www.icloud.com/find), com o **Modo Perdido**.' },
        { id: 'p5', text: 'Cadastre o roubo no programa **Celular Seguro**, do Governo Federal, pelo app ou site [gov.br](https://www.gov.br/governodigital/pt-br/celular-seguro), e registre o boletim de ocorrência com o **IMEI** do aparelho.' },
      ],
    },
  },
  warning: {
    title: 'Atenção',
    paragraphs: [
      'O código de seis dígitos do WhatsApp é a chave da sua conta. Ninguém legítimo pede esse código: nem loja, nem banco, nem pesquisa, nem “suporte”.',
      'Se alguém em seu nome pedir dinheiro aos seus contatos, avise-os logo e peça que denunciem o número em **Mais opções › Denunciar** e que não façam nenhum Pix.',
    ],
  },
};
