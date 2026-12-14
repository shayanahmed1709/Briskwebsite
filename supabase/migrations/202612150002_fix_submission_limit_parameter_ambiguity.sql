create or replace function public.allow_public_submission(
  fingerprint text,
  submission_type text
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_count integer;
begin
  if $2 not in ('lead', 'booking', 'newsletter') then
    return false;
  end if;

  insert into public.submission_limits (
    fingerprint, submission_type, window_started_at, submissions
  )
  values ($1, $2, date_trunc('minute', now()), 1)
  on conflict on constraint submission_limits_pkey do update
  set
    window_started_at = case
      when public.submission_limits.window_started_at < now() - interval '15 minutes'
        then date_trunc('minute', now())
      else public.submission_limits.window_started_at
    end,
    submissions = case
      when public.submission_limits.window_started_at < now() - interval '15 minutes'
        then 1
      else public.submission_limits.submissions + 1
    end
  returning submissions into current_count;

  return current_count <= 5;
end;
$$;
