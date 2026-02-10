import { createDataTable } from "./datatable";
import fetchData from "./fetchData";
import normalize from "./normalize";

async function handleData() {
  const data = await fetchData<ApiData[]>(
    "https://api.origamid.dev/json/transacoes.json",
  );

  if (data) {
    const normalizeData = data.map((item) => normalize(item));
    createDataTable(normalizeData);
  }
}

handleData();
