import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, FileText, Download, Globe, X } from 'lucide-react'; // إضافة ShoppingCart
import Papa from 'papaparse';
// تعريف الـ Interface بشكل صحيح لمنع خطأ TS2352
interface LibraryResource {
  id: string;
  title: { ar: string; en: string };
  description: { ar: string; en: string };
  category: string;
  type: string;
  access: string;
  price: { EGP: number; USD: number; EUR: number };
  thumbnail: string;
  downloadUrl: string;
  isDigital: boolean; // الخاصية المطلوبة
  productionCost?: number;
}
const PDFLibrary = () => {
  const [resources, setResources] = useState<LibraryResource[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  // بيانات افتراضية مع إصلاح مشكلة isDigital
  const initialData: LibraryResource[] = [
    {
      id: "1",
      title: { ar: "دليل القائد الكشفي", en: "Scout Leader Guide" },
      description: { ar: "الدليل الشامل للتقاليد الكشفية", en: "Full guide for scout traditions" },
      category: "Manuals",
      type: "PDF",
      access: "free",
      price: { EGP: 0, USD: 0, EUR: 0 },
      thumbnail: "https://images.unsplash.com/photo-1533200145822-6ce24eb70a0b",
      downloadUrl: "#",
      isDigital: true // تم الإصلاح هنا
    }
  ];
  useEffect(() => {
    setResources(initialData);
  }, []);
  return (
    <div className="pt-24 min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10 bg-[#622599] p-8 rounded-[2rem] text-white shadow-xl">
          <h1 className="text-3xl font-bold flex items-center gap-3">
             <ShoppingCart className="w-8 h-8 text-[#FFD700]" /> مكتبة الموارد الرقمية
          </h1>
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" />
            <input 
              type="text" 
              className="w-full bg-white/10 border border-white/20 rounded-xl py-2 px-10 outline-none" 
              placeholder="بحث..." 
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {resources.map(res => (
            <div key={res.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
               <div className="aspect-video bg-slate-200 rounded-2xl mb-4 overflow-hidden">
                  <img src={res.thumbnail} alt={res.title.ar} className="w-full h-full object-cover" />
               </div>
               <h3 className="text-xl font-bold text-slate-800 mb-2">{res.title.ar}</h3>
               <button className="w-full bg-[#622599] text-white py-3 rounded-xl font-bold hover:bg-[#0054A6] transition-all flex items-center justify-center gap-2">
                 <Download size={20} /> تحميل الملف
               </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default PDFLibrary;