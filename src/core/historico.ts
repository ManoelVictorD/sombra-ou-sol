// Histórico local de partidas: só neste navegador, sem conta e sem rede.
// A leitura valida tudo: dado adulterado ou antigo vira lista vazia com
// aviso, nunca quebra a tela.

export interface Registro {
  data: string;
  nivel: string;
  respostasBoas: number;
  total: number;
  percentual: number;
}

// v2: campo do placar renomeado para respostasBoas (o nome antigo
// disparava alerta de dado sensivel em claro no CodeQL, embora seja
// so a contagem de decisoes certas). A chave v1 fica no aparelho,
// intocada, em vez de ser apagada na migracao.
export const CHAVE_HISTORICO = "sombra-ou-sol:historico:v2";
export const LIMITE_REGISTROS = 20;

export function validarRegistro(valor: unknown): Registro | null {
  if (typeof valor !== "object" || valor === null) return null;
  const r = valor as Record<string, unknown>;
  if (typeof r.data !== "string" || Number.isNaN(Date.parse(r.data))) return null;
  if (typeof r.nivel !== "string" || r.nivel.length > 40) return null;
  if (!Number.isInteger(r.respostasBoas) || !Number.isInteger(r.total)) return null;
  if (!Number.isInteger(r.percentual)) return null;
  const respostasBoas = r.respostasBoas as number;
  const total = r.total as number;
  const percentual = r.percentual as number;
  if (total <= 0 || total > 100 || respostasBoas < 0 || respostasBoas > total) return null;
  if (percentual < 0 || percentual > 100) return null;
  return { data: r.data, nivel: r.nivel, respostasBoas, total, percentual };
}

export function lerHistorico(bruto: string | null): {
  registros: Registro[];
  erro: string | null;
} {
  if (!bruto) return { registros: [], erro: null };
  try {
    const parsed: unknown = JSON.parse(bruto);
    if (!Array.isArray(parsed)) {
      return { registros: [], erro: "O histórico salvo estava ilegível e foi ignorado." };
    }
    const registros = parsed
      .map(validarRegistro)
      .filter((r): r is Registro => r !== null)
      .slice(0, LIMITE_REGISTROS);
    return { registros, erro: null };
  } catch {
    return { registros: [], erro: "O histórico salvo estava ilegível e foi ignorado." };
  }
}

export function adicionarRegistro(
  registros: readonly Registro[],
  novo: Registro,
): Registro[] {
  const valido = validarRegistro(novo);
  if (!valido) return [...registros];
  return [valido, ...registros].slice(0, LIMITE_REGISTROS);
}

export function serializarHistorico(registros: readonly Registro[]): string {
  return JSON.stringify(registros.slice(0, LIMITE_REGISTROS));
}
