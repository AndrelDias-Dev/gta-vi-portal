import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheatDetail } from "@/components/cheats/CheatDetail";
import { EditorialPage } from "@/components/layout/EditorialPage";
import { cheatById, cheats } from "@/data/editorial/cheats";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ revelar?: string }> };
export function generateStaticParams() { return cheats.map((cheat) => ({ slug: cheat.id })); }

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const cheat = cheatById.get((await params).slug);
  if (!cheat) return {};
  const revealed = (await searchParams).revelar === "1";
  return { title: `${revealed ? cheat.nome : "Ficha protegida · Cheats"} | LITORÉA`, description: revealed ? cheat.descricao : "Ficha de cheat com spoiler de nível 1. Revele para consultar o conteúdo.", robots: revealed ? { index: false, follow: true } : undefined };
}

export default async function CheatPage({ params, searchParams }: Props) {
  const cheat = cheatById.get((await params).slug);
  if (!cheat) notFound();
  const revealed = (await searchParams).revelar === "1";
  return <EditorialPage title={revealed ? cheat.nome : "Ficha protegida · Cheats"} intro={revealed ? cheat.efeito ?? "Requisitos e consequências dos códigos documentados." : "Conteúdo protegido por spoiler de nível 1."} section="descobertas" parent={{ title: "Cheats e trapaças", href: "/descobertas/cheats" }}><CheatDetail cheat={cheat} revealed={revealed} /></EditorialPage>;
}
