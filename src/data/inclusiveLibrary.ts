// ─────────────────────────────────────────────────────────────────────────────
// Inclusive Library Data — Al-Fahoud Scouts Hub
// Each section maps to a sign-language video in /videos/
// ─────────────────────────────────────────────────────────────────────────────

export type AgeGroup = "cubs" | "scouts" | "rovers" | "leadership";
export type ResourceType = "pdf" | "video" | "interactive";
export type AccessLevel = "free" | "premium";

export interface InclusiveResource {
  id: string;
  title:       { ar: string; en: string };
  description: { ar: string; en: string };
  ageGroup:    AgeGroup;
  type:        ResourceType;
  access:      AccessLevel;
  tags:        string[];
  downloadUrl: string;
  videoUrl:    string;
  thumbnail:   string; // unsplash URL
  signVideo:   string; // /videos/... for avatar trigger
  pageCount?:  number;
  duration?:   string; // for video resources
}

// ── TAG REGISTRY ──────────────────────────────────────────────────────────────
export const ALL_TAGS = [
  "#Camping", "#Knots", "#Leadership", "#FirstAid",
  "#Navigation", "#Environment", "#Teamwork", "#History",
  "#Arts", "#Water", "#Sea", "#Air", "#Safety", "#Skills",
  "#Community", "#GlobalCitizen", "#Faith", "#Physical",
];

// ── AGE GROUP META ─────────────────────────────────────────────────────────────
export const AGE_GROUPS: Record<AgeGroup, {
  label: { ar: string; en: string };
  emoji: string;
  gradient: string;
  accent: string;
  signVideo: string;
}> = {
  cubs: {
    label: { ar: "الأشبال / الأطفال", en: "Children / Cubs" },
    emoji: "🐯",
    gradient: "from-amber-500 via-orange-500 to-yellow-600",
    accent: "#f59e0b",
    signVideo: "/videos/scouts.mp4",
  },
  scouts: {
    label: { ar: "الكشافة / الشباب", en: "Youth / Boy Scouts" },
    emoji: "🏕️",
    gradient: "from-emerald-600 via-teal-600 to-green-700",
    accent: "#059669",
    signVideo: "/videos/training.mp4",
  },
  rovers: {
    label: { ar: "الجوالة / المتقدمون", en: "Advanced / Rovers" },
    emoji: "⚡",
    gradient: "from-indigo-600 via-blue-600 to-violet-700",
    accent: "#4f46e5",
    signVideo: "/videos/library.mp4",
  },
  leadership: {
    label: { ar: "التدريب القيادي", en: "Leadership Training" },
    emoji: "👑",
    gradient: "from-rose-600 via-pink-600 to-red-700",
    accent: "#e11d48",
    signVideo: "/videos/default.mp4",
  },
};

// ── RESOURCE DATA ──────────────────────────────────────────────────────────────
export const INCLUSIVE_RESOURCES: InclusiveResource[] = [
  // ── CUBS ──────────────────────────────────────────────────────────────────
  {
    id: "cub-01",
    title:       { ar: "دليل الشبل الصغير",           en: "Little Cub Handbook" },
    description: { ar: "مرشد شامل للأنشطة الأساسية والأغاني الكشفية للأطفال من ٦ إلى ١١ سنة.", en: "A complete guide to basic activities and scout songs for children aged 6–11." },
    ageGroup: "cubs", type: "pdf", access: "free",
    tags: ["#Camping", "#Arts", "#Teamwork"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/scouts.mp4", pageCount: 48,
  },
  {
    id: "cub-02",
    title:       { ar: "ألعاب وأنشطة الأشبال",        en: "Cubs Games & Activities" },
    description: { ar: "مجموعة من الألعاب التعليمية والمغامرات الصغيرة المناسبة لمرحلة الأشبال.", en: "A collection of educational games and mini-adventures suitable for the cub stage." },
    ageGroup: "cubs", type: "pdf", access: "free",
    tags: ["#Physical", "#Teamwork", "#Arts"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/scouts.mp4", pageCount: 32,
  },
  {
    id: "cub-03",
    title:       { ar: "قصص الطبيعة للأشبال",        en: "Nature Stories for Cubs" },
    description: { ar: "حكايات مصورة تُعلم الأطفال احترام الطبيعة والبيئة من خلال القصص الممتعة.", en: "Illustrated tales teaching children to respect nature and the environment through fun stories." },
    ageGroup: "cubs", type: "video", access: "free",
    tags: ["#Environment", "#Arts"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/scouts.mp4", duration: "12m",
  },
  {
    id: "cub-04",
    title:       { ar: "أغاني وتراتيل الكشافة",      en: "Scout Songs & Chants" },
    description: { ar: "تجميعة من أجمل الأغاني الكشفية المصرية والعالمية مع ألحانها وكلماتها.", en: "A collection of the finest Egyptian and international scout songs with lyrics and melodies." },
    ageGroup: "cubs", type: "interactive", access: "free",
    tags: ["#Arts", "#Community", "#Faith"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/scouts.mp4", pageCount: 24,
  },
  {
    id: "cub-05",
    title:       { ar: "مهاراتي الأولى",             en: "My First Skills" },
    description: { ar: "تدريب الأشبال على مهارات عملية بسيطة: ربط العقد، قراءة البوصلة، والإسعافات الأولية.", en: "Training cubs in simple practical skills: basic knots, compass reading, and first aid." },
    ageGroup: "cubs", type: "pdf", access: "premium",
    tags: ["#Knots", "#FirstAid", "#Navigation"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1626428091554-56e5b6f37f1f?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/scouts.mp4", pageCount: 60,
  },
  {
    id: "cub-06",
    title:       { ar: "رحلتي مع الفريق",           en: "My Team Journey" },
    description: { ar: "دليل تفاعلي للأنشطة الجماعية يُنمي روح الفريق والانتماء منذ الصغر.", en: "An interactive guide for group activities that develops team spirit and belonging from an early age." },
    ageGroup: "cubs", type: "interactive", access: "free",
    tags: ["#Teamwork", "#Community"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/scouts.mp4", pageCount: 36,
  },

  // ── SCOUTS ────────────────────────────────────────────────────────────────
  {
    id: "scout-01",
    title:       { ar: "دليل الكشاف البري",           en: "Land Scout Manual" },
    description: { ar: "المرجع الأساسي للكشافة البرية: العقد، الخرائط، والتخييم في مختلف التضاريس.", en: "Core reference for land scouting: knots, maps, and camping across different terrains." },
    ageGroup: "scouts", type: "pdf", access: "free",
    tags: ["#Camping", "#Knots", "#Navigation"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/training.mp4", pageCount: 128,
  },
  {
    id: "scout-02",
    title:       { ar: "الإسعافات الأولية الميدانية", en: "Field First Aid" },
    description: { ar: "الإسعافات الأولية في الميدان: التشبيك، الضمادات، ونقل المصاب بالطريقة الآمنة.", en: "First aid in the field: bandaging, splinting, and safe casualty evacuation techniques." },
    ageGroup: "scouts", type: "pdf", access: "free",
    tags: ["#FirstAid", "#Safety", "#Skills"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/training.mp4", pageCount: 80,
  },
  {
    id: "scout-03",
    title:       { ar: "التنقل والتوجيه الميداني",   en: "Wilderness Navigation" },
    description: { ar: "شرح احترافي لقراءة الخرائط الطبوغرافية واستخدام البوصلة والنجوم في التوجيه.", en: "Professional instruction in reading topographic maps and using compass and stars for navigation." },
    ageGroup: "scouts", type: "video", access: "premium",
    tags: ["#Navigation", "#Skills", "#Camping"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/training.mp4", duration: "28m",
  },
  {
    id: "scout-04",
    title:       { ar: "العقد الكشفية المتقدمة",     en: "Advanced Scout Knots" },
    description: { ar: "٤٠ عقدة كشفية بالصور التوضيحية خطوة بخطوة مع استخداماتها الميدانية.", en: "40 scout knots with step-by-step illustrations and their field applications." },
    ageGroup: "scouts", type: "pdf", access: "free",
    tags: ["#Knots", "#Skills", "#Safety"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1527525443983-6e60c75fff46?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/training.mp4", pageCount: 72,
  },
  {
    id: "scout-05",
    title:       { ar: "البيئة والاستدامة",          en: "Environment & Sustainability" },
    description: { ar: "دليل الكشاف البيئي: التخييم الصديق للبيئة وتقليل الأثر الكربوني في الرحلات.", en: "The eco-scout guide: environmentally friendly camping and reducing the carbon footprint during trips." },
    ageGroup: "scouts", type: "pdf", access: "free",
    tags: ["#Environment", "#GlobalCitizen", "#Camping"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/training.mp4", pageCount: 56,
  },
  {
    id: "scout-06",
    title:       { ar: "الكشافة البحرية الأساسية",  en: "Basic Maritime Scouting" },
    description: { ar: "مقدمة في الكشافة البحرية: ركوب الزوارق، عقد البحر، واللوائح السلامة على الماء.", en: "An introduction to maritime scouting: boat handling, sea knots, and water safety regulations." },
    ageGroup: "scouts", type: "video", access: "free",
    tags: ["#Sea", "#Water", "#Safety"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/training.mp4", duration: "35m",
  },

  // ── ROVERS ────────────────────────────────────────────────────────────────
  {
    id: "rover-01",
    title:       { ar: "البقاء في الطبيعة",          en: "Wilderness Survival" },
    description: { ar: "تقنيات البقاء المتقدمة: إشعال النار، بناء الملاجئ، إيجاد الماء والغذاء في البرية.", en: "Advanced survival techniques: fire-making, shelter building, finding water and food in the wild." },
    ageGroup: "rovers", type: "pdf", access: "premium",
    tags: ["#Camping", "#Safety", "#Skills"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/library.mp4", pageCount: 160,
  },
  {
    id: "rover-02",
    title:       { ar: "الكشافة الجوية المتقدمة",   en: "Advanced Air Scouting" },
    description: { ar: "دورة شاملة في الكشافة الجوية: مبادئ الطيران، قراءة الخرائط الجوية، وسلامة الطيران.", en: "A comprehensive course in air scouting: flight principles, aeronautical chart reading, and aviation safety." },
    ageGroup: "rovers", type: "pdf", access: "premium",
    tags: ["#Air", "#Navigation", "#Skills"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/library.mp4", pageCount: 112,
  },
  {
    id: "rover-03",
    title:       { ar: "خدمة المجتمع والتطوع",      en: "Community Service & Volunteering" },
    description: { ar: "منهج متكامل لتنظيم مشاريع التطوع وحملات المجتمع وقياس الأثر الاجتماعي.", en: "A comprehensive curriculum for organizing volunteer projects, community campaigns, and measuring social impact." },
    ageGroup: "rovers", type: "pdf", access: "free",
    tags: ["#Community", "#GlobalCitizen", "#Leadership"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/library.mp4", pageCount: 88,
  },
  {
    id: "rover-04",
    title:       { ar: "تقنيات التخطيط الاستراتيجي", en: "Strategic Planning Techniques" },
    description: { ar: "أدوات التخطيط الاستراتيجي والإدارة بالأهداف لقادة المجموعات الكشفية.", en: "Strategic planning tools and management by objectives for scout group leaders." },
    ageGroup: "rovers", type: "interactive", access: "premium",
    tags: ["#Leadership", "#Teamwork", "#Skills"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/library.mp4", pageCount: 96,
  },
  {
    id: "rover-05",
    title:       { ar: "الكشافة البحرية المتقدمة",  en: "Advanced Maritime Scouting" },
    description: { ar: "تدريبات بحرية متقدمة: الإبحار الشراعي، الغوص الاستكشافي، وإنقاذ الغرقى.", en: "Advanced maritime training: sailing, exploratory diving, and water rescue operations." },
    ageGroup: "rovers", type: "video", access: "premium",
    tags: ["#Sea", "#Water", "#Safety"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/library.mp4", duration: "55m",
  },
  {
    id: "rover-06",
    title:       { ar: "الصحة البدنية والذهنية",    en: "Physical & Mental Wellness" },
    description: { ar: "برنامج متكامل للياقة البدنية والصحة النفسية للجوالة، يشمل اليوغا والتأمل والتمارين.", en: "A comprehensive physical fitness and mental health program for rovers, including yoga, meditation, and exercise." },
    ageGroup: "rovers", type: "pdf", access: "free",
    tags: ["#Physical", "#Faith", "#Skills"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/library.mp4", pageCount: 64,
  },

  // ── LEADERSHIP ─────────────────────────────────────────────────────────────
  {
    id: "lead-01",
    title:       { ar: "دورة قادة الكشافة",          en: "Scout Leaders Course" },
    description: { ar: "المنهج الرسمي المعتمد لتدريب قادة الكشافة وفق معايير منظمة الكشافة العالمية WOSM.", en: "The official WOSM-approved curriculum for training scout leaders according to world scouting standards." },
    ageGroup: "leadership", type: "pdf", access: "premium",
    tags: ["#Leadership", "#Teamwork", "#GlobalCitizen"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/default.mp4", pageCount: 200,
  },
  {
    id: "lead-02",
    title:       { ar: "الإدارة المالية للمجموعة",  en: "Group Financial Management" },
    description: { ar: "التخطيط المالي، الميزانيات، وإدارة الموارد للمجموعات الكشفية بشكل مستدام.", en: "Financial planning, budgeting, and resource management for scout groups sustainably." },
    ageGroup: "leadership", type: "pdf", access: "premium",
    tags: ["#Leadership", "#Skills"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/default.mp4", pageCount: 72,
  },
  {
    id: "lead-03",
    title:       { ar: "التدريب على الاتصال والإعلام", en: "Communication & Media Training" },
    description: { ar: "مهارات التواصل الفعّال، إدارة وسائل التواصل الاجتماعي، والإعلام الكشفي المحترف.", en: "Effective communication skills, social media management, and professional scout media." },
    ageGroup: "leadership", type: "video", access: "free",
    tags: ["#Leadership", "#Community", "#GlobalCitizen"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/default.mp4", duration: "40m",
  },
  {
    id: "lead-04",
    title:       { ar: "برنامج التدريب التخصصي",    en: "Specialised Training Programme" },
    description: { ar: "تدريبات متخصصة على المهارات القيادية الـ١٢ الأساسية وفق منهج تيمبل ووترهاوس.", en: "Specialised training on 12 core leadership competencies per the Temple-Waterhouse framework." },
    ageGroup: "leadership", type: "interactive", access: "premium",
    tags: ["#Leadership", "#Teamwork", "#Skills"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/default.mp4", pageCount: 144,
  },
  {
    id: "lead-05",
    title:       { ar: "الشراكات والتعاون الدولي",  en: "Partnerships & International Cooperation" },
    description: { ar: "بناء جسور التواصل مع المنظمات الكشفية العالمية وتبادل البرامج والخبرات.", en: "Building bridges with global scout organizations and exchanging programs and expertise." },
    ageGroup: "leadership", type: "pdf", access: "free",
    tags: ["#GlobalCitizen", "#Community", "#Leadership"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1525921429624-479b6a26d84d?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/default.mp4", pageCount: 52,
  },
  {
    id: "lead-06",
    title:       { ar: "الدمج والتعليم الشامل",     en: "Inclusion & Adaptive Education" },
    description: { ar: "منهج متخصص لتدريب قادة الكشافة على دمج ذوي الهمم والاحتياجات الخاصة بفاعلية.", en: "A specialised curriculum to train scout leaders in effectively including people with disabilities and special needs." },
    ageGroup: "leadership", type: "pdf", access: "free",
    tags: ["#Community", "#Faith", "#Leadership"],
    downloadUrl: "#", videoUrl: "#",
    thumbnail: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&q=80&w=600",
    signVideo: "/videos/default.mp4", pageCount: 96,
  },
];
