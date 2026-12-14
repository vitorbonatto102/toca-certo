import type { Metadata } from "next";
import { PlanStoryTemplate } from "../../plano-2/PlanStoryTemplate";
import { plan } from "../../plano/marla/plan";

export const metadata: Metadata = {
  title: "Marla, conheça seu sistema de vinil | Toca Certo",
  description: "Uma apresentação do seu primeiro sistema de vinil e das escolhas para a sua sala.",
  robots: { index: false, follow: false },
};

export default function MarlaPresentationPage() {
  return <PlanStoryTemplate plan={plan} planHref="/plano/marla" />;
}
