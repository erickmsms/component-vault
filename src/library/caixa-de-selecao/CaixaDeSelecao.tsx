"use client";

import { useId, useRef, useState, type ChangeEvent, type ReactNode } from "react";

export type CaixaDeSelecaoProps = {
  /** Rótulo visível junto da caixa de seleção. */
  rotulo?: ReactNode;
  /** Estado marcado. Use com `aoMudar` para um componente controlado. */
  marcado?: boolean;
  /** Estado indeterminado (meio marcado), com `aria-checked="mixed"`. */
  indeterminado?: boolean;
  /** Chamado quando a caixa é marcada ou desmarcada. */
  aoMudar?: (marcado: boolean) => void;
  /** Estado inicial quando não é controlado por `marcado`. */
  marcadoPadrao?: boolean;
  /** Desativa a caixa e impede mudança de estado. */
  desativado?: boolean;
  /** Nome do campo para envio em formulários. */
  nome?: string;
  /** Valor enviado quando a caixa está marcada. */
  valor?: string;
  /** Classes extras no rótulo do componente. */
  className?: string;
};

function IconeCheque() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="pointer-events-none absolute inset-0 m-auto hidden size-3.5 text-page peer-checked:block"
      fill="none"
      stroke="currentColor"
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

function IconeMisto() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="pointer-events-none absolute inset-0 m-auto hidden size-3.5 text-page peer-indeterminate:block"
      fill="none"
      stroke="currentColor"
      strokeWidth={3.5}
      strokeLinecap="round"
    >
      <path d="M6 12h12" />
    </svg>
  );
}

/** Caixa de seleção com rótulo, estados marcado, desmarcado e indeterminado, além da versão desativada. */
export function CaixaDeSelecao({
  rotulo,
  marcado: marcadoControlado,
  indeterminado = false,
  aoMudar,
  marcadoPadrao = false,
  desativado = false,
  nome,
  valor,
  className = "",
}: CaixaDeSelecaoProps) {
  const id = useId();
  const [interno, setInterno] = useState(marcadoPadrao);
  const inputRef = useRef<HTMLInputElement>(null);
  const marcado = marcadoControlado ?? interno;

  function aoTrocar(evento: ChangeEvent<HTMLInputElement>) {
    const proximo = evento.target.checked;
    if (marcadoControlado === undefined) setInterno(proximo);
    aoMudar?.(proximo);
  }

  const marcadoVisual = indeterminado ? false : marcado;
  const ariaChecked = indeterminado ? "mixed" : marcado;

  function atualizarIndeterminado(input: HTMLInputElement | null) {
    inputRef.current = input;
    if (input) input.indeterminate = indeterminado;
  }

  return (
    <label
      className={`flex min-h-10 w-fit max-w-full items-center gap-3 text-sm text-ink ${
        desativado ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } ${className}`}
    >
      <span className="relative flex shrink-0">
        <input
          ref={atualizarIndeterminado}
          id={id}
          type="checkbox"
          name={nome}
          value={valor}
          checked={marcadoVisual}
          disabled={desativado}
          onChange={aoTrocar}
          aria-checked={ariaChecked}
          className="peer size-5 cursor-pointer appearance-none rounded-[max(var(--radius-sm),calc(var(--radius-xl)_-_var(--spacing)*7))] border border-rule-strong bg-page outline-accent checked:border-accent checked:bg-accent indeterminate:border-accent indeterminate:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed"
        />
        <IconeCheque />
        <IconeMisto />
      </span>
      {rotulo !== undefined && <span className="min-w-0 break-words">{rotulo}</span>}
    </label>
  );
}
