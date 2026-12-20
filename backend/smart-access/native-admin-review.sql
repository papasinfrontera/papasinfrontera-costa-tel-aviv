-- Native email/password: deny automatic role assignment.
-- Admin is provisioned explicitly by the database owner only after account creation.
create or replace function public.cta_admin_bootstrap(p_admin uuid)
returns boolean language sql stable security invoker set search_path='' as $$
 select exists(
 select 1 from smart_access.admin_roles r join auth.users u on u.id=r.user_id
 join auth.identities i on i.user_id=u.id
 where r.user_id=p_admin and r.role='super_admin' and r.revoked_at is null
 and lower(u.email)='aimindsetdaily@gmail.com' and u.email_confirmed_at is not null
 and u.raw_app_meta_data->>'provider'='email' and i.provider='email'
 and lower(i.identity_data->>'email')='aimindsetdaily@gmail.com')
$$;
revoke all on function public.cta_admin_bootstrap(uuid) from public,anon,authenticated;
grant execute on function public.cta_admin_bootstrap(uuid) to service_role;
