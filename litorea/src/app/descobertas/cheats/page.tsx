import type { Metadata } from "next";
import { CheatLibrary, type CheatFilters } from "@/components/cheats/CheatLibrary";
import { EditorialPage } from "@/components/layout/EditorialPage";

export const metadata: Metadata = { title: "Cheats e trapaças | LITORÉA", description: "Consulte a situação dos códigos documentados, requisitos e efeitos no progresso, com indicação de fonte e verificação." };

export default async function CheatsPage({ searchParams }: { searchParams: Promise<CheatFilters> }) {
  const filters = await searchParams;
  return <EditorialPage title="Cheats e trapaças" intro="Consulte comandos disponíveis, condições de ativação e efeitos no progresso. Cada registro indica o que foi documentado e o que ainda falta verificar." section="descobertas" parent={{ title: "Descobertas", href: "/descobertas" }}><CheatLibrary filters={filters} /></EditorialPage>;
}
