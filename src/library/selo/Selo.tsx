"use client";

import type { ReactNode } from "react";

const TONS = {
  neutro: "border-rule-strong bg-ink/5 text-ink",
  sucesso: "border-success/20 bg-success/10 text-success",
  aviso: "border-warning/20 bg-warning/10 text-warning",
  erro: "border-critical/20 bg-critical/10 text-critical",
  info: "border-accent/20 bg-accent/10 text-accent",
} as const;

const PONTOS = {
  neutro: "bg-muted",
  sucesso: "bg-success",
  aviso: "bg-warning",
  erro: "bg-critical",
  info: "bg-accent",
} as const;

const TAMANHOS = {
  sm: "gap-1 px-2 py-0.5 text-xs",
  md: "gap-1.5 px-2.5 py-1 text-sm",
} as const;

export type TipoDoSelo = keyof typeof TONS;
export type TamanhoDoSelo = keyof typeof TAMANHOS;

export type SeloProps = {
  /** Variação de status do selo. */
  tipo?: TipoDoSelo;
  /** Conteúdo do selo. O texto deve deixar o significado claro sem depender só da cor. */
  children: ReactNode;
  /** Mostra um ponto de status ao lado do texto. */
  ponto?: boolean;
  /** Tamanho do selo. */
  tamanho?: TamanhoDoSelo;
  /** Classes extras no selo. */
  className?: string;
};

/** Selo pequeno para status e contagens, com variações neutro, sucesso, aviso, erro e info. */
export function Selo({
  tipo = "neutro",
  children,
  ponto = false,
  tamanho = "md",
  className = "",
}: SeloProps) {
  return (
    <span
      className={`inline-flex w-fit max-w-full items-center rounded-full border font-medium whitespace-nowrap ${TONS[tipo]} ${TAMANHOS[tamanho]} ${className}`}
    >
      {ponto && (
        <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${PONTOS[tipo]}`} />
      )}
      <span className="min-w-0 break-words">{children}</span>
    </span>
  );
}
