import { convertStringToDate } from "./date";
import { convertCashToNumber } from "./currency";

declare global {
  type TransacaoPagamento = "Cartão de Crédito" | "Boleto";
  type TransacaoStatus =
    | "Paga"
    | "Estornada"
    | "Aguardando pagamento"
    | "Recusada pela operadora de cartão";

  interface ApiData {
    Status: TransacaoStatus;
    ID: number;
    Data: string;
    Nome: string;
    "Forma de Pagamento": TransacaoPagamento;
    Email: string;
    "Valor (R$)": string;
    "Cliente Novo": number;
  }

  interface TransacaoData {
    status: TransacaoStatus;
    id: number;
    data: Date;
    nome: string;
    pagamento: TransacaoPagamento;
    email: string;
    moeda: number;
    cliente_novo: boolean;
  }
}

export default function normalize(obj: ApiData): TransacaoData {
  return {
    nome: obj["Nome"],
    email: obj["Email"],
    moeda: convertCashToNumber(obj["Valor (R$)"]),
    pagamento: obj["Forma de Pagamento"],
    status: obj["Status"],
    id: obj["ID"],
    data: convertStringToDate(obj["Data"], "DD-MM-YYYY HH:mm"),
    cliente_novo: Boolean(obj["Cliente Novo"]),
  };
}
