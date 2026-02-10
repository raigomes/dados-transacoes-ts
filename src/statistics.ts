import { convertNumberToCash } from "./currency";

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
