// Post / News type definitions for the Scouting platform

export interface Post {
    id: string | number;
    title: string;
    titleAr?: string;
    excerpt?: string;
    excerptAr?: string;
    body?: string;
    bodyAr?: string;
    date: string;
    category: string;
    image?: string;
    slug?: string;
    author?: string;
    tags?: string[];
}

export interface NewsItem {
    id: number;
    title: string;
    titleAr?: string;
    excerpt: string;
    excerptAr?: string;
    date: string;
    category: string;
    image: string;
}
