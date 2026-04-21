import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types/auth';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}

interface AuthContextType extends AuthState {
    login: (email: string, password: string, rememberMe?: boolean) => Promise<{ success: boolean; error?: string }>;
    register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
    logout: () => void;
    forgotPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
    socialLogin: (provider: 'google' | 'facebook' | 'apple') => Promise<void>;
    updateProfile: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo user data
const DEMO_USER: User = {
    id: '1',
    name: 'أحمد الكشاف',
    nameEn: 'Ahmed Al-Kashaf',
    email: 'demo@scoutworld.org',
    avatar: '/images/avatar.jpg',
    rank: 'قائد وحدة',
    rankEn: 'Unit Leader',
    troop: 'فريق الصقور',
    troopEn: 'Falcon Patrol',
    organization: 'الاتحاد الكشفي العربي',
    organizationEn: 'Arab Scout Organization',
    region: 'الشرق الأوسط وشمال أفريقيا',
    regionEn: 'MENA Region',
    joinDate: '2022-03-15',
    status: 'نشط',
    statusEn: 'Active',
    achievements: [
        { id: 1, icon: '🌲', name: 'غارس الأشجار', nameEn: 'Tree Planter', progress: 100 },
        { id: 2, icon: '⛺', name: 'المخيم الكبير', nameEn: 'Jamboree Attendee', progress: 100 },
        { id: 3, icon: '🏥', name: 'الإسعافات الأولية', nameEn: 'First Aid', progress: 100 },
        { id: 4, icon: '🕊️', name: 'رسل السلام', nameEn: 'Messenger of Peace', progress: 75 },
        { id: 5, icon: '🎯', name: 'الرماية', nameEn: 'Archery', progress: 60 },
        { id: 6, icon: '🧭', name: 'الملاحة', nameEn: 'Navigation', progress: 80 },
        { id: 7, icon: '🔥', name: 'إشعال النار', nameEn: 'Fire Starting', progress: 90 },
        { id: 8, icon: '🪢', name: 'العقد والربطات', nameEn: 'Knots & Lashing', progress: 70 },
    ],
    activities: [
        { id: 1, type: 'achievement', title: 'زرعت 50 شجرة في حملة البيئة', titleEn: 'Planted 50 trees in environmental campaign', date: '2024-12-10' },
        { id: 2, type: 'event', title: 'حضور المخيم العالمي الكبير', titleEn: 'Attended World Jamboree', date: '2024-08-05' },
        { id: 3, type: 'badge', title: 'حصلت على شارة الإسعافات الأولية', titleEn: 'Earned First Aid badge', date: '2024-06-20' },
        { id: 4, type: 'award', title: 'جائزة رسل السلام من WOSM', titleEn: 'Messenger of Peace award from WOSM', date: '2024-04-15' },
    ],
};

export function AuthProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<AuthState>({
        user: null,
        isAuthenticated: false,
        isLoading: true,
    });

    // Check for existing session on mount
    useEffect(() => {
        try {
            const savedSession = localStorage.getItem('scout-auth-session');
            if (savedSession) {
                const user = JSON.parse(savedSession) as User;
                setState({ user, isAuthenticated: true, isLoading: false });
            } else {
                setState(prev => ({ ...prev, isLoading: false }));
            }
        } catch {
            setState(prev => ({ ...prev, isLoading: false }));
        }
    }, []);

    const saveSession = (user: User) => {
        localStorage.setItem('scout-auth-session', JSON.stringify(user));
        setState({ user, isAuthenticated: true, isLoading: false });
    };

    const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
        await new Promise(resolve => setTimeout(resolve, 1500));

        if (email === 'demo@scoutworld.org' && password === 'Scout2025!') {
            saveSession(DEMO_USER);
            return { success: true };
        }

        if (email && password.length >= 6) {
            saveSession({ ...DEMO_USER, email });
            return { success: true };
        }

        return { success: false, error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' };
    };

    const register = async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
        await new Promise(resolve => setTimeout(resolve, 1500));

        if (email === 'demo@scoutworld.org') {
            return { success: false, error: 'البريد الإلكتروني مسجل مسبقاً' };
        }

        if (!name || name.length < 3) {
            return { success: false, error: 'الاسم يجب أن يكون 3 أحرف على الأقل' };
        }

        if (password.length < 8) {
            return { success: false, error: 'كلمة المرور يجب أن تكون 8 أحرف على الأقل' };
        }

        const newUser: User = {
            ...DEMO_USER,
            id: Date.now().toString(),
            name,
            email,
            joinDate: new Date().toISOString().split('T')[0],
            achievements: [],
            activities: [],
        };

        saveSession(newUser);
        return { success: true };
    };

    const logout = () => {
        localStorage.removeItem('scout-auth-session');
        setState({ user: null, isAuthenticated: false, isLoading: false });
    };

    const forgotPassword = async (email: string): Promise<{ success: boolean; error?: string }> => {
        await new Promise(resolve => setTimeout(resolve, 1500));

        if (!email || !email.includes('@')) {
            return { success: false, error: 'البريد الإلكتروني غير صالح' };
        }

        return { success: true };
    };

    const socialLogin = async (provider: 'google' | 'facebook' | 'apple'): Promise<void> => {
        await new Promise(resolve => setTimeout(resolve, 1000));

        const names: Record<string, string> = {
            google: 'مستخدم جوجل',
            facebook: 'مستخدم فيسبوك',
            apple: 'مستخدم آبل',
        };

        saveSession({ ...DEMO_USER, name: names[provider] });
    };

    const updateProfile = (updates: Partial<User>) => {
        if (state.user) {
            const updatedUser = { ...state.user, ...updates };
            saveSession(updatedUser);
        }
    };

    return (
        <AuthContext.Provider value={{
            ...state,
            login,
            register,
            logout,
            forgotPassword,
            socialLogin,
            updateProfile,
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
