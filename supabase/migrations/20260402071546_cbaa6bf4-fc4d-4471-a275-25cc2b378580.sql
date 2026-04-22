
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX IF NOT EXISTS idx_content_library_category ON public.content_library (category);
CREATE INDEX IF NOT EXISTS idx_content_library_language ON public.content_library (language);
CREATE INDEX IF NOT EXISTS idx_content_library_title_trgm ON public.content_library USING gin (title gin_trgm_ops);
