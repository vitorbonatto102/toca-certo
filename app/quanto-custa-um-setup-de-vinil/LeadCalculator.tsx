"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./LeadCalculator.module.css";

const FORM_ENDPOINT = "https://formsubmit.co/ajax/vitor_bonatto@hotmail.com";
const FORM_URL = "https://toca-certo.vercel.app/quanto-custa-um-setup-de-vinil";
const CHECKOUT_URL = "https://pay.hotmart.com/C107758982C";
const STORAGE_KEY = "toca-certo-estimativa";

type Answers = {
  situation: string;
  equipment: string;
  budget: string;
  priority: string;
  name: string;
  email: string;
  marketing: boolean;
};

type Result = {
  title: string;
  architecture: string;
  range: string;
  focus: string;
  warning: string;
  next: string;
};

const initial: Answers = { situation: "", equipment: "", budget: "", priority: "", name: "", email: "", marketing: false };

const questions = [
  {
    key: "situation" as const,
    eyebrow: "Seu ponto de partida",
    title: "Qual é sua situação hoje?",
    copy: "Isso muda completamente o valor necessário para começar.",
    options: [
      ["records-no-turntable", "Tenho discos, mas não tenho toca-discos", "Quero montar o primeiro sistema"],
      ["starting-zero", "Quero começar do zero", "Ainda não tenho discos nem equipamentos"],
      ["turntable-incomplete", "Já tenho toca-discos", "Preciso completar ou corrigir o sistema"],
      ["upgrade", "Já tenho um sistema", "Quero descobrir o próximo upgrade"],
    ],
  },
  {
    key: "equipment" as const,
    eyebrow: "O que pode ser reaproveitado",
    title: "Você já possui caixas ou amplificador?",
    copy: "Um equipamento compatível pode liberar uma parte importante do orçamento.",
    options: [
      ["none", "Não possuo", "O cálculo considera um sistema completo"],
      ["speakers", "Possuo caixas", "Precisaremos confirmar se são ativas ou passivas"],
      ["amplifier", "Possuo amplificador ou receiver", "Pode ser possível usar caixas passivas"],
      ["both", "Possuo os dois", "O investimento pode se concentrar no toca-discos"],
      ["unknown", "Não sei identificar", "A orientação completa pode analisar fotos e conexões"],
    ],
  },
  {
    key: "budget" as const,
    eyebrow: "Investimento inicial",
    title: "Quanto você pretende investir?",
    copy: "Use o valor disponível agora, mesmo que pretenda melhorar o sistema depois.",
    options: [
      ["under-1000", "Até R$ 1.000", "Pode exigir reaproveitamento, usados ou compra por etapas"],
      ["1000-2000", "De R$ 1.000 a R$ 2.000", "Faixa de entrada para sistemas compactos"],
      ["2000-4000", "De R$ 2.000 a R$ 4.000", "Mais equilíbrio e possibilidade de evolução"],
      ["over-4000", "Acima de R$ 4.000", "Componentes mais duráveis e ajustáveis"],
      ["unknown", "Ainda não sei", "Quero entender quanto realmente preciso"],
    ],
  },
  {
    key: "priority" as const,
    eyebrow: "Sua prioridade",
    title: "O que mais importa neste momento?",
    copy: "Não existe uma única escolha certa para todo mundo.",
    options: [
      ["economy", "Gastar o mínimo possível", "Começar com segurança dentro do menor valor viável"],
      ["simple", "Ter praticidade", "Poucos aparelhos e instalação simples"],
      ["upgrade", "Melhorar no futuro", "Evitar componentes que precisem ser descartados"],
      ["quality", "Extrair mais qualidade", "Usar melhor o orçamento disponível"],
    ],
  },
];

function calculateResult(answers: Answers): Result {
  const reusesSomething = answers.equipment === "speakers" || answers.equipment === "amplifier" || answers.equipment === "both";
  const isUpgrade = answers.situation === "upgrade";

  let architecture = "Toca-discos com pré-phono integrado e caixas ativas";
  if (answers.equipment === "both") architecture = "Toca-discos compatível com os equipamentos que você já possui";
  if (answers.equipment === "amplifier") architecture = "Toca-discos, amplificação existente e caixas passivas compatíveis";
  if (answers.equipment === "speakers") architecture = "Reaproveitamento das caixas, condicionado ao tipo de conexão e amplificação";
  if (answers.equipment === "unknown") architecture = "Identificação dos equipamentos antes de definir o que ainda precisa ser comprado";
  if (isUpgrade) architecture = "Diagnóstico do componente que mais limita seu sistema atual";

  let range = "R$ 1.500 a R$ 4.000";
  let warning = "Antes de comprar, confirme se o valor cobre todos os componentes necessários para o sistema tocar.";
  if (answers.budget === "under-1000" && !reusesSomething) {
    range = "Referência realista: R$ 1.500 a R$ 2.500";
    warning = "Até R$ 1.000 costuma ser insuficiente para um sistema completo novo. O caminho mais seguro é comprar por etapas, reaproveitar equipamentos ou avaliar usados com cuidado.";
  } else if (answers.budget === "under-1000") {
    range = "R$ 700 a R$ 1.500, dependendo do reaproveitamento";
    warning = "A faixa só se torna viável se os equipamentos existentes forem compatíveis e estiverem em boas condições.";
  } else if (answers.budget === "1000-2000") {
    range = reusesSomething ? "R$ 1.000 a R$ 2.000" : "Referência realista: R$ 1.500 a R$ 2.500";
    warning = reusesSomething ? "O melhor uso do orçamento depende de confirmar o que realmente pode ser reaproveitado." : "Nesta faixa, um sistema compacto pode funcionar, mas será importante equilibrar o valor entre toca-discos e caixas.";
  } else if (answers.budget === "2000-4000") {
    range = "R$ 2.000 a R$ 4.000";
    warning = "Já existe espaço para equilibrar praticidade, qualidade e possibilidade de evolução sem concentrar todo o valor em um único componente.";
  } else if (answers.budget === "over-4000") {
    range = "A partir de R$ 4.000";
    warning = "A prioridade passa a ser distribuir bem o investimento e evitar pagar por recursos que não serão usados.";
  }

  const focuses: Record<string, string> = {
    economy: "Priorizar o custo total do sistema, reaproveitar o que funcionar e evitar soluções provisórias que façam você gastar duas vezes.",
    simple: "Buscar uma arquitetura compacta, com pré-phono integrado e o menor número possível de conexões e aparelhos.",
    upgrade: "Escolher componentes que continuem úteis quando caixas, cápsula ou amplificação forem melhoradas.",
    quality: "Distribuir o orçamento entre fonte, amplificação e caixas, porque o melhor toca-discos isolado não garante o melhor sistema.",
  };

  return {
    title: isUpgrade ? "Seu próximo passo começa pelo diagnóstico do sistema atual." : reusesSomething ? "Você pode começar aproveitando parte do que já possui." : "Seu caminho mais provável é um sistema compacto e completo.",
    architecture,
    range,
    focus: focuses[answers.priority] || focuses.simple,
    warning,
    next: isUpgrade ? "Identifique modelos, conexões e o problema que deseja resolver antes de escolher o upgrade." : "Confirme a arquitetura completa antes de escolher um toca-discos isoladamente.",
  };
}

export function LeadCalculator() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(initial);
  const [result, setResult] = useState<Result | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [captureError, setCaptureError] = useState(false);
  const [validation, setValidation] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved);
      setAnswers({ ...initial, ...parsed.answers });
      setStep(Math.min(Number(parsed.step) || 0, questions.length));
      setStarted(Boolean(parsed.started));
    } catch { localStorage.removeItem(STORAGE_KEY); }
  }, []);

  useEffect(() => {
    if (started && !result) localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, step, started }));
  }, [answers, step, started, result]);

  const progress = useMemo(() => `${Math.round(((step + 1) / (questions.length + 1)) * 100)}%`, [step]);
  const current = questions[step];

  function choose(key: keyof Answers, value: string | boolean) {
    setAnswers(previous => ({ ...previous, [key]: value }));
    setValidation("");
  }

  function advance() {
    if (!answers[current.key]) {
      setValidation("Escolha uma opção para continuar.");
      return;
    }
    setStep(previous => previous + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function finish(event: React.FormEvent) {
    event.preventDefault();
    if (!answers.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email.trim())) {
      setValidation("Informe seu nome e um e-mail válido para ver o resultado.");
      return;
    }

    setSubmitting(true);
    setValidation("");
    setCaptureError(false);
    const calculated = calculateResult(answers);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25000);

    try {
      const formData = new FormData();
      formData.append("Nome", answers.name.trim());
      formData.append("email", answers.email.trim());
      formData.append("_replyto", answers.email.trim());
      formData.append("Situação atual", answers.situation);
      formData.append("Equipamentos existentes", answers.equipment);
      formData.append("Orçamento inicial", answers.budget);
      formData.append("Prioridade", answers.priority);
      formData.append("Autorizou conteúdos e oportunidades", answers.marketing ? "Sim" : "Não");
      formData.append("Resultado", `${calculated.title} Faixa: ${calculated.range}. Arquitetura: ${calculated.architecture}.`);
      formData.append("_subject", `Novo lead da estimativa Toca Certo — ${answers.name.trim()}`);
      formData.append("_template", "table");
      formData.append("_url", FORM_URL);

      const response = await fetch(FORM_ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: formData, signal: controller.signal });
      const data = await response.json().catch(() => null);
      if (!response.ok || data?.success === false || data?.success === "false") throw new Error("Falha na captura");
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error("Não foi possível registrar o lead:", error);
      setCaptureError(true);
    } finally {
      window.clearTimeout(timeout);
      setResult(calculated);
      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  if (result) return <ResultView result={result} captureError={captureError} restart={() => { setResult(null); setStep(0); setStarted(true); setCaptureError(false); }} />;

  return <main className={styles.page}>
    <header className={styles.header}>
      <a className={styles.brand} href="/" aria-label="Voltar para a página inicial do Toca Certo"><span><img src="/toca-certo-logo.png" alt="Toca Certo" width="1018" height="1018" /></span></a>
      <a href="/">Conhecer o projeto completo</a>
    </header>

    {!started ? <section className={styles.hero}>
      <div className={styles.heroCopy}>
        <span className={styles.eyebrow}>Orientação inicial gratuita</span>
        <h1>Descubra quanto custa começar a ouvir vinil.</h1>
        <p>Em poucos minutos, entenda qual tipo de sistema faz mais sentido, a faixa de investimento e o próximo passo para começar sem comprar equipamentos incompatíveis.</p>
        <button type="button" className={styles.primary} onClick={() => setStarted(true)}>Começar gratuitamente</button>
        <small>5 etapas rápidas · resultado imediato · sem compromisso</small>
      </div>
      <div className={styles.heroVisual} aria-hidden="true">
        <div className={styles.record}><i/><i/><i/><b>TC</b></div>
        <div className={styles.signal}><span>Seu ponto de partida</span><strong>Orçamento</strong><em>Equipamentos</em><small>Prioridade</small></div>
      </div>
    </section> : <section className={styles.calculator}>
      <div className={styles.progress}><span style={{ width: progress }}/></div>
      <div className={styles.stepMeta}><span>Etapa {step + 1} de {questions.length + 1}</span><button type="button" onClick={() => step ? setStep(step - 1) : setStarted(false)}>Voltar</button></div>

      {step < questions.length ? <div className={styles.question}>
        <span className={styles.eyebrow}>{current.eyebrow}</span>
        <h1>{current.title}</h1>
        <p>{current.copy}</p>
        <div className={styles.options}>{current.options.map(([value, label, detail]) => <button key={value} type="button" className={answers[current.key] === value ? styles.selected : ""} onClick={() => choose(current.key, value)}><strong>{label}</strong><span>{detail}</span><i aria-hidden="true"/></button>)}</div>
        {validation && <div className={styles.error} role="alert">{validation}</div>}
        <button type="button" className={styles.continue} onClick={advance}>Continuar</button>
      </div> : <form className={styles.contact} onSubmit={finish}>
        <span className={styles.eyebrow}>Seu resultado está pronto</span>
        <h1>Para quem enviamos sua orientação inicial?</h1>
        <p>O resultado aparece imediatamente nesta página. Seu contato também nos ajuda a entender quem está começando no vinil.</p>
        <label><span>Seu nome</span><input value={answers.name} onChange={event => choose("name", event.target.value)} autoComplete="name" placeholder="Como podemos chamar você?" /></label>
        <label><span>Seu melhor e-mail</span><input type="email" value={answers.email} onChange={event => choose("email", event.target.value)} autoComplete="email" placeholder="voce@exemplo.com" /></label>
        <label className={styles.consent}><input type="checkbox" checked={answers.marketing} onChange={event => choose("marketing", event.target.checked)} /><i aria-hidden="true">✓</i><span>Quero receber conteúdos, oportunidades e novidades do Toca Certo. Posso cancelar quando quiser.</span></label>
        {validation && <div className={styles.error} role="alert">{validation}</div>}
        <button type="submit" className={styles.primary} disabled={submitting}>{submitting ? "Calculando e salvando…" : "Ver minha orientação"}</button>
        <small>Seus dados serão usados para entregar esta orientação e, somente se autorizado, enviar novidades.</small>
      </form>}
    </section>}
  </main>;
}

function ResultView({ result, captureError, restart }: { result: Result; captureError: boolean; restart: () => void }) {
  return <main className={styles.resultPage}>
    <header className={styles.header}>
      <a className={styles.brand} href="/" aria-label="Voltar para a página inicial do Toca Certo"><span><img src="/toca-certo-logo.png" alt="Toca Certo" width="1018" height="1018" /></span></a>
      <a href="/">Conhecer o Toca Certo</a>
    </header>
    <section className={styles.resultHero}>
      <span className={styles.eyebrow}>Sua orientação inicial</span>
      <h1>{result.title}</h1>
      <p>Esta é uma estimativa educativa baseada nas respostas enviadas. Modelos, preços e compatibilidade precisam ser confirmados antes da compra.</p>
    </section>
    {captureError && <div className={styles.captureWarning}>Sua orientação foi gerada, mas não conseguimos confirmar o cadastro do contato. Você pode consultar o resultado normalmente e tentar novamente depois.</div>}
    <section className={styles.resultGrid}>
      <article><span>Arquitetura provável</span><h2>{result.architecture}</h2><p>{result.next}</p></article>
      <article className={styles.range}><span>Faixa de investimento</span><h2>{result.range}</h2><p>Frete, região, estado dos usados e promoções podem alterar o valor.</p></article>
      <article><span>Onde concentrar a decisão</span><h2>Use melhor cada parte do orçamento.</h2><p>{result.focus}</p></article>
      <article className={styles.attention}><span>Atenção antes de comprar</span><h2>O valor do toca-discos não é o valor do sistema.</h2><p>{result.warning}</p></article>
    </section>
    <section className={styles.paidOffer}>
      <div><span className={styles.eyebrow}>Quer transformar a estimativa em uma lista de compra?</span><h2>Receba o projeto completo por R$ 67.</h2><p>Equipamentos específicos, preços pesquisados, links de compra, compatibilidade, cabos, mapa de conexão e um caminho de evolução pensado para sua realidade.</p></div>
      <div><a href={CHECKOUT_URL}>Quero meu projeto completo</a><button type="button" onClick={restart}>Refazer estimativa</button></div>
    </section>
    <footer className={styles.footer}><span>Toca Certo · orientação inicial gratuita</span><a href="https://bempronto.vercel.app/" target="_blank" rel="noopener noreferrer">Site por BemPronto</a></footer>
  </main>;
}
