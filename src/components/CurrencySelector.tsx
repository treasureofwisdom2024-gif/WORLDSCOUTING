import React from "react";
import { useCurrency, CurrencyCode } from '../contexts/CurrencyContext';
import { Checkbox } from '../components/ui/checkbox';
import { Globe, ShieldCheck } from "lucide-react";

const CurrencySelector = () => {
  const { selectedCurrencies, toggleCurrency, geoData } = useCurrency();

  const currencies: { code: CurrencyCode; label: string; symbol: string }[] = [
    { code: "EGP", label: "Egyptian Pound", symbol: "ج.م" },
    { code: "USD", label: "US Dollar", symbol: "$" },
    { code: "EUR", label: "Euro", symbol: "€" },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-xl border border-border/50 rounded-2xl p-4 shadow-xl mb-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-xl">
            <Globe className="text-primary" size={20} />
          </div>
          <div>
            <h4 className="font-black text-sm uppercase tracking-wider">Display Currencies</h4>
            <p className="text-[10px] text-muted-foreground font-medium">
              Detection: {geoData.countryCode} ({geoData.region} Region)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-6">
          {currencies.map((curr) => (
            <div key={curr.code} className="flex items-center space-x-3 group">
              <Checkbox 
                id={`curr-${curr.code}`}
                checked={selectedCurrencies.includes(curr.code)}
                onCheckedChange={() => toggleCurrency(curr.code)}
                className="w-5 h-5 rounded-md border-2 border-primary/20 data-[state=checked]:bg-primary"
              />
              <label 
                htmlFor={`curr-${curr.code}`}
                className="text-xs font-black cursor-pointer group-hover:text-primary transition-colors flex items-center gap-2"
              >
                <span className="opacity-40">{curr.symbol}</span>
                {curr.code}
              </label>
            </div>
          ))}
        </div>

        {geoData.isInternational && (
          <div className="flex items-center gap-2 bg-amber-50 border border-amber-100 px-4 py-2 rounded-xl">
            <ShieldCheck className="text-amber-600" size={16} />
            <span className="text-[10px] font-bold text-amber-800 uppercase tracking-tight">
              Value Protection Active
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default CurrencySelector;
