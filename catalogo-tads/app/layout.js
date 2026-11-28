import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Catálogo Acadêmico de TADS",
  description: "Catálogo de cursos de Análise e Desenvolvimento de Sistemas",
};

export default function LayoutRaiz({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="cabecalho">
          <Link href="/">Catálogo Acadêmico · TADS</Link>
        </header>
        {children}
      </body>
    </html>
  );
}