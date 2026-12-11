import {cpSync,mkdirSync,rmSync,writeFileSync,readFileSync} from 'node:fs';
// Keep the existing Next.js export as the client. The small Worker adds APIs
// and platform identity; no application password/session system is introduced.
rmSync('dist',{recursive:true,force:true});
mkdirSync('dist/server',{recursive:true});
mkdirSync('dist/.openai',{recursive:true});
cpSync('out','dist/client',{recursive:true});
cpSync('worker/index.mjs','dist/server/index.js');
cpSync('worker/servos.mjs','dist/server/servos.mjs');
const manifest=JSON.parse(readFileSync('.openai/hosting.json','utf8'));
if(manifest.static)throw new Error('Worker manifest must not retain static configuration');
writeFileSync('dist/.openai/hosting.json',JSON.stringify(manifest,null,2)+'\n');
writeFileSync('dist/server/wrangler.json',JSON.stringify({name:'jovens-sarados',main:'index.js',compatibility_date:'2026-11-27',assets:{directory:'../client',binding:'ASSETS',run_worker_first:['/api/*'],html_handling:'force-trailing-slash',not_found_handling:'404-page'},d1_databases:[{binding:'DB',database_name:'jovens-sarados',database_id:'local-preview',migrations_dir:'../../drizzle'}]},null,2)+'\n');
console.log('Next.js assets and member API packaged.');
