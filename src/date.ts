import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";

export default function convertStringToDate(
  dateString: string,
  format: string,
) {
  dayjs.extend(customParseFormat);

  const dayjsObject = dayjs(dateString, format);
  const dateObject = dayjsObject.toDate();

  return dateObject;
}
