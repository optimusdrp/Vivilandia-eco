/**
 * Q12 · Prazos da Resolução CD/ANPD nº 15/2024 calculados por lib/operacao/prazos-incidente.ts.
 * Os casos usam datas com feriado e fim de semana no meio, que é onde a conta costuma errar.
 */
import { describe, expect, it } from "vitest";
import {
  avisoPublicoAte,
  ehDiaUtil,
  feriadosNacionais,
  formatarData,
  pascoa,
  prazoComplementacao,
  prazosDoIncidente,
  somarDiasUteis,
  somarMeses,
} from "@/lib/operacao/prazos-incidente";

describe("calendário", () => {
  it("calcula a Páscoa de anos conhecidos", () => {
    expect(pascoa(2026)).toBe("2026-04-05");
    expect(pascoa(2027)).toBe("2027-03-28");
    expect(pascoa(2028)).toBe("2028-04-16");
  });

  it("inclui feriados fixos, o 20 de novembro e a Sexta-feira Santa", () => {
    const f = feriadosNacionais(2026);
    expect(f).toContain("2026-11-20"); // Consciência Negra (Lei 14.759/2023)
    expect(f).toContain("2026-04-03"); // Sexta-feira Santa
    expect(f).toContain("2026-12-25");
    expect(f).not.toContain("2026-02-17"); // Carnaval conta como dia útil (lado seguro)
  });

  it("separa dias úteis de fins de semana e feriados", () => {
    expect(ehDiaUtil("2026-11-23")).toBe(true); // segunda
    expect(ehDiaUtil("2026-11-21")).toBe(false); // sábado
    expect(ehDiaUtil("2026-11-20")).toBe(false); // feriado
  });

  it("recusa datas inválidas ou inexistentes", () => {
    expect(() => prazosDoIncidente("23/11/2026")).toThrow(/AAAA-MM-DD/);
    expect(() => prazosDoIncidente("2026-02-30")).toThrow(/inexistente/);
    expect(() => somarDiasUteis("2026-11-23", 0)).toThrow();
  });
});

describe("prazos do incidente", () => {
  it("segunda-feira comum: 3 dias úteis caem na quinta", () => {
    const p = prazosDoIncidente("2026-11-23");
    expect(p.comunicarAnpd).toBe("2026-11-26");
    expect(p.comunicarResponsaveis).toBe("2026-11-26");
    expect(p.declararAvisoAosResponsaveis).toBe("2026-12-01");
    expect(p.guardarRegistroAte).toBe("2031-11-23");
  });

  it("o dia da ciência não conta e o feriado de 20/11 + fim de semana empurram o prazo", () => {
    expect(prazosDoIncidente("2026-11-19").comunicarAnpd).toBe("2026-11-25");
  });

  it("Natal e Ano-Novo no meio", () => {
    expect(somarDiasUteis("2026-12-23", 3)).toBe("2026-12-29");
    expect(somarDiasUteis("2026-12-30", 2)).toBe("2027-01-04");
  });

  it("Sexta-feira Santa no meio", () => {
    expect(prazosDoIncidente("2026-04-01").comunicarAnpd).toBe("2026-04-07");
  });

  it("complementação em 20 dias úteis e aviso público por 3 meses", () => {
    expect(prazoComplementacao("2026-11-26")).toBe("2026-12-24");
    expect(avisoPublicoAte("2026-11-26")).toBe("2027-02-26");
    expect(somarMeses("2026-11-30", 3)).toBe("2027-02-28"); // fevereiro não tem dia 30
  });

  it("formata para leitura", () => {
    expect(formatarData("2026-11-26")).toBe("26/11/2026 (quinta)");
  });
});
