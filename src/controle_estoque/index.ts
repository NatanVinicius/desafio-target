import estoqueData from "./estoque.json";
import { MovimentacaoEstoque } from "./movimento";

type Produto = {
  codigoProduto: number;
  descricaoProduto: string;
  estoque: number;
};

class SistemaEstoque {
  private produtos: Produto[];
  private movimentos: MovimentacaoEstoque[] = [];

  constructor(produtos: Produto[]) {
    this.produtos = produtos;
  }

  realizarMovimentacao(
    codigo: number,
    quantidade: number,
    tipo: "entrada" | "saida",
    descricao: string
  ) {
    const produto = this.produtos.find((p) => p.codigoProduto === codigo);

    if (!produto) {
      throw new Error("Produto não encontrado!");
    }

    if (tipo === "saida" && produto.estoque < quantidade) {
      throw new Error("Estoque insuficiente para realizar a saída!");
    }

    const movimento = new MovimentacaoEstoque(
      codigo,
      quantidade,
      tipo,
      descricao
    );

    this.movimentos.push(movimento);

    if (tipo === "entrada") {
      produto.estoque += quantidade;
    } else {
      produto.estoque -= quantidade;
    }

    console.log(`Movimento registrado (ID: ${movimento.id})`);
    console.log(`Movimento tipo: ${movimento.tipo}`);
    console.log(`Produto: ${produto.descricaoProduto}`);
    console.log(`Estoque final: ${produto.estoque}`);
    console.log("----------------------------------");
  }
}

const sistema = new SistemaEstoque(estoqueData.estoque);

sistema.realizarMovimentacao(101, 20, "entrada", "Reposição de estoque");
sistema.realizarMovimentacao(102, 5, "saida", "Venda para cliente");
sistema.realizarMovimentacao(103, 50, "entrada", "Compra do fornecedor");
