import type { Metadata } from "next";
import { PlanTemplate } from "../PlanTemplate";
import { plan } from "./plan";

export const metadata: Metadata = {
  title: "Projeto Joaozinho | Toca Certo",
  description: "Projeto personalizado de sistema de vinil para Joaozinho.",
  robots: { index: false, follow: false },
};

export default function JoaozinhoPlanPage() {
  return <PlanTemplate plan={plan} />;
}
