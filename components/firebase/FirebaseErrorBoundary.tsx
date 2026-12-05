"use client";

import React from "react";

interface State {
  hasError: boolean;
  message: string;
}

export class FirebaseErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error: Error): State {
    let readable = "Ocorreu um erro ao sincronizar com o Firebase.";
    try {
      const parsed = JSON.parse(error.message) as { operationType?: string; path?: string; error?: string };
      if (parsed.error?.toLowerCase().includes("quota")) {
        readable = "Limite diário gratuito do banco atingido. A cota reinicia amanhã.";
      } else if (parsed.operationType && parsed.path) {
        readable = `Permissão ou validação recusada (${parsed.operationType} em ${parsed.path}).`;
      }
    } catch {
      if (error.message) readable = error.message;
    }
    return { hasError: true, message: readable };
  }

  componentDidCatch(error: Error) {
    console.error("FirebaseErrorBoundary capturou erro:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert" className="mx-auto my-12 max-w-xl rounded-[var(--radius-bolha)] bg-white p-6 text-center shadow-md ring-1 ring-terra/20">
          <h2 className="font-[family-name:var(--font-titulo)] text-2xl font-semibold text-folha-escura">
            Ops, algo deu errado na sincronização
          </h2>
          <p className="mt-3 text-sm text-tinta-suave">{this.state.message}</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, message: "" })}
            className="mt-5 inline-flex min-h-11 items-center rounded-full bg-terra px-6 font-bold text-white hover:bg-terra-escura"
          >
            Tentar novamente
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
