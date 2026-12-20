-- Apply after schema-review.sql and rpc-review.sql, only after review.
begin;
create or replace function public.cta_admin_journey(p_admin uuid,p_visitor uuid)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare result jsonb;
begin
 if not exists(select 1 from smart_access.admin_roles r join auth.users u on u.id=r.user_id where r.user_id=p_admin and r.role='super_admin' and r.revoked_at is null and lower(u.email)='aimindsetdaily@gmail.com' and u.email_confirmed_at is not null) then raise exception 'forbidden'; end if;
 insert into smart_access.audit_log(admin_id,action,object_type,object_id) values(p_admin,'journey_view','visitor',p_visitor::text);
 select jsonb_build_object('visitor',to_jsonb(v),'visits',(select count(*) from smart_access.visit_history h join smart_access.visitor_sessions s on s.id=h.session_id where s.visitor_id=v.id),'blocks',(select coalesce(jsonb_agg(to_jsonb(b)),'[]'::jsonb) from (select e.block_id,sum(e.active_seconds) seconds,count(distinct h.id) visits from smart_access.tracking_events e join smart_access.visit_history h on h.id=e.visit_id join smart_access.visitor_sessions s on s.id=h.session_id where s.visitor_id=v.id and e.block_id is not null group by e.block_id) b),'events',(select coalesce(jsonb_agg(to_jsonb(z) order by z.received_at desc),'[]'::jsonb) from (select e.block_id,e.event_type,e.received_at,h.publication_version from smart_access.tracking_events e join smart_access.visit_history h on h.id=e.visit_id join smart_access.visitor_sessions s on s.id=h.session_id where s.visitor_id=v.id and e.event_type<>'active_time' order by e.received_at desc limit 200) z)) into result from smart_access.visitors v where v.id=p_visitor;
 return result;
end $$;
create or replace function public.cta_admin_export(p_admin uuid,p_after uuid,p_limit integer)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare result jsonb;
begin
 if not exists(select 1 from smart_access.admin_roles r join auth.users u on u.id=r.user_id where r.user_id=p_admin and r.role='super_admin' and r.revoked_at is null and lower(u.email)='aimindsetdaily@gmail.com' and u.email_confirmed_at is not null) then raise exception 'forbidden'; end if;
 if p_limit not between 1 and 500 then raise exception 'invalid limit'; end if;
 insert into smart_access.audit_log(admin_id,action,object_type) values(p_admin,'export_page','visitor');
 select coalesce(jsonb_agg(to_jsonb(v) order by v.id),'[]'::jsonb) into result from (select id,full_name,email,organization,created_at from smart_access.visitors where p_after is null or id>p_after order by id limit p_limit) v;
 return result;
end $$;
revoke all on function public.cta_admin_journey(uuid,uuid),public.cta_admin_export(uuid,uuid,integer) from public,anon,authenticated;
grant execute on function public.cta_admin_journey(uuid,uuid),public.cta_admin_export(uuid,uuid,integer) to service_role;
commit;
