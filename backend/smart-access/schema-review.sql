-- Smart Access V1.23.0: isolated tables, server-only access, no public visitor data.
begin;
create schema if not exists smart_access;
revoke all on schema smart_access from public, anon, authenticated;
create table smart_access.visitors (
 id uuid primary key default gen_random_uuid(), full_name text not null check(length(full_name) between 2 and 150), email text not null check(length(email) between 3 and 254), organization text check(length(organization)<=200), created_at timestamptz not null default now()
);
create table smart_access.disclaimer_versions (version text primary key, body text not null, published_at timestamptz not null default now());
create table smart_access.publications (version text primary key, commit_sha text not null, deployment_id text unique, published_at timestamptz, status text not null check(status in ('preview','ready','retired')), description text not null);
create table smart_access.disclaimer_acceptances (id uuid primary key default gen_random_uuid(), visitor_id uuid not null references smart_access.visitors on delete cascade, version text not null references smart_access.disclaimer_versions, accepted_at timestamptz not null default now(), analytics_opt_in boolean not null default false);
create table smart_access.visitor_sessions (id uuid primary key default gen_random_uuid(), visitor_id uuid not null references smart_access.visitors on delete cascade, token_hash text unique not null, acceptance_id uuid not null references smart_access.disclaimer_acceptances, expires_at timestamptz not null, revoked_at timestamptz, created_at timestamptz not null default now());
create table smart_access.visit_history (id uuid primary key default gen_random_uuid(), session_id uuid not null references smart_access.visitor_sessions on delete cascade, publication_version text not null references smart_access.publications, started_at timestamptz not null default now(), last_seen_at timestamptz not null default now(), device text check(device in ('mobile','tablet','desktop','unknown')));
create table smart_access.tracking_events (id uuid primary key, visit_id uuid not null references smart_access.visit_history on delete cascade, block_id text check(block_id in ('vision','purpose','technology-lab','reality','community','coalition','venezuela-renace','feasibility','invitation','closing')), event_type text not null check(event_type in ('block_view','active_time','explorer_open','render_view','video_open','video_play','ally_click','volunteer_open','whatsapp_click','slide_view','exit')), target text check(length(target)<=100), active_seconds integer not null default 0 check(active_seconds between 0 and 15), received_at timestamptz not null default now());
create table smart_access.admin_roles (user_id uuid primary key references auth.users on delete cascade, role text not null check(role in ('super_admin','admin')), created_at timestamptz not null default now(), revoked_at timestamptz);
create table smart_access.audit_log (id uuid primary key default gen_random_uuid(), admin_id uuid references auth.users on delete set null, action text not null, object_type text, object_id text, created_at timestamptz not null default now());
create index on smart_access.visit_history(session_id,started_at);
create index on smart_access.tracking_events(visit_id,received_at);
create index on smart_access.visitor_sessions(visitor_id);
create index on smart_access.disclaimer_acceptances(visitor_id);
do $$ declare t text; begin foreach t in array array['visitors','disclaimer_versions','publications','disclaimer_acceptances','visitor_sessions','visit_history','tracking_events','admin_roles','audit_log'] loop execute format('alter table smart_access.%I enable row level security',t); execute format('revoke all on smart_access.%I from public, anon, authenticated',t); end loop; end $$;
commit;
