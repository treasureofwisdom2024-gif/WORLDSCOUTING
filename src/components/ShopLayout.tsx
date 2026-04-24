import React from 'react';
import { useTranslation } from 'react-i18next';
import { useCurrency } from '../contexts/CurrencyContext';
const ShopLayout = ({ children }: { children: React.ReactNode }) => {
  const { t } = useTranslation();
  const { targetCurrency, setTargetCurrency, formatPrice } = useCurrency();
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white border-b sticky top-0 z-40 px-4 py-3">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-900">{t('nav.shop')}</h1>
          <div className="flex items-center gap-4">
            {/* Currency Selector UI */}
            <select 
              value={targetCurrency} 
              onChange={(e) => setTargetCurrency(e.target.value as any)}
              className="bg-blue-50 border-none rounded-lg px-3 py-1 text-sm font-medium text-blue-700 outline-none"
            >
              <option value="EGP">EGP (ج.م)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
            </select>
          </div>
        </div>
      </div>
      <main className="max-w-7xl mx-auto px-4 pt-8">
        {children}
      </main>
    </div>
  );
};
export default ShopLayout;