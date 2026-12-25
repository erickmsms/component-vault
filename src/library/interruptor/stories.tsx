"use client";

import { useState, type ReactNode } from "react";
import { defineStories } from "@/registry/stories";
import { Interruptor, type TamanhoDoInterruptor } from "./Interruptor";

function ExemploControlado() {
  const [notificacoes, setNotificacoes] = useState(false);
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Interruptor rotulo="Receber notificações" ligado={notificacoes} aoMudar={setNotificacoes} />
      <p className="text-sm text-ink-2">
        Estado atual: <strong className="text-ink tabular-nums">{notificacoes ? "ligado" : "desligado"}</strong>
      </p>
    </div>
  );
}

export default defineStories({
  args: {
    rotulo: "Ativar modo noturno",
    ligado: false,
    desabilitado: false,
    tamanho: "md",
  },
  controls: {
    rotulo: { type: "text" },
    ligado: { type: "boolean" },
    desabilitado: { type: "boolean" },
    tamanho: { type: "select", options: ["sm", "md"] },
  },
  render: (a) => (
    <div className="w-full max-w-sm">
      <Interruptor
        rotulo={(a.rotulo as ReactNode) || undefined}
        ligado={a.ligado as boolean}
        desabilitado={a.desabilitado as boolean}
        tamanho={a.tamanho as TamanhoDoInterruptor}
      />
    </div>
  ),
  stories: [
    { name: "Padrão" },
    { name: "Ligado", args: { ligado: true } },
    { name: "Desabilitado", args: { desabilitado: true } },
    { name: "Desabilitado ligado", args: { ligado: true, desabilitado: true } },
    {
      name: "Dois tamanhos",
      render: () => (
        <div className="flex w-full max-w-sm flex-col gap-3">
          <Interruptor rotulo="Interruptor pequeno" tamanho="sm" />
          <Interruptor rotulo="Interruptor médio" tamanho="md" />
        </div>
      ),
    },
    {
      name: "Lista de configurações",
      render: () => (
        <div className="flex w-full max-w-sm flex-col gap-2">
          <Interruptor rotulo="Notificações de produto" />
          <Interruptor rotulo="Resumo semanal" ligado />
          <Interruptor rotulo="Novidades de parceiros" desabilitado />
        </div>
      ),
    },
    { name: "Controlado", render: () => <ExemploControlado /> },
  ],
});
