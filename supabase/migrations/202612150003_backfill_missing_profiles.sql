insert into public.profiles (id, email, full_name, company)
select
  users.id,
  users.email,
  coalesce(users.raw_user_meta_data ->> 'full_name', ''),
  coalesce(users.raw_user_meta_data ->> 'company', '')
from auth.users users
left join public.profiles profiles on profiles.id = users.id
where profiles.id is null
on conflict (id) do nothing;
