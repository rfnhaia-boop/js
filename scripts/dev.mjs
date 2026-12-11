import {spawn} from 'node:child_process';
const args=process.argv.slice(2);const get=(flag,fallback)=>{const n=args.lastIndexOf(flag);return n>=0?args[n+1]:fallback};const host=get('--host',get('--hostname','0.0.0.0')),port=get('--port','3000');
const child=spawn(process.execPath,['node_modules/next/dist/bin/next','dev','--hostname',host,'--port',port],{stdio:'inherit'});for(const signal of ['SIGTERM','SIGINT'])process.on(signal,()=>child.kill(signal));child.on('exit',code=>process.exit(code??1));
