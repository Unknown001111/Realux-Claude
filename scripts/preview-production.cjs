const {spawn}=require('node:child_process');
const child=spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'inherit',env:{...process.env,PORT:'4174'}});
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>{child.kill(signal);process.exit()});
