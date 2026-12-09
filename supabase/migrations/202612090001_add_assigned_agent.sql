-- =============================================================================
-- Spring Pal Lead Generation Website
-- Migration: Add assigned_agent column to public.leads for admin lead allocation
-- =============================================================================

alter table public.leads
  add column if not exists assigned_agent text null;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'leads_assigned_agent_length_chk'
  ) then
    alter table public.leads
      add constraint leads_assigned_agent_length_chk
      check (assigned_agent is null or char_length(trim(assigned_agent)) between 1 and 80);
  end if;
end
$$;

comment on column public.leads.assigned_agent is 'Spring Pal sales agent allocated to follow up on this lead.';

create index if not exists leads_assigned_agent_created_at_idx
  on public.leads (assigned_agent, created_at desc)
  where assigned_agent is not null;
