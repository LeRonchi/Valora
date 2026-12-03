import { siteConfig } from "../../lib/site-config";

export type PolicySection = {
    title: string;
    paragraphs: string[];
};

// Atualizar esta data sempre que o texto da política de privacidade for alterado
export const policyLastUpdated = "2 de dezembro de 2026";

export const policySections: PolicySection[] = [
    {
        title: "Quem somos",
        paragraphs: [
            `Este site é mantido pela ${siteConfig.name}. Nesta política, "nós" significa a ${siteConfig.shortName}.`,
            "Razão social e CNPJ: Dado provisório, a ser preenchido.",
        ],
    },
    {
        title: "Quais dados tratamos",
        paragraphs: [
            "O único formulário do site pede o seu nome, o assunto sobre o qual você quer falar e, se quiser, uma mensagem.",
            "Não pedimos CPF, CNPJ, telefone, e-mail nem documentos. Pedimos que você também não os envie pelo formulário nem na primeira mensagem. Combinamos a melhor forma de receber documentos depois, na conversa de atendimento.",
            "Ao navegar, o seu navegador envia informações técnicas, como endereço IP, data e hora do acesso e tipo de dispositivo, ao provedor que hospeda o site. Isso é comum a qualquer site.",
        ],
    },
    {
        title: "Como usamos os dados",
    paragraphs: [
      "O formulário serve para montar uma mensagem pronta de WhatsApp. O que você digita fica no seu navegador e não é enviado nem guardado em servidor por este site.",
      "Usamos as informações para responder ao seu contato e preparar uma proposta. A base para isso é o seu consentimento, que você dá ao marcar a caixa de concordância no formulário.",
    ],
  },
  {
    title: "WhatsApp",
    paragraphs: [
      "Ao enviar o formulário, o site abre o WhatsApp com a mensagem pronta. A mensagem só é enviada se você tocar em enviar no aplicativo. A partir daí, a conversa é tratada pelo WhatsApp, segundo os termos e a política de privacidade dele, e por nós, para fins de atendimento.",
    ],
  },
  {
    title: "Serviços de terceiros",
    paragraphs: [
      "As fontes de texto do site são carregadas dos servidores do Google (Google Fonts). Ao abrir o site, o seu navegador se conecta a esses servidores, que podem receber o seu endereço IP.",
      "O site tem links para o nosso Instagram e para o WhatsApp. Ao acessá-los, você passa a seguir as regras de privacidade desses serviços.",
    ],
  },
  {
    title: "Cookies e medição de acessos",
    paragraphs: [
      "Este site não usa cookies de publicidade nem de rastreamento e, por enquanto, não utiliza ferramentas de análise de acesso. Se isso mudar, atualizaremos esta página e, quando exigido, pediremos o seu consentimento antes.",
    ],
  },
  {
    title: "Compartilhamento",
    paragraphs: [
      "Não vendemos nem cedemos os seus dados para marketing de terceiros. Eles só chegam ao WhatsApp, quando você envia a mensagem, e aos prestadores necessários para o site funcionar, como a hospedagem.",
    ],
  },
  {
    title: "Por quanto tempo guardamos",
    paragraphs: [
      "As conversas de atendimento ficam guardadas pelo tempo necessário para responder ao seu contato e, se houver contratação, pelo prazo exigido para a prestação do serviço e por obrigações legais. Você pode pedir a eliminação dos dados de um contato que não virou contratação.",
    ],
  },
  {
    title: "Seus direitos",
    paragraphs: [
      "A Lei Geral de Proteção de Dados (LGPD) garante direitos como confirmar se tratamos dados seus, acessá-los, corrigi-los, pedir a eliminação, saber com quem os compartilhamos e retirar o consentimento a qualquer momento.",
      `Para exercer qualquer direito, escreva para ${siteConfig.email}. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).`,
    ],
  },
  {
    title: "Mudanças nesta política",
    paragraphs: [
      "Podemos atualizar este texto. A data da última revisão aparece no topo da página.",
    ],
  },
];
