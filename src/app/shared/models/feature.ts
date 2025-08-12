export interface Feature {
  id: number;
  nomeFeature: string;
  status: number;
  dataRegistro: string;
  nomeUsuarioRegistro: string;
  dataInicioFeature: string;
  dataFimFeature: string;
  descricaoFeature: string;
  contexto: Contexto;
}

export interface Produto {
  id: number;
  nomeProduto: string;
  responsavelProduto: number[];
}

export interface Contexto {
  id: number;
  produto: Produto;
  nomeContexto: string;
}
