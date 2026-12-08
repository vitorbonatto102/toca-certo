import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Diagnóstico enviado | Toca Certo",
  description: "Seu diagnóstico Toca Certo foi recebido e está pronto para análise.",
  robots: { index: false, follow: false },
};

export default async function QuestionnaireSentPage({ searchParams }: { searchParams: Promise<{ anexos?: string }> }) {
  const params = await searchParams;
  const attachmentWarning = params.anexos === "pendentes";

  return <main className="page successPage">
    <header className="top"><div><span className="officialHeaderLogo"><img src="/toca-certo-logo.png" alt="Toca Certo" width="1018" height="1018" /></span></div><small>● Diagnóstico enviado</small></header>
    <section className="success successV2">
      <div className="successHero">
        <div className="successIcon">✓</div>
        <div className="eyebrow">Diagnóstico recebido</div>
        <h1>Envio concluído.<br/><em>Agora é com a gente.</em></h1>
        <p>{attachmentWarning
          ? "Suas respostas foram recebidas. Algumas fotos podem não ter concluído o envio; se elas forem necessárias para a análise, entraremos em contato."
          : "Suas respostas e os anexos foram enviados com sucesso. Vamos analisar cada detalhe antes de montar uma recomendação para a sua realidade."}</p>
      </div>
      <div className="successSteps">
        <article><b>01</b><span>Recebido agora</span><p>Seu diagnóstico chegou e já está pronto para análise.</p></article>
        <article><b>02</b><span>Análise do sistema</span><p>Vamos conferir compatibilidade, preços e as melhores alternativas.</p></article>
        <article><b>03</b><span>Entrega do projeto</span><p>Você receberá seu plano personalizado em até 5 dias úteis.</p></article>
      </div>
      <div className="successDelivery">
        <div><small>Próximo passo</small><strong>Acompanhe seu e-mail</strong></div>
        <p>Fique de olho também na caixa de spam. Se precisarmos confirmar alguma informação, entraremos em contato antes de finalizar o projeto.</p>
      </div>
      <a className="successHome" href="/">← Voltar para o Toca Certo</a>
    </section>
  </main>;
}
