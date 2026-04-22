import { useState } from "react";
import { supabase } from '../integrations/supabase/client';
import { useTranslation } from "react-i18next";

export const useAISummary = () => {
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const { i18n } = useTranslation();

  const summarize = async (title: string, description: string | null, category: string) => {
    setLoading(true);
    setSummary(null);
    try {
      const { data, error } = await supabase.functions.invoke("summarize", {
        body: { title, description, category, language: i18n.language },
      });
      if (error) throw error;
      setSummary(data?.summary || null);
    } catch (e) {
      console.error("Summary error:", e);
      setSummary(null);
    } finally {
      setLoading(false);
    }
  };

  return { summarize, summary, loading, clearSummary: () => setSummary(null) };
};
