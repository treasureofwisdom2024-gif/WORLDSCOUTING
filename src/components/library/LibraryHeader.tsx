import { BookOpen, Search } from "lucide-react";
import { Input } from '../../components/ui/input';
import { useVoiceAssist } from '../../hooks/useVoiceAssist';

interface Props {
  totalCount: number;
  search: string;
  onSearchChange: (val: string) => void;
}

const LibraryHeader = ({ totalCount, search, onSearchChange }: Props) => {
  const { hoverProps } = useVoiceAssist();

  return (
    <div className="relative pt-24 pb-16 overflow-hidden bg-gradient-to-br from-[#622599] via-[#4a1b75] to-[#622599]">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, #D4AF37 0%, transparent 50%), radial-gradient(circle at 70% 50%, #fff 0%, transparent 50%)" }} />
      <div className="max-w-7xl mx-auto px-6 md:px-8 text-center relative z-10">
        <div className="flex items-center justify-center gap-3 mb-4" {...hoverProps("مكتبة الفهود الكشفية")}>
          <BookOpen size={36} className="text-[#D4AF37]" />
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight font-cairo">
            ALFOHOD<span className="text-[#D4AF37]">.SCOUT</span>
          </h1>
        </div>
        <p className="text-white/70 text-lg max-w-xl mx-auto mb-8 font-cairo" {...hoverProps(`مكتبة الموارد الكشفية العالمية — أكثر من ${totalCount.toLocaleString()} مصدر`)}>
          مكتبة الموارد الكشفية العالمية — أكثر من {totalCount.toLocaleString()} مصدر
        </p>

        <div className="max-w-2xl mx-auto relative">
          <div className="relative rounded-2xl border border-[#D4AF37]/40 p-1.5 bg-white/10 backdrop-blur-xl">
            <Search size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-[#D4AF37]/60" />
            <Input
              type="text"
              placeholder="ابحث في المكتبة الكشفية..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pr-12 h-12 bg-transparent border-none text-white placeholder:text-white/40 text-base focus-visible:ring-0 focus-visible:ring-offset-0 font-cairo"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LibraryHeader;
