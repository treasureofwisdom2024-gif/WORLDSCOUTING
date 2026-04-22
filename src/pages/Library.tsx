import React, { useState, useEffect, useDeferredValue, forwardRef } from 'react';
import { Search, Globe, BookOpen, X, Award, ShieldCheck, Maximize2 } from 'lucide-react';
import Papa from 'papaparse';
import { motion, AnimatePresence } from 'framer-motion';
import { VirtuosoGrid } from 'react-virtuoso';

const Library = () => {
  const [data, setData] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const deferredSearchTerm = useDeferredValue(searchTerm);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    fetch('/alfohod_data.csv').then(res => res.text()).then(text => {
      Papa.parse(text, { header: true, skipEmptyLines: true, complete: (res) => setData(res.data) });
    });
  }, []);

  const filtered = React.useMemo(() => {
    if (!deferredSearchTerm) return data;
    const lowerSearch = deferredSearchTerm.toLowerCase();
    return data.filter(item => item.Title?.toLowerCase().includes(lowerSearch));
  }, [data, deferredSearchTerm]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="bg-[#622599] text-white py-16 px-4 text-center relative overflow-hidden shadow-lg">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl font-black mb-4 flex justify-center items-center gap-3 drop-shadow-lg">
            <Award className="text-[#FFD700]" size={40} /> WORLD SCOUT ARCHIVE
          </h1>
          <p className="text-white/90 max-w-2xl mx-auto font-medium text-lg drop-shadow-md">أكبر مكتبة رقمية كشفية - أكثر من 2000 مورد تعليمي وتدريبي بين يديك</p>
        </motion.div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-10 mb-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white p-2 rounded-2xl shadow-2xl flex items-center gap-4 border-2 border-[#622599]/20 transition-all focus-within:border-[#622599]"
        >
          <div className="bg-[#622599]/10 p-3 rounded-xl">
            <Search className="text-[#622599]" />
          </div>
          <input 
            type="text" 
            placeholder="ابحث عن العناوين أو المواضيع الكشفية..." 
            className="w-full p-3 outline-none text-lg font-medium text-slate-800"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20">
        <motion.div variants={containerVariants} initial="hidden" animate="show" className="w-full">
          {filtered.length > 0 ? (
            <VirtuosoGrid
              useWindowScroll
              data={filtered}
              components={{
                List: forwardRef((props, ref) => (
                  <div {...props} ref={ref as any} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-6" />
                )),
                Item: ({ children, ...props }) => <div {...props} className="flex">{children}</div>
              }}
              itemContent={(index, item) => (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (index % 3) * 0.1 }}
                  className="w-full group border-2 border-slate-100 p-6 rounded-3xl hover:bg-[#622599] hover:text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(98,37,153,0.3)] hover:-translate-y-2 cursor-pointer flex flex-col"
                  onClick={() => setSelected(item.URL)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-slate-100 rounded-2xl group-hover:bg-[#FFD700] text-[#622599] group-hover:text-[#622599] transition-colors">
                      <BookOpen />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#622599] group-hover:text-[#FFD700] bg-[#622599]/10 group-hover:bg-white/10 px-3 py-1 rounded-lg">Scout Resource</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4 line-clamp-3 leading-snug flex-1" dir="auto">{item.Title}</h3>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 group-hover:border-white/20">
                    <div className="flex items-center gap-2 text-sm text-slate-500 group-hover:text-white/80 font-medium">
                      <ShieldCheck size={18} className="text-[#0054A6] group-hover:text-[#FFD700]" /> 
                      التحقق من المصدر: عالمي
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-50 group-hover:bg-white/20 flex items-center justify-center text-[#622599] group-hover:text-white">
                      <Maximize2 size={14} />
                    </div>
                  </div>
                </motion.div>
              )}
            />
          ) : (
             <div className="text-center py-20">
                <p className="text-xl text-slate-500 font-bold">لم يتم العثور على نتائج للبحث "{searchTerm}"</p>
             </div>
          )}
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full h-[90vh] max-w-6xl rounded-[2.5rem] overflow-hidden shadow-2xl relative flex flex-col"
            >
              <div className="flex items-center justify-between p-4 px-6 bg-[#622599] text-white">
                 <h3 className="font-bold flex items-center gap-2"><Globe size={18} className="text-[#FFD700]" /> معاينة المورد</h3>
                 <button onClick={() => setSelected(null)} className="p-2 bg-white/20 hover:bg-red-500 hover:text-white rounded-xl transition-all">
                   <X size={20} />
                 </button>
              </div>
              <iframe src={selected} className="w-full flex-1 border-none bg-slate-50"></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Library;