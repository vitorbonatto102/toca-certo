export type StoreOffer = {
  store: "Amazon" | "Mercado Livre" | "Magazine Luiza" | "Shopee" | "Loja oficial";
  url: string;
  price?: string;
  checkedAt: string;
  note?: string;
  primary?: boolean;
  affiliate?: boolean;
};

export type EquipmentRecord = {
  id: string;
  category: "Toca-discos" | "Caixas ativas" | "Caixas de som" | "Kit completo" | "Pré-amplificador" | "Amplificador de potência";
  brand: string;
  model: string;
  image?: string;
  imageAlt?: string;
  offers: StoreOffer[];
  notes?: string[];
};

export const equipmentCatalog: Record<string, EquipmentRecord> = {
  polyvoxXtd67: {
    id: "polyvox-xtd-67",
    category: "Toca-discos",
    brand: "Polyvox",
    model: "XTD-67",
    image: "/equipment/polyvox-xtd67.webp",
    imageAlt: "Toca-discos Polyvox XTD-67 preto com tampa acrílica",
    offers: [
      { store: "Loja oficial", url: "https://www.polyvox.com.br/produtos/toca-disco-belt-drive-polyvox-transmissao-bluetooth-120-240v/", price: "R$ 1.799,10", checkedAt: "12/08/2026", primary: true, affiliate: false, note: "Referência técnica/comercial; link sem afiliação" },
      { store: "Mercado Livre", url: "https://www.mercadolivre.com.br/tocadiscos-polyvox-xtd67-bluetooth-preto/up/MLBU4241924359?pdp_filters=item_id%3AMLB7123218500#origin=share&sid=share&wid=MLB7123218500", price: "R$ 884,00", checkedAt: "02/12/2026", primary: true, affiliate: true, note: "Link afiliado enviado pelo usuário; conferir preço, vendedor e condição da unidade usada" },
    ],
    notes: ["Belt drive", "Transmissão Bluetooth", "Cápsula Audio-Technica AT3600L", "Contrapeso e antiskating", "Pré-phono selecionável"],
  },
  atLp60x: {
    id: "audio-technica-at-lp60x-bk",
    category: "Toca-discos",
    brand: "Audio-Technica",
    model: "AT-LP60X-BK",
    image: "/equipment/at-lp60x-bk.webp",
    imageAlt: "Toca-discos Audio-Technica AT-LP60X-BK preto",
    offers: [
      { store: "Amazon", url: "https://link.amazon/B09I5G1i5", price: "R$ 1.199", checkedAt: "04/08/2026", primary: true },
      { store: "Amazon", url: "https://link.amazon/B03VRyQIv", price: "A partir de R$ 1.380,00", checkedAt: "03/12/2026", affiliate: true, note: "Oferta do AT-LP60X-GM, grafite" },
      { store: "Mercado Livre", url: "https://meli.la/129bATd", price: "R$ 1.246", checkedAt: "04/08/2026", note: "Opção secundária" },
      { store: "Magazine Luiza", url: "https://magazineluiza.onelink.me/589508454/ke6he3it", checkedAt: "06/08/2026", note: "Link de afiliado Magalu" },
    ],
  },
  edifierR990bt: {
    id: "edifier-r990bt-black",
    category: "Caixas ativas",
    brand: "Edifier",
    model: "R990BT Black",
    image: "/equipment/edifier-r990bt.jpg",
    imageAlt: "Par de caixas ativas Edifier R990BT pretas",
    offers: [
      { store: "Mercado Livre", url: "https://meli.la/1B9iWRk", price: "R$ 629,44", checkedAt: "04/08/2026", primary: true },
      { store: "Amazon", url: "https://link.amazon/B095mKpWu", price: "R$ 647", checkedAt: "04/08/2026" },
    ],
  },
  edifierMr3: {
    id: "edifier-mr3",
    category: "Caixas ativas",
    brand: "Edifier",
    model: "MR3",
    offers: [
      { store: "Mercado Livre", url: "https://meli.la/2ov1b8G", checkedAt: "02/12/2026", affiliate: true, primary: true, note: "Link afiliado fornecido no projeto Joaozinho; preço a confirmar" },
    ],
    notes: ["Caixa ativa; registrar o preço quando a oferta for pesquisada", "Bluetooth de recepção e saída para fones segundo as especificações do fabricante"],
  },
  tomateSpeakers: {
    id: "tomate-speakers-joaozinho",
    category: "Caixas de som",
    brand: "Tomate",
    model: "Modelo do anúncio a identificar",
    offers: [
      { store: "Mercado Livre", url: "https://meli.la/11yLeoZ", checkedAt: "02/12/2026", affiliate: true, primary: true, note: "Link afiliado fornecido no projeto Joaozinho; modelo, conexões e preço a confirmar" },
    ],
    notes: ["Produto indicado como alternativa à MR3 por custo-benefício", "Confirmar o modelo e as conexões na oferta antes de recomendar"],
  },
  fosiAmplifier: {
    id: "fosi-amplifier-joaozinho",
    category: "Amplificador de potência",
    brand: "Fosi Audio",
    model: "Modelo do link curto a confirmar",
    offers: [
      { store: "Mercado Livre", url: "https://meli.la/2tojxFx", checkedAt: "02/12/2026", primary: true, affiliate: true, note: "Link afiliado enviado pelo usuário; modelo, oferta e preço a confirmar" },
    ],
    notes: ["O cliente informa que o modelo escolhido já tem Bluetooth de transmissão", "Confirmar modelo e saída para fones no anúncio"],
  },
  audiotechAut01: {
    id: "audiotech-aut01",
    category: "Toca-discos",
    brand: "Audiotech",
    model: "AUT01",
    offers: [
      { store: "Shopee", url: "https://s.shopee.com.br/7psB4XTj0P", checkedAt: "04/08/2026", primary: true },
      { store: "Mercado Livre", url: "https://meli.la/1G2mitN", checkedAt: "04/08/2026" },
    ],
    notes: ["Candidato em validação técnica", "Confirmar preço, estoque e vendedor antes da compra"],
  },
  azAudioLp60xbt: {
    id: "az-audio-az-lp60xbt-kit",
    category: "Kit completo",
    brand: "AZ Audio",
    model: "AZ-LP60XBT com caixas estéreo",
    offers: [
      { store: "Mercado Livre", url: "https://meli.la/23C9yih", price: "≈ R$ 1.670", checkedAt: "04/08/2026", primary: true },
    ],
    notes: ["Não confundir com o Audio-Technica AT-LP60XBT", "Opção compacta com toca-discos e caixas"],
  },
  pulseDavisSp616: {
    id: "pulse-davis-sp616",
    category: "Kit completo",
    brand: "Pulse",
    model: "Davis SP616",
    offers: [
      { store: "Magazine Luiza", url: "https://magazineluiza.onelink.me/589508454/m6w7ha1a", checkedAt: "06/08/2026", note: "Link de afiliado Magalu" },
    ],
    notes: ["Vitrola retrô com Bluetooth e 15 W RMS", "Produto salvo no acervo; validar especificações, limitações e público indicado antes de recomendar"],
  },
  vedoTubePreamp: {
    id: "vedo-tube-preamp-bluetooth-5",
    category: "Pré-amplificador",
    brand: "VEDO",
    model: "Pré-amplificador valvulado Hi-Fi Bluetooth 5.0",
    offers: [
      { store: "Amazon", url: "https://link.amazon/B04b2NmOO", checkedAt: "30/11/2026", primary: true, note: "Link de afiliado; confirmar preço, vendedor e prazo antes de recomendar" },
    ],
    notes: ["Entradas anunciadas: RCA, óptica, coaxial e USB Tipo-C", "Controle de graves e agudos", "Produto salvo para validação técnica e de compatibilidade"],
  },
  vedoPowerAmp300x2: {
    id: "vedo-power-amplifier-300w-x2",
    category: "Amplificador de potência",
    brand: "VEDO",
    model: "Amplificador Final Hi-Fi 300 W x 2, 2–8 Ω, Classe D, bivolt",
    offers: [
      { store: "Shopee", url: "https://s.shopee.com.br/8fUL7W5HMr", price: "R$ 322,05 no Pix", checkedAt: "02/12/2026", primary: true, affiliate: true, note: "Link afiliado do acervo; oferta encontrada na loja TEYUN Oficial, frete e estoque a confirmar" },
      { store: "Amazon", url: "https://link.amazon/B08L2O9GR", price: "Consulte o preço na loja", checkedAt: "03/12/2026", affiliate: true, note: "Anúncio do VDV66016, sem preço identificado na consulta" },
    ],
    notes: ["Potência e faixa de impedância anunciadas: 300 W x 2 e 2–8 Ω", "Bivolt", "Baixa distorção e entradas balanceadas segundo o anúncio", "Validar medições, conectores e potência real antes de recomendar"],
  },
};
