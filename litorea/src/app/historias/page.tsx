import type { Metadata } from "next";
import Link from "next/link";
import { EditorialPage } from "@/components/layout/EditorialPage";

export const metadata: Metadata = { title: "Histórias de GTA VI | LITORÉA" };

export default function StoriesPage() {
  return (
    <EditorialPage title="Histórias" intro="Os acontecimentos de Leonida e suas conexões com personagens, lugares e missões.">
      <section aria-labelledby="eventos-title">
        <h2 id="eventos-title">Eventos da história</h2>
        <p>Ainda não há eventos catalogados.</p>
      </section>
      <Link href="/missoes">Ver missões</Link>
    </EditorialPage>
  );
}
