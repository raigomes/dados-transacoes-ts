import { convertNumberToCash } from "./currency";

function count<T>(
  property: keyof TransacaoData,
  key: T,
  data: TransacaoData[],
) {
  const total = data.reduce((acc, item) => {
    return item[property] === key ? acc + 1 : acc;
  }, 0);

  return [key, total];
}

export function createCountPaymentType(data: TransacaoData[]) {
  const container = document.querySelector("#pagamento");
  const payments: TransacaoPagamento[] = ["Cartão de Crédito", "Boleto"];

  if (container) {
    payments.forEach((item) => {
      const [key, total] = count<TransacaoPagamento>("pagamento", item, data);
      container.innerHTML += `<p>${key}: ${total}</p>`;
    });
  }
}

export function createCountStatus(data: TransacaoData[]) {
  const container = document.querySelector("#status");
  const status: TransacaoStatus[] = [
    "Paga",
    "Recusada pela operadora de cartão",
    "Aguardando pagamento",
    "Estornada",
  ];

  if (container) {
    status.forEach((item) => {
      const [key, total] = count<TransacaoStatus>("status", item, data);
      container.innerHTML += `<p>${key}: ${total}</p>`;
    });
  }
}

export function createTotalEarnings(data: TransacaoData[]) {
  const container = document.querySelector("#total span");
  const total = data.reduce((acc, item) => acc + item.moeda, 0);

  if (container instanceof HTMLElement) {
    container.innerHTML = convertNumberToCash(total);
  }
}
