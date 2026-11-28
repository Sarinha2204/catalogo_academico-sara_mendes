import BarraLateral from "@/components/BarraLateral";
import { cursos } from "@/data/cursos";

export default function LayoutCursos({ children }) {
  const itens = cursos.map(({ id, sigla, titulo }) => ({ id, sigla, titulo }));

  return (
    <div className="area-cursos">
      <BarraLateral itens={itens} />
      <main className="conteudo">{children}</main>
    </div>
  );
}