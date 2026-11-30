-- Neuraforesight is both incubated and funded.
INSERT INTO public.startup_statuses (startup_id, status)
SELECT s.id, v.status
FROM public.startups s
CROSS JOIN (VALUES ('INCUBATED'), ('FUNDED')) AS v(status)
WHERE s.name = 'Neuraforesight Private Limited'
  AND NOT EXISTS (
      SELECT 1 FROM public.startup_statuses x WHERE x.startup_id = s.id AND x.status = v.status
  );
