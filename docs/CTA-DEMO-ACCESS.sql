-- Additive migration: existing visitor/admin history is untouched.
CREATE TABLE smart_access.site_access_mode (
  singleton boolean PRIMARY KEY DEFAULT true CHECK (singleton),
  demo_enabled boolean NOT NULL DEFAULT false,
  revision integer NOT NULL DEFAULT 1 CHECK (revision > 0),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE smart_access.site_access_mode ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON smart_access.site_access_mode FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT, UPDATE ON smart_access.site_access_mode TO service_role;
INSERT INTO smart_access.site_access_mode(singleton) VALUES(true);

CREATE FUNCTION public.cta_site_access_mode()
RETURNS jsonb LANGUAGE sql STABLE SECURITY INVOKER SET search_path TO ''
AS $function$
 SELECT jsonb_build_object('demo',demo_enabled,'revision',revision)
 FROM smart_access.site_access_mode WHERE singleton;
$function$;

CREATE FUNCTION public.cta_admin_set_demo_mode(p_admin uuid,p_demo boolean)
RETURNS jsonb LANGUAGE plpgsql SECURITY INVOKER SET search_path TO ''
AS $function$
DECLARE changed integer; result jsonb;
BEGIN
 IF p_demo IS NULL OR NOT coalesce(public.cta_admin_bootstrap(p_admin),false) THEN
  RAISE EXCEPTION 'forbidden' USING ERRCODE='42501';
 END IF;
 UPDATE smart_access.site_access_mode
 SET demo_enabled=p_demo,revision=revision+1,updated_at=now()
 WHERE singleton AND demo_enabled IS DISTINCT FROM p_demo;
 GET DIAGNOSTICS changed = ROW_COUNT;
 IF changed>0 THEN
  INSERT INTO smart_access.audit_log(admin_id,action,object_type)
  VALUES(p_admin,CASE WHEN p_demo THEN 'demo_enabled' ELSE 'demo_disabled' END,'site_access_mode');
 END IF;
 SELECT public.cta_site_access_mode() INTO result;
 IF result IS NULL THEN RAISE EXCEPTION 'missing mode'; END IF;
 RETURN result;
END;
$function$;

REVOKE ALL ON FUNCTION public.cta_site_access_mode() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.cta_admin_set_demo_mode(uuid,boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.cta_site_access_mode() TO service_role;
GRANT EXECUTE ON FUNCTION public.cta_admin_set_demo_mode(uuid,boolean) TO service_role;
