import fetchData from "./fetchData";
import normalize from "./normalize";
import createDataTable from "./datatable";
import {
  createCountPaymentType,
  createCountStatus,
  createTotalEarnings,
} from "./statistics";
import { dayWithMoreSales } from "./date";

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
    dayWithMoreSales(normalizeData);
  }
}

handleData();
