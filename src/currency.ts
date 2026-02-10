export function convertCashToNumber(value: string) {
  if (value === "-") {
    return 0;
  } else {
    return Number(value.replace(".", "").replace(",", "."));
  }
}

export function convertNumberToCash(value: number) {
  const options = {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  };

  return `R$ ${value ? new Intl.NumberFormat("de-DE", options).format(value) : "-"}`;
}
