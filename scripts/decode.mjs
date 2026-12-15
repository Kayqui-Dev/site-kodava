import {readdirSync,readFileSync,mkdirSync,writeFileSync} from 'node:fs'
mkdirSync('public',{recursive:true})
for(const f of readdirSync('assets-b64')) writeFileSync('public/'+f.replace(/\.txt$/,''),Buffer.from(readFileSync('assets-b64/'+f,'utf8'),'base64'))
