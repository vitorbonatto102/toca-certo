import type { Metadata } from "next";
import { PlanStoryTemplate } from "../../plano-2/PlanStoryTemplate";
import { plan } from "../../plano/joaozinho/plan";

export const metadata: Metadata = {
  title: "Apresentação do projeto Joaozinho | Toca Certo",
  description: "Apresentação do projeto personalizado Toca Certo para Joaozinho.",
  robots: { index: false, follow: false },
};

export default function JoaozinhoPresentationPage() {
  return <PlanStoryTemplate plan={plan} planHref="/plano/joaozinho" />;
}
