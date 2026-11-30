import test from 'node:test';import assert from 'node:assert/strict';import {workerOrigin} from '../local-worker/origin.mjs';
test('only cloud workers use the exact Portal private origin; public/local compatibility remains',()=>{
 const config={origin:'https://old-gateway.test',internalOrigin:'http://mike-portal-homework.railway.internal:8080',mode:'cloud'};
 assert.equal(workerOrigin(config).origin,config.internalOrigin);assert.equal(workerOrigin({...config,mode:'local'}).origin,config.origin);
 for(const internalOrigin of ['http://evil.test:8080','http://mike-portal-homework.railway.internal.evil.test','http://user:pass@mike-portal-homework.railway.internal','http://mike-portal-homework.railway.internal/path','file:///etc/passwd'])assert.throws(()=>workerOrigin({...config,internalOrigin}));
 assert.throws(()=>workerOrigin({origin:'http://public.test'}));assert.throws(()=>workerOrigin({origin:'ftp://localhost'}));assert.equal(workerOrigin({origin:'http://127.0.0.1:8080'}).port,'8080');
});
