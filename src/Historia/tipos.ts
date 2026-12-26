export type BlocoHistoria =
  | {
      tipo: 'narracao'
      texto: string
    }
  | {
      tipo: 'dialogo'
      personagem: string
      texto: string
    }
  | {
      tipo: 'pensamento'
      personagem: string
      texto: string
    }
  | {
      tipo: 'imagem'
      src: string
      descricao: string
    }
  | {
      tipo: 'video'
      src: string
      legenda?: string
    }

export interface Cena {
  id: string
  titulo: string
  blocos: BlocoHistoria[]
}

export interface Capitulo {
  id: string
  numero: number
  titulo: string
  descricao: string
  capa?: string
  cenas: Cena[]
}
