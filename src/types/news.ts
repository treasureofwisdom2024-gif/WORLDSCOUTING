export interface NewsItem {
    id: string | number;
    title: string;
    excerpt: string;
    date: string;
    category: string;
    image: string;
}

export interface NewsCategory {
    id: string;
    name: {
        ar: string;
        en: string;
    };
}
