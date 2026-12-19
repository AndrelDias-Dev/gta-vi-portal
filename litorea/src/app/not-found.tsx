import Link from "next/link";
import { EditorialPage } from "@/components/layout/EditorialPage";

export default function NotFound() {
  return (
    <EditorialPage title="Página indisponível" intro="O endereço solicitado não corresponde a um registro publicado.">
      <Link href="/buscar">Buscar no portal</Link>
      <Link href="/arquivo">Consultar o arquivo editorial</Link>
    </EditorialPage>
  );
}
