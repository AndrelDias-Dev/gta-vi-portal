import type { Metadata } from "next";
import Link from "next/link";
import { EditorialPage } from "@/components/layout/EditorialPage";

export const metadata: Metadata = { title: "Missões de GTA VI | LITORÉA" };

export default function MissionsPage() {
  return (
    <EditorialPage title="Missões" intro="Acompanhe a linha central da história e as atividades paralelas de Leonida.">
      <section id="principais" aria-labelledby="principais-title">
        <h2 id="principais-title">Missões principais</h2>
        <p>Ainda não há missões principais catalogadas.</p>
      </section>
      <section id="secundarias" aria-labelledby="secundarias-title">
        <h2 id="secundarias-title">Missões secundárias</h2>
        <p>Ainda não há missões secundárias catalogadas.</p>
      </section>
      <Link href="/historias">Ver eventos da história</Link>
    </EditorialPage>
  );
}
