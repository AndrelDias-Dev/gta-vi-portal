import type { Metadata } from "next";
import { EditorialOverview } from "@/components/editorial/EditorialOverview";
import { Header } from "@/components/layout/Header";
import styles from "./page.module.css";
import { HomeFooter } from "@/components/layout/HomeFooter";
export const metadata: Metadata = { title: "Arquivo editorial | LITORÉA", description: "Explore fichas editoriais de Leonida por assunto, fonte e grau de confirmação." };
export default function ArchivePage() { return <div className={styles.page}><Header activePage="editorial" /><main id="conteudo" tabIndex={-1}><EditorialOverview /></main><HomeFooter /></div>; }
