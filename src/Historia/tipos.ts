
export interface Cena {
  id: string;
  titulo: string;
  narrativa: string[];
  video?: {
    src: string;
    legenda?: string;
  };
}

export interface Capitulo {
  id: string;
  titulo: string;
  descricao?: string;
  cenas: Cena[];
}
