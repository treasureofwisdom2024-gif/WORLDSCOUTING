
export interface ScoutGroup {
  id: string;
  name: Record<string, string>;
  description: Record<string, string>;
  image: string;
  videos: { title: Record<string, string>; url: string; thumbnail?: string }[];
  events: { title: Record<string, string>; date: string; location?: Record<string, string> }[];
  color: string;
}

export const scoutGroups: ScoutGroup[] = [
  {
    id: 'al-fahoud',
    name: { ar: 'مجموعة الفهود الكشفية', en: 'Al-Fahoud Scouting Group', es: 'Grupo Scout Al-Fahoud' },
    color: 'from-orange-500 to-red-600',
    image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=1200&q=80',
    description: { 
      ar: 'مجموعة رائدة في دمج ذوي الهمم، تركز على تنمية المهارات القيادية في بيئة شاملة.',
      en: 'A leading group in disability inclusion, focusing on leadership development in an inclusive environment.',
      es: 'Grupo líder en inclusión de discapacidad, enfocado en el desarrollo de liderazgo.'
    },
    videos: [
      { 
        title: { ar: 'قصة نجاح الفهود', en: 'Fahoud Success Story' }, 
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        thumbnail: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80'
      }
    ],
    events: [
      { 
        title: { ar: 'معسكر دمج الفهود', en: 'Fahoud Inclusion Camp' }, 
        date: '2024-07-15',
        location: { ar: 'القاهرة، مصر', en: 'Cairo, Egypt', es: 'Cairo, Egipto' }
      }
    ]
  },
  {
    id: 'al-salam',
    name: { ar: 'مجموعة السلام الكشفية', en: 'Al-Salam Scouting Group', es: 'Grupo Scout Al-Salam' },
    color: 'from-blue-500 to-cyan-600',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200&q=80',
    description: { 
      ar: 'نشر ثقافة السلام والتعايش، مع برامج مخصصة لدمج الصم وضعاف السمع.',
      en: 'Spreading the culture of peace and coexistence, with programs dedicated to integrating the deaf.',
      es: 'Difundiendo la cultura de paz y coexistencia, con programas para sordos.'
    },
    videos: [
      { 
        title: { ar: 'السلام لغة الجميع', en: 'Peace is Everyone Language' }, 
        url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        thumbnail: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80'
      }
    ],
    events: [
      { 
        title: { ar: 'ملتقى إشارة السلام', en: 'Peace Sign Forum' }, 
        date: '2024-08-20',
        location: { ar: 'الإسكندرية، مصر', en: 'Alexandria, Egypt', es: 'Alejandría, Egipto' }
      }
    ]
  }
];
