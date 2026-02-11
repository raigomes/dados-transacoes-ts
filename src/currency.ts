export function convertCashToNumber(value: string) {
  if (value === "-") {
    return 0;
  } else {
    return Number(value.replaceAll(".", "").replace(",", "."));
  }
}

export function convertNumberToCash(value: number) {
  const options: Intl.NumberFormatOptions = {
    style: "currency",
    currency: "BRL",
  };

  return `${value ? value.toLocaleString("pt-BR", options) : "R$ -"}`;
}
