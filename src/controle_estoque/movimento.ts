export class MovimentacaoEstoque {
  static ultimoId = 1;

  id: number;
  codigoProduto: number;
  quantidade: number;
  tipo: "entrada" | "saida";
  descricao: string;

  constructor(
    codigoProduto: number,
    quantidade: number,
    tipo: "entrada" | "saida",
    descricao: string
  ) {
    this.id = MovimentacaoEstoque.ultimoId++;
    this.codigoProduto = codigoProduto;
    this.quantidade = quantidade;
    this.tipo = tipo;
    this.descricao = descricao;
  }
}
