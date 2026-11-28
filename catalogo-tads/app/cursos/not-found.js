import Link from "next/link";

export default function CursoNaoEncontrado() {
  return (
    <section className="cartao">
      <p className="rotulo">Erro 404</p>
      <h1>Curso não encontrado</h1>
      <p>O código informado não existe no catálogo.</p>
      <Link href="/cursos/1" className="botao">
        Voltar ao catálogo
      </Link>
    </section>
  );
}