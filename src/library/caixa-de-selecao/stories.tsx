"use client";

import { useState, type ReactNode } from "react";
import { defineStories } from "@/registry/stories";
import { CaixaDeSelecao } from "./CaixaDeSelecao";

function ExemploControlado() {
  const [aceitaTermos, setAceitaTermos] = useState(false);
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <CaixaDeSelecao rotulo="Aceito os termos de uso" marcado={aceitaTermos} aoMudar={setAceitaTermos} />
      <p className="text-sm text-ink-2">
        Estado atual: <strong className="text-ink tabular-nums">{aceitaTermos ? "marcado" : "desmarcado"}</strong>
      </p>
    </div>
  );
}

function ExemploGrupo() {
  const [itens, setItens] = useState(["produto", "resumo"]);
  const opcoes = [
    { valor: "produto", rotulo: "Notificações de produto" },
    { valor: "resumo", rotulo: "Resumo semanal" },
    { valor: "parceiros", rotulo: "Novidades de parceiros" },
  ];
  const misto = itens.length > 0 && itens.length < opcoes.length;

  function alternar(valor: string, marcado: boolean) {
    setItens((atual) => (marcado ? [...atual, valor] : atual.filter((item) => item !== valor)));
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <CaixaDeSelecao
        rotulo="Todas as notificações"
        marcado={itens.length === opcoes.length}
        indeterminado={misto}
        aoMudar={(marcado) => setItens(marcado ? opcoes.map((o) => o.valor) : [])}
      />
      {opcoes.map((opcao) => (
        <CaixaDeSelecao
          key={opcao.valor}
          rotulo={opcao.rotulo}
          marcado={itens.includes(opcao.valor)}
          aoMudar={(marcado) => alternar(opcao.valor, marcado)}
        />
      ))}
    </div>
  );
}

export default defineStories({
  args: {
    rotulo: "Receber novidades por e-mail",
    marcado: false,
    indeterminado: false,
    desativado: false,
  },
  controls: {
    rotulo: { type: "text" },
    marcado: { type: "boolean" },
    indeterminado: { type: "boolean" },
    desativado: { type: "boolean" },
  },
  render: (a) => (
    <div className="w-full max-w-sm">
      <CaixaDeSelecao
        rotulo={(a.rotulo as ReactNode) || undefined}
        marcado={a.marcado as boolean}
        indeterminado={a.indeterminado as boolean}
        desativado={a.desativado as boolean}
      />
    </div>
  ),
  stories: [
    { name: "Padrão" },
    { name: "Marcado", args: { marcado: true } },
    { name: "Indeterminado", args: { indeterminado: true } },
    { name: "Desativado", args: { desativado: true } },
    {
      name: "Lista de opções",
      render: () => (
        <div className="flex w-full max-w-sm flex-col gap-2">
          <CaixaDeSelecao rotulo="Notificações de produto" />
          <CaixaDeSelecao rotulo="Resumo semanal" />
          <CaixaDeSelecao rotulo="Novidades de parceiros" indeterminado />
        </div>
      ),
    },
    { name: "Controlado", render: () => <ExemploControlado /> },
    { name: "Grupo com indeterminado", render: () => <ExemploGrupo /> },
  ],
});
