"use client";

import { defineStories } from "@/registry/stories";
import { Selo, type TamanhoDoSelo, type TipoDoSelo } from "./Selo";

export default defineStories({
  args: {
    tipo: "info",
    children: "Novo",
    ponto: true,
    tamanho: "md",
  },
  controls: {
    tipo: { type: "select", options: ["neutro", "sucesso", "aviso", "erro", "info"] },
    children: { type: "text", label: "children" },
    ponto: { type: "boolean" },
    tamanho: { type: "select", options: ["sm", "md"] },
  },
  render: (a) => (
    <div className="w-full max-w-xl">
      <Selo
        tipo={a.tipo as TipoDoSelo}
        ponto={a.ponto as boolean}
        tamanho={a.tamanho as TamanhoDoSelo}
      >
        {a.children}
      </Selo>
    </div>
  ),
  stories: [
    { name: "Padrão" },
    { name: "Ponto desativado", args: { ponto: false } },
    {
      name: "Todos os tipos",
      render: () => (
        <div className="flex w-full max-w-xl flex-wrap gap-2">
          <Selo tipo="neutro">Rascunho</Selo>
          <Selo tipo="sucesso" ponto>Concluído</Selo>
          <Selo tipo="aviso" ponto>Pendente</Selo>
          <Selo tipo="erro" ponto>Erro</Selo>
          <Selo tipo="info" ponto>Novo</Selo>
        </div>
      ),
    },
    {
      name: "Contagens",
      render: () => (
        <div className="flex w-full max-w-xl flex-wrap gap-2">
          <Selo tipo="neutro">12</Selo>
          <Selo tipo="sucesso" ponto>9 aprovados</Selo>
          <Selo tipo="erro" ponto>3 falhas</Selo>
        </div>
      ),
    },
    {
      name: "Dois tamanhos",
      render: () => (
        <div className="flex w-full max-w-xl flex-wrap items-center gap-2">
          <Selo tipo="info" tamanho="sm" ponto>
            Pequeno
          </Selo>
          <Selo tipo="info" tamanho="md" ponto>
            Médio
          </Selo>
        </div>
      ),
    },
  ],
});
