export function convertCashToNumber(value: string) {
  if (value === "-") {
    return 0;
  } else {
    return Number(value.replace(",", "."));
  }
}

export function convertNumberToCash(value: number) {
  return `R$ ${value ? value.toFixed(2).replace(".", ",") : "-"}`;
}
