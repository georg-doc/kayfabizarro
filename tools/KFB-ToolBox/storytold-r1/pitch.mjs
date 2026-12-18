// Node 20+, offline. No credentials, model calls, writes or publishing.
import { readFileSync } from 'node:fs'
const catalog = JSON.parse(readFileSync(new URL('./catalog.json',import.meta.url)))
const [role,job] = process.argv.slice(2)
if (!role) console.log([...new Set(catalog.map(t=>t.role))].join('\n'))
else {
 const matches=catalog.filter(t=>t.role===role || t.id===role)
 if (!matches.length) {console.error('Unbekannte Rolle oder Tool-ID. Ohne Argument starten.'); process.exitCode=2}
 else {
 console.log('# '+(job||'Job ergänzen')+' · '+role)
 console.log('Grundlagen + Rollenkarte + Skill-Version: ___\nBestehendes Modul @SHA / Lücke: ___')
 for(const t of matches) console.log('\n- ['+t.id+']('+t.source+') · '+t.route+' · '+t.use+'\n  Versuch: '+t.trial+'\n  Risiko: '+t.risk)
 console.log('\nAuswahl oder bisheriger Weg + Grund: ___\nInput → Export → Zielmodul: ___\nZeit/Kostenlimit: ___\nBeleg isoliert + im Ziel, Rückfall, Skill-Differenz: ___')
 }
}
