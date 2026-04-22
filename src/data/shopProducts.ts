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
    { id: 'uniform', icon: '👔', name: { ar: 'الزي الكشفي', en: 'Scout Uniform' }, image: '/assets/shop/uniform.jpg' },
    { id: 'badges', icon: '🏅', name: { ar: 'الشارات والأوسمة', en: 'Badges & Insignia' }, image: '/assets/shop/badges.jpg' },
    { id: 'camping', icon: '⛺', name: { ar: 'التخييم والمعدات', en: 'Camping & Gear' }, image: '/assets/shop/camping.jpg' },
    { id: 'books', icon: '📚', name: { ar: 'الكتب والمراجع', en: 'Books & References' }, image: '/assets/shop/books.jpg' },
    { id: 'gifts', icon: '🎁', name: { ar: 'الهدايا والتذكارات', en: 'Gifts & Souvenirs' }, image: '/assets/shop/gifts.jpg' },
    { id: 'crafts', icon: '🧶', name: { ar: 'الأنشطة والحرف', en: 'Activities & Crafts' }, image: '/assets/shop/crafts.jpg' },
];

export const products: Product[] = [
    // ===== الزي الكشفي (Uniform) =====
    {
        id: 1,
        name: { ar: 'قميص الكشافة الرسمي', en: 'Official Scout Shirt' },
        description: { ar: 'قميص كشاف رسمي بجودة عالية من القماش المتين، متوفر بجميع المقاسات', en: 'High-quality official scout shirt made from durable fabric, available in all sizes' },
        price: 45,
        oldPrice: 55,
        image: '/assets/shop/uniform.jpg',
        category: 'uniform',
        badge: 'bestseller',
        rating: 4.8,
        reviews: 234,
        inStock: true,
        features: {
            ar: ['قماش متين', 'مقاوم للماء', 'متوفر بجميع المقاسات', 'سهل الغسل'],
            en: ['Durable fabric', 'Water resistant', 'All sizes available', 'Easy to wash']
        }
    },
    {
        id: 2,
        name: { ar: 'وشاح الكشافة', en: 'Scout Neckerchief' },
        description: { ar: 'وشاح كشاف تقليدي بألوان الوحدة، مصنوع من القطن عالي الجودة', en: 'Traditional scout neckerchief in unit colors, made from premium cotton' },
        price: 15,
        image: '/assets/shop/uniform.jpg',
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
        image: '/assets/shop/uniform.jpg',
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
        image: '/assets/shop/uniform.jpg',
        category: 'uniform',
        rating: 4.7,
        reviews: 89,
        inStock: true,
    },
    {
        id: 5,
        name: { ar: 'معطف المطر الكشفي', en: 'Scout Rain Jacket' },
        description: { ar: 'معطف مطر خفيف وقابل للطي مثالي للتخييم', en: 'Lightweight packable rain jacket, perfect for camping' },
        price: 65,
        oldPrice: 85,
        image: '/assets/shop/uniform.jpg',
        category: 'uniform',
        badge: 'sale',
        rating: 4.5,
        reviews: 156,
        inStock: true,
    },

    // ===== الشارات والأوسمة (Badges) =====
    {
        id: 6,
        name: { ar: 'شارة العضوية العالمية', en: 'World Membership Badge' },
        description: { ar: 'شارة العضوية الرسمية في منظمة الكشافة العالمية', en: 'Official WOSM membership badge' },
        price: 8,
        image: '/assets/shop/badges.jpg',
        category: 'badges',
        badge: 'bestseller',
        rating: 5.0,
        reviews: 890,
        inStock: true,
    },
    {
        id: 7,
        name: { ar: 'شارات الاستحقاق', en: 'Merit Badges Set' },
        description: { ar: 'مجموعة شارات الاستحقاق الكاملة لجميع المهارات', en: 'Complete merit badges set for all skills' },
        price: 35,
        image: '/assets/shop/badges.jpg',
        category: 'badges',
        badge: 'featured',
        rating: 4.9,
        reviews: 445,
        inStock: true,
    },
    {
        id: 8,
        name: { ar: 'شارات الرتب', en: 'Rank Badges Collection' },
        description: { ar: 'جميع شارات الرتب من الكشاف حتى القائد', en: 'All rank badges from Scout to Leader' },
        price: 25,
        image: '/assets/shop/badges.jpg',
        category: 'badges',
        rating: 4.8,
        reviews: 234,
        inStock: true,
    },
    {
        id: 9,
        name: { ar: 'دبوس معدني مميز', en: 'Premium Metal Pin' },
        description: { ar: 'دبوس معدني فاخر بشعار الكشافة العالمي', en: 'Premium metal pin with World Scouting emblem' },
        price: 12,
        image: '/assets/shop/badges.jpg',
        category: 'badges',
        badge: 'new',
        rating: 4.7,
        reviews: 78,
        inStock: true,
    },

    // ===== التخييم والمعدات (Camping) =====
    {
        id: 10,
        name: { ar: 'خيمة تخييم عائلية', en: 'Family Camping Tent' },
        description: { ar: 'خيمة عائلية تتسع لـ 4 أشخاص مقاومة للماء والرياح', en: '4-person family tent, water and wind resistant' },
        price: 189,
        oldPrice: 249,
        image: '/assets/shop/camping.jpg',
        category: 'camping',
        badge: 'bestseller',
        rating: 4.7,
        reviews: 345,
        inStock: true,
        features: {
            ar: ['تسع 4 أشخاص', 'مقاومة للماء', 'سهلة التركيب'],
            en: ['Fits 4 people', 'Water resistant', 'Easy setup']
        }
    },
    {
        id: 11,
        name: { ar: 'حقيبة ظهر احترافية', en: 'Professional Backpack' },
        description: { ar: 'حقيبة ظهر 60 لتر مع نظام تهوية ودعم للظهر', en: '60L backpack with ventilation system' },
        price: 120,
        image: '/assets/shop/camping.jpg',
        category: 'camping',
        badge: 'featured',
        rating: 4.8,
        reviews: 267,
        inStock: true,
    },
    {
        id: 12,
        name: { ar: 'بوصلة كشفية', en: 'Scout Compass' },
        description: { ar: 'بوصلة عسكرية دقيقة مع عدسة مكبرة', en: 'Military-grade precision compass' },
        price: 28,
        image: '/assets/shop/camping.jpg',
        category: 'camping',
        rating: 4.9,
        reviews: 567,
        inStock: true,
    },
    {
        id: 13,
        name: { ar: 'مصباح يدوي LED', en: 'LED Flashlight' },
        description: { ar: 'مصباح LED قوي مع 5 أوضاع إضاءة ومقاوم للماء', en: 'Powerful LED flashlight, water resistant' },
        price: 35,
        image: '/assets/shop/camping.jpg',
        category: 'camping',
        badge: 'sale',
        rating: 4.6,
        reviews: 189,
        inStock: true,
    },
    {
        id: 14,
        name: { ar: 'كيس نوم للطقس البارد', en: 'Cold Weather Sleeping Bag' },
        description: { ar: 'كيس نوم مبطن للطقس البارد حتى -10 درجة مئوية', en: 'Insulated sleeping bag for cold weather' },
        price: 95,
        image: '/assets/shop/camping.jpg',
        category: 'camping',
        rating: 4.7,
        reviews: 145,
        inStock: true,
    },
    {
        id: 15,
        name: { ar: 'سكين كشفي متعدد الاستخدامات', en: 'Scout Multi-tool Knife' },
        description: { ar: 'سكين سويسري مع 12 أداة مختلفة', en: 'Swiss-style multi-tool knife' },
        price: 42,
        image: '/assets/shop/camping.jpg',
        category: 'camping',
        badge: 'sale',
        rating: 4.8,
        reviews: 398,
        inStock: true,
    },
    {
        id: 18,
        name: { ar: 'حقيبة إسعافات أولية', en: 'First Aid Kit' },
        description: { ar: 'حقيبة إسعافات كاملة بجميع المستلزمات', en: 'Complete first aid kit' },
        price: 32,
        image: '/assets/shop/camping.jpg',
        category: 'camping',
        badge: 'featured',
        rating: 4.9,
        reviews: 456,
        inStock: true,
    },

    // ===== الكتب والمراجع (Books) =====
    {
        id: 19,
        name: { ar: 'دليل الكشاف اليدوي', en: 'Scout Handbook' },
        description: { ar: 'الدليل الشامل للكشاف يحتوي على كل ما يحتاجه الكشاف', en: 'The comprehensive handbook' },
        price: 25,
        image: '/assets/shop/books.jpg',
        category: 'books',
        badge: 'bestseller',
        rating: 4.9,
        reviews: 789,
        inStock: true,
    },
    {
        id: 20,
        name: { ar: 'دليل القائد الكشفي', en: 'Scout Leader Guide' },
        description: { ar: 'دليل شامل للقادة يتضمن المناهج', en: 'Comprehensive guide for leaders' },
        price: 35,
        image: '/assets/shop/books.jpg',
        category: 'books',
        rating: 4.8,
        reviews: 345,
        inStock: true,
    },
    {
        id: 21,
        name: { ar: 'كتاب العقد والربطات', en: 'Knots & Lashing Book' },
        description: { ar: 'دليل مصور لكل أنواع العقد الكشفية', en: 'Illustrated guide to scout knots' },
        price: 18,
        image: '/assets/shop/books.jpg',
        category: 'books',
        rating: 4.7,
        reviews: 234,
        inStock: true,
    },

    // ===== الهدايا والتذكارات (Gifts) =====
    {
        id: 23,
        name: { ar: 'كوب كشفي مميز', en: 'Premium Scout Mug' },
        description: { ar: 'كوب سيراميك عالي الجودة مع شعار الكشافة', en: 'Premium ceramic mug with Scout emblem' },
        price: 15,
        image: '/assets/shop/gifts.jpg',
        category: 'gifts',
        badge: 'bestseller',
        rating: 4.8,
        reviews: 345,
        inStock: true,
    },
    {
        id: 24,
        name: { ar: 'قربة مياه رياضية', en: 'Sports Water Bottle' },
        description: { ar: 'قربة مياه 750 مل مع عزل حراري', en: '750ml water bottle with thermal insulation' },
        price: 22,
        image: '/assets/shop/gifts.jpg',
        category: 'gifts',
        badge: 'sale',
        rating: 4.7,
        reviews: 234,
        inStock: true,
    },
    {
        id: 26,
        name: { ar: 'ميدالية السلام الكشفية', en: 'Scout Peace Medal' },
        description: { ar: 'ميدالية تذكارية فضية تحمل شعار السلام', en: 'Commemorative silver peace medal' },
        price: 35,
        image: '/assets/shop/gifts.jpg',
        category: 'gifts',
        badge: 'new',
        rating: 5.0,
        reviews: 89,
        inStock: true,
    },

    // ===== الأنشطة والحرف (Crafts) =====
    {
        id: 27,
        name: { ar: 'طقم الحبال الكشفي', en: 'Scout Rope Kit' },
        description: { ar: 'طقم حبال متنوعة لتعلم العقد والربطات', en: 'Assorted ropes kit for learning knots' },
        price: 24,
        image: '/assets/shop/crafts.jpg',
        category: 'crafts',
        badge: 'featured',
        rating: 4.8,
        reviews: 178,
        inStock: true,
    },
    {
        id: 28,
        name: { ar: 'طقم صنع الشارات بنفسك', en: 'DIY Badge Making Kit' },
        description: { ar: 'طقم كامل لصنع شاراتك الكشفية الخاصة', en: 'Complete kit to make your own badges' },
        price: 19,
        image: '/assets/shop/crafts.jpg',
        category: 'crafts',
        badge: 'sale',
        rating: 4.6,
        reviews: 145,
        inStock: true,
    }
];

// Helper Functions
export const getProductById = (id: number): Product | undefined =>
    products.find(p => p.id === id);

export const getProductsByCategory = (category: string): Product[] =>
    category === 'all' ? products : products.filter(p => p.category === category);

export const searchProducts = (query: string, lang: 'ar' | 'en'): Product[] => {
    const lowerQuery = query.toLowerCase();
    return products.filter(p =>
        p.name[lang].toLowerCase().includes(lowerQuery) ||
        p.description[lang].toLowerCase().includes(lowerQuery)
    );
};