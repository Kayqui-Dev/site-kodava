import {readdirSync,readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {dirname} from 'node:path'
mkdirSync('public',{recursive:true})
for(const f of readdirSync('assets-b64')){const rel=f.replace(/\.txt$/,'').replaceAll('__','/');mkdirSync(dirname('public/'+rel),{recursive:true});writeFileSync('public/'+rel,Buffer.from(readFileSync('assets-b64/'+f,'utf8'),'base64'))}
