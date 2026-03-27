
-- Properties table
CREATE TABLE public.properties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read of active properties"
  ON public.properties FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

-- Availability blocks table
CREATE TABLE public.availability_blocks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id uuid REFERENCES public.properties(id) ON DELETE CASCADE NOT NULL,
  start_date date NOT NULL,
  end_date date NOT NULL,
  reason text,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.availability_blocks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read of availability blocks"
  ON public.availability_blocks FOR SELECT
  TO anon, authenticated
  USING (true);

-- Seed a default property
INSERT INTO public.properties (name, description, is_active)
VALUES ('Crete Seaside Studio', 'A beautiful Mediterranean studio in Crete with pool and sea views.', true);
