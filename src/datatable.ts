import { convertNumberToCash } from "./currency";

function addRow(item: TransacaoData) {
  return `<tr>
            <td>${item.nome}</td>
            <td>${item.email}</td>
            <td>${convertNumberToCash(item.moeda)}</td>
            <td>${item.pagamento}</td>
            <td>${item.status}</td>
          </tr>
          `;
}

export default function createDataTable(data: TransacaoData[]) {
  const table = document.querySelector("#transacoes tbody");

  if (table instanceof HTMLElement) {
    table.innerHTML = data.map((item) => addRow(item)).join("");
  }
}
