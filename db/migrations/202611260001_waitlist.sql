create extension if not exists pgcrypto;

create table if not exists public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (email = lower(email) and char_length(email) <= 254),
  robot_idea text null check (robot_idea is null or char_length(robot_idea) <= 500),
  robot_name text null check (robot_name is null or char_length(robot_name) <= 48),
  source text not null default 'homepage' check (char_length(source) <= 80),
  created_at timestamptz not null default now()
);

create table if not exists public.waitlist_rate_limits (
  rate_key text primary key,
  window_started_at timestamptz not null,
  requests integer not null check (requests >= 1)
);

create or replace function public.consume_waitlist_rate_limit(
  p_key text,
  p_window_seconds integer,
  p_max_requests integer
) returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  current_requests integer;
begin
  delete from public.waitlist_rate_limits
  where window_started_at <= clock_timestamp() - make_interval(secs => p_window_seconds)
    and rate_key <> p_key;

  insert into public.waitlist_rate_limits (rate_key, window_started_at, requests)
  values (p_key, clock_timestamp(), 1)
  on conflict (rate_key) do update
  set requests = case
        when public.waitlist_rate_limits.window_started_at <= clock_timestamp() - make_interval(secs => p_window_seconds) then 1
        else public.waitlist_rate_limits.requests + 1
      end,
      window_started_at = case
        when public.waitlist_rate_limits.window_started_at <= clock_timestamp() - make_interval(secs => p_window_seconds) then clock_timestamp()
        else public.waitlist_rate_limits.window_started_at
      end
  returning requests into current_requests;

  return current_requests <= p_max_requests;
end;
$$;

revoke all on function public.consume_waitlist_rate_limit(text, integer, integer) from public;
