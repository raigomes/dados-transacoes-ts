export default function convertCashToNumber(value: string) {
  if (value === "-") {
    return 0;
  } else {
    return Number(value.replace(",", "."));
  }
}
