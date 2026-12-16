import { currencies, useCurrency } from "@/context/CurrencyContext";

const CurrencySelector = ({ className = "" }: { className?: string }) => {
  const { currencyCode, setCurrencyCode } = useCurrency();
  return (
    <label className={`inline-flex items-center ${className}`}>
      <span className="sr-only">Display currency</span>
      <select
        aria-label="Display currency"
        value={currencyCode}
        onChange={(event) => setCurrencyCode(event.target.value)}
        className="h-9 cursor-pointer border-0 bg-transparent px-1 text-xs font-normal text-nav-foreground outline-none focus-visible:ring-1 focus-visible:ring-foreground"
      >
        {currencies.map((currency) => <option key={currency.code} value={currency.code}>{currency.code}</option>)}
      </select>
    </label>
  );
};

export default CurrencySelector;
