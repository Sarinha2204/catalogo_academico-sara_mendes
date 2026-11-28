"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BarraLateral({ itens }) {
  const [recolhida, setRecolhida] = useState(false);
  const caminhoAtual = usePathname();

  return (
    <aside className={recolhida ? "barra recolhida" : "barra"}>
      <button
        type="button"
        className="botao-alternar"
        onClick={() => setRecolhida((valor) => !valor)}
        aria-expanded={!recolhida}
      >
        {recolhida ? "»" : "« Recolher"}
        {recolhida && <span className="so-leitor">Expandir menu</span>}
      </button>

      <nav aria-label="Cursos">
        {itens.map((item) => {
          const href = `/cursos/${item.id}`;
          const ativo = caminhoAtual === href;

          return (
            <Link
              key={item.id}
              href={href}
              prefetch={true}
              className={ativo ? "item ativo" : "item"}
              aria-current={ativo ? "page" : undefined}
              title={item.titulo}
            >
              <span className="sigla">{item.sigla}</span>
              {!recolhida && <span>{item.titulo}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}