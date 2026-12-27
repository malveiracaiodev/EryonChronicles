import cap1 from './Capitulo1/Cap1'
import type { Capitulo, Cena } from './tipos'

export const capitulos: Capitulo[] = [cap1]

export function numeroFormatado(numero: number): string {
  return String(numero).padStart(2, '0')
}

export function rotaCapitulo(capitulo: Capitulo): string {
  return `#/capitulo/${numeroFormatado(capitulo.numero)}`
}

export function rotaCena(capitulo: Capitulo, cena: Cena): string {
  return `${rotaCapitulo(capitulo)}/cena/${numeroFormatado(cena.numero)}`
}

export function encontrarCapitulo(numero: number): Capitulo | undefined {
  return capitulos.find((capitulo) => capitulo.numero === numero)
}

export function encontrarCena(
  capitulo: Capitulo,
  numero: number,
): Cena | undefined {
  return capitulo.cenas.find((cena) => cena.numero === numero)
}

export interface CenaNaSequencia {
  capitulo: Capitulo
  cena: Cena
  rota: string
}

/** Todas as cenas da obra, em ordem de leitura, atravessando capítulos. */
export const sequenciaDeCenas: CenaNaSequencia[] = capitulos.flatMap(
  (capitulo) =>
    capitulo.cenas.map((cena) => ({
      capitulo,
      cena,
      rota: rotaCena(capitulo, cena),
    })),
)

export function vizinhasNaSequencia(rota: string): {
  anterior?: CenaNaSequencia
  proxima?: CenaNaSequencia
} {
  const indice = sequenciaDeCenas.findIndex((item) => item.rota === rota)
  if (indice === -1) return {}
  return {
    anterior: sequenciaDeCenas[indice - 1],
    proxima: sequenciaDeCenas[indice + 1],
  }
}
