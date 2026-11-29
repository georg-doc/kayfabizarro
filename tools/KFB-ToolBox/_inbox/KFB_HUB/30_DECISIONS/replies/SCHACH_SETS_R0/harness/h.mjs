import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { buildPiece } from '../table-diorama/donor/patchworld_r3/chess-set.js'
import { applyClay } from '../src/vendor/clay/kfb-clay.v1.2.js'
import { createGem, setGemEnvironment } from '../src/vendor/gem/kfb-gem.v1.js'
import { lightAt } from '../src/stageLight.js'
import { createEngine, SKIN_VS, SKIN_FS, WALL_FS } from '../src/world/MindSphere.jsx'

const canvas = document.getElementById('c')
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true })
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace
const L = lightAt(1)
const mood = { ...L, glow: 0.3 }
setGemEnvironment({ THREE, renderer, mood, ground: '#9a8a78' })

function rig(scene, bgHex) {
  scene.background = new THREE.Color(bgHex)
  const sun = new THREE.DirectionalLight(L.sun, L.sunI); sun.position.set(...L.sunDir.map((v) => v * 12)); sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048); const s = sun.shadow.camera; s.left = -6; s.right = 6; s.top = 6; s.bottom = -6; s.near = 1; s.far = 40; sun.shadow.bias = -0.0004
  scene.add(sun)
  scene.add(new THREE.HemisphereLight(L.hemiSky, L.hemiGround, L.hemiI))
  const back = new THREE.DirectionalLight(L.back, L.backI); back.position.set(6, 4, -8); scene.add(back)
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.28 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground)
  return sun
}
const stdMat = (hex) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.6, metalness: 0.02 })
const frames = (n) => new Promise((r) => { let i = 0; const f = () => (++i >= n ? r() : requestAnimationFrame(f)); f() })
const snap = () => canvas.toDataURL('image/jpeg', 0.92)
const dispose = (g) => g.traverse?.((o) => { o.geometry?.dispose?.() })

window.chessLine = async ({ look, letters = 'rnbqkp'.split('').map((c) => c).join(''), w = 1800, h = 380, color = '#e59a3a', gemPreset = 'ruby' }) => {
  renderer.setSize(w, h, false); renderer.setPixelRatio(1)
  const scene = new THREE.Scene(); rig(scene, '#cfcbc4')
  // Reihenfolge König, Dame, Läufer, Springer, Turm, Bauer
  const order = ['K', 'Q', 'B', 'N', 'R', 'P']
  const grp = new THREE.Group(); scene.add(grp); const gems = []
  order.forEach((ch, i) => {
    const p = buildPiece(ch, { light: color, dark: color }); p.position.x = (i - 2.5) * 0.9; grp.add(p)
    p.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true } })
    p.updateMatrixWorld(true)
    if (look === 'clay') applyClay(p, THREE, { profile: 'midground', seed: 'schach-' + ch, scaleRef: 0.7 })
    if (look === 'gem') { const g = createGem({ THREE, preset: gemPreset, seed: i + 1, veins: false, halo: false, pool: false }); g.apply(p); gems.push(g) }
  })
  const cam = new THREE.PerspectiveCamera(22, w / h, 0.1, 50); cam.position.set(0.5, 1.5, 5.3); cam.lookAt(0, 0.36, 0)
  for (let k = 0; k < 6; k++) { gems.forEach((g) => g.update(0.1)); renderer.render(scene, cam); await frames(2) }
  const out = snap(); dispose(scene); return out
}

const loader = new GLTFLoader()
const loadGLB = (url) => new Promise((res, rej) => loader.load(url, (g) => res(g.scene), undefined, rej))
let ENG = null, TEX = null
async function engine(sec = 6) {
  if (!ENG) { ENG = createEngine(null); TEX = new THREE.CanvasTexture(ENG.canvas); TEX.colorSpace = THREE.SRGBColorSpace; TEX.wrapS = TEX.wrapT = THREE.RepeatWrapping }
  const t0 = performance.now(); let got = 0
  while (performance.now() - t0 < sec * 1000) { if (ENG.pull()) { got++; TEX.needsUpdate = true } await new Promise((r) => setTimeout(r, 50)) }
  return got
}
window.engineWarm = async (s) => { const n = await engine(s); return { uploads: n, info: ENG.info || null } }

// zylindrische Projektion als UV (nur Abbildung der Fläche; Shader bleibt der Spiel-Shader)
function cylUV(root) {
  const bb = new THREE.Box3().setFromObject(root), c = bb.getCenter(new THREE.Vector3()), H = Math.max(1e-3, bb.max.y - bb.min.y)
  root.updateMatrixWorld(true)
  root.traverse((o) => { if (!o.isMesh) return
    const g = o.geometry.clone(); const pos = g.attributes.position, uv = new Float32Array(pos.count * 2), v = new THREE.Vector3()
    for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); const a = Math.atan2(v.x - c.x, v.z - c.z) / (2 * Math.PI) + 0.5; uv[2 * i] = a * 1.0; uv[2 * i + 1] = (v.y - bb.min.y) / H }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); o.geometry = g })
  return bb
}
function smooth(root, round) {
  root.traverse((o) => { if (!o.isMesh) return
    if (round) { let g = o.geometry.clone(); g.deleteAttribute('normal'); if (g.attributes.uv) g.deleteAttribute('uv'); g = mergeVertices(g, 0.02); g.computeVertexNormals(); o.geometry = g } })
}
window.hnStill = async ({ kind, w = 1000, h = 1200, wall = false }) => {
  renderer.setSize(w, h, false); renderer.setPixelRatio(1)
  const scene = new THREE.Scene(); const sun = rig(scene, '#b9c4d6')
  let obj, note = ''
  if (kind.startsWith('piece:')) { obj = buildPiece(kind.slice(6), { light: '#fff', dark: '#fff' }); obj.scale.setScalar(3.0 / 0.7); note = 'Schachfigur, runde Primitive (Zylinder/Kugel/Torus)' }
  else if (kind.startsWith('set:')) { const [, st, ty] = kind.split(':'); obj = tint((await setPieces(st))[ty], '#fff'); obj.scale.setScalar(3.4 / 0.7); note = 'Set ' + st + ' Typ ' + ty }
  else { obj = await loadGLB(kind); }
  scene.add(obj); obj.updateMatrixWorld(true)
  let bb = new THREE.Box3().setFromObject(obj)
  if (!kind.startsWith('piece:') && !kind.startsWith('set:')) { const s = 3.4 / Math.max(bb.max.y - bb.min.y, 1e-3); obj.scale.multiplyScalar(s); obj.updateMatrixWorld(true); bb = new THREE.Box3().setFromObject(obj); obj.position.y -= bb.min.y }
  const c = bb.getCenter(new THREE.Vector3()); obj.position.x -= c.x; obj.position.z -= c.z; obj.updateMatrixWorld(true)
  if (!kind.startsWith('piece:') && !kind.startsWith('set:')) smooth(obj, true)
  bb = cylUV(obj)
  const mat = wall ? new THREE.ShaderMaterial({ uniforms: { map: { value: TEX }, uT: { value: 0 } }, vertexShader: SKIN_VS, fragmentShader: WALL_FS, side: THREE.FrontSide })
    : new THREE.ShaderMaterial({ uniforms: { map: { value: TEX }, uT: { value: 3 }, uOn: { value: 1 }, uY0: { value: bb.min.y - 60 }, uRim: { value: new THREE.Color(0, 0, 0) }, uSolid: { value: new THREE.Vector3(1e4, 1, 1) } }, vertexShader: SKIN_VS, fragmentShader: SKIN_FS, transparent: true, depthWrite: true, side: THREE.FrontSide })
  obj.traverse((o) => { if (o.isMesh) { o.material = mat; o.castShadow = true } })
  const H = bb.max.y - bb.min.y
  const cam = new THREE.PerspectiveCamera(30, w / h, 0.1, 80); cam.position.set(6.2, H * 0.62 + 1.0, 9.0); cam.lookAt(0, H * 0.44, 0)
  await engine(1.5); renderer.render(scene, cam); await frames(2); renderer.render(scene, cam)
  const out = snap(); dispose(scene); return { img: out, H: +H.toFixed(2), note }
}

// ---------- fremde Sets ----------
const SETS = {
  grab3d: { url: '/schach_q/grab3d_chess_set/chess-set.glb', smooth: false },
  classic: { url: '/schach_q/3dassets_classic/model.glb', smooth: true },
  tiny: { url: '/schach_q/3dassets_tiny/model.glb', smooth: true },
  polyhaven: { url: '/schach_q/polyhaven_chess_set/entpackt/polyhaven-chess_set/chess_set_1k.gltf', smooth: false },
}
const flat = (o) => { const c = o.clone(true); o.updateWorldMatrix(true, false); c.matrix.copy(o.matrixWorld); c.matrix.decompose(c.position, c.quaternion, c.scale); c.matrixAutoUpdate = true; return c }
function findNode(root, test) { let r = null; root.traverse((o) => { if (!r && test(o.name || '')) r = o }); return r }
function meshesOf(o) { const a = []; o.traverse((m) => { if (m.isMesh) a.push(m) }); return a }
function tinyPieces(root) {
  // zwei verschmolzene Netze (hell/dunkel) als Dreieckssuppe: Teile per Eckpunkt-Verbund + Überlappung in XZ trennen
  const ms = meshesOf(root).filter((m) => m.geometry.attributes.position.count > 5000); const m = ms[0]; root.updateMatrixWorld(true)
  const g = m.geometry.clone(); g.applyMatrix4(m.matrixWorld); const P = g.attributes.position, nT = P.count / 3
  const key = (i) => Math.round(P.getX(i) * 1e5) + ',' + Math.round(P.getY(i) * 1e5) + ',' + Math.round(P.getZ(i) * 1e5)
  const par = Array.from({ length: nT }, (_, i) => i), find = (a) => { while (par[a] !== a) { par[a] = par[par[a]]; a = par[a] } return a }, un = (a, b) => { a = find(a); b = find(b); if (a !== b) par[a] = b }
  const seen = new Map(); for (let i = 0; i < P.count; i++) { const k = key(i), t = (i / 3) | 0; if (seen.has(k)) un(seen.get(k), t); else seen.set(k, t) }
  let comps = new Map(); for (let t = 0; t < nT; t++) { const r = find(t); if (!comps.has(r)) comps.set(r, []); comps.get(r).push(t) }
  const box = (ts) => { const b = new THREE.Box3(); for (const t of ts) for (let k = 0; k < 3; k++) b.expandByPoint(new THREE.Vector3().fromBufferAttribute(P, t * 3 + k)); return b }
  let list = [...comps.values()].map((ts) => ({ ts, b: box(ts) })).filter((c) => c.b.max.y - c.b.min.y > 0.004)
  let merged = true; while (merged) { merged = false
    outer: for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) { const a = list[i].b, b = list[j].b
      if (a.min.x < b.max.x && b.min.x < a.max.x && a.min.z < b.max.z && b.min.z < a.max.z) { list[i] = { ts: list[i].ts.concat(list[j].ts), b: a.union(b) }; list.splice(j, 1); merged = true; break outer } } }
  const pcs = list.map((c) => { const arr = new Float32Array(c.ts.length * 9), N = g.attributes.normal; const na = new Float32Array(c.ts.length * 9)
    c.ts.forEach((t, n) => { for (let k = 0; k < 3; k++) { arr[n * 9 + k * 3] = P.getX(t * 3 + k); arr[n * 9 + k * 3 + 1] = P.getY(t * 3 + k); arr[n * 9 + k * 3 + 2] = P.getZ(t * 3 + k); na[n * 9 + k * 3] = N.getX(t * 3 + k); na[n * 9 + k * 3 + 1] = N.getY(t * 3 + k); na[n * 9 + k * 3 + 2] = N.getZ(t * 3 + k) } })
    const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(arr, 3)); gg.setAttribute('normal', new THREE.BufferAttribute(na, 3)); return { mesh: new THREE.Mesh(gg, new THREE.MeshStandardMaterial()), h: c.b.max.y - c.b.min.y, cx: (c.b.min.x + c.b.max.x) / 2, cz: (c.b.min.z + c.b.max.z) / 2 } })
  window.__tinyCount = pcs.length; window.__dbg = { cb: [...comps.values()].map((ts) => { const b = box(ts); return [ts.length, +(b.max.x - b.min.x).toFixed(4), +(b.max.y - b.min.y).toFixed(4), +(b.max.z - b.min.z).toFixed(4), +b.min.x.toFixed(3), +b.min.z.toFixed(3)] }), comps: comps.size, ms: ms.map((m) => m.geometry.attributes.position.count), pre: list.length, b: pcs.slice(0, 5).map((q) => [q.h, q.cx, q.cz]) }
  pcs.sort((a, b) => a.h - b.h); const pawns = pcs.slice(0, 8), major = pcs.slice(8)
  const alongX = Math.max(...major.map((p) => p.cx)) - Math.min(...major.map((p) => p.cx)) > Math.max(...major.map((p) => p.cz)) - Math.min(...major.map((p) => p.cz))
  major.sort((a, b) => (alongX ? a.cx - b.cx : a.cz - b.cz)); const kIdx = major.indexOf(major.reduce((a, b) => (b.h > a.h ? b : a)))
  const ord = kIdx === 4 ? major : major.slice().reverse() // R N B Q K B N R
  return { R: ord[0].mesh, N: ord[1].mesh, B: ord[2].mesh, Q: ord[3].mesh, K: ord[4].mesh, P: pawns[0].mesh }
}
const SETCACHE = {}
async function rawPieces(set) {
  if (SETCACHE[set]) return SETCACHE[set]
  const root = await loadGLB(SETS[set].url); root.updateMatrixWorld(true); let r
  if (set === 'grab3d') { const f = (t) => flat(findNode(root, (n) => n === 'chess-set_piece_white_' + t)); r = { K: f('king_e'), Q: f('queen_d'), B: f('bishop_c'), N: f('knight_b'), R: f('rook_a'), P: f('pawn_a') } }
  else if (set === 'polyhaven') { const f = (n) => flat(findNode(root, (x) => x === n)); r = { K: f('piece_king_white'), Q: f('piece_queen_white'), B: f('piece_bishop_white_01'), N: f('piece_knight_white_01'), R: f('piece_rook_white_01'), P: f('piece_pawn_white_01') } }
  else if (set === 'classic') { const kids = root.children[0]?.children?.length ? root.children[0].children : root.children; const all = []; root.traverse((o) => all.push(o))
    const f = (t) => { const hits = all.filter((o) => new RegExp('^\\d+-' + t + '$').test(o.name)); return flat(hits[0]) }; r = { K: f('king'), Q: f('queen'), B: f('bishop'), N: f('knight'), R: f('rook'), P: f('pawn') } }
  else r = tinyPieces(root)
  return (SETCACHE[set] = r)
}
// Bake: Weltmatrix in Geometrie, Satz-Skala (König = 0,70), Fuß auf y=0, Mitte in XZ; optional glatt (rundet harte Kanten in der Schattierung)
async function setPieces(set, kingH = 0.7) {
  const raw = await rawPieces(set), out = {}, baked = {}
  for (const [t, o] of Object.entries(raw)) { const g = new THREE.Group()
    if (set === 'tiny') g.add(new THREE.Mesh(o.geometry.clone()))
    else { o.updateMatrixWorld(true); for (const m of meshesOf(o)) { const gm = m.geometry.clone(); gm.applyMatrix4(m.matrixWorld); g.add(new THREE.Mesh(gm)) } }
    baked[t] = g }
  if (set === 'grab3d' || set === 'classic') baked.N.children.forEach((m) => m.geometry.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.PI / 2)))
  const bbs = {}; for (const t in baked) { const b = new THREE.Box3(); baked[t].children.forEach((m) => { m.geometry.computeBoundingBox(); b.union(m.geometry.boundingBox) }); bbs[t] = b }
  const s = kingH / (bbs.K.max.y - bbs.K.min.y)
  for (const t in baked) { const b = bbs[t], c = b.getCenter(new THREE.Vector3())
    baked[t].children.forEach((m) => { let gm = m.geometry; gm.translate(-c.x, -b.min.y, -c.z); gm.scale(s, s, s)
      if (SETS[set].smooth) { gm = gm.index ? gm.toNonIndexed() : gm; gm.deleteAttribute('normal'); if (gm.attributes.uv) gm.deleteAttribute('uv'); gm = mergeVertices(gm, 0.0012); gm.computeVertexNormals() }
      m.geometry = gm }) }
  return baked
}
const tint = (g, hex) => { g.traverse((m) => { if (m.isMesh) { m.material = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.6, metalness: 0.02 }); m.castShadow = m.receiveShadow = true } }); return g }
window.setInfo = async (set) => { const P = await setPieces(set); const o = {}; for (const t in P) { let n = 0; P[t].traverse((m) => { if (m.isMesh) n += m.geometry.attributes.position.count / (m.geometry.index ? 1 : 3) }); const b = new THREE.Box3().setFromObject(P[t]); o[t] = [n, +(b.max.y - b.min.y).toFixed(3), +(b.max.x - b.min.x).toFixed(3)] } return { o, tiny: window.__tinyCount } }
window.setLine = async ({ set, look, w = 1800, h = 380, color = '#e59a3a', gemPreset = 'ruby' }) => {
  renderer.setSize(w, h, false); renderer.setPixelRatio(1)
  const scene = new THREE.Scene(); rig(scene, '#cfcbc4'); const P = await setPieces(set); const grp = new THREE.Group(); scene.add(grp); const gems = []
  ;['K', 'Q', 'B', 'N', 'R', 'P'].forEach((t, i) => { const p = tint(P[t], color); p.position.x = (i - 2.5) * 0.9; grp.add(p); p.updateMatrixWorld(true)
    if (look === 'clay') applyClay(p, THREE, { profile: 'midground', seed: 'schach-' + set + t, scaleRef: 0.7 })
    if (look === 'gem') { const g = createGem({ THREE, preset: gemPreset, seed: i + 1, veins: false, halo: false, pool: false }); g.apply(p); gems.push(g) } })
  const cam = new THREE.PerspectiveCamera(22, w / h, 0.1, 50); cam.position.set(0.5, 1.5, 5.3); cam.lookAt(0, 0.36, 0)
  for (let k = 0; k < 6; k++) { gems.forEach((g) => g.update(0.1)); renderer.render(scene, cam); await frames(2) }
  const out = snap(); dispose(scene); return out
}

window.ready = true
