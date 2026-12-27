
export type BlocoCena =
  | {
      tipo: "video";
      src: string;
      legenda?: string;
    }
  | {
      tipo: "narracao";
      texto: string;
    }
  | {
      tipo: "dialogo";
      personagem: string;
      texto: string;
    };

export interface Cena {
  id: string;
  titulo: string;
  blocos: BlocoCena[];
}

export interface Capitulo {
  id: string;
  titulo: string;
  descricao?: string;
  cenas: Cena[];
}
