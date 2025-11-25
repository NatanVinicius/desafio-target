function calcularDiasAtraso(dataVencimento: string): number {
  const hoje = new Date();
  const vencimento = new Date(dataVencimento);

  const diffMs = hoje.getTime() - vencimento.getTime();

  const diffDias = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  return diffDias > 0 ? diffDias : 0;
}

function calcularJuros(valor: number, dataVencimento: string): number {
  const diasAtraso = calcularDiasAtraso(dataVencimento);

  const taxaDiaria = 0.025; // 2,5% ao dia
  const juros = valor * (taxaDiaria * diasAtraso);

  console.log("Valor original:", valor);
  console.log("Data de vencimento:", dataVencimento);
  console.log("Dias em atraso:", diasAtraso);
  console.log("Juros calculado:", juros.toFixed(2));
  console.log("-----------------------");

  return juros;
}

// Exemplos de teste:
calcularJuros(1000, "2025-01-10");
calcularJuros(530, "2024-12-01");
