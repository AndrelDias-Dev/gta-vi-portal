import type { Metadata } from "next";
import { EditorialIndex, type IndexFilters } from "@/components/editorial/EditorialIndex";
import { EditorialPage } from "@/components/layout/EditorialPage";

export const metadata: Metadata = { title: "Busca | LITORÉA", robots: { index: false, follow: true } };
export default async function SearchPage({ searchParams }: { searchParams: Promise<IndexFilters> }) {
  const filters = await searchParams;
  return <EditorialPage title="Busca" intro="Consulte o acervo editorial por tema, fonte e grau de confirmação." section="buscar"><EditorialIndex filters={filters} /></EditorialPage>;
}
