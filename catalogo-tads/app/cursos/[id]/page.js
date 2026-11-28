import { notFound } from "next/navigation";
import { buscarCursoPorId } from "@/data/cursos";

export default async function PaginaCurso({ params }) {
  const { id } = await params;
  const curso = buscarCursoPorId(id);

  if (!curso) {
    notFound();
  }

  return (
    <article className="cartao">
      <p className="rotulo">Curso {curso.id}</p>
      <h1>{curso.titulo}</h1>
      <p className="carga">Carga horária: {curso.cargaHoraria} horas</p>

      <h2>Ementa</h2>
      <p>{curso.ementa}</p>

      <h2>Pré-requisitos</h2>
      <ul>
        {curso.preRequisitos.map((requisito) => (
          <li key={requisito}>{requisito}</li>
        ))}
      </ul>
    </article>
  );
}