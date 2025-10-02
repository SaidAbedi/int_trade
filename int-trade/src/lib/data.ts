export type Company = { id: string; name: string; country: string };
export type Trade = {
  id: string;
  seller: string;
  buyer: string;
  product: string;
  price: number;
  currency: string;
};

export async function getCompanies(): Promise<Company[]> {
  return [
    { id: "c1", name: "Acme Exporters", country: "US" },
    { id: "c2", name: "Globex Import", country: "DE" },
  ];
}

export async function getTrades(): Promise<Trade[]> {
  return [
    {
      id: "t1",
      seller: "Acme Exporters",
      buyer: "Globex Import",
      product: "Steel",
      price: 120000,
      currency: "USD",
    },
    {
      id: "t2",
      seller: "Globex Import",
      buyer: "Acme Exporters",
      product: "Machinery",
      price: 98000,
      currency: "EUR",
    },
  ];
}
