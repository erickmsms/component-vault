"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";

const TAMANHOS = {
  sm: {
    caixa: "h-5 w-9",
    controle: "size-3.5",
    deslocamento: "translate-x-4",
    folga: "left-0.5",
  },
  md: {
    caixa: "h-6 w-11",
    controle: "size-4",
    deslocamento: "translate-x-5",
    folga: "left-1",
  },
} as const;

export type TamanhoDoInterruptor = keyof typeof TAMANHOS;

export type InterruptorProps = {
  /** Estado ligado. Use com `aoMudar` para um componente controlado. */
  ligado?: boolean;
  /** Chamado quando o interruptor muda de estado. */
  aoMudar?: (ligado: boolean) => void;
  /** Estado inicial quando não é controlado por `ligado`. */
  ligadoPadrao?: boolean;
  /** Rótulo visível ao lado do interruptor. */
  rotulo?: ReactNode;
  /** Desativa o interruptor e impede a mudança de estado. */
  desabilitado?: boolean;
  /** Tamanho do interruptor. */
  tamanho?: TamanhoDoInterruptor;
  /** Classes extras no rótulo do componente. */
  className?: string;
};

/** Interruptor liga/desliga com rótulo, estado desabilitado e dois tamanhos. */
export function Interruptor({
  ligado: ligadoControlado,
  aoMudar,
  ligadoPadrao = false,
  rotulo,
  desabilitado = false,
  tamanho = "md",
  className = "",
}: InterruptorProps) {
  const [interno, setInterno] = useState(ligadoPadrao);
  const ligado = ligadoControlado ?? interno;
  const medidas = TAMANHOS[tamanho];

  function alternar() {
    if (desabilitado) return;
    const proximo = !ligado;
    if (ligadoControlado === undefined) setInterno(proximo);
    aoMudar?.(proximo);
  }

  function aoPressionar(evento: KeyboardEvent<HTMLButtonElement>) {
    if (desabilitado) return;
    if (evento.key === "Enter" || evento.key === " ") {
      evento.preventDefault();
      alternar();
    }
  }

  return (
    <label
      className={`flex min-h-10 w-fit max-w-full items-center gap-3 text-sm text-ink ${
        desabilitado ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } ${className}`}
    >
      <button
        type="button"
        role="switch"
        aria-checked={ligado}
        aria-disabled={desabilitado || undefined}
        disabled={desabilitado}
        onClick={alternar}
        onKeyDown={aoPressionar}
        className={`relative inline-flex shrink-0 items-center rounded-full border transition-colors outline-accent focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed ${medidas.caixa} ${
          ligado
            ? "border-transparent bg-accent"
            : "border-rule-strong bg-track"
        }`}
      >
        <span
          aria-hidden="true"
          className={`absolute ${medidas.folga} ${medidas.controle} rounded-full bg-page shadow-sm transition-transform ${
            ligado ? medidas.deslocamento : "translate-x-0"
          }`}
        />
      </button>
      {rotulo !== undefined && <span className="min-w-0 break-words">{rotulo}</span>}
    </label>
  );
}
