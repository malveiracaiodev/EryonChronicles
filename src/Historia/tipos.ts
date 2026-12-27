export type BlocoCena =
  | { tipo: 'texto'; paragrafos: string[] }
  | { tipo: 'video'; src: string; poster?: string; legenda?: string }
  | { tipo: 'imagem'; src: string; alt: string; legenda?: string }

export interface Cena {
  id: string
  numero: number
  titulo: string
  resumo?: string
  capa?: string
  blocos: BlocoCena[]
}

export interface Capitulo {
  id: string
  numero: number
  titulo: string
  descricao?: string
  resumo?: string
  capa?: string
  cenas: Cena[]
}

export interface Personagem {
  id: string
  nome: string
  titulo: string
  descricao: string
  imagem?: string
  imagemAlt?: string
}

export interface Lugar {
  id: string
  nome: string
  titulo: string
  descricao: string
  imagem?: string
  imagemAlt?: string
}
