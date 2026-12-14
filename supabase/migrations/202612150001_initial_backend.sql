create extension if not exists pgcrypto;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null default '',
  company text not null default '',
  account_status text not null default 'pending'
    check (account_status in ('pending', 'approved', 'suspended')),
  role text not null default 'client'
    check (role in ('client', 'admin')),
  created_at timestamptz not null default now()
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null default '',
  company text not null default '',
  service text not null,
  details text not null,
  status text not null default 'new'
    check (status in ('new', 'contacted', 'qualified', 'closed')),
  created_at timestamptz not null default now()
);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text not null default '',
  phone text not null default '',
  preferred_date date not null,
  preferred_time text not null,
  details text not null default '',
  status text not null default 'requested'
    check (status in ('requested', 'confirmed', 'declined', 'completed')),
  created_at timestamptz not null default now()
);

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  consented_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table public.client_projects (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles (id) on delete cascade,
  name text not null,
  status text not null default 'planning'
    check (status in ('planning', 'in_progress', 'on_hold', 'completed')),
  summary text not null default '',
  next_step text not null default '',
  updated_at timestamptz not null default now()
);

create table public.submission_limits (
  fingerprint text not null,
  submission_type text not null
    check (submission_type in ('lead', 'booking', 'newsletter')),
  window_started_at timestamptz not null,
  submissions integer not null default 1,
  primary key (fingerprint, submission_type)
);

create index leads_created_at_idx on public.leads (created_at desc);
create index bookings_created_at_idx on public.bookings (created_at desc);
create index profiles_status_idx on public.profiles (account_status, created_at desc);
create index client_projects_client_idx on public.client_projects (client_id);

create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name, company)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'company', '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create function public.allow_public_submission(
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
  if submission_type not in ('lead', 'booking', 'newsletter') then
    return false;
  end if;

  insert into public.submission_limits (
    fingerprint, submission_type, window_started_at, submissions
  )
  values (fingerprint, submission_type, date_trunc('minute', now()), 1)
  on conflict (fingerprint, submission_type) do update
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

revoke all on function public.allow_public_submission(text, text) from public, anon, authenticated;
grant execute on function public.allow_public_submission(text, text) to service_role;

create function public.submit_public_lead(
  p_fingerprint text,
  p_name text,
  p_email text,
  p_phone text,
  p_company text,
  p_service text,
  p_details text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  inserted_id uuid;
begin
  if length(p_name) not between 2 and 120
    or length(p_email) not between 3 and 254
    or length(p_phone) > 40
    or length(p_company) > 160
    or length(p_service) not between 1 and 100
    or length(p_details) not between 10 and 5000 then
    raise exception 'invalid_submission';
  end if;
  if not public.allow_public_submission(p_fingerprint, 'lead') then
    return jsonb_build_object('allowed', false);
  end if;
  insert into public.leads (name, email, phone, company, service, details)
  values (p_name, p_email, p_phone, p_company, p_service, p_details)
  returning id into inserted_id;
  return jsonb_build_object('allowed', true, 'id', inserted_id);
end;
$$;

create function public.submit_public_booking(
  p_fingerprint text,
  p_name text,
  p_email text,
  p_phone text,
  p_company text,
  p_preferred_date date,
  p_preferred_time text,
  p_details text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  inserted_id uuid;
begin
  if length(p_name) not between 2 and 120
    or length(p_email) not between 3 and 254
    or length(p_phone) > 40
    or length(p_company) > 160
    or p_preferred_date < (now() at time zone 'Asia/Karachi')::date
    or length(p_preferred_time) not between 2 and 80
    or length(p_details) > 2000 then
    raise exception 'invalid_submission';
  end if;
  if not public.allow_public_submission(p_fingerprint, 'booking') then
    return jsonb_build_object('allowed', false);
  end if;
  insert into public.bookings (
    name, email, phone, company, preferred_date, preferred_time, details
  )
  values (
    p_name, p_email, p_phone, p_company, p_preferred_date, p_preferred_time, p_details
  )
  returning id into inserted_id;
  return jsonb_build_object('allowed', true, 'id', inserted_id);
end;
$$;

create function public.subscribe_newsletter(
  p_fingerprint text,
  p_email text,
  p_consented boolean
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
begin
  if length(p_email) not between 3 and 254 or not p_consented then
    raise exception 'invalid_submission';
  end if;
  if not public.allow_public_submission(p_fingerprint, 'newsletter') then
    return jsonb_build_object('allowed', false);
  end if;
  insert into public.newsletter_subscribers (email, consented_at)
  values (lower(trim(p_email)), now())
  on conflict (email) do nothing;
  return jsonb_build_object('allowed', true);
end;
$$;

revoke all on function public.submit_public_lead(text, text, text, text, text, text, text) from public;
revoke all on function public.submit_public_booking(text, text, text, text, text, date, text, text) from public;
revoke all on function public.subscribe_newsletter(text, text, boolean) from public;
grant execute on function public.submit_public_lead(text, text, text, text, text, text, text) to service_role;
grant execute on function public.submit_public_booking(text, text, text, text, text, date, text, text) to service_role;
grant execute on function public.subscribe_newsletter(text, text, boolean) to service_role;

create function public.is_approved_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
      and account_status = 'approved'
  );
$$;

revoke all on function public.is_approved_admin() from public;
grant execute on function public.is_approved_admin() to authenticated;

alter table public.profiles enable row level security;
alter table public.leads enable row level security;
alter table public.bookings enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.client_projects enable row level security;
alter table public.submission_limits enable row level security;

grant select on public.profiles to authenticated;
grant update (account_status) on public.profiles to authenticated;
grant select on public.leads to authenticated;
grant update (status) on public.leads to authenticated;
grant select on public.bookings to authenticated;
grant update (status) on public.bookings to authenticated;
grant select, delete on public.newsletter_subscribers to authenticated;
grant select, insert, update, delete on public.client_projects to authenticated;

create policy "Users can view their own profile"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()));
create policy "Admins can view all profiles"
  on public.profiles for select to authenticated
  using (public.is_approved_admin());
create policy "Admins can update profiles"
  on public.profiles for update to authenticated
  using (public.is_approved_admin())
  with check (
    role in ('client', 'admin')
    and account_status in ('pending', 'approved', 'suspended')
  );

create policy "Admins can manage leads"
  on public.leads for all to authenticated
  using (public.is_approved_admin())
  with check (public.is_approved_admin());

create policy "Admins can manage booking requests"
  on public.bookings for all to authenticated
  using (public.is_approved_admin())
  with check (public.is_approved_admin());

create policy "Admins can manage newsletter subscribers"
  on public.newsletter_subscribers for all to authenticated
  using (public.is_approved_admin())
  with check (public.is_approved_admin());

create policy "Clients can view their own projects"
  on public.client_projects for select to authenticated
  using (
    client_id = (select auth.uid())
    and exists (
      select 1 from public.profiles client
      where client.id = (select auth.uid())
        and client.account_status = 'approved'
        and client.role = 'client'
    )
  );
create policy "Admins can manage client projects"
  on public.client_projects for all to authenticated
  using (public.is_approved_admin())
  with check (
    public.is_approved_admin()
    and exists (
      select 1 from public.profiles client
      where client.id = client_id
        and client.role = 'client'
        and client.account_status = 'approved'
    )
  );
