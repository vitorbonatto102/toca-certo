import type { Metadata } from "next";
import { PlanTemplate } from "../PlanTemplate";
import { plan } from "./plan";

export const metadata: Metadata = {
  title: "O primeiro sistema de vinil da Marla | Toca Certo",
  description: "Seu guia para escolher o toca-discos, conectar a caixa Sony e ouvir o primeiro LP.",
  robots: { index: false, follow: false },
};

export default function MarlaPlanPage() {
  return <PlanTemplate plan={plan} />;
}
