/**
 * Capítulos fixos da cartilha (1, 8, 9, 10 e 11).
 * O capítulo 12 (Ficha de registro do incidente) é um formulário e vive em
 * `src/content/ficha.ts` + tela `src/app/ficha.tsx`.
 *
 * Cada capítulo é uma lista de blocos (`ContentBlock`). Para editar, altere
 * o texto aqui — a tela `capitulo/[id]` renderiza qualquer combinação.
 */
import type { Chapter } from '../types';

export const primeirosPassos: Chapter = {
  id: 'primeiros-passos',
  number: 1,
  title: 'Os primeiros passos, em qualquer caso',
  subtitle: 'Leia antes de abrir o roteiro da sua plataforma',
  icon: 'shoe-print',
  blocks: [
    {
      type: 'paragraph',
      text: 'Antes de abrir o capítulo da sua plataforma, leia esta sequência. Ela evita os dois erros mais comuns: trocar senhas num aparelho ainda contaminado e tentar recuperar as redes sociais antes de recuperar o e-mail.',
    },
    {
      type: 'alert',
      tone: 'info',
      title: 'Como usar os roteiros',
      text: 'Escolha a sua situação e o aparelho que você vai usar. Siga os passos na ordem e marque o que for concluído. Quando aparecer “faça os passos de ‘Ainda consigo entrar’”, volte a essa situação: é ali que você expulsa o invasor de vez.',
    },
    {
      type: 'steps',
      items: [
        { title: 'Respire e use um aparelho confiável', text: 'Se suspeita que o celular ou o computador tem vírus, faça a recuperação em outro aparelho, de preferência seu ou de alguém de confiança. Senhas trocadas num aparelho contaminado podem ser roubadas de novo.' },
        { title: 'Comece pelo e-mail', text: 'O e-mail é a chave mestra: é por ele que se redefinem as senhas das redes sociais. Recupere e proteja primeiro o e-mail (Gmail, Outlook, iCloud) e só depois as demais contas.' },
        { title: 'Procure o alerta da plataforma', text: 'Quando alguém troca o e-mail, o telefone ou a senha, as plataformas costumam avisar o endereço antigo, com um link para desfazer a mudança. Verifique a caixa de entrada e o spam antes de qualquer outra coisa.' },
        { title: 'Avise seus contatos', text: 'Por outro canal (outra rede, status, ligação), informe que sua conta foi invadida e que ninguém deve fazer Pix nem enviar códigos em seu nome.' },
        { title: 'Guarde as provas', text: 'Antes de apagar qualquer coisa, tire prints dos alertas, das mensagens enviadas pelo invasor, dos perfis falsos e dos comprovantes de pagamento, com data e hora visíveis.' },
        { title: 'Se houve prejuízo, procure o banco já', text: 'Se alguém fez Pix por causa do golpe, a vítima deve acionar o próprio banco imediatamente e pedir a abertura do **Mecanismo Especial de Devolução (MED)**.' },
        { title: 'Registre a ocorrência', text: 'Faça o boletim de ocorrência, pela delegacia eletrônica do seu estado ou presencialmente. Ele documenta o fato e permite a investigação.' },
      ],
    },
  ],
};

export const golpes: Chapter = {
  id: 'golpes',
  number: 8,
  title: 'Golpes que aparecem depois da invasão',
  subtitle: 'Quem está aflito é alvo fácil de um segundo golpe',
  icon: 'hook',
  blocks: [
    { type: 'paragraph', text: 'Quem está aflito para recuperar uma conta é alvo fácil de um segundo golpe. Estes são os mais comuns.' },
    {
      type: 'cards',
      items: [
        { title: 'Falso recuperador', text: 'Perfis, anúncios e comentários oferecem recuperar contas mediante pagamento. Recebem o dinheiro e somem, ou pedem seus dados e completam o roubo. A recuperação oficial é gratuita.' },
        { title: 'Falso suporte', text: 'Mensagens em nome da “Equipe Meta”, do “Suporte Google” ou da “Central WhatsApp” pedem códigos, senhas ou login num link. As plataformas não abordam usuários dessa forma.' },
        { title: 'Código por engano', text: '“Te mandei um código sem querer, pode me repassar?” Esse código é o da sua conta. Repassá-lo entrega o seu WhatsApp ou o seu Instagram.' },
        { title: 'Falso parente ou amigo', text: 'Com sua foto e seu nome, o golpista escreve de outro número dizendo que trocou de celular e pede um Pix urgente. Combine com a família uma pergunta que só vocês sabem responder.' },
        { title: 'Link de violação ou de verificação', text: '“Sua página será removida”, “confirme sua conta para ganhar o selo”: o link leva a uma página de login falsa, idêntica à verdadeira.' },
        { title: 'Investimento milagroso', text: 'Contas invadidas são usadas para divulgar lucros fáceis em criptomoedas ou “robôs de investimento”. Se um amigo passou a postar isso de repente, a conta dele provavelmente foi tomada.' },
      ],
    },
    {
      type: 'alert',
      tone: 'danger',
      title: 'Regra que não tem exceção',
      text: 'Nenhuma empresa séria pede o código que chegou por SMS, e-mail ou WhatsApp, e nenhuma cobra para recuperar sua conta. Se pediram ou cobraram, é golpe.',
    },
  ],
};

export const provas: Chapter = {
  id: 'provas',
  number: 9,
  title: 'Provas, ocorrência e seus direitos',
  subtitle: 'Registrar o fato permite investigar o autor e buscar reparação',
  icon: 'scale-balance',
  blocks: [
    { type: 'paragraph', text: 'Recuperar a conta resolve o problema imediato. Registrar o fato permite investigar o autor e, havendo prejuízo, buscar a reparação.' },
    { type: 'heading', text: 'Invadir conta é crime' },
    { type: 'paragraph', text: 'A invasão de uma conta não é mero contratempo tecnológico. Conforme as circunstâncias, ela pode configurar o crime de **invasão de dispositivo informático** (art. 154-A do Código Penal, com a pena elevada pela Lei 14.155/2021 para reclusão de 1 a 4 anos e multa).' },
    { type: 'bullets', items: [
      'Quando a conta é usada para enganar os seus contatos e obter dinheiro: **fraude eletrônica** (art. 171, § 2º-A, do Código Penal — reclusão de 4 a 8 anos e multa).',
      'Se o invasor exige pagamento para devolver a conta: pode caracterizar **extorsão** (art. 158).',
      'Se ele cria perfil para se passar pela vítima: pode haver **falsa identidade** (art. 307).',
    ] },
    { type: 'paragraph', text: 'O enquadramento final cabe à autoridade policial e ao Ministério Público, à luz das provas.' },
    { type: 'heading', text: 'Representação: o prazo é de 6 meses' },
    { type: 'paragraph', text: 'A invasão de dispositivo informático e, em regra, o estelionato dependem de **representação da vítima**, isto é, da manifestação de vontade de que o autor seja processado (art. 154-B e art. 171, § 5º, do Código Penal). No estelionato, a lei dispensa a representação quando a vítima é a administração pública, criança ou adolescente, pessoa com deficiência mental, maior de 70 anos ou incapaz.' },
    { type: 'alert', tone: 'warning', title: 'Não perca o prazo', text: 'O prazo para representar é de **seis meses**, contado do dia em que a vítima souber quem é o autor (art. 38 do Código de Processo Penal). Registrar a ocorrência cedo e manifestar o desejo de representar evita que o direito se perca.' },
    { type: 'heading', text: 'Registros de acesso: a pista que leva ao autor' },
    { type: 'paragraph', text: 'O Marco Civil da Internet (Lei 12.965/2014, art. 15) obriga os provedores de aplicações a guardar os **registros de acesso por seis meses**. Esses registros (data, hora e endereço IP de cada acesso) são o fio que leva ao autor. A autoridade policial pode requerer que sejam preservados por prazo maior (art. 15, § 2º), e o fornecimento depende de ordem judicial (art. 22). Quanto antes o boletim for registrado, maior a chance de os dados ainda existirem.' },
    { type: 'paragraph', text: 'Pela Lei Geral de Proteção de Dados (Lei 13.709/2018, art. 18), você tem o direito de obter da plataforma a confirmação e o acesso aos dados pessoais que ela trata sobre você. As ferramentas de download de dados citadas abaixo são a forma mais simples de exercer esse direito.' },
    { type: 'heading', text: 'Houve Pix? Peça o MED' },
    { type: 'alert', tone: 'danger', title: 'Cada hora conta', text: 'Se houve Pix por causa do golpe, quem pagou deve acionar o próprio banco imediatamente, pelo aplicativo ou pelos canais oficiais, e pedir a contestação pelo **Mecanismo Especial de Devolução (MED)**, criado pelo Banco Central. O prazo regulamentar é de até 80 dias, mas a chance de reaver o dinheiro cai a cada hora, porque os valores costumam ser repassados rapidamente para outras contas.' },
    { type: 'heading', text: 'Como guardar as provas' },
    { type: 'bullets', items: [
      'Faça prints que mostrem data, hora e endereço da página (no computador, deixe a barra de endereço visível).',
      'Guarde os e-mails de alerta das plataformas, sem apagá-los. Se possível, salve a mensagem original (no Gmail: **⋮ › Fazer o download da mensagem**).',
      'Anote o perfil ou número usado pelo invasor, os links enviados e as chaves Pix informadas.',
      'Reúna os comprovantes de pagamentos feitos por você ou por seus contatos.',
      'Não apague conversas com o golpista. Elas são prova.',
      'Se o caso for grave, baixe uma cópia dos seus dados: [Google Takeout](https://takeout.google.com), **Central de Contas › Suas informações e permissões › Baixar suas informações** (Meta) ou **Configurações › Conta › Solicitar dados da conta** (WhatsApp).',
      'Para dar força probatória adicional ao conteúdo on-line, é possível lavrar **ata notarial** em cartório (art. 384 do Código de Processo Civil).',
    ] },
    { type: 'heading', text: 'Onde registrar e pedir ajuda' },
    { type: 'bullets', items: [
      '**Delegacia eletrônica do seu estado**: a maioria dos estados permite registrar on-line crimes praticados pela internet. Procure o site da Polícia Civil do seu estado.',
      '**Delegacia presencial**, de preferência a especializada em crimes cibernéticos, quando houver na sua cidade.',
      '**SaferNet Brasil** ([safernet.org.br](https://new.safernet.org.br)): orientação gratuita e canal de denúncia de crimes contra direitos humanos na internet.',
      '**Celular Seguro** ([gov.br](https://www.gov.br/governodigital/pt-br/celular-seguro)): bloqueio de aparelho, chip e contas bancárias em caso de roubo ou furto do celular.',
      '**Registrato** ([Banco Central](https://www.bcb.gov.br/cidadaniafinanceira/registrato)): permite conferir se abriram contas, chaves Pix ou empréstimos em seu nome.',
    ] },
  ],
};

export const prevencao: Chapter = {
  id: 'prevencao',
  number: 10,
  title: 'Para não acontecer de novo',
  subtitle: 'Meia hora que torna a próxima invasão muito mais difícil',
  icon: 'shield-lock',
  blocks: [
    { type: 'paragraph', text: 'Depois de recuperar, reserve meia hora para estas medidas. Elas tornam a próxima tentativa de invasão muito mais difícil. Ajude também quem tem menos familiaridade com tecnologia: uma conversa em família evita muitos golpes.' },
    {
      type: 'cards',
      items: [
        { title: 'Uma senha diferente para cada conta', text: 'Senhas repetidas fazem uma invasão virar várias. Use frases longas e um gerenciador de senhas: o do Google, o app Senhas do iPhone ou outro de sua confiança.' },
        { title: 'Verificação em duas etapas em tudo', text: 'Prefira aplicativo autenticador ou chave de acesso no lugar do SMS. O SMS é melhor que nada, mas é vulnerável à troca indevida de chip.' },
        { title: 'Chaves de acesso (passkeys)', text: 'A chave de acesso substitui a senha pela biometria ou pelo bloqueio de tela do seu aparelho. Ela não funciona em sites falsos, o que neutraliza a maioria dos golpes de link. Google, Apple, Microsoft, WhatsApp e Meta já oferecem.' },
        { title: 'Dados de recuperação em dia', text: 'Mantenha telefone e e-mail de recuperação atualizados. No Google, cadastre contatos de recuperação. Na Apple, um contato de recuperação. No WhatsApp, um e-mail.' },
        { title: 'Códigos não se repassam', text: 'Nenhuma empresa séria pede o código que chegou por SMS ou e-mail. Se alguém pediu, é golpe, sem exceção.' },
        { title: 'Desconfie da urgência', text: '“Sua conta será excluída em 24 horas”, “violação de direitos autorais”, “prêmio a resgatar”: a pressa é a ferramenta preferida do golpista. Entre sempre digitando o endereço oficial, nunca pelo link recebido.' },
        { title: 'Proteja o chip', text: 'Ative o PIN do chip nas configurações do celular e, se a operadora oferecer, uma senha para atendimento e troca de chip.' },
        { title: 'Revise de tempos em tempos', text: 'Uma vez por trimestre, confira os dispositivos conectados de cada conta e faça as verificações de segurança do Google e da Meta.' },
      ],
    },
  ],
};

export const duvidas: Chapter = {
  id: 'duvidas',
  number: 11,
  title: 'Dúvidas frequentes e glossário',
  subtitle: 'Respostas diretas e termos explicados',
  icon: 'help-circle',
  blocks: [
    { type: 'heading', text: 'Dúvidas frequentes' },
    {
      type: 'faq',
      items: [
        { q: 'Existe telefone de atendimento para recuperar contas?', a: 'Para contas pessoais gratuitas, Google, Meta (Facebook e Instagram) e WhatsApp não oferecem atendimento telefônico de recuperação. A Microsoft encaminha os casos de invasão ao formulário de recuperação. A Apple tem suporte, mas não encurta os prazos de segurança. Qualquer número “de suporte” encontrado em anúncio, comentário ou PDF na internet deve ser tratado como golpe.' },
        { q: 'Quanto tempo demora?', a: 'Quando você usa o link de reversão enviado ao e-mail antigo, a recuperação pode levar minutos. Pelos formulários, varia de algumas horas a vários dias. No WhatsApp, se o invasor criou a senha de duas etapas e você não tem e-mail cadastrado, a espera é de 7 dias. Na Apple, a recuperação da conta tem período de espera informado no próprio site.' },
        { q: 'Paguei alguém para recuperar minha conta e não deu certo. E agora?', a: 'Você provavelmente foi vítima de um segundo golpe. Guarde as conversas e os comprovantes, acione seu banco (no caso de Pix, peça o MED) e inclua esse fato no boletim de ocorrência.' },
        { q: 'Recuperei a conta, mas o invasor voltou. Por quê?', a: 'As causas mais comuns são: vírus no aparelho onde você trocou a senha; e-mail ainda comprometido; encaminhamento ou regra esquecidos no e-mail; sessões não encerradas; ou um método de dois fatores do invasor que não foi removido. Refaça os passos de “Ainda consigo entrar” em um aparelho limpo.' },
        { q: 'Meu perfil foi desativado por algo que o invasor postou.', a: 'No Facebook e no Instagram, ao tentar entrar, a plataforma costuma oferecer a opção de discordar da decisão. Explique que a conta foi invadida e anexe o boletim de ocorrência, se o formulário permitir.' },
        { q: 'Posso processar o invasor?', a: 'Sim. O primeiro passo é registrar a ocorrência e manifestar o desejo de representar contra o autor, quando a lei exigir. A investigação depende dos registros guardados pelas plataformas, por isso a pressa faz diferença.' },
      ],
    },
    { type: 'heading', text: 'Glossário' },
    {
      type: 'glossary',
      items: [
        { term: 'Verificação em duas etapas', definition: 'Também chamada de autenticação de dois fatores. Além da senha, a entrada exige uma segunda prova, como um código no celular, um aplicativo autenticador ou uma chave de acesso. Quem descobre só a senha não consegue entrar.' },
        { term: 'Chave de acesso (passkey)', definition: 'Forma de entrar sem digitar senha: o próprio aparelho confirma sua identidade pela biometria ou pelo bloqueio de tela. Ela fica vinculada ao endereço verdadeiro do serviço e por isso não funciona em sites falsos.' },
        { term: 'Sessão', definition: 'Cada aparelho ou navegador em que a conta está aberta. Encerrar a sessão do invasor é tão importante quanto trocar a senha.' },
        { term: 'Dispositivo conectado', definition: 'Aparelho extra ligado à mesma conta, como o WhatsApp Web no computador. Golpistas às vezes conectam um aparelho próprio e leem suas conversas em silêncio.' },
        { term: 'Troca indevida de chip', definition: 'Golpe em que o criminoso consegue transferir o seu número para um chip dele, geralmente enganando a operadora. A partir daí, recebe seus códigos por SMS. Se o seu chip ficar “sem serviço” de repente, ligue para a operadora.' },
        { term: 'Página falsa (phishing)', definition: 'Site ou mensagem que imita uma empresa conhecida para fazer você digitar senha ou código. O endereço costuma ter pequenas diferenças em relação ao verdadeiro.' },
        { term: 'IMEI', definition: 'Número de identificação do aparelho celular, impresso na caixa e na nota fiscal. No próprio celular, aparece ao digitar *#06#. Serve para bloquear o aparelho e registrar o boletim de ocorrência.' },
        { term: 'MED', definition: 'Mecanismo Especial de Devolução do Pix, criado pelo Banco Central. Permite que o banco bloqueie e devolva valores enviados em golpes, quando ainda houver saldo na conta de destino.' },
        { term: 'Representação', definition: 'Manifestação da vítima de que deseja ver o autor processado. Em crimes como a invasão de dispositivo informático e, em regra, o estelionato, sem ela o processo não avança. O prazo é de seis meses a partir de quando se sabe quem é o autor.' },
        { term: 'Registros de acesso', definition: 'Dados que as plataformas guardam sobre cada acesso: data, hora e endereço IP. São a principal pista para identificar o invasor e, por lei, ficam guardados por seis meses.' },
      ],
    },
  ],
};

/** Ordem exibida na lista de capítulos. */
export const CHAPTERS: Chapter[] = [primeirosPassos, golpes, provas, prevencao, duvidas];

export const CHAPTER_BY_ID: Record<string, Chapter> = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, c]),
);
