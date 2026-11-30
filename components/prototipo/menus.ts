/** Menus dos apps de adultos nos protótipos (rótulos curtos, que cabem no menu de ícones do celular). */
import type { ItemMenu } from "@/components/prototipo/ShellApp";

export const MENU_PAIS: ItemMenu[] = [
  { rotulo: "Início", href: "/prototipo/pais", emoji: "🏡" },
  { rotulo: "Semana", href: "/prototipo/pais/atividades", emoji: "🗓️" },
  { rotulo: "Crianças", href: "/prototipo/pais/criancas", emoji: "🧒" },
  { rotulo: "Assinatura", href: "/prototipo/pais/assinatura", emoji: "💳" },
];

export const MENU_ESCOLA: ItemMenu[] = [
  { rotulo: "Painel", href: "/prototipo/escola", emoji: "📊" },
  { rotulo: "Turmas", href: "/prototipo/escola/turmas", emoji: "🧺" },
  { rotulo: "Equipe", href: "/prototipo/escola/equipe", emoji: "👥" },
  { rotulo: "Licença", href: "/prototipo/escola/licenca", emoji: "📄" },
];

export const MENU_PROFESSOR: ItemMenu[] = [
  { rotulo: "Turmas", href: "/prototipo/professor", emoji: "🧺" },
  { rotulo: "Plano de aula", href: "/prototipo/professor/plano", emoji: "📝" },
  { rotulo: "Projetor", href: "/prototipo/professor/projetor", emoji: "📽️" },
];

export const MENU_BACKOFFICE: ItemMenu[] = [
  { rotulo: "Painel", href: "/prototipo/backoffice", emoji: "📊" },
  { rotulo: "Catálogo", href: "/prototipo/backoffice/catalogo", emoji: "🗂️" },
  { rotulo: "Editor", href: "/prototipo/backoffice/editor", emoji: "✏️" },
  { rotulo: "Registro", href: "/prototipo/backoffice/registro", emoji: "🧾" },
];
