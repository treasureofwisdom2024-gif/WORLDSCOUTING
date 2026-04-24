import { useEffect, useState } from "react";
import { supabase } from '../integrations/supabase/client';
import { useAuth } from '../hooks/useAuth';
import { AlertTriangle, Clock } from "lucide-react";

interface ExpiringGroup {
  name_ar: string;
  daysLeft: number;
  grace_period_days: number;
}

const GracePeriodBanner = () => {
  const { isAdmin } = useAuth();
  const [expiringGroups, setExpiringGroups] = useState<ExpiringGroup[]>([]);

  useEffect(() => {
    if (!isAdmin) return;

    supabase
      .from("scout_groups")
      .select("name_ar, subscription_expires_at, grace_period_days, subscription_active")
      .eq("subscription_active", true)
      .then(({ data }: any) => {
        if (!data) return;
        const expiring = (data as unknown as Array<{
          name_ar: string;
          subscription_expires_at: string | null;
          grace_period_days: number;
        }>)
          .filter((g) => {
            if (!g.subscription_expires_at) return false;
            const days = Math.ceil(
              (new Date(g.subscription_expires_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
            );
            return days <= g.grace_period_days && days > 0;
          })
          .map((g) => ({
            name_ar: g.name_ar,
            daysLeft: Math.ceil(
              (new Date(g.subscription_expires_at!).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
            ),
            grace_period_days: g.grace_period_days,
          }));
        setExpiringGroups(expiring);
      });
  }, [isAdmin]);

  if (!isAdmin || expiringGroups.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-[200] space-y-2">
      {expiringGroups.map((g, i) => (
        <div
          key={i}
          className="bg-card border border-secondary/30 rounded-xl p-4 shadow-2xl shadow-secondary/10 animate-fade-in"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
              {g.daysLeft <= 7 ? (
                <AlertTriangle size={20} className="text-destructive" />
              ) : (
                <Clock size={20} className="text-secondary" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm text-foreground">
                ⚠️ تنبيه اشتراك — {g.name_ar}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                يتبقى <span className="font-bold text-secondary">{g.daysLeft} يوم</span> على انتهاء الاشتراك السنوي.
                يرجى التجديد قبل انتهاء فترة السماح.
              </p>
              {/* Progress bar */}
              <div className="mt-2 h-1.5 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.max(5, (g.daysLeft / g.grace_period_days) * 100)}%`,
                    background: g.daysLeft <= 7
                      ? "hsl(var(--destructive))"
                      : "hsl(var(--secondary))",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GracePeriodBanner;
