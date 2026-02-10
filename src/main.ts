import fetchData from "./fetchData";
import normalize from "./normalize";
import createDataTable from "./datatable";
import {
  createCountPaymentType,
  createCountStatus,
  createTotalEarnings,
} from "./statistics";

async function handleData() {
  const data = await fetchData<ApiData[]>(
    "https://api.origamid.dev/json/transacoes.json",
  );

  if (data) {
    const normalizeData = data.map((item) => normalize(item));
    createDataTable(normalizeData);
    createTotalEarnings(normalizeData);
    createCountPaymentType(normalizeData);
    createCountStatus(normalizeData);
  }
}

handleData();
