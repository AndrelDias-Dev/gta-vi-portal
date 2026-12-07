import type { ReactNode } from "react";
import Link from "next/link";
import { Header } from "./Header";
import styles from "./EditorialPage.module.css";

export function EditorialPage({ title, intro, children }: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.page}>
      <Header activePage="editorial" />
      <main className={styles.inner}>
        <header className={styles.intro}>
          <Link href="/#missoes-e-historias">Voltar para a Home</Link>
          <h1>{title}</h1>
          <p>{intro}</p>
        </header>
        <div className={styles.content}>{children}</div>
      </main>
    </div>
  );
}
