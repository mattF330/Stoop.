-- Anonymous daily totals: how many visits, sample-data tries and sign-ups, by where they came from.
-- Stores no visitor ids or IP addresses. The browser can only add 1 through count_event; it cannot read or edit totals.
create table public.site_counts (
  day date not null default current_date,
  event text not null,
  source text not null,
  n int not null default 0,
  primary key (day, event, source)
);
alter table public.site_counts enable row level security;
revoke all on public.site_counts from anon, authenticated;

create or replace function public.count_event(p_event text, p_source text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_event is null or p_event not in ('visit','try','signup_page','signup_sent') then return; end if;
  insert into public.site_counts as c (day, event, source, n)
  values (current_date, p_event, case when p_source in ('ig','tiktok','x','reddit','bp','email','search','direct') then p_source else 'other' end, 1)
  on conflict (day, event, source) do update set n = c.n + 1;
end $$;
revoke all on function public.count_event(text, text) from public;
grant execute on function public.count_event(text, text) to anon, authenticated;
