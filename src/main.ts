import { createDataTable } from "./datatable";
import fetchData from "./fetchData";
import normalize from "./normalize";
import { createTotalEarnings } from "./statistics";

async function handleData() {
  const data = await fetchData<ApiData[]>(
    "https://api.origamid.dev/json/transacoes.json",
  );

  if (data) {
    const normalizeData = data.map((item) => normalize(item));
    createDataTable(normalizeData);
    createTotalEarnings(normalizeData);
  }
}

handleData();
