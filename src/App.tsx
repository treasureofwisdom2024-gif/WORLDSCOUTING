import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './i18n/config';
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import Newsroom from './pages/Newsroom';
import Treehouse from './pages/Treehouse';
import WoodBadge from './pages/WoodBadge';
import Accessibility from './pages/Accessibility';
import Shop from './pages/Shop';
import Auth from './pages/Auth';
import Profile from './pages/Profile';

const AppContent = () => {
    const { i18n } = useTranslation();
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        const dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.dir = dir;
        document.documentElement.lang = i18n.language;
    }, [i18n.language]);

    return (
        <div className={`min-h-screen bg-slate-950 text-white ${i18n.language === 'ar' ? 'font-cairo' : 'font-inter'}`}>
            <CartProvider>
                <Router>
                    <Navbar />
                    <main>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/newsroom" element={<Newsroom />} />
                            <Route path="/treehouse" element={<Treehouse />} />
                            <Route path="/wood-badge" element={<WoodBadge />} />
                            <Route path="/accessibility" element={<Accessibility />} />
                            <Route path="/shop" element={<Shop />} />
                            <Route path="/auth" element={<Auth />} />
                            <Route
                                path="/profile"
                                element={isAuthenticated ? <Profile /> : <Navigate to="/auth" replace />}
                            />
                        </Routes>
                    </main>
                    <Footer />
                    <CartDrawer />
                </Router>
            </CartProvider>
        </div>
    );
};

function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
}

export default App;
