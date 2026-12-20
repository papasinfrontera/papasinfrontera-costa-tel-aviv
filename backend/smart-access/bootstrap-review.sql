-- Run AFTER schema-review.sql, rpc-review.sql and journey-review.sql.
-- Seed exact institutional notice and verified publication records.
begin;
insert into smart_access.disclaimer_versions(version,body)
values ('institutional-2026-12-v1',$notice$La presente plataforma constituye una propuesta conceptual, técnica y estratégica, desarrollada para visualizar un posible camino de cooperación y ejecución del proyecto Costa Tel Aviv.

Su contenido tiene carácter exclusivamente informativo, ilustrativo y propositivo. En ningún momento representa una aprobación, autorización, alianza, convenio o compromiso formal de las instituciones, organizaciones o personas mencionadas.

Las referencias a Coalición Humanitaria, Venezuela Renace y demás organizaciones e instituciones son meramente enunciativas y referenciales, incorporadas para facilitar la comprensión de un posible modelo de cooperación, respetando plenamente su autonomía, identidad y capacidad de decisión.

Los escenarios presentados están abiertos a evaluación, adaptación y validación conjunta, en caso de existir interés y voluntad de avanzar.

La aceptación de este aviso no implica aprobación del proyecto ni compromiso institucional.$notice$)
on conflict (version) do nothing;
do $$
begin
 if not exists(select 1 from smart_access.disclaimer_versions where version='institutional-2026-12-v1' and body=$notice$La presente plataforma constituye una propuesta conceptual, técnica y estratégica, desarrollada para visualizar un posible camino de cooperación y ejecución del proyecto Costa Tel Aviv.

Su contenido tiene carácter exclusivamente informativo, ilustrativo y propositivo. En ningún momento representa una aprobación, autorización, alianza, convenio o compromiso formal de las instituciones, organizaciones o personas mencionadas.

Las referencias a Coalición Humanitaria, Venezuela Renace y demás organizaciones e instituciones son meramente enunciativas y referenciales, incorporadas para facilitar la comprensión de un posible modelo de cooperación, respetando plenamente su autonomía, identidad y capacidad de decisión.

Los escenarios presentados están abiertos a evaluación, adaptación y validación conjunta, en caso de existir interés y voluntad de avanzar.

La aceptación de este aviso no implica aprobación del proyecto ni compromiso institucional.$notice$)
 then raise exception 'Disclaimer version conflicts with approved content'; end if;
end $$;
insert into smart_access.publications(version,commit_sha,deployment_id,published_at,status,description)
values
 ('V1.22.2','2fbb2111de526aaef227fd42d0386986a07d137b','dpl_3H88QSXNYNtfcmaxo5G7S1Dn8SyY','2026-12-20T18:39:53.112Z','ready','Versión institucional estable, conservada como respaldo.'),
 ('V1.23.0','ecb3665d129bb699d611df97aee1aa5259fc5fde','dpl_GhrBNv1P9hm3skJ5e5Js7UtYad6t',null,'preview','Smart Access, Super Admin y Visitor Intelligence; pendiente de validación y publicación.')
on conflict(version) do nothing;
-- Minimum read permissions required by server-only role checks.
grant usage on schema auth to service_role;
grant select(id,email,email_confirmed_at,raw_app_meta_data) on auth.users to service_role;
grant select(user_id,provider,identity_data) on auth.identities to service_role;
create or replace function public.cta_admin_bootstrap(p_admin uuid)
returns boolean language plpgsql security invoker set search_path='' as $$
declare inserted_count integer;
begin
 if not exists (
  select 1 from auth.users u join auth.identities i on i.user_id=u.id
  where u.id=p_admin and lower(u.email)='aimindsetdaily@gmail.com'
    and u.email_confirmed_at is not null and u.raw_app_meta_data->>'provider'='google'
    and i.provider='google' and lower(i.identity_data->>'email')='aimindsetdaily@gmail.com'
    and i.identity_data->>'email_verified'='true'
 ) then return false; end if;
 insert into smart_access.admin_roles(user_id,role) values(p_admin,'super_admin')
 on conflict(user_id) do nothing;
 get diagnostics inserted_count = row_count;
 if inserted_count=1 then
  insert into smart_access.audit_log(admin_id,action,object_type,object_id)
  values(p_admin,'bootstrap_verified_google_admin','admin_role',p_admin::text);
 end if;
 return exists(select 1 from smart_access.admin_roles where user_id=p_admin and role='super_admin' and revoked_at is null);
end $$;
revoke all on function public.cta_admin_bootstrap(uuid) from public,anon,authenticated;
grant execute on function public.cta_admin_bootstrap(uuid) to service_role;
commit;
-- At release time update the V1.23.0 row to the final verified commit/deployment ID
-- and set published_at/status only after publication actually succeeds.
