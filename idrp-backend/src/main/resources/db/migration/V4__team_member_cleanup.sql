-- Ravi Dalavayi and Sunita Hebli have no LinkedIn profile: clear the
-- placeholder link (the LinkedIn home page) so the card hides the button.
UPDATE public.team_members
SET linkedin_url = NULL, updated_at = now()
WHERE member_name IN ('Mr. Ravi Dalavayi', 'Ms. Sunita Hebli')
  AND linkedin_url IN ('https://www.linkedin.com/', 'https://www.linkedin.com');

-- Title fix: "Miss." -> "Ms." (skipped if a "Ms." row already exists).
UPDATE public.team_members
SET member_name = 'Ms. Khushi Koppad', updated_at = now()
WHERE member_name = 'Miss. Khushi Koppad'
  AND NOT EXISTS (SELECT 1 FROM public.team_members WHERE member_name = 'Ms. Khushi Koppad');
