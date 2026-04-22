import { useLocation, Link } from "react-router-dom";

const ReturnToCityButton = () => {
  const location = useLocation();

  // Don't show on homepage
  if (location.pathname === "/") return null;

  return (
    <Link
      to="/"
      className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-secondary to-secondary/80 text-secondary-foreground px-5 py-3 rounded-full shadow-xl shadow-secondary/20 font-heading font-bold text-sm hover:scale-105 transition-transform flex items-center gap-2"
    >
      <span>🏰</span>
      <span>العودة للمدينة</span>
    </Link>
  );
};

export default ReturnToCityButton;
