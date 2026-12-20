import test from "node:test";
import assert from "node:assert/strict";
import { ADMIN_EMAIL, authorizedGoogleAdmin, serviceHeaders } from "../lib/smart-access-policy.ts";
const user={id:"12345678-1234-1234-1234-123456789abc",email:ADMIN_EMAIL,email_confirmed_at:"2026-12-20T00:00:00Z",app_metadata:{provider:"google"},identities:[{provider:"google",identity_data:{email:ADMIN_EMAIL,email_verified:true}}]};
test("new Supabase secret uses apikey only",()=>{
  const h=serviceHeaders("sb_secret_test_placeholder");
  assert.equal(h.apikey,"sb_secret_test_placeholder");
  assert.ok(!("Authorization" in h));
});
test("legacy server JWT supports Bearer",()=>assert.equal(serviceHeaders("test.payload.signature").Authorization,"Bearer test.payload.signature"));
test("reject publishable/invalid credentials in privileged client",()=>{
  for(const key of ["sb_publishable_test","", "garbage"]) assert.throws(()=>serviceHeaders(key));
});
test("verified selected Google identity is allowed",()=>assert.deepEqual(authorizedGoogleAdmin(user),{id:user.id,email:ADMIN_EMAIL}));
test("other email, missing confirmation or non-Google provider are denied",()=>{
  for(const v of [null, {...user,email:"other@example.invalid"},{...user,email_confirmed_at:null},{...user,app_metadata:{provider:"email"}}]) assert.equal(authorizedGoogleAdmin(v),null);
});
test("linked identity must match and be verified, UUID must be valid",()=>{
  assert.equal(authorizedGoogleAdmin({...user,identities:[{provider:"google",identity_data:{email:"other@example.invalid",email_verified:true}}]}),null);
  assert.equal(authorizedGoogleAdmin({...user,identities:[{provider:"google",identity_data:{email:ADMIN_EMAIL,email_verified:false}}]}),null);
  assert.equal(authorizedGoogleAdmin({...user,id:"bad-id"}),null);
});
