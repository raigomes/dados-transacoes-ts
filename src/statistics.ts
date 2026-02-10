import { convertNumberToCash } from "./currency";

function countPayment(key: TransacaoPagamento, data: TransacaoData[]) {
  const total = data.reduce((acc, item) => {
    return item.pagamento === key ? acc + 1 : acc;
  }, 0);

  return `<p>${key}: ${total}</p>`;
}

export function createCountPaymentType(data: TransacaoData[]) {
  const container = document.querySelector("#pagamento");

  if (container) {
    container.innerHTML += countPayment("Cartão de Crédito", data);
    container.innerHTML += countPayment("Boleto", data);
  }
}

export function createTotalEarnings(data: TransacaoData[]) {
  const totalSpan = document.querySelector("#total span");
  const total = data.reduce((acc, item) => {
    console.log(item.moeda);
    return acc + item.moeda;
  }, 0);

  if (totalSpan instanceof HTMLElement) {
    totalSpan.innerHTML = convertNumberToCash(total);
  }
}
