import type { Metadata } from "next";
import { LeadCalculator } from "./LeadCalculator";

export const metadata: Metadata = {
  title: "Quanto custa começar a ouvir vinil? | Toca Certo",
  description: "Descubra a faixa de investimento e o caminho mais provável para montar seu primeiro sistema de vinil.",
  alternates: { canonical: "/quanto-custa-um-setup-de-vinil" },
};

export default function SetupCostPage() {
  return <LeadCalculator />;
}
