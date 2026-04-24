
export type ScoutType = "land" | "sea" | "air" | "guides";

export interface ProgramStage {
  id: string;
  type: ScoutType;
  title: Record<string, string>;
  age: Record<string, string>;
  color: string;
  icon: string;
  description: Record<string, string>;
  videos: { title: Record<string, string>; url: string; thumbnail: string }[];
  books: { title: Record<string, string>; url: string; cover: string }[];
  curriculum: { title: Record<string, string>; items: Record<string, string>[] }[];
}

export const scoutTypes = [
  { id: "land", title: { ar: "فتيان الكشافة", en: "Land Scouts", es: "Scouts de Tierra" }, icon: "land" },
  { id: "sea", title: { ar: "الكشافة البحرية", en: "Sea Scouts", es: "Scouts Marinos" }, icon: "sea" },
  { id: "air", title: { ar: "الكشافة الجوية", en: "Air Scouts", es: "Scouts Aéreos" }, icon: "air" },
  { id: "guides", title: { ar: "المرشدات", en: "Girl Guides", es: "Guías" }, icon: "guides" }
];

export const programStages: ProgramStage[] = [
  // --- 1. LAND SCOUTS (فتيان الكشافة) ---
  {
    id: "land-cubs", type: "land", color: "bg-yellow-500", icon: "Heart",
    title: { ar: "الأشبال", en: "Cubs", es: "Cachorros" },
    age: { ar: "٧ - ١١ سنة", en: "7 - 11 years", es: "7 - 11 años" },
    description: { ar: "بداية الرحلة في مجتمع الغابة، التعلم من خلال اللعب والمغامرة.", en: "Start of the journey in the jungle community, learning through play.", es: "Inicio del viaje en la selva, aprendizaje a través del juego." },
    videos: [], books: [], curriculum: []
  },
  {
    id: "land-scouts", type: "land", color: "bg-green-500", icon: "Tent",
    title: { ar: "الكشافة", en: "Scouts", es: "Scouts" },
    age: { ar: "١١ - ١٤ سنة", en: "11 - 14 years", es: "11 - 14 años" },
    description: { ar: "حياة الخلا والاعتماد على النفس وتطوير المهارات القيادية.", en: "Outdoor life, self-reliance, and leadership development.", es: "Vida al aire libre, autosuficiencia y liderazgo." },
    videos: [], books: [], curriculum: []
  },
  {
    id: "land-ventures", type: "land", color: "bg-red-500", icon: "Map",
    title: { ar: "الكشافة المتقدم", en: "Ventures", es: "Ventures" },
    age: { ar: "١٤ - ١٧ سنة", en: "14 - 17 years", es: "14 - 17 años" },
    description: { ar: "مرحلة التحدي الكبرى والمشاريع المجتمعية والمغامرات المتقدمة.", en: "Stage of major challenges, community projects, and advanced adventures.", es: "Etapa de grandes desafíos, proyectos y aventuras." },
    videos: [], books: [], curriculum: []
  },
  {
    id: "land-rovers", type: "land", color: "bg-blue-600", icon: "Rocket",
    title: { ar: "الجوالة", en: "Rovers", es: "Rovers" },
    age: { ar: "١٨ - ٢٥ سنة", en: "18 - 25 years", es: "18 - 25 años" },
    description: { ar: "خدمة المجتمع والقيادة والتحضير للحياة المهنية والمواطنة.", en: "Community service, leadership, and professional preparation.", es: "Servicio comunitario, liderazgo y preparación profesional." },
    videos: [], books: [], curriculum: []
  },
  {
    id: "land-seniors", type: "land", color: "bg-slate-700", icon: "Users",
    title: { ar: "الرواد", en: "Seniors", es: "Seniors" },
    age: { ar: "فوق ٣٥ سنة", en: "35+ years", es: "35+ años" },
    description: { ar: "مرحلة الخبرة والاستشارة ودعم الحركة الكشفية بخبرات السنين.", en: "Stage of experience, consultation, and supporting the movement.", es: "Etapa de experiencia, consulta y apoyo al movimiento." },
    videos: [], books: [], curriculum: []
  },

  // --- 2. SEA SCOUTS (الكشافة البحرية) ---
  {
    id: "sea-cubs", type: "sea", color: "bg-blue-400", icon: "Heart",
    title: { ar: "الأشبال (البحري)", en: "Sea Cubs", es: "Cachorros Marinos" },
    age: { ar: "٧ - ١١ سنة", en: "7 - 11 years", es: "7 - 11 años" },
    description: { ar: "بداية التعرف على فنون البحر والماء من خلال أنشطة ممتعة.", en: "Introduction to nautical arts and water through fun activities.", es: "Introducción a las artes náuticas a través de juegos." },
    videos: [], books: [], curriculum: []
  },
  {
    id: "sea-scouts", type: "sea", color: "bg-blue-600", icon: "Anchor",
    title: { ar: "الكشافة البحرية", en: "Sea Scouts", es: "Scouts Marinos" },
    age: { ar: "١١ - ١٤ سنة", en: "11 - 14 years", es: "11 - 14 años" },
    description: { ar: "تعلم التجديف والملاحة والسباحة والتعامل مع القوارب.", en: "Learning rowing, navigation, swimming, and boating.", es: "Aprendizaje de remo, navegación, natación y botes." },
    videos: [], books: [], curriculum: []
  },
  {
    id: "sea-ventures", type: "sea", color: "bg-cyan-700", icon: "Wind",
    title: { ar: "المتقدم البحرية", en: "Advanced Sea Scouts", es: "Scouts Marinos Avanzados" },
    age: { ar: "١٤ - ١٧ سنة", en: "14 - 17 years", es: "14 - 17 años" },
    description: { ar: "الإبحار المتقدم، الإنقاذ المائي، وعلوم البحار العميقة.", en: "Advanced sailing, water rescue, and deep sea sciences.", es: "Vela avanzada, rescate acuático y ciencias del mar." },
    videos: [], books: [], curriculum: []
  },
  {
    id: "sea-rovers", type: "sea", color: "bg-sky-900", icon: "Ship",
    title: { ar: "الجوالة البحرية", en: "Sea Rovers", es: "Rovers Marinos" },
    age: { ar: "١٨ - ٢٥ سنة", en: "18 - 25 years", es: "18 - 25 años" },
    description: { ar: "القيادة البحرية والمشاريع البيئية الساحلية الكبرى.", en: "Maritime leadership and major coastal environmental projects.", es: "Liderazgo marítimo y grandes proyectos ambientales costeros." },
    videos: [], books: [], curriculum: []
  },
  {
    id: "sea-seniors", type: "sea", color: "bg-slate-800", icon: "Users",
    title: { ar: "الرواد (البحرية)", en: "Sea Seniors", es: "Seniors Marinos" },
    age: { ar: "فوق ٣٥ سنة", en: "35+ years", es: "35+ años" },
    description: { ar: "نقل الخبرات البحرية للأجيال القادمة ودعم الأنشطة المائية.", en: "Passing nautical expertise to next generations.", es: "Pasando experiencia náutica a las nuevas generaciones." },
    videos: [], books: [], curriculum: []
  },

  // --- 3. AIR SCOUTS (الكشافة الجوية) ---
  {
    id: "air-cubs", type: "air", color: "bg-sky-400", icon: "Heart",
    title: { ar: "الأشبال (الجوي)", en: "Air Cubs", es: "Cachorros Aéreos" },
    age: { ar: "٧ - ١١ سنة", en: "7 - 11 years", es: "7 - 11 años" },
    description: { ar: "مرحلة التعرف على الجو والفضاء وصناعة النماذج البسيطة.", en: "Learning about air, space, and simple modeling.", es: "Aprendizaje sobre el aire, espacio y modelismo." },
    videos: [], books: [], curriculum: []
  },
  {
    id: "air-scouts", type: "air", color: "bg-sky-600", icon: "Plane",
    title: { ar: "الكشافة الجوية", en: "Air Scouts", es: "Scouts Aéreos" },
    age: { ar: "١١ - ١٤ سنة", en: "11 - 14 years", es: "11 - 14 años" },
    description: { ar: "دراسة علوم الطيران، الميكانيكا، والرصد الجوي.", en: "Studying aviation science, mechanics, and weather.", es: "Estudio de aviación, mecánica y clima." },
    videos: [], books: [], curriculum: []
  },
  {
    id: "air-ventures", type: "air", color: "bg-indigo-700", icon: "Wind",
    title: { ar: "المتقدم الجوية", en: "Advanced Air Scouts", es: "Scouts Aéreos Avanzados" },
    age: { ar: "١٤ - ١٧ سنة", en: "14 - 17 years", es: "14 - 17 años" },
    description: { ar: "نماذج طائرات متقدمة، التحكم عن بعد، وأساسيات الطيران.", en: "Advanced RC modeling and flight basics.", es: "Modelismo RC avanzado y básicos de vuelo." },
    videos: [], books: [], curriculum: []
  },
  {
    id: "air-rovers", type: "air", color: "bg-violet-900", icon: "Rocket",
    title: { ar: "الجوالة الجوية", en: "Air Rovers", es: "Rovers Aéreos" },
    age: { ar: "١٨ - ٢٥ سنة", en: "18 - 25 years", es: "18 - 25 años" },
    description: { ar: "الابتكار الجوي ومشاريع التكنولوجيا والقيادة الجوية.", en: "Air innovation and technology projects.", es: "Innovación aérea y proyectos tecnológicos." },
    videos: [], books: [], curriculum: []
  },
  {
    id: "air-seniors", type: "air", color: "bg-slate-800", icon: "Users",
    title: { ar: "الرواد (الجوية)", en: "Air Seniors", es: "Seniors Aéreos" },
    age: { ar: "فوق ٣٥ سنة", en: "35+ years", es: "35+ años" },
    description: { ar: "دعم الأنشطة الجوية بخبرات الطيران السابقة.", en: "Supporting air activities with aviation expertise.", es: "Apoyo a actividades aéreas con experiencia." },
    videos: [], books: [], curriculum: []
  },

  // --- 4. GIRL GUIDES (المرشدات) ---
  {
    id: "guides-braeim", type: "guides", color: "bg-orange-400", icon: "Sprout",
    title: { ar: "البراعم", en: "Buds", es: "Brotes" },
    age: { ar: "٤ - ٧ سنوات", en: "4 - 7 years", es: "4 - 7 años" },
    description: { ar: "المرحلة التمهيدية للفتيات، التركيز على الملاحظة واللعب.", en: "Introductory stage for girls, focus on observation and play.", es: "Etapa introductoria para niñas, juego y observación." },
    videos: [], books: [], curriculum: []
  },
  {
    id: "guides-flowers", type: "guides", color: "bg-pink-500", icon: "Flower2",
    title: { ar: "الزهرات", en: "Flowers", es: "Flores" },
    age: { ar: "٧ - ١١ سنة", en: "7 - 11 years", es: "7 - 11 años" },
    description: { ar: "تنمية مهارات الفتيات من خلال الأنشطة الإبداعية واللعب.", en: "Developing girls' skills through creative play.", es: "Desarrollo de habilidades a través del juego creativo." },
    videos: [], books: [], curriculum: []
  },
  {
    id: "guides-scouts", type: "guides", color: "bg-rose-600", icon: "Users",
    title: { ar: "المرشدات", en: "Guides", es: "Guías" },
    age: { ar: "١١ - ١٤ سنة", en: "11 - 14 years", es: "11 - 14 años" },
    description: { ar: "الاعتماد على النفس، الأعمال اليدوية، والخدمة العامة.", en: "Self-reliance, handcrafts, and public service.", es: "Autosuficiencia, manualidades y servicio público." },
    videos: [], books: [], curriculum: []
  },
  {
    id: "guides-advanced", type: "guides", color: "bg-purple-600", icon: "Star",
    title: { ar: "المرشدات المتقدمة", en: "Advanced Guides", es: "Guías Avanzadas" },
    age: { ar: "١٤ - ١٧ سنة", en: "14 - 17 years", es: "14 - 17 años" },
    description: { ar: "القيادة، المشاريع التنموية، والتخطيط للمستقبل.", en: "Leadership, development projects, and future planning.", es: "Liderazgo, proyectos de desarrollo y planeación." },
    videos: [], books: [], curriculum: []
  },
  {
    id: "guides-rovers", type: "guides", color: "bg-fuchsia-800", icon: "Heart",
    title: { ar: "الجوالات", en: "Rover Guides", es: "Guías Rovers" },
    age: { ar: "١٨ - ٢٥ سنة", en: "18 - 25 years", es: "18 - 25 años" },
    description: { ar: "خدمة المجتمع والريادة النسائية والمواطنة الفاعلة.", en: "Community service, female leadership, and active citizenship.", es: "Servicio comunitario y liderazgo femenino." },
    videos: [], books: [], curriculum: []
  },
  {
    id: "guides-seniors", type: "guides", color: "bg-slate-800", icon: "Users",
    title: { ar: "الرواد (المرشدات)", en: "Guide Seniors", es: "Seniors Guías" },
    age: { ar: "فوق ٣٥ سنة", en: "35+ years", es: "35+ años" },
    description: { ar: "نقل خبرات القيادة والإرشاد للأجيال الجديدة.", en: "Passing leadership expertise to new generations.", es: "Pasando experiencia de liderazgo a nuevas generaciones." },
    videos: [], books: [], curriculum: []
  }
];
