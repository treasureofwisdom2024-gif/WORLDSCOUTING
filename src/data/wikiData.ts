export interface WikiContent {
  title: string;
  subtitle: string;
  content: string[];
  footer: string;
}

export interface WikiEntry {
  id: string;
  en: WikiContent;
  ar: WikiContent;
  fr: WikiContent;
  es: WikiContent;
  relatedProducts?: string[];
}

export const wikiData: Record<string, WikiEntry> = {
  "scout-method": {
    id: "scout-method",
    en: {
      title: "The Scout Method",
      subtitle: "A System of Progressive Self-Education",
      content: [
        "The Scout Method is a fundamental educational system of the Scout Movement, consisting of eight interconnected elements:",
        "1. Scout Promise and Law: A personal voluntary commitment to a set of shared values.",
        "2. Learning by Doing: The use of practical experiences and reflection to facilitate learning.",
        "3. Personal Progression: A progressive learning journey focused on individual growth.",
        "4. Team System: Small groups (Patrols) that foster collaborative learning and leadership.",
        "5. Adult Support: Mentorship where adults facilitate and support young people.",
        "6. Symbolic Framework: A unifying structure of themes, traditions, and symbols.",
        "7. Nature: Learning in the outdoors, encouraging appreciation for the environment.",
        "8. Community Involvement: Active exploration of and commitment to one's community."
      ],
      footer: "Knowledge sourced from WOSM - Adapted for Al-Fahoud Group"
    },
    ar: {
      title: "الطريقة الكشفية",
      subtitle: "نظام للتربية الذاتية المتدرجة",
      content: [
        "الطريقة الكشفية هي نظام تربوي أساسي للحركة الكشفية، تتكون من ثمانية عناصر مترابطة:",
        "1. الوعد والقانون: التزام شخصي طوعي بمجموعة من القيم المشتركة.",
        "2. التعلم بالممارسة: استخدام الخبرات العملية والتأمل لتسهيل التعلم.",
        "3. التقدم الشخصي: رحلة تعلم متدرجة تركز على النمو الفردي.",
        "4. نظام المجموعات (الطليعة): مجموعات صغيرة تعزز التعلم التعاوني والقيادة.",
        "5. دعم الراشدين: إرشاد يقوم فيه الكبار بتيسير ودعم الشباب.",
        "6. الإطار الرمزي: هيكل موحد من المواضيع والتقاليد والرموز.",
        "7. الطبيعة: التعلم في الخلاء، مما يشجع على تقدير البيئة وحمايتها.",
        "8. المشاركة المجتمعية: الاستكشاف النشط والالتزام تجاه المجتمع."
      ],
      footer: "المعرفة مستمدة من المنظمة العالمية للحركة الكشفية - تم تكييفها لمجموعة الفهود"
    },
    fr: {
      title: "La Méthode Scoute",
      subtitle: "Un Système d'Auto-Éducation Progressive",
      content: [
        "La Méthode Scoute est un système éducatif fondamental du Mouvement Scout, composé de huit éléments interconnectés:",
        "1. Promesse et Loi Scoute: Un engagement personnel volontaire envers un ensemble de valeurs partagées.",
        "2. Apprendre en faisant: L'utilisation d'expériences pratiques et de réflexion pour faciliter l'apprentissage.",
        "3. Progression Personnelle: Un parcours d'apprentissage progressif axé sur la croissance individuelle.",
        "4. Système d'Équipe: De petits groupes (Patrouilles) qui favorisent l'apprentissage collaboratif et le leadership.",
        "5. Soutien des Adultes: Mentorat où les adultes facilitent et soutiennent les jeunes.",
        "6. Cadre Symbolique: Une structure unificatrice de thèmes, traditions et symboles.",
        "7. Nature: Apprendre en plein air, encourageant l'appréciation de l'environnement.",
        "8. Engagement Communautaire: Exploration active et engagement envers sa communauté."
      ],
      footer: "Connaissances sourcées de l'OMMS - Adaptées pour le Groupe Al-Fahoud"
    },
    es: {
      title: "El Método Scout",
      subtitle: "Un Sistema de Autoeducación Progresiva",
      content: [
        "El Método Scout es un sistema educativo fundamental del Movimiento Scout, que consta de ocho elementos interconectados:",
        "1. Promesa y Ley Scout: Un compromiso personal voluntario con un conjunto de valores compartidos.",
        "2. Aprender Haciendo: El uso de experiencias prácticas y reflexión para facilitar el aprendizaje.",
        "3. Progresión Personal: Un viaje de aprendizaje progresivo centrado en el crecimiento individual.",
        "4. Sistema de Equipos: Pequeños grupos (Patrullas) que fomentan el aprendizaje colaborativo y el liderazgo.",
        "5. Apoyo Adulto: Mentoría donde los adultos facilitan y apoyan a los jóvenes.",
        "6. Marco Simbólico: Una estructura unificadora de temas, tradiciones y símbolos.",
        "7. Naturaleza: Aprender al aire libre, fomentando el aprecio por el medio ambiente.",
        "8. Participación Comunitaria: Exploración activa y compromiso con la propia comunidad."
      ],
      footer: "Conocimientos obtenidos de la OMMS - Adaptados para el Grupo Al-Fahoud"
    },
    relatedProducts: ["official-uniform", "fahoud-badge"]
  },
  "woodcraft": {
    id: "woodcraft",
    en: {
      title: "Woodcraft & Pioneering",
      subtitle: "The Art of Living Outdoors",
      content: [
        "Woodcraft is the foundation of outdoor scouting skills. It involves understanding the forest, building shelters, and using natural resources responsibly.",
        "Key Skills:",
        "- Knot Tying: Essential knots like the Bowline, Clove Hitch, and Sheepshank.",
        "- Pioneering: Building towers, bridges, and furniture using staves and lashings.",
        "- Firecraft: Building and maintaining safe cooking and warmth fires.",
        "- Shelter Building: Constructing emergency shelters using natural materials or tarps."
      ],
      footer: "Knowledge sourced from WOSM - Adapted for Al-Fahoud Group"
    },
    ar: {
      title: "فنون الخلاء والريادة",
      subtitle: "فن الحياة في الطبيعة",
      content: [
        "فنون الخلاء هي أساس مهارات الكشافة الخارجية. وهي تشمل فهم الغابة، وبناء الملاجئ، واستخدام الموارد الطبيعية بمسؤولية.",
        "المهارات الأساسية:",
        "- ربط العقد: العقد الضرورية مثل عقدة البولين، والوتدية، وتقصير الحبال.",
        "- الريادة: بناء الأبراج والجسور والأثاث باستخدام العصي والربطات الكشفية.",
        "- فن النار: بناء وصيانة نيران الطهي والتدفئة بشكل آمن.",
        "- بناء الملاجئ: إنشاء ملاجئ طوارئ باستخدام المواد الطبيعية أو الأشرعة."
      ],
      footer: "المعرفة مستمدة من المنظمة العالمية للحركة الكشفية - تم تكييفها لمجموعة الفهود"
    },
    fr: {
      title: "Art des Bois et Pionniérisme",
      subtitle: "L'Art de Vivre en Plein Air",
      content: [
        "L'art des bois est le fondement des compétences du scoutisme en plein air. Cela implique de comprendre la forêt, de construire des abris et d'utiliser les ressources naturelles de manière responsable.",
        "Compétences clés:",
        "- Noeuds: Noeuds essentiels comme le noeud de chaise, le noeud de cabestan et le tour mort.",
        "- Pionniérisme: Construire des tours, des ponts et des meubles à l'aide de perches et de brêlages.",
        "- Feu: Construire et entretenir des feux de cuisson et de chaleur en toute sécurité.",
        "- Abri: Construire des abris d'urgence en utilisant des matériaux naturels ou des bâches."
      ],
      footer: "Connaissances sourcées de l'OMMS - Adaptées pour le Groupe Al-Fahoud"
    },
    es: {
      title: "Woodcraft y Pionerismo",
      subtitle: "El Arte de Vivir al Aire Libre",
      content: [
        "Woodcraft es la base de las habilidades de escultismo al aire libre. Implica comprender el bosque, construir refugios y utilizar los recursos naturales de manera responsable.",
        "Habilidades clave:",
        "- Nudos: Nudos esenciales como el As de guía, Ballestrinque y Margarita.",
        "- Pionerismo: Construcción de torres, puentes y muebles utilizando bordones y amarres.",
        "- Fuego: Construir y mantener fuegos seguros para cocinar y calentarse.",
        "- Refugios: Construcción de refugios de emergencia utilizando materiales naturales o lonas."
      ],
      footer: "Conocimientos obtenidos de la OMMS - Adaptados para el Grupo Al-Fahoud"
    },
    relatedProducts: ["pioneering-rope", "multitool-knife"]
  },
  "camping-survival": {
    id: "camping-survival",
    en: {
      title: "Camping & Survival",
      subtitle: "Survival in the Wild",
      content: [
        "Every scout must be prepared to face the challenges of the wild. Camping is the ultimate test of preparation and self-reliance.",
        "Guidelines:",
        "- Leave No Trace: Respect nature by leaving the campsite as you found it.",
        "- Gear Preparation: Understanding the 10 Essentials (Navigation, Light, First Aid, etc.).",
        "- Survival: Finding water, building warmth, and signaling for help.",
        "- Camp Management: Organizing a patrol site for efficiency and safety."
      ],
      footer: "Knowledge sourced from WOSM - Adapted for Al-Fahoud Group"
    },
    ar: {
      title: "التخييم والبقاء",
      subtitle: "كيفية البقاء في البرية",
      content: [
        "يجب أن يكون كل كشاف مستعداً لمواجهة تحديات البرية. التخييم هو الاختبار النهائي للاستعداد والاعتماد على النفس.",
        "إرشادات:",
        "- لا تترك أثراً: احترم الطبيعة بترك موقع التخييم كما وجدته.",
        "- تجهيز المعدات: فهم الأساسيات العشرة (الملاحة، الإضاءة، الإسعافات الأولية، إلخ).",
        "- البقاء على قيد الحياة: العثور على الماء، توفير التدفئة، وإرسال إشارات للمساعدة.",
        "- إدارة المخيم: تنظيم موقع الطليعة لتحقيق الكفاءة والسلامة."
      ],
      footer: "المعرفة مستمدة من المنظمة العالمية للحركة الكشفية - تم تكييفها لمجموعة الفهود"
    },
    fr: {
      title: "Camping et Survie",
      subtitle: "Survie en Milieu Sauvage",
      content: [
        "Chaque scout doit être prêt à faire face aux défis de la nature. Le camping est le test ultime de préparation et d'autonomie.",
        "Directives:",
        "- Sans Trace: Respectez la nature en laissant le camping tel que vous l'avez trouvé.",
        "- Préparation du Matériel: Comprendre les 10 essentiels (navigation, lumière, premiers secours, etc.).",
        "- Survie: Trouver de l'eau, créer de la chaleur et signaler de l'aide.",
        "- Gestion du Camp: Organiser un site de patrouille pour l'efficacité et la sécurité."
      ],
      footer: "Connaissances sourcées de l'OMMS - Adaptées pour le Groupe Al-Fahoud"
    },
    es: {
      title: "Camping y Supervivencia",
      subtitle: "Supervivencia en el Medio Silvestre",
      content: [
        "Cada scout debe estar preparado para enfrentar los desafíos de la naturaleza. Acampar es la prueba definitiva de preparación y autosuficiencia.",
        "Directrices:",
        "- Sin Rastro: Respete la naturaleza dejando el campamento tal como lo encontró.",
        "- Preparación del Equipo: Comprender los 10 esenciales (Navegación, luz, primeros auxilios, etc.).",
        "- Supervivencia: Encontrar agua, generar calor y pedir ayuda.",
        "- Gestión del Campamento: Organizar un sitio de patrulla para mayor eficiencia y seguridad."
      ],
      footer: "Conocimientos obtenidos de la OMMS - Adaptados para el Grupo Al-Fahoud"
    },
    relatedProducts: ["scout-firstaid", "multitool-knife"]
  },
  "leadership": {
    id: "leadership",
    en: {
      title: "Leadership Skills",
      subtitle: "Leading with Purpose",
      content: [
        "In Scouting World, leadership is not about title; it is about service and guiding others.",
        "Principles:",
        "- Service Leadership: Putting the needs of the patrol before your own.",
        "- Communication: Clear and active listening to fellow scouts.",
        "- Decision Making: Learning to assess situations and act decisively.",
        "- Mentorship: Passing down skills to the younger members of the Al-Fahoud Group."
      ],
      footer: "Knowledge sourced from WOSM - Adapted for Al-Fahoud Group"
    },
    ar: {
      title: "مهارات القيادة",
      subtitle: "القيادة بهدف",
      content: [
        "في عالم الكشافة، القيادة ليست منصباً؛ بل هي خدمة وتوجيه للآخرين.",
        "المبادئ:",
        "- القيادة الخدميّة: وضع احتياجات الطليعة قبل احتياجاتك الشخصية.",
        "- التواصل: الاستماع الواضح والفعال لزملائك الكشافة.",
        "- اتخاذ القرار: تعلم تقييم المواقف والتصرف بحسم.",
        "- الإرشاد: نقل المهارات للأعضاء الأصغر سناً في مجموعة الفهود."
      ],
      footer: "المعرفة مستمدة من المنظمة العالمية للحركة الكشفية - تم تكييفها لمجموعة الفهود"
    },
    fr: {
      title: "Compétences de Leadership",
      subtitle: "Diriger avec un Objectif",
      content: [
        "Dans le monde du scoutisme, le leadership n'est pas une question de titre ; c'est une question de service et de guidance.",
        "Principes:",
        "- Leadership de Service: Faire passer les besoins de la patrouille avant les siens.",
        "- Communication: Écoute claire et active des autres scouts.",
        "- Prise de Décision: Apprendre à évaluer les situations et à agir de manière décisive.",
        "- Mentorat: Transmettre des compétences aux plus jeunes membres du Groupe Al-Fahoud."
      ],
      footer: "Connaissances sourcées de l'OMMS - Adaptées pour le Groupe Al-Fahoud"
    },
    es: {
      title: "Habilidades de Liderazgo",
      subtitle: "Liderar con Propósito",
      content: [
        "En el mundo scout, el liderazgo no se trata de títulos; se trata de servicio y de guiar a los demás.",
        "Principios:",
        "- Liderazgo de Servicio: Poner las necesidades de la patrulla antes que las propias.",
        "- Comunicación: Escucha clara y activa a los compañeros scouts.",
        "- Toma de Decisiones: Aprender a evaluar situaciones y actuar con decisión.",
        "- Mentoría: Transmitir habilidades a los miembros más jóvenes del Grupo Al-Fahoud."
      ],
      footer: "Conocimientos obtenidos de la OMMS - Adaptados para el Grupo Al-Fahoud"
    },
    relatedProducts: ["official-uniform", "fahoud-badge"]
  },
  "promise-law": {
    id: "promise-law",
    en: {
      title: "Scout Promise & Law",
      subtitle: "Our Sacred Code",
      content: [
        "The Scout Promise and Law are the moral backbone of every scout.",
        "The Law: A Scout is Trustworthy, Loyal, Helpful, Friendly, Courteous, Kind, Obedient, Cheerful, Thrifty, Brave, Clean, and Reverent.",
        "The Promise: On my honor I promise that I will do my best to do my duty to God and my country and to obey the Scout Law..."
      ],
      footer: "Knowledge sourced from WOSM - Adapted for Al-Fahoud Group"
    },
    ar: {
      title: "وعد وقانون الكشافة",
      subtitle: "ميثاقنا المقدس",
      content: [
        "الوعد والقانون هما العمود الفقري الأخلاقي لكل كشاف.",
        "القانون: الكشاف صادق، مخلص، نافع، ودود، مؤدب، رفيق، مطيع، باش، مقتصد، شجاع، نظيف، ولوذعي.",
        "الوعد: أعد بشرفي أن أبذل غاية جهدي في أن أقوم بما يجب علي نحو الله ثم الوطن، وأن أساعد الناس في جميع الظروف، وأن أعمل بقانون الكشافة."
      ],
      footer: "المعرفة مستمدة من المنظمة العالمية للحركة الكشفية - تم تكييفها لمجموعة الفهود"
    },
    fr: {
      title: "Promesse et Loi Scoute",
      subtitle: "Notre Code Sacré",
      content: [
        "La Promesse et la Loi Scoute sont la colonne vertébrale morale de chaque scout.",
        "La Loi: Un scout est digne de confiance, loyal, serviable, amical, courtois, gentil, obéissant, joyeux, économe, courageux, propre et respectueux.",
        "La Promesse: Sur mon honneur, je promets de faire de mon mieux pour remplir mon devoir envers Dieu et mon pays et pour obéir à la Loi Scoute..."
      ],
      footer: "Connaissances sourcées de l'OMMS - Adaptées pour le Groupe Al-Fahoud"
    },
    es: {
      title: "Promesa y Ley Scout",
      subtitle: "Nuestro Código Sagrado",
      content: [
        "La Promesa y la Ley Scout son el pilar moral de cada scout.",
        "La Ley: Un Scout es Digno de confianza, Leal, Útil, Amigo de todos, Cortés, Bondadoso, Obediente, Alegre, Económico, Valiente, Limpio y Reverente.",
        "La Promesa: Por mi honor prometo hacer todo lo posible para cumplir con mi deber hacia Dios y mi patria y para obedecer la Ley Scout..."
      ],
      footer: "Conocimientos obtenidos de la OMMS - Adaptados para el Grupo Al-Fahoud"
    },
    relatedProducts: ["official-uniform", "fahoud-badge"]
  },
  "sdgs": {
    id: "sdgs",
    en: {
      title: "Scouts for SDGs",
      subtitle: "Sustainable Development Goals",
      content: [
        "Scouts are taking action to achieve the United Nations SDGs by 2030.",
        "- Climate Action: Planting trees and protecting local ecosystems.",
        "- Peace & Justice: Promoting dialogue and understanding in our communities.",
        "- Life Below Water: Protecting our oceans and rivers from plastic waste."
      ],
      footer: "Knowledge sourced from WOSM - Adapted for Al-Fahoud Group"
    },
    ar: {
      title: "أهداف التنمية المستدامة",
      subtitle: "كشافة من أجل الأهداف العالمية",
      content: [
        "يقوم الكشافة بالعمل على تحقيق أهداف الأمم المتحدة للتنمية المستدامة بحلول عام 2030.",
        "- العمل المناخي: زراعة الأشجار وحماية الأنظمة البيئية المحلية.",
        "- السلام والعدالة: تعزيز الحوار والتفاهم في مجتمعاتنا.",
        "- الحياة تحت الماء: حماية المحيطات والأنهار من النفايات البلاستيكية."
      ],
      footer: "المعرفة مستمدة من المنظمة العالمية للحركة الكشفية - تم تكييفها لمجموعة الفهود"
    },
    fr: {
      title: "Scouts pour les ODD",
      subtitle: "Objectifs de Développement Durable",
      content: [
        "Les scouts agissent pour atteindre les ODD des Nations Unies d'ici 2030.",
        "- Action pour le climat: Planter des arbres et protéger les écosystèmes locaux.",
        "- Paix et Justice: Promouvoir le dialogue et la compréhension dans nos communautés.",
        "- Vie aquatique: Protéger nos océans et nos rivières des déchets plastiques."
      ],
      footer: "Connaissances sourcées de l'OMMS - Adaptées pour le Groupe Al-Fahoud"
    },
    es: {
      title: "Scouts por los ODS",
      subtitle: "Objetivos de Desarrollo Sostenible",
      content: [
        "Los scouts están tomando medidas para alcanzar los ODS de las Naciones Unidas para 2030.",
        "- Acción por el Clima: Plantar árboles y proteger los ecosistemas locales.",
        "- Paz y Justicia: Promover el diálogo y el entendimiento en nuestras comunidades.",
        "- Vida Submarina: Proteger nuestros océanos y ríos de los desechos plásticos."
      ],
      footer: "Conocimientos obtenidos de la OMMS - Adaptados para el Grupo Al-Fahoud"
    },
    relatedProducts: ["fahoud-badge"]
  }
};
