import type { PlanData, PlanOption } from "../PlanTemplate";
import { atLp60xBkAmazon, equipmentCatalog } from "../../../data/equipmentCatalog";
import { createRecordDiscovery } from "../../../data/recordDiscovery";

type Component = PlanOption["components"][number];

const automatic: Component = {
  type: "turntable",
  name: "Audio-Technica AT-LP60X-BK",
  detail: "Automático · pré-phono integrado · cabo de áudio incluído",
  price: atLp60xBkAmazon.price,
  image: equipmentCatalog.atLp60x.image,
  imageAlt: equipmentCatalog.atLp60x.imageAlt,
  offers: [atLp60xBkAmazon],
};

const sony: Component = {
  type: "speakers",
  name: "Sua Sony GTK-XB5",
  detail: "Caixa ativa com entrada RCA e controle de volume",
  price: "R$ 0,00",
  image: "/equipment/sony-gtk-xb5.webp",
  imageAlt: "Ilustração da caixa Sony GTK-XB5 da Marla",
};

const polyvox: Component = {
  type: "turntable",
  name: "Polyvox XTD-67 usado",
  detail: "Braço manual · contrapeso e anti-skating ajustáveis · saída LINE",
  price: "R$ 884,00",
  image: equipmentCatalog.polyvoxXtd67.image,
  imageAlt: equipmentCatalog.polyvoxXtd67.imageAlt,
  offers: equipmentCatalog.polyvoxXtd67.offers.filter(offer => offer.affiliate && offer.store === "Mercado Livre"),
};

const tomate: Component = {
  type: "speakers",
  name: "Tomate MTS-2026",
  detail: "Par estéreo · entrada RCA · fonte bivolt · cabo entre as caixas incluído",
  price: "R$ 593,00 o par",
  offers: equipmentCatalog.tomateSpeakers.offers.filter(offer => offer.affiliate),
};

export const plan: PlanData = {
  planId: "TC-MAR-001",
  clientName: "Marla",
  createdAt: "14/12/2026",
  updatedAt: "14/12/2026",
  priceCheckStatus: "Amazon em 14/12. Valores do Mercado Livre de 02 e 03/12. Frete à parte.",
  title: "Seu primeiro LP na caixa Sony que você já tem",
  subtitle: "Marla, comece pelo toca-discos. A sua Sony já amplifica o som e recebe o sinal por cabo. Assim, você pode ouvir seus discos na sala antes de decidir se vale a pena comprar um par de caixas.",
  profile: [
    { label: "Objetivo", value: "Facilidade para tocar o primeiro LP" },
    { label: "Espaço", value: "Montagem compacta" },
    { label: "Escuta", value: "Volume médio na sala" },
    { label: "Prioridade", value: "Uso da caixa que você já tem" },
    { label: "Ambiente", value: "Sala média ou grande · 127 V" },
    { label: "Compra", value: "Aberta a equipamentos usados" },
  ],
  profileNote: "O Samsung PS-WB65D é o subwoofer de uma soundbar. Ele reproduz os graves em conjunto com a barra compatível. Para ligar o toca-discos diretamente, use a Sony.",
  recommendationId: "automatico-sony",
  recommendationBadge: "Compra única",
  whyItWorks: [
    {
      title: "Você já tem a amplificação",
      copy: "A Sony recebe o áudio pela entrada vermelha e branca. O pré-phono do toca-discos prepara o sinal para essa conexão.",
    },
    {
      title: "O braço faz o trabalho",
      copy: "Escolha o tamanho e a velocidade do disco e aperte START. O braço desce sozinho e volta ao descanso no fim do lado.",
    },
    {
      title: "Sobra espaço no móvel",
      copy: "O toca-discos ocupa cerca de 36 × 37,3 cm. Deixe folga atrás para os cabos e acima para levantar a tampa.",
    },
  ],
  connection: ["AT-LP60X em LINE", "Cabo RCA incluído", "Sony em AUDIO IN"],
  connectionNote: "Com os aparelhos desligados, selecione LINE atrás do toca-discos. Ligue o plugue pequeno na saída de áudio dele. Na Sony, use o par da direita na sua foto, marcado IN. Encaixe o vermelho em R e o branco em L. Ligue os aparelhos, aperte FUNCTION até acender AUDIO IN e comece com volume baixo.",
  shoppingNotes: [
    "O AT-LP60X vem com fonte compatível com 127 V e cabo de cerca de 1,2 m. Meça o caminho do cabo entre os aparelhos, incluindo a volta por trás do móvel.",
    "A etiqueta da sua Sony indica 120 a 240 V, faixa que inclui os 127 V da sua sala.",
    "O preço do Polyvox é de uma unidade usada anunciada em 02/12. Antes de pagar, confirme se ela continua disponível, se inclui fonte e cabo RCA e como está a agulha.",
    "O valor do par Tomate é de 03/12. Confira o preço e o frete para o seu endereço ao comparar os conjuntos.",
  ],
  options: [
    {
      id: "automatico-sony",
      eyebrow: "Para começar com facilidade",
      title: "AT-LP60X + sua Sony",
      price: "R$ 1.414,00",
      priceNote: "No Pix, antes do frete. A compra é só do toca-discos. O cabo vem na caixa.",
      verdict: "É a opção que eu escolheria para a sua sala. Você começa com um aparelho novo, pode tocar um LP apertando um botão e decide depois se quer investir em caixas separadas.",
      operation: "Automática",
      featured: true,
      setupImage: "/equipment/setup-marla.webp",
      setupImageAlt: "Ilustração do Audio-Technica sobre um móvel de discos e da Sony GTK-XB5 ao lado, em apoio separado",
      setupImageFit: "contain",
      components: [automatic, sony],
      strengths: ["Braço regulado de fábrica", "Retorno automático no fim do disco", "Aproveita a Sony e o cabo incluído"],
      limits: ["Som concentrado em uma caixa", "Ajustes do braço fixos"],
      scores: { sound: 3, ease: 5, value: 4, upgrade: 3 },
    },
    {
      id: "manual-sony",
      eyebrow: "Para gastar menos",
      title: "Polyvox usado + sua Sony",
      price: "R$ 884,00",
      priceNote: "Referência para a unidade usada com fonte e cabo RCA. Economia de R$ 530,00 frente à opção automática, antes do frete.",
      verdict: "Vale a pena se você puder testar o aparelho e quiser aprender a regular o braço. O contrapeso define a força da agulha sobre o disco. O anti-skating compensa a tendência do braço de puxar para o centro.",
      operation: "Manual",
      components: [polyvox, sony],
      strengths: ["Menor investimento", "Controle da força da agulha", "Usa a mesma entrada da Sony com o Polyvox em LINE"],
      limits: ["Você posiciona o braço a cada lado", "O estado da agulha depende do uso anterior", "Ocupa 42 cm de largura"],
      scores: { sound: 3, ease: 3, value: 5, upgrade: 4 },
    },
    {
      id: "automatico-estereo",
      eyebrow: "Para ouvir em estéreo",
      title: "AT-LP60X + Tomate MTS-2026",
      price: "R$ 2.007,00",
      priceNote: "R$ 1.414,00 pelo toca-discos no Pix e R$ 593,00 pelo par de caixas, antes do frete.",
      verdict: "Se você costuma ouvir do sofá, separe as duas caixas à esquerda e à direita. Assim fica mais fácil perceber de onde vêm as vozes e os instrumentos. Ligue o toca-discos em LINE à entrada RCA da caixa ativa e conecte a outra com o cabo do par.",
      operation: "Automática",
      components: [automatic, tomate],
      strengths: ["Canais esquerdo e direito separados", "Amplificação integrada ao par", "Mantém a operação automática"],
      limits: ["Custa R$ 593,00 a mais", "Reserve 15,5 cm de largura e 19 cm de profundidade para cada caixa, além da folga para os cabos"],
      scores: { sound: 4, ease: 4, value: 4, upgrade: 4 },
    },
  ],
  alternatives: [],
  upgrades: [
    { phase: "Antes da compra", title: "Meça o móvel", copy: "Reserve uma superfície firme e nivelada para o toca-discos. Apoie a Sony em outro lugar para reduzir a vibração que chega à agulha." },
    { phase: "Primeiro disco", title: "Ouça do seu lugar habitual", copy: "Para um LP de 12 polegadas a 33⅓ rpm, selecione 12″ e 33 no Audio-Technica. Aperte START e ajuste o volume na Sony até ficar confortável no sofá." },
    { phase: "Mais adiante", title: "Decida se quer separar os canais", copy: "Se a Sony preencher bem a sala no seu volume habitual, você já tem o necessário. Se quiser ouvir os instrumentos distribuídos entre dois lados, o par Tomate é a próxima compra." },
  ],
  recordDiscovery: createRecordDiscovery("Para escolher seus primeiros LPs, procure um álbum que você já goste de ouvir inteiro. Acompanhe o preço da edição que quer antes de comprar."),
  technicalSources: [
    { label: "Sony GTK-XB5 · entrada de áudio na página 24", url: "https://www.sony.com/electronics/support/res/manuals/4597/45972654M.pdf#page=24" },
    { label: "Samsung · conexão do subwoofer à soundbar", url: "https://www.samsung.com/br/support/tv-audio-video/como-conectar-o-alto-falante-traseiro-e-o-subwoofer-a-uma-tv-samsung/" },
    { label: "Audio-Technica AT-LP60X · montagem e reprodução", url: "https://docs.audio-technica.com/us/at_lp60x_um_162501370_v1_pt_web_190502.pdf" },
    { label: "Polyvox XTD-67 · regulagem do braço", url: "https://files.irroba.com.br/polyvoxc/download/manual-do-usuario-toca-discos-xtd-67-polyvox-rev-2.pdf" },
    { label: "Tomate MTS-2026 · conexões e dimensões", url: "https://tomate.tv/products/audio-visual/som/monitor-de-audio-100w-mts-2026" },
  ],
};
