-- Review only. Apply after schema-review.sql and validate in isolated staging.
begin;
grant usage on schema smart_access to service_role;
grant select,insert,update,delete on all tables in schema smart_access to service_role;
create or replace function public.cta_access_register(p_name text,p_email text,p_org text,p_hash text,p_notice text,p_publication text,p_analytics boolean)
returns boolean language plpgsql security invoker set search_path='' as $$
declare v uuid; a uuid; s uuid;
begin
 if length(trim(p_name)) not between 2 and 150 or length(p_email) not between 3 and 254 or length(p_org)>200 or p_hash !~ '^[a-f0-9]{64}$' then raise exception 'invalid registration'; end if;
 insert into smart_access.visitors(full_name,email,organization) values(trim(p_name),lower(trim(p_email)),nullif(trim(p_org),'')) returning id into v;
 insert into smart_access.disclaimer_acceptances(visitor_id,version,analytics_opt_in) values(v,p_notice,p_analytics) returning id into a;
 insert into smart_access.visitor_sessions(visitor_id,token_hash,acceptance_id,expires_at) values(v,p_hash,a,now()+interval '30 days') returning id into s;
 insert into smart_access.visit_history(session_id,publication_version) values(s,p_publication);
 return true;
end $$;
create or replace function public.cta_access_session(p_hash text,p_notice text)
returns jsonb language sql security invoker set search_path='' as $$
 select jsonb_build_object('accepted',true,'analytics',a.analytics_opt_in)
 from smart_access.visitor_sessions s join smart_access.disclaimer_acceptances a on a.id=s.acceptance_id
 where s.token_hash=p_hash and s.revoked_at is null and s.expires_at>now() and a.version=p_notice
$$;
create or replace function public.cta_access_events(p_hash text,p_notice text,p_publication text,p_events jsonb)
returns boolean language plpgsql security invoker set search_path='' as $$
declare sid uuid; vid uuid;
begin
 if jsonb_typeof(p_events)<>'array' or jsonb_array_length(p_events) not between 1 and 40 then return false; end if;
 select s.id into sid from smart_access.visitor_sessions s join smart_access.disclaimer_acceptances a on a.id=s.acceptance_id
 where s.token_hash=p_hash and s.revoked_at is null and s.expires_at>now() and a.version=p_notice and a.analytics_opt_in for update of s;
 if sid is null then return false; end if;
 select id into vid from smart_access.visit_history where session_id=sid and publication_version=p_publication and last_seen_at>now()-interval '30 minutes' order by last_seen_at desc limit 1;
 if vid is null then insert into smart_access.visit_history(session_id,publication_version) values(sid,p_publication) returning id into vid; end if;
 insert into smart_access.tracking_events(id,visit_id,block_id,event_type,target,active_seconds)
 select x.id,vid,x.block_id,x.event_type,null,case when x.event_type='active_time' then x.active_seconds else 0 end
 from jsonb_to_recordset(p_events) as x(id uuid,block_id text,event_type text,active_seconds integer) on conflict(id) do nothing;
 update smart_access.visit_history set last_seen_at=now() where id=vid;
 return true;
end $$;
create or replace function public.cta_admin_report(p_admin uuid)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare report jsonb;
begin
 if not exists(select 1 from smart_access.admin_roles r join auth.users u on u.id=r.user_id where r.user_id=p_admin and r.role='super_admin' and r.revoked_at is null and lower(u.email)='aimindsetdaily@gmail.com' and u.email_confirmed_at is not null) then raise exception 'forbidden'; end if;
 insert into smart_access.audit_log(admin_id,action,object_type) values(p_admin,'report_view','visitor_analytics');
 select jsonb_build_object(
 'registered',(select count(*) from smart_access.visitors),
 'sessions',(select count(*) from smart_access.visit_history),
 'today_utc',(select count(*) from smart_access.visit_history where started_at>=date_trunc('day',now() at time zone 'UTC') at time zone 'UTC'),
 'organizations',(select count(distinct lower(organization)) from smart_access.visitors),
 'active_seconds',(select coalesce(sum(active_seconds),0) from smart_access.tracking_events),
 'blocks',(select coalesce(jsonb_agg(to_jsonb(b)),'[]'::jsonb) from (select block_id,count(distinct visit_id) as visits,sum(active_seconds) as seconds from smart_access.tracking_events where block_id is not null group by block_id) b),
 'visitors',(select coalesce(jsonb_agg(to_jsonb(v)),'[]'::jsonb) from (select id,full_name,email,organization,created_at from smart_access.visitors order by created_at desc limit 100) v),
 'publications',(select coalesce(jsonb_agg(to_jsonb(p)),'[]'::jsonb) from (select version,commit_sha,deployment_id,published_at,status,description from smart_access.publications order by published_at desc nulls last limit 50) p)
 ) into report;
 return report;
end $$;
revoke all on function public.cta_access_register(text,text,text,text,text,text,boolean),public.cta_access_session(text,text),public.cta_access_events(text,text,text,jsonb),public.cta_admin_report(uuid) from public,anon,authenticated;
grant execute on function public.cta_access_register(text,text,text,text,text,text,boolean),public.cta_access_session(text,text),public.cta_access_events(text,text,text,jsonb),public.cta_admin_report(uuid) to service_role;
commit;
