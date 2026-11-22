/**
 * Regras das experiências da landing: calendário, jogo, receita, quiz e selos.
 */
import { describe, expect, it } from "vitest";
import { PLANTAS, epocaTexto, mesNaFaixa, plantasDoMes, podePlantar } from "@/lib/calendario-plantio";
import { ETAPAS_SEMENTE_PRATO, EMBARALHADO, RECEITA_AMOSTRA, quantidadePara, recomendarHorta, tocarEtapa, PLANTAS_HORTA } from "@/lib/experiencias";
import { FUNCIONALIDADES, SELO } from "@/lib/plataforma";

const planta = (id: string) => PLANTAS.find((p) => p.id === id)!;

describe("calendário de plantio", () => {
  it("faixa que vira o ano (novembro a janeiro)", () => {
    expect(mesNaFaixa(12, [11, 1])).toBe(true);
    expect(mesNaFaixa(1, [11, 1])).toBe(true);
    expect(mesNaFaixa(6, [11, 1])).toBe(false);
    expect(mesNaFaixa(5, [3, 8])).toBe(true);
  });

  it("confere com o Catálogo Brasileiro de Hortaliças em casos conhecidos", () => {
    // Rúcula: "*" (não recomendável) no Norte
    expect([1, 6, 12].some((m) => podePlantar(planta("rucula"), "norte", m))).toBe(false);
    // Cenoura no Sul: inverno fev./ago. e verão nov./jan.; setembro e outubro ficam de fora
    expect(podePlantar(planta("cenoura"), "sul", 9)).toBe(false);
    expect(podePlantar(planta("cenoura"), "sul", 12)).toBe(true);
    // Cenoura no Sudeste: inverno mar./jul. + verão out./mar.; agosto e setembro ficam de fora
    expect(podePlantar(planta("cenoura"), "sudeste", 8)).toBe(false);
    expect(podePlantar(planta("cenoura"), "sudeste", 10)).toBe(true);
    // Ervilha só em abril e maio no Sul, Sudeste e Centro-Oeste
    expect(podePlantar(planta("ervilha"), "sudeste", 4)).toBe(true);
    expect(podePlantar(planta("ervilha"), "nordeste", 4)).toBe(false);
  });

  it("lista do mês vem das mais rápidas para as mais demoradas", () => {
    const lista = plantasDoMes("sudeste", 5);
    expect(lista.length).toBeGreaterThan(3);
    const dias = lista.map((p) => p.colheita[0]);
    expect(dias).toEqual([...dias].sort((a, b) => a - b));
    expect(lista[0]!.id).toBe("rabanete");
  });

  it("todas as plantas têm as 5 regiões e colheita válida", () => {
    for (const p of PLANTAS) {
      expect(Object.keys(p.epocas).sort()).toEqual(["centro-oeste", "nordeste", "norte", "sudeste", "sul"]);
      expect(p.colheita[0]).toBeLessThanOrEqual(p.colheita[1]);
    }
  });

  it("texto da época", () => {
    expect(epocaTexto([[1, 12]])).toBe("ano todo");
    expect(epocaTexto([])).toBe("não indicado");
    expect(epocaTexto([[3, 8]])).toBe("mar. a ago.");
  });
});

describe("jogo da semente ao prato", () => {
  it("embaralhado tem exatamente as mesmas etapas", () => {
    expect([...EMBARALHADO].sort()).toEqual(ETAPAS_SEMENTE_PRATO.map((e) => e.id).sort());
  });

  it("acertar na ordem termina o jogo; errar não tira nada e dá dica", () => {
    let acertos = 0;
    const errado = tocarEtapa("cozinhar", acertos);
    expect(errado).toMatchObject({ certo: false, proximo: 0, terminou: false });
    expect(errado.dica).toBeTruthy();
    for (const e of ETAPAS_SEMENTE_PRATO) {
      const r = tocarEtapa(e.id, acertos);
      expect(r.certo).toBe(true);
      acertos = r.proximo;
    }
    expect(acertos).toBe(ETAPAS_SEMENTE_PRATO.length);
    expect(tocarEtapa("semear", acertos).terminou).toBe(true);
  });
});

describe("receita interativa", () => {
  const ing = (nome: string) => RECEITA_AMOSTRA.ingredientes.find((i) => i.nome.startsWith(nome))!;

  it("ajusta as quantidades às porções", () => {
    expect(quantidadePara(ing("folhas"), 2)).toBe("6 folhas de alface");
    expect(quantidadePara(ing("folhas"), 4)).toBe("12 folhas de alface");
    expect(quantidadePara(ing("limão"), 2)).toBe("½ limão");
    expect(quantidadePara(ing("limão"), 6)).toBe("1 e ½ limões");
    expect(quantidadePara(ing("azeite"), 4)).toBe("2 colheres de sopa de azeite");
    expect(quantidadePara(ing("cenoura"), 4)).toBe("2 cenouras pequenas");
  });

  it("todo passo do adulto com faca ou ralador tem aviso de segurança", () => {
    for (const p of RECEITA_AMOSTRA.passos) {
      if (/cortar|ralar/i.test(p.texto)) {
        expect(p.quem).toBe("adulto");
        expect(p.seguranca).toBeTruthy();
      }
    }
    expect(RECEITA_AMOSTRA.semFogo).toBe(true);
  });
});

describe("quiz: que horta cabe na sua casa", () => {
  it("pouco sol sugere germinação dentro de casa", () => {
    const r = recomendarHorta({ espaco: "quintal", sol: "pouco", tempo: "muito" });
    expect(r.experimento).toBeTruthy();
  });
  it("janela sugere temperos; quintal com tempo sugere canteiro maior", () => {
    expect(recomendarHorta({ espaco: "janela", sol: "medio", tempo: "pouco" }).plantas).toEqual(["cebolinha", "salsa"]);
    expect(recomendarHorta({ espaco: "quintal", sol: "muito", tempo: "muito" }).plantas.length).toBe(4);
  });
  it("toda planta sugerida existe no calendário", () => {
    const ids = new Set(PLANTAS.map((p) => p.id));
    for (const espaco of ["janela", "varanda", "quintal"]) for (const sol of ["pouco", "medio", "muito"]) for (const tempo of ["pouco", "medio", "muito"]) {
      for (const p of recomendarHorta({ espaco, sol, tempo }).plantas) expect(ids.has(p)).toBe(true);
    }
    for (const p of PLANTAS_HORTA) expect(ids.has(p)).toBe(true);
  });
});

describe("funcionalidades e selos", () => {
  it("ids únicos e toda função para experimentar tem âncora na página", () => {
    expect(new Set(FUNCIONALIDADES.map((f) => f.id)).size).toBe(FUNCIONALIDADES.length);
    for (const f of FUNCIONALIDADES) if (f.situacao === "experimente") expect(f.ancora).toMatch(/^#[a-z-]+$/);
  });
  it("nenhum selo promete o que não existe (sem 'disponível' para o que está em preparação)", () => {
    expect(SELO["em-preparacao"]).toBe("Em preparação");
    expect(Object.values(SELO).join(" ")).not.toMatch(/em breve/i);
  });
});
