-- Cover foreign keys reported by the performance advisor.
create index if not exists cta_audit_log_admin_id_idx on smart_access.audit_log(admin_id);
create index if not exists cta_disclaimer_acceptances_version_idx on smart_access.disclaimer_acceptances(version);
create index if not exists cta_visit_history_publication_version_idx on smart_access.visit_history(publication_version);
create index if not exists cta_visitor_sessions_acceptance_id_idx on smart_access.visitor_sessions(acceptance_id);
