export interface Product {
    id: number;
    name: { ar: string; en: string };
    description: { ar: string; en: string };
    price: number;
    oldPrice?: number;
    image: string;
    category: string;
    badge?: 'bestseller' | 'sale' | 'new' | 'featured';
    rating: number;
    reviews: number;
    inStock: boolean;
    features?: { ar: string[]; en: string[] };
}

export const shopCategories = [
    { id: 'uniform', icon: '👔', name: { ar: 'الزي الكشفي', en: 'Scout Uniform' }, image: '/images/shop/uniform.jpg' },
    { id: 'badges', icon: '🏅', name: { ar: 'الشارات والأوسمة', en: 'Badges & Insignia' }, image: '/images/shop/badges.jpg' },
    { id: 'camping', icon: '⛺', name: { ar: 'التخييم والمعدات', en: 'Camping & Gear' }, image: '/images/shop/camping.jpg' },
    { id: 'books', icon: '📚', name: { ar: 'الكتب والمراجع', en: 'Books & References' }, image: '/images/shop/books.jpg' },
    { id: 'gifts', icon: '🎁', name: { ar: 'الهدايا والتذكارات', en: 'Gifts & Souvenirs' }, image: '/images/shop/gifts.jpg' },
    { id: 'crafts', icon: '🧶', name: { ar: 'الأنشطة والحرف', en: 'Activities & Crafts' }, image: '/images/shop/crafts.jpg' },
];

export const products: Product[] = [
    // ===== الزي الكشفي / Scout Uniform (5 products) =====
    {
        id: 1,
        name: { ar: 'قميص الكشافة الرسمي', en: 'Official Scout Shirt' },
        description: { ar: 'قميص كشاف رسمي بجودة عالية من القماش المتين، متوفر بجميع المقاسات', en: 'High-quality official scout shirt made from durable fabric, available in all sizes' },
        price: 45,
        oldPrice: 55,
        image: '/images/shop/uniform.jpg',
        category: 'uniform',
        badge: 'bestseller',
        rating: 4.8,
        reviews: 234,
        inStock: true,
        features: {
            ar: ['قماش متين ومتين', 'مقاوم للماء', 'متوفر بجميع المقاسات', 'سهل الغسل'],
            en: ['Durable fabric', 'Water resistant', 'All sizes available', 'Easy to wash']
        }
    },
    {
        id: 2,
        name: { ar: 'وشاح الكشافة', en: 'Scout Neckerchief' },
        description: { ar: 'وشاح كشاف تقليدي بألوان الوحدة، مصنوع من القطن عالي الجودة', en: 'Traditional scout neckerchief in unit colors, made from premium cotton' },
        price: 15,
        image: '/images/shop/uniform.jpg',
        category: 'uniform',
        badge: 'featured',
        rating: 4.9,
        reviews: 567,
        inStock: true,
    },
    {
        id: 3,
        name: { ar: 'قبعة الكشافة', en: 'Scout Cap' },
        description: { ar: 'قبعة عملية للأنشطة الخارجية مع شعار الكشافة مطرز', en: 'Practical outdoor cap with embroidered Scout emblem' },
        price: 22,
        oldPrice: 28,
        image: '/images/shop/uniform.jpg',
        category: 'uniform',
        badge: 'sale',
        rating: 4.6,
        reviews: 123,
        inStock: true,
    },
    {
        id: 4,
        name: { ar: 'حزام الكشافة', en: 'Scout Belt' },
        description: { ar: 'حزام جلدي متين مع مشبك معدني يحمل شارة الكشافة', en: 'Durable leather belt with metal buckle featuring Scout insignia' },
        price: 18,
        image: '/images/shop/uniform.jpg',
        category: 'uniform',
        rating: 4.7,
        reviews: 89,
        inStock: true,
    },
    {
        id: 5,
        name: { ar: 'معطف المطر الكشفي', en: 'Scout Rain Jacket' },
        description: { ar: 'معطف مطر خفيف وقابل للطي مع غطاء للرأس مثالي للتخييم', en: 'Lightweight packable rain jacket with hood, perfect for camping' },
        price: 65,
        oldPrice: 85,
        image: '/images/shop/uniform.jpg',
        category: 'uniform',
        badge: 'sale',
        rating: 4.5,
        reviews: 156,
        inStock: true,
    },

    // ===== الشارات والأوسمة / Badges & Insignia (4 products) =====
    {
        id: 6,
        name: { ar: 'شارة العضوية العالمية', en: 'World Membership Badge' },
        description: { ar: 'شارة العضوية الرسمية في منظمة الكشافة العالمية مع الفلور دي ليس', en: 'Official WOSM membership badge with Fleur-de-lis emblem' },
        price: 8,
        image: '/images/shop/badges.jpg',
        category: 'badges',
        badge: 'bestseller',
        rating: 5.0,
        reviews: 890,
        inStock: true,
    },
    {
        id: 7,
        name: { ar: 'شارات الاستحقاق', en: 'Merit Badges Set' },
        description: { ar: 'مجموعة شارات الاستحقاق الكاملة لجميع المهارات الكشفية', en: 'Complete merit badges set for all scouting skills' },
        price: 35,
        oldPrice: 45,
        image: '/images/shop/badges.jpg',
        category: 'badges',
        badge: 'featured',
        rating: 4.9,
        reviews: 445,
        inStock: true,
    },
    {
        id: 8,
        name: { ar: 'شارات الرتب', en: 'Rank Badges Collection' },
        description: { ar: 'جميع شارات الرتب من الكشاف الأصغر حتى قائد الوحدة', en: 'All rank badges from Cub Scout to Unit Leader' },
        price: 25,
        image: '/images/shop/badges.jpg',
        category: 'badges',
        rating: 4.8,
        reviews: 234,
        inStock: true,
    },
    {
        id: 9,
        name: { ar: 'دبوس معدني مميز', en: 'Premium Metal Pin' },
        description: { ar: 'دبوس معدني فاخر بشعار الكشافة العالمي هدية مميزة', en: 'Premium metal pin with World Scouting emblem, perfect gift' },
        price: 12,
        oldPrice: 18,
        image: '/images/shop/badges.jpg',
        category: 'badges',
        badge: 'new',
        rating: 4.7,
        reviews: 78,
        inStock: true,
    },

    // ===== التخييم والمعدات / Camping & Gear (9 products) =====
    {
        id: 10,
        name: { ar: 'خيمة تخييم عائلية', en: 'Family Camping Tent' },
        description: { ar: 'خيمة عائلية تتسع لـ 4 أشخاص مقاومة للماء والرياح سهلة التركيب', en: '4-person family tent, water and wind resistant, easy to set up' },
        price: 189,
        oldPrice: 249,
        image: '/images/shop/camping.jpg',
        category: 'camping',
        badge: 'bestseller',
        rating: 4.7,
        reviews: 345,
        inStock: true,
        features: {
            ar: ['تسع 4 أشخاص', 'مقاومة للماء', 'سهلة التركيب', 'خفيفة الوزن'],
            en: ['Fits 4 people', 'Water resistant', 'Easy setup', 'Lightweight']
        }
    },
    {
        id: 11,
        name: { ar: 'حقيبة ظهر احترافية', en: 'Professional Backpack' },
        description: { ar: 'حقيبة ظهر 60 لتر مع نظام تهوية ودعم للظهر مثالية للرحلات', en: '60L backpack with ventilation system and back support, ideal for hikes' },
        price: 120,
        image: '/images/shop/camping.jpg',
        category: 'camping',
        badge: 'featured',
        rating: 4.8,
        reviews: 267,
        inStock: true,
    },
    {
        id: 12,
        name: { ar: 'بوصلة كشفية', en: 'Scout Compass' },
        description: { ar: 'بوصلة عسكرية دقيقة مع عدسة مكبرة وخيط الميل', en: 'Military-grade precision compass with magnifier lens and mil scale' },
        price: 28,
        image: '/images/shop/camping.jpg',
        category: 'camping',
        rating: 4.9,
        reviews: 567,
        inStock: true,
    },
    {
        id: 13,
        name: { ar: 'مصباح يدوي LED', en: 'LED Flashlight' },
        description: { ar: 'مصباح LED قوي مع 5 أوضاع إضاءة ومقاوم للماء', en: 'Powerful LED flashlight with 5 lighting modes, water resistant' },
        price: 35,
        oldPrice: 45,
        image: '/images/shop/camping.jpg',
        category: 'camping',
        badge: 'sale',
        rating: 4.6,
        reviews: 189,
        inStock: true,
    },
    {
        id: 14,
        name: { ar: 'كيس نوم للطقس البارد', en: 'Cold Weather Sleeping Bag' },
        description: { ar: 'كيس نوم مبطن للطقس البارد حتى -10 درجة مئوية خفيف الوزن', en: 'Insulated sleeping bag for cold weather down to -10°C, lightweight' },
        price: 95,
        image: '/images/shop/camping.jpg',
        category: 'camping',
        rating: 4.7,
        reviews: 145,
        inStock: true,
    },
    {
        id: 15,
        name: { ar: 'سكين كشفي متعدد الاستخدامات', en: 'Scout Multi-tool Knife' },
        description: { ar: 'سكين سويسري متعدد الاستخدامات مع 12 أداة مختلفة', en: 'Swiss-style multi-tool knife with 12 different tools' },
        price: 42,
        oldPrice: 55,
        image: '/images/shop/camping.jpg',
        category: 'camping',
        badge: 'sale',
        rating: 4.8,
        reviews: 398,
        inStock: true,
    },
    {
        id: 16,
        name: { ar: 'منظار ميداني', en: 'Field Binoculars' },
        description: { ar: 'منظار 8x42 مضاد للماء مع عدسات مكبرة عالية الجودة', en: '8x42 waterproof binoculars with high-quality magnifying lenses' },
        price: 85,
        image: '/images/shop/camping.jpg',
        category: 'camping',
        badge: 'new',
        rating: 4.6,
        reviews: 87,
        inStock: true,
    },
    {
        id: 17,
        name: { ar: 'صفارة كشفية', en: 'Scout Whistle' },
        description: { ar: 'صفارة معدنية عالية الصوت مع حبل للرقبة', en: 'High-pitch metal whistle with neck lanyard' },
        price: 8,
        image: '/images/shop/camping.jpg',
        category: 'camping',
        rating: 4.5,
        reviews: 234,
        inStock: true,
    },
    {
        id: 18,
        name: { ar: 'حقيبة إسعافات أولية', en: 'First Aid Kit' },
        description: { ar: 'حقيبة إسعافات أولية كاملة تحتوي على جميع المستلزمات الضرورية', en: 'Complete first aid kit with all essential supplies' },
        price: 32,
        image: '/images/shop/camping.jpg',
        category: 'camping',
        badge: 'featured',
        rating: 4.9,
        reviews: 456,
        inStock: true,
    },

    // ===== الكتب والمراجع / Books & References (4 products) =====
    {
        id: 19,
        name: { ar: 'دليل الكشاف اليدوي', en: 'Scout Handbook' },
        description: { ar: 'الدليل الشامل للكشاف يحتوي على كل ما يحتاجه الكشاف', en: 'The comprehensive handbook containing everything a Scout needs' },
        price: 25,
        image: '/images/shop/books.jpg',
        category: 'books',
        badge: 'bestseller',
        rating: 4.9,
        reviews: 789,
        inStock: true,
    },
    {
        id: 20,
        name: { ar: 'دليل القائد الكشفي', en: 'Scout Leader Guide' },
        description: { ar: 'دليل شامل للقادة الكشفيين يتضمن أفضل الممارسات والمناهج', en: 'Comprehensive guide for Scout leaders with best practices and curricula' },
        price: 35,
        oldPrice: 42,
        image: '/images/shop/books.jpg',
        category: 'books',
        badge: 'featured',
        rating: 4.8,
        reviews: 345,
        inStock: true,
    },
    {
        id: 21,
        name: { ar: 'كتاب العقد والربطات', en: 'Knots & Lashing Book' },
        description: { ar: 'دليل مصور لكل أنواع العقد والربطات الكشفية مع خطوات مفصلة', en: 'Illustrated guide to all types of scout knots with detailed steps' },
        price: 18,
        image: '/images/shop/books.jpg',
        category: 'books',
        rating: 4.7,
        reviews: 234,
        inStock: true,
    },
    {
        id: 22,
        name: { ar: 'كتاب فنون التخييم', en: 'Camping Skills Book' },
        description: { ar: 'دليل متقدم لفنون التخييم وبقاء الطبيعة', en: 'Advanced guide to camping skills and wilderness survival' },
        price: 28,
        image: '/images/shop/books.jpg',
        category: 'books',
        badge: 'new',
        rating: 4.6,
        reviews: 156,
        inStock: true,
    },

    // ===== الهدايا والتذكارات / Gifts & Souvenirs (4 products) =====
    {
        id: 23,
        name: { ar: 'كوب كشفي مميز', en: 'Premium Scout Mug' },
        description: { ar: 'كوب سيراميك عالي الجودة مع شعار الكشافة العالمي', en: 'Premium ceramic mug with World Scouting emblem' },
        price: 15,
        image: '/images/shop/gifts.jpg',
        category: 'gifts',
        badge: 'bestseller',
        rating: 4.8,
        reviews: 345,
        inStock: true,
    },
    {
        id: 24,
        name: { ar: 'قربة مياه رياضية', en: 'Sports Water Bottle' },
        description: { ar: 'قربة مياه 750 مل مع عزل حراري وشعار الكشافة', en: '750ml water bottle with thermal insulation and Scout logo' },
        price: 22,
        oldPrice: 28,
        image: '/images/shop/gifts.jpg',
        category: 'gifts',
        badge: 'sale',
        rating: 4.7,
        reviews: 234,
        inStock: true,
    },
    {
        id: 25,
        name: { ar: 'علم الكشافة المصغر', en: 'Mini Scout Flag' },
        description: { ar: 'علم كشاف مصغر بحجم المكتب مع قاعدة خشبية', en: 'Mini desk-sized Scout flag with wooden base' },
        price: 18,
        image: '/images/shop/gifts.jpg',
        category: 'gifts',
        rating: 4.9,
        reviews: 167,
        inStock: true,
    },
    {
        id: 26,
        name: { ar: 'ميدالية السلام الكشفية', en: 'Scout Peace Medal' },
        description: { ar: 'ميدالية تذكارية فضية تحمل شعار السلام الكشفي', en: 'Commemorative silver medal bearing the Scout Peace symbol' },
        price: 35,
        image: '/images/shop/gifts.jpg',
        category: 'gifts',
        badge: 'new',
        rating: 5.0,
        reviews: 89,
        inStock: true,
    },

    // ===== الأنشطة والحرف / Activities & Crafts (3 products) =====
    {
        id: 27,
        name: { ar: 'طقم الحبال الكشفي', en: 'Scout Rope Kit' },
        description: { ar: 'طقم حبال متنوعة الأحجام والألوان لتعلم العقد والربطات', en: 'Assorted ropes kit of various sizes and colors for learning knots' },
        price: 24,
        image: '/images/shop/crafts.jpg',
        category: 'crafts',
        badge: 'featured',
        rating: 4.8,
        reviews: 178,
        inStock: true,
    },
    {
        id: 28,
        name: { ar: 'طقم صنع الشارات بنفسك', en: 'DIY Badge Making Kit' },
        description: { ar: 'طقم كامل لصنع شاراتك الكشفية الخاصة بمواد وتعليمات', en: 'Complete kit to make your own Scout badges with materials and instructions' },
        price: 19,
        oldPrice: 25,
        image: '/images/shop/crafts.jpg',
        category: 'crafts',
        badge: 'sale',
        rating: 4.6,
        reviews: 145,
        inStock: true,
    },
    {
        id: 29,
        name: { ar: 'طقم تدريب الإسعافات الأولية', en: 'First Aid Training Kit' },
        description: { ar: 'طقم تدريبي عملي لتعلم الإسعافات الأولية مع دليل تعليمي', en: 'Practical training kit for learning first aid with instruction manual' },
        price: 38,
        image: '/images/shop/crafts.jpg',
        category: 'crafts',
        rating: 4.7,
        reviews: 98,
        inStock: true,
    },
];

export const getProductById = (id: number): Product | undefined => {
    return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
    if (category === 'all') return products;
    return products.filter(p => p.category === category);
};

export const searchProducts = (query: string, lang: 'ar' | 'en'): Product[] => {
    const lowerQuery = query.toLowerCase();
    return products.filter(p =>
        p.name[lang].toLowerCase().includes(lowerQuery) ||
        p.description[lang].toLowerCase().includes(lowerQuery)
    );
};
