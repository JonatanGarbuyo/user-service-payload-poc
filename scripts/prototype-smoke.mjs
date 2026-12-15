import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
const origin='http://localhost:3000',email='reader-'+randomUUID()+'@example.test',password=randomUUID()+'Aa1!';
async function req(path,{method='GET',body,cookie}={}){
 const res=await fetch(origin+path,{method,redirect:'manual',headers:{origin,...(body?{'content-type':'application/json'}:{}),...(cookie?{cookie}:{})},body:body?JSON.stringify(body):undefined});
 let data;try{data=await res.json()}catch{data=null}
 console.log(method,path,res.status);
 return {res,data,cookie:res.headers.getSetCookie().map(x=>x.split(';')[0]).join('; ')};
}
const a=await req('/api/auth/sign-up/email',{method:'POST',body:{name:'Reader',email,password,role:'admin'}});
assert(a.res.ok&&a.data?.user?.id,'registration failed');
const l=await req('/api/auth/sign-in/email',{method:'POST',body:{email,password}});assert(l.res.ok&&l.cookie);
const s=await req('/api/auth/get-session',{cookie:l.cookie});assert.equal(s.data?.user?.id,a.data.user.id);assert(!String(s.data.user.role).includes('admin'));
const media=await req('/api/media',{cookie:l.cookie});assert([401,403].includes(media.res.status),'reader media access');
const denied=await req('/api/users/'+a.data.user.id,{method:'PATCH',cookie:l.cookie,body:{role:['admin']}});assert([400,401,403].includes(denied.res.status),'role update not denied');
const second=await req('/api/auth/sign-in/email',{method:'POST',body:{email,password}});assert(second.res.ok&&second.cookie);
const out=await req('/api/auth/sign-out',{method:'POST',cookie:l.cookie,body:{}});assert(out.res.ok);
assert(!(await req('/api/auth/get-session',{cookie:l.cookie})).data?.session,'revoked cookie accepted');
assert((await req('/api/auth/get-session',{cookie:second.cookie})).data?.session,'second session lost');
const same='race-'+randomUUID()+'@example.test';
const race=await Promise.all([1,2].map(()=>req('/api/auth/sign-up/email',{method:'POST',body:{name:'Race',email:same,password}})));
assert.equal(race.filter(x=>x.res.ok).length,1,'duplicate signup requires inspection');
console.log('HTTP smoke passed; manual admin and SQL gates pending.');
