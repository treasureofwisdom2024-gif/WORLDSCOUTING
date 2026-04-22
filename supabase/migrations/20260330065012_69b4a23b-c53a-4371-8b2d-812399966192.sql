-- Create content_library table for the 520 index
CREATE TABLE public.content_library (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  url TEXT,
  source TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.content_library ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Content is publicly readable"
  ON public.content_library FOR SELECT
  USING (true);

-- Full text search index
CREATE INDEX idx_content_library_category ON public.content_library (category);
CREATE INDEX idx_content_library_source ON public.content_library (source);