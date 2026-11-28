export const cursos = [
  {
    id: 1,
    sigla: "SW",
    titulo: "Sistemas Web",
    cargaHoraria: 80,
    ementa:
      "Fundamentos da arquitetura cliente-servidor, HTML, CSS, JavaScript e construção de aplicações web com React e Next.js.",
    preRequisitos: ["Lógica de Programação", "Algoritmos"],
  },
  {
    id: 2,
    sigla: "BD",
    titulo: "Banco de Dados",
    cargaHoraria: 80,
    ementa:
      "Modelagem conceitual e lógica, modelo relacional, normalização, linguagem SQL e noções de transações.",
    preRequisitos: ["Lógica de Programação"],
  },
  {
    id: 3,
    sigla: "ES",
    titulo: "Engenharia de Software",
    cargaHoraria: 60,
    ementa:
      "Processos de desenvolvimento, métodos ágeis, levantamento de requisitos, modelagem UML, testes e qualidade.",
    preRequisitos: ["Programação Orientada a Objetos"],
  },
];

export function buscarCursoPorId(id) {
  return cursos.find((curso) => String(curso.id) === id);
}