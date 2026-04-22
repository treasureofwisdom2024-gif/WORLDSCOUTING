import { useState, useEffect } from "react";
import { supabase } from '../../integrations/supabase/client';
import { Switch } from '../../components/ui/switch';
import { useToast } from '../../hooks/use-toast';
import { Shield, Calendar, AlertTriangle } from "lucide-react";

interface ScoutGroup {
  id: string;
  name: string;
  name_ar: string;
  subscription_active: boolean;
  subscription_expires_at: string | null;
  grace_period_days: number;
  is_active: boolean;
}

const SubscriptionManager = () => {
  const [groups, setGroups] = useState<ScoutGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    const { data } = await supabase
      .from("scout_groups")
      .select("id, name, name_ar, subscription_active, subscription_expires_at, grace_period_days, is_active")
      .order("created_at");
    if (data) setGroups(data as unknown as ScoutGroup[]);
    setLoading(false);
  };

  const toggleSubscription = async (id: string, current: boolean) => {
    const { error } = await supabase
      .from("scout_groups")
      .update({ subscription_active: !current })
      .eq("id", id);
    if (error) {
      toast({ title: "خطأ", description: error.message, variant: "destructive" });
    } else {
      toast({ title: !current ? "تم تفعيل الاشتراك" : "تم إيقاف الاشتراك" });
      fetchGroups();
    }
  };

  const toggleActive = async (id: string, current: boolean) => {
    const { error } = await supabase
      .from("scout_groups")
      .update({ is_active: !current })
      .eq("id", id);
    if (error) {
      toast({ title: "خطأ", description: error.message, variant: "destructive" });
    } else {
      toast({ title: !current ? "تم تفعيل الفوج" : "تم إخفاء الفوج" });
      fetchGroups();
    }
  };

  const getDaysRemaining = (expiresAt: string | null) => {
    if (!expiresAt) return null;
    const diff = new Date(expiresAt).getTime() - Date.now();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  if (loading) return <div className="text-center py-8 text-gray-400">جاري التحميل...</div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Shield size={18} className="text-[#622599]" />
        <h3 className="font-bold text-gray-700">إدارة اشتراكات الأفواج</h3>
        <span className="text-xs text-gray-400 mr-auto">(مخفي عن الأعضاء)</span>
      </div>

      {groups.map((group) => {
        const daysLeft = getDaysRemaining(group.subscription_expires_at);
        const isGrace = daysLeft !== null && daysLeft <= group.grace_period_days && daysLeft > 0;
        const isExpired = daysLeft !== null && daysLeft <= 0;

        return (
          <div
            key={group.id}
            className={`bg-white rounded-xl border p-5 space-y-4 ${
              isExpired ? "border-destructive/50 bg-destructive/5" : isGrace ? "border-secondary/50 bg-secondary/5" : "border-border"
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold text-foreground">{group.name_ar}</h4>
                <p className="text-xs text-muted-foreground">{group.name}</p>
              </div>
              {isExpired && (
                <span className="flex items-center gap-1 text-xs font-bold text-destructive bg-destructive/10 px-3 py-1 rounded-full">
                  <AlertTriangle size={12} /> منتهي
                </span>
              )}
              {isGrace && (
                <span className="flex items-center gap-1 text-xs font-bold text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                  <Calendar size={12} /> فترة سماح — {daysLeft} يوم
                </span>
              )}
            </div>

            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Switch
                  checked={group.subscription_active}
                  onCheckedChange={() => toggleSubscription(group.id, group.subscription_active)}
                />
                <span className="text-muted-foreground">الاشتراك</span>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={group.is_active}
                  onCheckedChange={() => toggleActive(group.id, group.is_active)}
                />
                <span className="text-muted-foreground">ظاهر للعامة</span>
              </div>
              {daysLeft !== null && daysLeft > 0 && (
                <span className="text-xs text-muted-foreground mr-auto">
                  ينتهي بعد {daysLeft} يوم
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SubscriptionManager;
