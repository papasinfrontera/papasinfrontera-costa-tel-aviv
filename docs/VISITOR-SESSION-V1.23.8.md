# V1.23.8 — Fixed visitor access session

- New visitor grants expire exactly 60 minutes after registration. The cookie is persistent, secure, HttpOnly, SameSite=Lax, scoped to the originating hostname; not renewed by navigation or tracking.
- Supabase caps existing sessions to their original creation time + 60 minutes; visitor, acceptance, and visit records are retained. Expired or revoked sessions are not authorized. The Super Admin policy is unchanged.
- The client revalidates upon focus, visibility and page restoration, and reloads at the server-supplied remaining time. Temporary verification failures are distinguished from expired registration.
- Preview URLs and production have separate host-scoped cookies by design.
- SQL migration applied in Supabase migration history as `cta_visitor_session_fixed_one_hour`. Verified using a rolled-back fixture: initial 3600000 ms, valid at 3599 seconds, invalid at 3600 seconds, invalid with wrong notice or revocation, expired event rejected, zero sessions over the limit. 20 existing session records preserved at migration time.

## Applied database SQL (review and reproducibility)
```sql
CREATE OR REPLACE FUNCTION public.cta_access_register(p_name text, p_email text, p_org text, p_hash text, p_notice text, p_publication text, p_analytics boolean)
RETURNS boolean
LANGUAGE plpgsql
SET search_path TO ''
AS $function$
declare v uuid; a uuid; s uuid;
begin
 if length(trim(p_name)) not between 2 and 150 or length(p_email) not between 3 and 254 or length(p_org)>200 or p_hash !~ '^[a-f0-9]{64}$' then raise exception 'invalid registration'; end if;
 insert into smart_access.visitors(full_name,email,organization) values(trim(p_name),lower(trim(p_email)),nullif(trim(p_org),'')) returning id into v;
 insert into smart_access.disclaimer_acceptances(visitor_id,version,analytics_opt_in) values(v,p_notice,p_analytics) returning id into a;
 insert into smart_access.visitor_sessions(visitor_id,token_hash,acceptance_id,expires_at) values(v,p_hash,a,now()+interval '1 hour') returning id into s;
 insert into smart_access.visit_history(session_id,publication_version) values(s,p_publication);
 return true;
end $function$;

CREATE OR REPLACE FUNCTION public.cta_access_session(p_hash text, p_notice text)
RETURNS jsonb
LANGUAGE sql
SET search_path TO ''
AS $function$
 select jsonb_build_object('accepted',true,'analytics',a.analytics_opt_in,'remaining_ms',ceil(extract(epoch from (s.expires_at-now()))*1000)::bigint)
 from smart_access.visitor_sessions s join smart_access.disclaimer_acceptances a on a.id=s.acceptance_id
 where s.token_hash=p_hash and s.revoked_at is null and s.expires_at>now() and a.version=p_notice
$function$;

-- Adopt the approved absolute limit for existing sessions without deleting history.
UPDATE smart_access.visitor_sessions
SET expires_at=created_at+interval '1 hour'
WHERE expires_at>created_at+interval '1 hour';
```
