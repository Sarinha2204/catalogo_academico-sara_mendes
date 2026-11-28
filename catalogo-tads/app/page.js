import Link from "next/link";

export default function PaginaInicial() {
  return (
    <main className="inicio">
      <h1>Catálogo Acadêmico de TADS</h1>
      <p>Análise e Desenvolvimento de Sistemas</p>
      <Link href="/cursos/1" className="botao">
        Ver cursos
      </Link>
    </main>
  );
}