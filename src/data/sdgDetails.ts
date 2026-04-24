
export interface SDGProject {
  title: Record<string, string>;
  desc: Record<string, string>;
}

export interface SDGDetail {
  id: string;
  number: string;
  title: Record<string, string>;
  description: Record<string, string>;
  scoutImpact: Record<string, string>;
  projects: SDGProject[];
  color: string;
  icon: string;
}

export const sdgDetails: Record<string, SDGDetail> = {
  "3": {
    id: "3",
    number: "3",
    title: { ar: "الصحة الجيدة والرفاه", en: "Good Health & Well-being", es: "Salud y Bienestar" },
    color: "bg-green-600",
    icon: "Heart",
    description: { 
      ar: "ضمان حياة صحية وتعزيز الرفاهية للجميع في جميع الأعمار.",
      en: "Ensuring healthy lives and promoting well-being for all at all ages.",
      es: "Garantizar una vida sana y promover el bienestar para todos en todas las edades."
    },
    scoutImpact: {
      ar: "نحن نشجع أنماط الحياة الصحية من خلال الأنشطة البدنية في الهواء الطلق، وبرامج الصحة العقلية، والتوعية بالنظافة الصحية.",
      en: "We promote healthy lifestyles through outdoor physical activities, mental health programs, and hygiene awareness.",
      es: "Promovemos estilos de vida saludables a través de actividades físicas al aire libre, programas de salud mental y conciencia sobre la higiene."
    },
    projects: [
      { title: { ar: "ماراثون الصحة للجميع", en: "Health for All Marathon", es: "Maratón Salud para Todos" }, desc: { ar: "فعالية رياضية مجتمعية للتوعية بأهمية اللياقة البدنية.", en: "A community sports event to raise awareness of the importance of physical fitness.", es: "Un evento deportivo comunitario para crear conciencia sobre la importancia de la aptitud física." } }
    ]
  },
  "4": {
    id: "4",
    number: "4",
    title: { ar: "التعليم الجيد", en: "Quality Education", es: "Educación de Calidad" },
    color: "bg-red-700",
    icon: "BookOpen",
    description: { 
      ar: "ضمان التعليم الشامل والمنصف والبرامج التعليمية مدى الحياة.",
      en: "Ensuring inclusive and equitable quality education and promoting lifelong learning opportunities.",
      es: "Garantizar una educación de calidad inclusiva y equitativa y promover oportunidades de aprendizaje permanente."
    },
    scoutImpact: {
      ar: "الكشافة هي مكمل للتعليم الرسمي، حيث توفر مهارات حياتية وقيمية غير رسمية للشباب.",
      en: "Scouting is a complement to formal education, providing non-formal life skills and values to young people.",
      es: "El escultismo es un complemento a la educación formal, proporcionando habilidades para la vida y valores no formales a los jóvenes."
    },
    projects: [
      { title: { ar: "مبادرة محو الأمية الرقمية", en: "Digital Literacy Initiative", es: "Iniciativa de Alfabetización Digital" }, desc: { ar: "تدريب الشباب في المناطق النائية على المهارات التقنية الأساسية.", en: "Training youth in remote areas on basic technical skills.", es: "Capacitación de jóvenes en áreas remotas en habilidades técnicas básicas." } }
    ]
  },
  "13": {
    id: "13",
    number: "13",
    title: { ar: "العمل المناخي", en: "Climate Action", es: "Acción por el Clima" },
    color: "bg-emerald-800",
    icon: "CloudRain",
    description: { 
      ar: "اتخاذ إجراءات عاجلة لمكافحة تغير المناخ وآثاره.",
      en: "Taking urgent action to combat climate change and its impacts.",
      es: "Adoptar medidas urgentes para combatir el cambio climático y sus efectos."
    },
    scoutImpact: {
      ar: "من خلال مبادرة 'قبيلة الأرض'، نقود مشاريع للحد من البصمة الكربونية وزراعة الأشجار والتوعية البيئية.",
      en: "Through the 'Earth Tribe' initiative, we lead projects to reduce carbon footprint, plant trees, and raise environmental awareness.",
      es: "A través de la iniciativa 'Earth Tribe', lideramos proyectos para reducir la huella de carbono, plantar árboles y crear conciencia ambiental."
    },
    projects: [
      { title: { ar: "حملة المليار شجرة كشفية", en: "Scout Billion Trees Campaign", es: "Campaña Scout de Mil Millones de Árboles" }, desc: { ar: "مبادرة عالمية لزراعة الأشجار واستعادة التنوع البيولوجي.", en: "A global initiative to plant trees and restore biodiversity.", es: "Una iniciativa global para plantar árboles y restaurar la biodiversidad." } }
    ]
  }
};
