// Local-only throwaway prototype. Never deploy.
import {readFileSync,writeFileSync,existsSync,mkdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {randomBytes} from 'node:crypto';
import {resolve} from 'node:path';
function run(cmd,args,env=process.env,capture=false){
 const r=spawnSync(cmd,args,{env,encoding:'utf8',stdio:capture?'pipe':'inherit'});
 if(r.status!==0)throw Error(cmd+' '+args.join(' ')+' failed');
 return capture?r.stdout.trim():'';
}
const git=(...args)=>run('git',args,process.env,true);
if(git('branch','--show-current')!=='prototype/payload-auth-d1')throw Error('Wrong branch');
if(git('rev-parse','--absolute-git-dir')===git('rev-parse','--path-format=absolute','--git-common-dir'))throw Error('Separate worktree required');
const c=JSON.parse(readFileSync('wrangler.jsonc','utf8')),d=c.d1_databases?.[0],r=c.r2_buckets?.[0];
if(c.name!=='throwaway-payload-auth-local'||c.account_id||c.env||c.services||c.workers_dev!==false||c.preview_urls!==false||c.d1_databases?.length!==1||c.r2_buckets?.length!==1||d?.binding!=='D1'||d?.database_id!=='00000000-0000-4000-8000-000000000011'||d?.database_name!=='throwaway-payload-auth-local-db'||d?.remote!==false||r?.binding!=='R2'||r?.bucket_name!=='throwaway-payload-auth-local-files'||r?.remote!==false)throw Error('Unsafe config');
for(const k of Object.keys(process.env))if(/^(CLOUDFLARE_|CF_API_|WRANGLER_|PAYLOAD_|BETTER_AUTH_|DATABASE_URL$|NODE_OPTIONS$)/.test(k))throw Error('Unset inherited '+k);
for(const f of ['.env','.env.local','.env.development','.env.development.local','.env.production','.env.production.local','.dev.vars.local','.dev.vars.production'])if(existsSync(f))throw Error('Unexpected '+f);
const state=resolve('.wrangler/state/v3');
console.log(JSON.stringify({branch:git('branch','--show-current'),config:resolve('wrangler.jsonc'),state,D1:d,R2:r},null,2));
const mode=process.argv[2]??'preflight';
if(mode==='preflight')process.exit(0);
if(!['setup','dev','preview'].includes(mode))throw Error('Use preflight|setup|dev|preview');
mkdirSync('.prototype-local',{recursive:true});
const file='.prototype-local/secret';
if(!existsSync(file))writeFileSync(file,randomBytes(32).toString('hex'),{mode:0o600,flag:'wx'});
const secret=readFileSync(file,'utf8').trim();
if(!/^[a-f0-9]{64}$/.test(secret))throw Error('Invalid scratch secret');
const vars='PAYLOAD_SECRET='+secret+'\nPROTOTYPE_LOCAL=1\n';
if(existsSync('.dev.vars')&&readFileSync('.dev.vars','utf8')!==vars)throw Error('Unexpected .dev.vars');
if(!existsSync('.dev.vars'))writeFileSync('.dev.vars',vars,{mode:0o600,flag:'wx'});
const env={...process.env,PROTOTYPE_LOCAL:'1',PAYLOAD_SECRET:secret,NEXT_TELEMETRY_DISABLED:'1',WRANGLER_SEND_METRICS:'false'};
const pn=(...args)=>run('pnpm',args,env);
if(mode==='setup'){
 pn('install','--no-frozen-lockfile');
 pn('exec','wrangler','d1','execute','D1','--local','--persist-to',state,'--command','SELECT 1 AS local_probe');
 pn('run','generate:importmap');pn('run','generate:types:payload');
 if(!existsSync('src/prototype-migrations/index.ts'))pn('exec','payload','migrate:create','prototype_auth');
 pn('exec','payload','migrate');
}else if(mode==='dev')pn('exec','next','dev','--hostname','localhost','--port','3000');
else {pn('exec','opennextjs-cloudflare','build');pn('exec','wrangler','dev','--local','--ip','127.0.0.1','--port','3000','--persist-to',state);}
