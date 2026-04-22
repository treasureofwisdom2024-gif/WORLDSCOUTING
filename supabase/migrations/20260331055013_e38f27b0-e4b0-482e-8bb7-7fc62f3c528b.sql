
ALTER TABLE public.content_library ADD COLUMN IF NOT EXISTS language text DEFAULT 'AR';

-- Clear existing data to reimport fresh
TRUNCATE TABLE public.content_library RESTART IDENTITY;

-- Create index on language for filtering
CREATE INDEX IF NOT EXISTS idx_content_library_language ON public.content_library(language);
