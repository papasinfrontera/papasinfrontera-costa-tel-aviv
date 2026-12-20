-- Execute only after the four reviewed SQL files are applied to the target project.
-- Test with isolated synthetic identities and roll back every inserted record.
begin;
-- No direct visitor table or privileged RPC access for browser roles.
do $$
begin
 if has_table_privilege('anon','smart_access.visitors','select') or has_table_privilege('authenticated','smart_access.visitors','select')
 then raise exception 'Unexpected visitor table access'; end if;
 if has_function_privilege('anon','public.cta_access_register(text,text,text,text,text,text,boolean)','execute')
 or has_function_privilege('authenticated','public.cta_admin_report(uuid)','execute')
 or has_function_privilege('anon','public.cta_admin_export(uuid,uuid,integer)','execute')
 or has_function_privilege('authenticated','public.cta_admin_bootstrap(uuid)','execute')
 then raise exception 'Unexpected RPC permission'; end if;
end $$;
set local role service_role;
do $$
declare h1 text:=replace(gen_random_uuid()::text,'-','')||replace(gen_random_uuid()::text,'-','');
 h2 text:=replace(gen_random_uuid()::text,'-','')||replace(gen_random_uuid()::text,'-','');
 e uuid:=gen_random_uuid(); event jsonb; n integer; s jsonb;
begin
 if public.cta_access_session(h1,'institutional-2026-12-v1') is not null then raise exception 'Unknown session accepted'; end if;
 if not public.cta_access_register('CTA Test Opt In','cta-test-in@example.invalid','Test',h1,'institutional-2026-12-v1','V1.23.0',true) then raise exception 'Opt-in registration failed'; end if;
 s:=public.cta_access_session(h1,'institutional-2026-12-v1');
 if s is distinct from '{"accepted":true,"analytics":true}'::jsonb then raise exception 'Opt-in session failed'; end if;
 event:=jsonb_build_array(jsonb_build_object('id',e,'block_id','vision','event_type','active_time','active_seconds',10));
 if not public.cta_access_events(h1,'institutional-2026-12-v1','V1.23.0',event) then raise exception 'Tracking failed'; end if;
 if not public.cta_access_events(h1,'institutional-2026-12-v1','V1.23.0',event) then raise exception 'Idempotent retry failed'; end if;
 select count(*) into n from smart_access.tracking_events where id=e and active_seconds=10;
 if n<>1 then raise exception 'Event not persisted exactly once'; end if;
 if not public.cta_access_register('CTA Test Opt Out','cta-test-out@example.invalid','',h2,'institutional-2026-12-v1','V1.23.0',false) then raise exception 'Opt-out registration failed'; end if;
 s:=public.cta_access_session(h2,'institutional-2026-12-v1');
 if s is distinct from '{"accepted":true,"analytics":false}'::jsonb then raise exception 'Opt-out session failed'; end if;
 if public.cta_access_events(h2,'institutional-2026-12-v1','V1.23.0',event) then raise exception 'Analytics without consent allowed'; end if;
 update smart_access.visitor_sessions set revoked_at=now() where token_hash=h1;
 if public.cta_access_session(h1,'institutional-2026-12-v1') is not null then raise exception 'Revoked session accepted'; end if;
 if public.cta_admin_bootstrap(gen_random_uuid()) then raise exception 'Unrecognized admin was granted access'; end if;
 raise notice 'Smart Access database acceptance checks passed';
end $$;
rollback;
