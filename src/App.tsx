import { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

// Professional Deployment Fix: Correct i18n and Logo paths
import "./i18n/config"; 
import logoImage from "@/assets/مدينة الفهود الكشفية الأرشادية لذوي الهمم والأسوياء_1.png";

// Providers
import { CartProvider } from './contexts/CartContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AccessibilityProvider } from './contexts/AccessibilityContext';
import { CurrencyProvider } from './contexts/CurrencyContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ScrollToTop from './components/ScrollToTop';
import AIAssistantWidget from './components/AIAssistantWidget';
import SignLanguageWidget from './components/SignLanguageWidget';

// Lazy loading for better performance
const Index = lazy(() => import('./pages/Index'));
import Home from './pages/Home';
const Newsroom = lazy(() => import('./pages/Newsroom'));
const Treehouse = lazy(() => import('./pages/Treehouse'));
const WoodBadge = lazy(() => import('./pages/WoodBadge'));
import Accessibility from './pages/Accessibility';
const Shop = lazy(() => import('./pages/Shop'));
const Auth = lazy(() => import('./pages/Auth'));
const Profile = lazy(() => import('./pages/Profile'));
const Academy = lazy(() => import('./pages/Academy'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Contact = lazy(() => import('./pages/Contact'));
const Events = lazy(() => import('./pages/Events'));
const Games = lazy(() => import('./pages/Games'));
const GroupMagazine = lazy(() => import('./pages/GroupMagazine'));
const InclusiveLibrary = lazy(() => import('./pages/InclusiveLibrary'));
const Library = lazy(() => import('./pages/Library'));
const PDFLibrary = lazy(() => import('./pages/PDFLibrary'));
const Store = lazy(() => import('./pages/Store'));
const VisualTraining = lazy(() => import('./pages/VisualTraining'));
const WhatWeDo = lazy(() => import('./pages/WhatWeDo'));
const WhoWeAre = lazy(() => import('./pages/WhoWeAre'));
import Programs from './pages/Programs';
const ProgramDetail = lazy(() => import('./pages/ProgramDetail'));
import GroupDetail from './pages/GroupDetail';
const SDGDetail = lazy(() => import('./pages/SDGDetail'));
const NotFound = lazy(() => import('./pages/NotFound'));

const PageTransition = ({ children }: { children: React.ReactNode }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
    >
        {children}
    </motion.div>
);

const AppContent = () => {
    const { i18n } = useTranslation();
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        const dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.dir = dir;
        document.documentElement.lang = i18n.language;
    }, [i18n.language]);

    return (
        <div className={`min-h-screen bg-slate-950 text-white selection:bg-purple-500/30 ${i18n.language === 'ar' ? 'font-cairo' : 'font-inter'}`}>
            <Router>
                <ScrollToTop />
                <Navbar />
                <main className="pt-20">
                    <Suspense fallback={
                        <div className="flex items-center justify-center min-h-[60vh]">
                            <div className="w-12 h-12 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
                        </div>
                    }>
                        <AnimatePresence mode="wait">
                            <Routes>
                                {/* Main Routes */}
                                <Route path="/" element={<PageTransition><Index /></PageTransition>} />
                                <Route path="/home" element={<PageTransition><Home /></PageTransition>} />
                                <Route path="/newsroom" element={<PageTransition><Newsroom /></PageTransition>} />
                                <Route path="/treehouse" element={<PageTransition><Treehouse /></PageTransition>} />
                                <Route path="/wood-badge" element={<PageTransition><WoodBadge /></PageTransition>} />
                                <Route path="/accessibility" element={<PageTransition><Accessibility /></PageTransition>} />
                                <Route path="/shop" element={<PageTransition><Shop /></PageTransition>} />
                                <Route path="/store" element={<PageTransition><Store /></PageTransition>} />
                                <Route path="/programs" element={<PageTransition><Programs /></PageTransition>} />
                                <Route path="/programs/:id" element={<PageTransition><ProgramDetail /></PageTransition>} />
                                <Route path="/groups/:id" element={<PageTransition><GroupDetail /></PageTransition>} />
                                <Route path="/sdgs/:id" element={<PageTransition><SDGDetail /></PageTransition>} />
                                
                                {/* New Scouting Modules */}
                                <Route path="/academy" element={<PageTransition><Academy /></PageTransition>} />
                                <Route path="/visual-training" element={<PageTransition><VisualTraining /></PageTransition>} />
                                <Route path="/library" element={<PageTransition><Library /></PageTransition>} />
                                <Route path="/pdf-library" element={<PageTransition><PDFLibrary /></PageTransition>} />
                                <Route path="/inclusive-library" element={<PageTransition><InclusiveLibrary /></PageTransition>} />
                                <Route path="/games" element={<PageTransition><Games /></PageTransition>} />
                                <Route path="/events" element={<PageTransition><Events /></PageTransition>} />
                                <Route path="/magazine" element={<PageTransition><GroupMagazine /></PageTransition>} />
                                
                                {/* Info & Support */}
                                <Route path="/what-we-do" element={<PageTransition><WhatWeDo /></PageTransition>} />
                                <Route path="/who-we-are" element={<PageTransition><WhoWeAre /></PageTransition>} />
                                <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
                                
                                {/* Auth & User */}
                                <Route path="/auth" element={<PageTransition><Auth /></PageTransition>} />
                                <Route
                                    path="/profile"
                                    element={isAuthenticated ? <PageTransition><Profile /></PageTransition> : <Navigate to="/auth" replace />}
                                />
                                <Route path="/checkout" element={<PageTransition><Checkout /></PageTransition>} />
                                <Route path="/admin" element={<PageTransition><AdminDashboard /></PageTransition>} />
                                
                                {/* 404 */}
                                <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
                            </Routes>
                        </AnimatePresence>
                    </Suspense>
                </main>
                <Footer />
                <CartDrawer />
                <AIAssistantWidget />
                <SignLanguageWidget />
            </Router>
        </div>
    );
};

function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <AccessibilityProvider>
                    <CurrencyProvider>
                        <AppContent />
                    </CurrencyProvider>
                </AccessibilityProvider>
            </CartProvider>
        </AuthProvider>
    );
}

export default App;
