import fetchData from "./fetchData";
import normalize from "./normalize";

async function handleData() {
  const data = await fetchData<ApiData[]>(
    "https://api.origamid.dev/json/transacoes.json",
  );

  if (data) {
    data.map((item) => console.log(normalize(item)));
  }
}

handleData();
