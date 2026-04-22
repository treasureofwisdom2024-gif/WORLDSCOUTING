import { Globe, Filter } from "lucide-react";
import { useVoiceAssist } from '../../hooks/useVoiceAssist';

const topCategories = [
  "All", "Inclusion", "Management", "Environment", "Skills", "Tech",
  "Health", "Leadership", "Innovation", "Culture", "Education",
  "Peace", "Media", "Safety", "Strategy", "Events"
];

const languages = [
  { code: "All", label: "الكل" },
  { code: "AR", label: "عربي" },
  { code: "EN", label: "English" },
  { code: "FR", label: "Français" },
  { code: "ES", label: "Español" },
];

interface Props {
  selectedCategory: string;
  selectedLanguage: string;
  onCategoryChange: (cat: string) => void;
  onLanguageChange: (lang: string) => void;
}

const LibraryFilters = ({ selectedCategory, selectedLanguage, onCategoryChange, onLanguageChange }: Props) => {
  const { hoverProps } = useVoiceAssist();

  return (
    <div className="sticky top-[72px] z-30 border-b border-gray-200 py-3 bg-white/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center gap-2 mb-3">
          <Globe size={14} className="text-[#D4AF37] shrink-0" />
          <div className="flex gap-1.5 overflow-x-auto">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => onLanguageChange(lang.code)}
                {...hoverProps(lang.label)}
                className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all font-cairo ${
                  selectedLanguage === lang.code
                    ? "bg-[#D4AF37] text-white"
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-[#622599] shrink-0" />
          <div className="flex gap-1.5 overflow-x-auto">
            {topCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                {...hoverProps(cat === "All" ? "الكل" : cat)}
                className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all font-cairo ${
                  selectedCategory === cat
                    ? "bg-[#622599] text-white"
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              >
                {cat === "All" ? "الكل" : cat}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LibraryFilters;
