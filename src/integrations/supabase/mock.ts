


// Mock data for the platform
export const MOCK_PRODUCTS = [
    { id: '1', name: 'Scout Uniform - Standard', name_ar: 'زي كشفي - قياسي', price: 45, category: 'Uniforms', image: '/images/scout-hero.jpg' },
    { id: '2', name: 'Camping Tent - 2 Person', name_ar: 'خيمة تخييم - شخصين', price: 120, category: 'Camping', image: '/images/training.jpg' },
    { id: '3', name: 'Wood Badge beads', name_ar: 'خرز شارة الخشب', price: 15, category: 'Awards', image: '/images/wood-badge.jpg' },
];

export const MOCK_NEWS = [
    { id: '1', title: 'World Scout Conference 2024', title_ar: 'المؤتمر الكشفي العالمي 2024', excerpt: 'Leaders gather in Cairo...', excerpt_ar: 'يجتمع القادة في القاهرة...', date: '2024-06-05', category: 'event', image: '/images/newsroom.jpg' },
    { id: '2', title: 'New Brand Identity Launch', title_ar: 'إطلاق الهوية البصرية الجديدة', excerpt: 'Ready for Life campaign...', excerpt_ar: 'حملة مستعدون للحياة...', date: '2024-08-05', category: 'branding', image: '/images/scout-hero.jpg' },
];

export const MOCK_GROUPS = [
    { id: '1', name: 'Falcon Patrol', name_ar: 'فريق الصقور', location: 'Cairo', location_ar: 'القاهرة', members: 42, image: '/images/scout-emblem.jpg' },
    { id: '2', name: 'Eagle Scouts', name_ar: 'كشافة النسور', location: 'Alexandria', location_ar: 'الإسكندرية', members: 35, image: '/images/training.jpg' },
];

// Mock Supabase Client implementation
export const mockSupabase = {
    from: (table: string) => ({
        select: (query?: string, options?: any) => ({
            order: (col: string, opts?: any) => ({
                limit: (n: number) => Promise.resolve({ 
                    data: table === 'products' ? MOCK_PRODUCTS : (table === 'news' ? MOCK_NEWS : MOCK_GROUPS), 
                    error: null 
                }),
                then: (cb: any) => cb({ 
                    data: table === 'products' ? MOCK_PRODUCTS : (table === 'news' ? MOCK_NEWS : MOCK_GROUPS), 
                    error: null 
                })
            }),
            eq: (col: string, val: any) => Promise.resolve({ data: [], error: null }),
            then: (cb: any) => cb({ 
                data: table === 'products' ? MOCK_PRODUCTS : (table === 'news' ? MOCK_NEWS : MOCK_GROUPS), 
                error: null 
            })
        }),
        insert: (data: any) => Promise.resolve({ error: null }),
        update: (data: any) => ({ eq: (col: string, val: any) => Promise.resolve({ error: null }) }),
        delete: () => ({ eq: (col: string, val: any) => Promise.resolve({ error: null }) }),
    }),
    auth: {
        getSession: () => Promise.resolve({ data: { session: null }, error: null }),
        onAuthStateChange: (cb: any) => ({ data: { subscription: { unsubscribe: () => {} } } }),
        signOut: () => Promise.resolve({ error: null }),
    },
    functions: {
        invoke: (name: string, opts: any) => Promise.resolve({ data: { result: "Mock Response" }, error: null }),
    },
    removeChannel: () => {},
    channel: () => ({ on: () => ({ subscribe: () => {} }) }),
};
