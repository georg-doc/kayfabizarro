import {mkdtempSync,readFileSync,writeFileSync,mkdirSync,rmSync,cpSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {tmpdir} from 'node:os'
import {spawnSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const repo=resolve(process.argv[2]||'ix'),root=mkdtempSync(join(tmpdir(),'ix-source-'))
const hash=b=>createHash('sha256').update(b).digest('hex')
const image=readFileSync(new URL('board.png',import.meta.url))
const rev=hash(image)
const src='packs/muster-onboarding.md'
const original=readFileSync(join(repo,src),'utf8')
const stop='target=schritt-1 quote="Was danach zu sehen ist"'
assert.equal(original.split(stop).length,2)
const draft=original.replace('## Was du danach kannst','<!-- source id=tafel kind=image file=board.png title="Variantenvergleich" author="KFB ToolBox" license=intern rev='+rev+' -->\n\n## Was du danach kannst')
.replace('1. Was man öffnet','![FigCraft Varianten](source:tafel)\n\n1. Was man öffnet')
.replace(stop,stop+' source=tafel')
function test(label,md,status,reason){
 writeFileSync(join(root,src),md)
 const run=spawnSync(process.execPath,['tools/tourcheck.mjs',src],{cwd:root,encoding:'utf8'})
 assert.equal(run.status,status,run.stdout+run.stderr)
 assert.match(run.stdout,reason)
 console.log('PASS',label)
}
try{
 for(const file of ['tools/tourcheck.mjs','tools/profile.mjs','tools/media.mjs','tools/skins.mjs','src/engine.js','skins/doccheck.css'])cpSync(join(repo,file),join(root,file))
 for(const dir of ['media','packs'])mkdirSync(join(root,dir))
 writeFileSync(join(root,'media/board.png'),image)
 test('original',original,0,/7 Karten, 8 Stopps/)
 test('attached',draft,0,/7 Karten, 8 Stopps/)
 test('dangling',draft.replace('source=tafel','source=fehlt'),1,/fehlt/)
 test('license',draft.replace('license=intern','license=unbekannt'),1,/Lizenz/)
 // Additional invariant outside tourcheck: a changed attachment needs review.
 const fresh=(md,bytes)=>md.includes(' rev='+hash(bytes)+' -->')
 assert(fresh(draft,image)&&!fresh(draft,Buffer.concat([image,Buffer.from('x')])))
 console.log('PASS revision')
 assert.equal(readFileSync(join(repo,src),'utf8'),original)
 console.log('PASS unchanged')
}finally{rmSync(root,{recursive:true,force:true})}
