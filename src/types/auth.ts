export interface Achievement {
    id: number;
    icon: string;
    name: string;
    nameEn: string;
    progress: number;
}

export interface Activity {
    id: number;
    type: 'achievement' | 'event' | 'badge' | 'award';
    title: string;
    titleEn: string;
    date: string;
}

export interface User {
    id: string;
    name: string;
    nameEn: string;
    email: string;
    avatar?: string;
    rank?: string;
    rankEn?: string;
    troop?: string;
    troopEn?: string;
    organization?: string;
    organizationEn?: string;
    region?: string;
    regionEn?: string;
    joinDate: string;
    status: string;
    statusEn: string;
    achievements: Achievement[];
    activities: Activity[];
}
