import test from "node:test";
import assert from "node:assert/strict";
import { ADMIN_EMAIL, authorizedNativeAdmin, adminCredentials, serviceHeaders } from "../lib/smart-access-policy.ts";
const user={id:"12345678-1234-1234-1234-123456789abc",email:ADMIN_EMAIL,email_confirmed_at:"2026-12-20T00:00:00Z",app_metadata:{provider:"email"},identities:[{provider:"email",identity_data:{email:ADMIN_EMAIL,email_verified:true}}]};
test("new Supabase secret uses apikey only",()=>{
  const h=serviceHeaders("sb_secret_test_placeholder");
  assert.equal(h.apikey,"sb_secret_test_placeholder");
  assert.ok(!("Authorization" in h));
});
test("legacy server JWT supports Bearer",()=>assert.equal(serviceHeaders("test.payload.signature").Authorization,"Bearer test.payload.signature"));
test("reject publishable/invalid credentials in privileged client",()=>{
  for(const key of ["sb_publishable_test","", "garbage"]) assert.throws(()=>serviceHeaders(key));
});
test("confirmed selected native identity is allowed",()=>assert.deepEqual(authorizedNativeAdmin(user),{id:user.id,email:ADMIN_EMAIL}));
test("other email, missing confirmation or non-native provider are denied",()=>{
  for(const v of [null, {...user,email:"other@example.invalid"},{...user,email_confirmed_at:null},{...user,app_metadata:{provider:"google"}}]) assert.equal(authorizedNativeAdmin(v),null);
});
test("native identity must match and UUID must be valid",()=>{
  assert.equal(authorizedNativeAdmin({...user,identities:[{provider:"email",identity_data:{email:"other@example.invalid",email_verified:true}}]}),null);
  assert.equal(authorizedNativeAdmin({...user,identities:[]}),null);
  assert.equal(authorizedNativeAdmin({...user,id:"bad-id"}),null);
});

test("only fixed admin credentials are accepted",()=>{assert.equal(adminCredentials("other@example.invalid","password"),null);assert.equal(adminCredentials(ADMIN_EMAIL,""),null);assert.deepEqual(adminCredentials(ADMIN_EMAIL,"test-password"),{email:ADMIN_EMAIL,password:"test-password"});});
