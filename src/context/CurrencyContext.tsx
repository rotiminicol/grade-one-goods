import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type Currency = {
  code: string;
  name: string;
  rateFromEUR: number;
  locale: string;
};

export const currencies: Currency[] = [
  { code: "EUR", name: "Euro", rateFromEUR: 1, locale: "en-IE" },
  { code: "USD", name: "US Dollar", rateFromEUR: 1.08, locale: "en-US" },
  { code: "GBP", name: "British Pound", rateFromEUR: 0.85, locale: "en-GB" },
  { code: "NGN", name: "Nigerian Naira", rateFromEUR: 1650, locale: "en-NG" },
  { code: "CAD", name: "Canadian Dollar", rateFromEUR: 1.48, locale: "en-CA" },
  { code: "AUD", name: "Australian Dollar", rateFromEUR: 1.65, locale: "en-AU" },
  { code: "GHS", name: "Ghanaian Cedi", rateFromEUR: 15.7, locale: "en-GH" },
  { code: "KES", name: "Kenyan Shilling", rateFromEUR: 139, locale: "en-KE" },
  { code: "ZAR", name: "South African Rand", rateFromEUR: 19.7, locale: "en-ZA" },
  { code: "AED", name: "UAE Dirham", rateFromEUR: 3.97, locale: "en-AE" },
  { code: "JPY", name: "Japanese Yen", rateFromEUR: 164, locale: "ja-JP" },
  { code: "CNY", name: "Chinese Yuan", rateFromEUR: 7.82, locale: "zh-CN" },
  { code: "INR", name: "Indian Rupee", rateFromEUR: 91, locale: "en-IN" },
];

type CurrencyContextValue = {
  currency: Currency;
  currencyCode: string;
  setCurrencyCode: (code: string) => void;
  convertFromEUR: (amount: number) => number;
  formatPrice: (amountEUR: number) => string;
};

const STORAGE_KEY = "grade-one-goods-currency";
const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [currencyCode, setCurrencyCodeState] = useState(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return currencies.some((item) => item.code === saved) ? saved! : "EUR";
  });
  const currency = currencies.find((item) => item.code === currencyCode) ?? currencies[0];

  const setCurrencyCode = (code: string) => {
    if (!currencies.some((item) => item.code === code)) return;
    window.localStorage.setItem(STORAGE_KEY, code);
    setCurrencyCodeState(code);
  };

  const value = useMemo<CurrencyContextValue>(() => ({
    currency,
    currencyCode,
    setCurrencyCode,
    convertFromEUR: (amount) => amount * currency.rateFromEUR,
    formatPrice: (amountEUR) => new Intl.NumberFormat(currency.locale, {
      style: "currency",
      currency: currency.code,
      maximumFractionDigits: currency.code === "JPY" ? 0 : 2,
    }).format(amountEUR * currency.rateFromEUR),
  }), [currency, currencyCode]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error("useCurrency must be used within CurrencyProvider");
  return context;
};
