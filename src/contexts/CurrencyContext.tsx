import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type CurrencyCode = "EGP" | "USD" | "EUR";

interface GeoData {
  currency: CurrencyCode;
  isInternational: boolean;
  country?: string;
}

interface CurrencyContextType {
  targetCurrency: CurrencyCode;
  setTargetCurrency: (code: CurrencyCode) => void;
  rates: { [key in CurrencyCode]: number };
  currencySymbol: string;
  geoData: GeoData;
  toggleCurrency: (code: CurrencyCode) => void;
  protectPrice: (prices: { EGP: number; USD: number; EUR: number; productionCost?: number }) => {
    finalPrice: number;
    finalCurrency: CurrencyCode;
    isProtected: boolean;
  };
  getShippingFee: () => { amount: number; currency: CurrencyCode };
  formatPrice: (amount: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | null>(null);

const FIXED_RATES: { [key in CurrencyCode]: number } = {
  EGP: 1,
  USD: 50,
  EUR: 55,
};

const SYMBOLS: { [key in CurrencyCode]: string } = {
  EGP: "ج.م",
  USD: "$",
  EUR: "€",
};

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [targetCurrency, setTargetCurrency] = useState<CurrencyCode>(
    (localStorage.getItem("fahoud_currency") as CurrencyCode) || "EGP"
  );

  const [geoData, setGeoData] = useState<GeoData>({
    currency: targetCurrency,
    isInternational: targetCurrency !== "EGP"
  });

  useEffect(() => {
    localStorage.setItem("fahoud_currency", targetCurrency);
    setGeoData(prev => ({
      ...prev,
      currency: targetCurrency,
      isInternational: targetCurrency !== "EGP"
    }));
  }, [targetCurrency]);

  const toggleCurrency = (code: CurrencyCode) => {
    setTargetCurrency(code);
  };

  const protectPrice = (prices: { EGP: number; USD: number; EUR: number; productionCost?: number }) => {
    let finalPrice = prices[targetCurrency] || (prices.EGP / FIXED_RATES[targetCurrency]);
    
    const productionCostInBase = prices.productionCost || (prices.EGP * 0.5);
    const currentPriceInBase = finalPrice * FIXED_RATES[targetCurrency];
    const isProtected = currentPriceInBase < productionCostInBase;

    if (isProtected) {
      finalPrice = Math.ceil(productionCostInBase / FIXED_RATES[targetCurrency]);
    }

    return { 
      finalPrice, 
      finalCurrency: targetCurrency,
      isProtected 
    };
  };

  const formatPrice = (amount: number) => {
    const symbol = SYMBOLS[targetCurrency];
    return targetCurrency === "EGP" ? `${amount.toFixed(2)} ${symbol}` : `${symbol}${amount.toFixed(2)}`;
  };

  const getShippingFee = () => {
    const feeInUSD = targetCurrency === "EGP" ? 0 : 25;
    return { 
      amount: targetCurrency === "EGP" ? 50 : feeInUSD, 
      currency: targetCurrency 
    };
  };

  return (
    <CurrencyContext.Provider value={{ 
      targetCurrency, 
      setTargetCurrency, 
      rates: FIXED_RATES,
      currencySymbol: SYMBOLS[targetCurrency],
      geoData,
      toggleCurrency,
      protectPrice,
      getShippingFee,
      formatPrice
    }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error("useCurrency must be used within CurrencyProvider");
  return context;
};
