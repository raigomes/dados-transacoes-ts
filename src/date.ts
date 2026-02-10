import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";

interface CountDays {
  [key: string]: number;
}

export function convertStringToDate(dateString: string, format: string) {
  dayjs.extend(customParseFormat);

  const dayjsObject = dayjs(dateString, format);
  const dateObject = dayjsObject.toDate();

  return dateObject;
}

export function dayWithMoreSales(data: TransacaoData[]) {
  const container = document.querySelector("#dia span");
  const days: CountDays = {};

  data.forEach((item) => {
    const options: Intl.DateTimeFormatOptions = { weekday: "long" };
    const dayOfWeek = item.data.toLocaleString("pt-BR", options).split("-")[0];

    if (dayOfWeek in days) {
      days[dayOfWeek] = days[dayOfWeek] + 1;
    } else {
      days[dayOfWeek] = 1;
    }
  });

  const dayWithMoreSales = Object.keys(days).reduce((maior, key) => {
    if (!maior) return key;

    return days[key] > days[maior] ? key : maior;
  }, "");

  if (container instanceof HTMLElement) {
    container.innerHTML = dayWithMoreSales;
  }
}
