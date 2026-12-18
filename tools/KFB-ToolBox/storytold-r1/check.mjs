// Synthetic editorial invariants only. No official schema, ACL or renderer.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
const read=n=>JSON.parse(readFileSync(new URL(n,import.meta.url)))
const board=read('probe.json'), catalog=read('catalog.json')
function check(b){
 const ids=b.beats.map(x=>x.id), rooms=b.beats.map(x=>x.room)
 assert.equal(new Set(ids).size,ids.length)
 for(const x of b.beats){
  const s=b.sources[x.source]
  assert(s && s.rev===x.rev && x.locator.trim())
  assert.equal(s.visibility,'public')
  assert(b.layout[x.id]?.length===4)
 }
 assert(b.tour.every(id=>ids.includes(id)) && b.tour.includes(b.resume.stop))
 assert(b.doors.every(pair=>pair.length===2 && pair.every(id=>rooms.includes(id))))
}
const pitch=(...args)=>spawnSync(process.execPath,[fileURLToPath(new URL('pitch.mjs',import.meta.url)),...args],{encoding:'utf8'})
let count=0
function test(name,fn){fn(); console.log('PASS',name);count++}
test('catalog',()=>{assert.equal(new Set(catalog.map(t=>t.id)).size,19);assert(catalog.every(t=>t.trial && t.risk && t.role && new URL(t.source).protocol==='https:'))})
test('role',()=>assert.match(pitch('UIUX-Designer','Board').stdout,/Board[\s\S]*figcraft/))
test('id',()=>assert.match(pitch('lyria').stdout,/Gemini/))
test('unknown',()=>assert.equal(pitch('missing').status,2))
test('fixture',()=>check(board))
for(const [name,edit] of Object.entries({
 duplicate:b=>b.beats[1].id='b1',stale:b=>b.sources.atlas.rev='r2',
 private:b=>b.sources.atlas.visibility='private',locator:b=>b.beats[0].locator='',
 door:b=>b.doors[0][1]='unknown',stop:b=>b.resume.stop='missing'
})) test(name,()=>{const b=structuredClone(board);edit(b);assert.throws(()=>check(b))})
test('views',()=>{const b=structuredClone(board);b.layout.b1[3]=90;b.tour.reverse();check(b);assert.deepEqual(b.doors,board.doors);assert.deepEqual(JSON.parse(JSON.stringify(b)).resume,board.resume)})
console.log(count+' passed')
