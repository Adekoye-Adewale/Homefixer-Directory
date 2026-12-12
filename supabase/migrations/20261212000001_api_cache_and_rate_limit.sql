-- API response cache (replaces Upstash Redis for Google Places & Geocoding cache)
create table if not exists public.api_cache (
    key text primary key,
    value jsonb not null,
    expires_at timestamptz not null,
    updated_at timestamptz not null default now()
);

create index if not exists api_cache_expires_at_idx on public.api_cache (expires_at);

-- Fixed-window rate limiter table (replaces Upstash Redis rate limiting)
create table if not exists public.rate_limits (
    key text primary key,
    count integer not null default 1,
    reset_at timestamptz not null
);

-- Atomic fixed-window rate limit check
create or replace function public.check_rate_limit(
    p_key text,
    p_limit integer default 10,
    p_window_seconds integer default 60
)
returns table (
    allowed boolean,
    remaining integer,
    current_count integer
)
language plpgsql
security definer
set search_path = public
as $$
declare
    v_now timestamptz := now();
    v_count integer;
begin
    insert into public.rate_limits (key, count, reset_at)
    values (p_key, 1, v_now + make_interval(secs => p_window_seconds))
    on conflict (key) do update
    set
        count = case
            when public.rate_limits.reset_at <= v_now then 1
            else public.rate_limits.count + 1
        end,
        reset_at = case
            when public.rate_limits.reset_at <= v_now then v_now + make_interval(secs => p_window_seconds)
            else public.rate_limits.reset_at
        end
    returning public.rate_limits.count into v_count;

    return query
    select
        (v_count <= p_limit) as allowed,
        greatest(0, p_limit - v_count) as remaining,
        v_count as current_count;
end;
$$;
