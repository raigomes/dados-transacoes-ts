import { convertNumberToCash } from "./currency";

let status = typeof TransacaoStatus;

function count<T>(
  property: keyof TransacaoData,
  key: T,
  data: TransacaoData[],
) {
  const total = data.reduce((acc, item) => {
    return item[property] === key ? acc + 1 : acc;
  }, 0);

  return `<p>${key}: ${total}</p>`;
}

export function createCountPaymentType(data: TransacaoData[]) {
  const container = document.querySelector("#pagamento");
  const payments: TransacaoPagamento[] = ["Boleto", "Cartão de Crédito"];

  if (container) {
    payments.forEach((item) => {
      container.innerHTML += count<TransacaoPagamento>("pagamento", item, data);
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
      container.innerHTML += count<TransacaoStatus>("status", item, data);
    });
  }
}

export function createTotalEarnings(data: TransacaoData[]) {
  const container = document.querySelector("#total span");
  const total = data.reduce((acc, item) => {
    console.log(item.moeda);
    return acc + item.moeda;
  }, 0);

  if (container instanceof HTMLElement) {
    container.innerHTML = convertNumberToCash(total);
  }
}
