export const RATES = {
  EUR: 1,
  USD: 1.08,
  GBP: 0.85,
  EGP: 52.0 // Egyptian Pound (LE)
};

export type Currencies = 'EUR' | 'USD' | 'GBP' | 'EGP';

export function convertPrice(eurPrice: number, toCurrency: Currencies): number {
  const rate = RATES[toCurrency] || 1;
  return Math.round(eurPrice * rate);
}

export function formatPrice(eurPrice: number, currency: Currencies): string {
  const converted = convertPrice(eurPrice, currency);
  switch (currency) {
    case 'USD':
      return `$${converted}`;
    case 'GBP':
      return `£${converted}`;
    case 'EGP':
      return `${converted.toLocaleString()} EGP`;
    case 'EUR':
    default:
      return `€${converted}`;
  }
}
