
CREATE TABLE public.scout_groups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  name_ar text NOT NULL,
  description_ar text,
  logo_url text,
  gradient_from text NOT NULL DEFAULT '270 100% 25%',
  gradient_to text NOT NULL DEFAULT '270 60% 45%',
  is_active boolean NOT NULL DEFAULT true,
  subscription_active boolean NOT NULL DEFAULT true,
  subscription_expires_at timestamp with time zone,
  grace_period_days integer NOT NULL DEFAULT 30,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.scout_groups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Scout groups are publicly readable" ON public.scout_groups FOR SELECT USING (true);
CREATE POLICY "Admins can manage scout groups" ON public.scout_groups FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));
