export enum CurrencyType {
  MAJOR = "MAJOR", MINOR = "MINOR", EXOTIC = "EXOTIC"
}

export interface CurrencyPair {
  baseCurrency: string;
  quoteCurrency: string;
  description: string;
  currencyType: CurrencyType;
}