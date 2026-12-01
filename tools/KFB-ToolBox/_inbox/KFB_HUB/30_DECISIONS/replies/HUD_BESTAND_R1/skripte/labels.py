# Benennung der erkannten Teile auf Georgs Bögen (Reihenfolge = Erkennung zeilenweise, links→rechts)
# Format: (name, kategorie, glyphe, farbe, zustand)
def _rowset(prefix, cat, items):
    return [(f'{prefix}_{g}_{c}', cat, g, c, 'normal') for g, c in items]

GLY10 = [('check','gruen'),('x','rot'),('refresh','blau'),('zahnrad','blau'),('info','blau'),('frage','lila'),('stern','gelb'),('herz','rot'),('daumen_hoch','gruen'),('daumen_runter','braun')]
GLY10_ECK = GLY10
WIMPEL = [('check','gruen'),('x','rot'),('ausruf','gelb'),('info','blau'),('frage','lila'),('stern','gelb'),('herz','rot'),('herz_gebrochen','rot'),('daumen_hoch','gruen'),('daumen_runter','braun')]
PILLE = [('check','gruen'),('x','rot'),('refresh','blau'),('zahnrad','braun'),('info','blau'),('frage','lila'),('stern','gelb'),('herz','rot')]

G03 = (_rowset('rund','icon_rund',GLY10) + _rowset('eckig','icon_eckig',GLY10_ECK) + _rowset('wimpel','wimpel',WIMPEL) + _rowset('pille','pille',PILLE)
  + [('balken_gruen','balken','fuellung','gruen','teilvoll'),('balken_rot','balken','fuellung','rot','teilvoll'),('balken_gelb','balken','fuellung','gelb','teilvoll'),('balken_blau','balken','fuellung','blau','teilvoll'),('balken_warnstreifen','balken','warnstreifen','schwarz_gelb','voll')]
  + [('rosette_stern_gelb','abzeichen','rosette','gelb','normal'),('rosette_stern_blau','abzeichen','rosette','blau','normal'),('rosette_stern_rot','abzeichen','rosette','rot','normal'),
     ('lorbeerkranz','abzeichen','lorbeer','creme_gold','normal'),('pokal','abzeichen','pokal','gold','normal'),('medaille_stern','abzeichen','medaille','gold_rot','normal'),
     ('schild_check_gruen','abzeichen','schild_check','gruen','normal'),('schild_x_rot','abzeichen','schild_x','rot','normal'),('schild_ausruf_gelb','abzeichen','schild_ausruf','gelb','normal'),
     ('fahne_rot','fahne','fahne','rot','normal'),('fahne_karo','fahne','zielflagge','schwarz_weiss','normal')]
  + [('pfeil_links','pfeil_chevron','pfeil_links','braun','normal'),('pfeil_rechts','pfeil_chevron','pfeil_rechts','braun','normal'),('pfeil_hoch','pfeil_chevron','dreieck_hoch','braun','normal'),('pfeil_runter','pfeil_chevron','dreieck_runter','braun','normal'),
     ('doppelpfeil_vor','pfeil_chevron','doppelchevron_rechts','braun','normal'),('doppelpfeil_zurueck','pfeil_chevron','doppelchevron_links','braun','normal'),('pfeil_bogen','pfeil_chevron','bogenpfeil','braun','normal'),
     ('download','icon_eckig','download','creme','normal'),('upload','icon_eckig','upload','creme','normal'),
     ('sprechblase_punkte','sprechblase','punkte','creme','normal'),('sprechblase_ausruf','sprechblase','ausruf','creme','normal'),
     ('glocke','benachrichtigung','glocke','gelb','normal'),('glocke_punkt','benachrichtigung','glocke','gelb','neu')]
)

G02 = [
 ('panel_wolke_seigaiha','panel_rahmen','panel','creme/koralle/gelb/blau','normal'),('panel_sonnenstrahl','panel_rahmen','panel','creme/koralle/blau','normal'),('panel_wolke_rechts','panel_rahmen','panel','creme/blau/gelb','normal'),
 ('leiste_rahmen_blau','knopfbett_text','leiste','creme/blau/koralle','normal'),('leiste_wolke_links','knopfbett_text','leiste','creme/koralle/gelb','normal'),('leiste_rahmen_gelb_wolke','knopfbett_text','leiste','creme/gelb/koralle','normal'),('band_kerbe','wimpel','band','creme/koralle/gelb','normal'),
 ('tab_bogen_blau','tab','tab','creme/blau','normal'),('tab_bogen_gelb','tab','tab','creme/gelb','normal'),('tab_bogen_koralle','tab','tab','koralle','normal'),
 ('tab_kerbe_blau','tab','tab_kerbe','blau','normal'),('tab_kerbe_gelb','tab','tab_kerbe','gelb','normal'),('tab_kerbe_koralle','tab','tab_kerbe','koralle','normal'),('panel_wolkenrand','panel_rahmen','panel','creme/gelb/koralle','normal'),
 ('pille_gross_blau','pille','pille','creme/blau','normal'),('pille_gross_gelb','pille','pille','creme/gelb','normal'),('pille_gross_koralle','pille','pille','creme/koralle','normal'),('pille_gross_grau','pille','pille','grau','normal'),
 ('pille_klein_blau','pille','pille','creme/blau','normal'),('pille_klein_koralle','pille','pille','creme/koralle','normal'),
 ('schalter_blau','schalter','schalter','blau','an (Knopf rechts)'),('schalter_koralle','schalter','schalter','koralle','an (Knopf rechts)'),('schalter_gelb','schalter','schalter','gelb','an (Knopf rechts)'),('schalter_grau','schalter','schalter','grau','Knopf rechts'),
 ('regler_wolkenknopf','regler','regler','creme/gelb/koralle','normal'),
 ('rund_blau','knopfbett_rund','rund','creme/blau','normal'),('rund_gelb','knopfbett_rund','rund','creme/gelb','normal'),('rund_koralle','knopfbett_rund','rund','creme/koralle','normal'),
 ('blume_blau','knopfbett_rund','blume','creme/blau','normal'),('blume_koralle','knopfbett_rund','blume','creme/koralle','normal'),('blume_gelb','knopfbett_rund','blume','creme/gelb','normal'),
 ('eckig_blau','knopfbett_eckig','eckig','creme/blau','normal'),('eckig_koralle','knopfbett_eckig','eckig','creme/koralle','normal'),('eckig_gelb','knopfbett_eckig','eckig','creme/gelb','normal'),
 ('stern_zacken_koralle','abzeichen','zackenstern','creme/koralle','normal'),('stern_zacken_gelb','abzeichen','zackenstern','creme/gelb','normal'),('wolke_blau','sonstiges','wolke','creme/blau','normal'),
 ('leiste_farbpunkte','balken','farbpunkte_5','creme/bunt','normal'),('balken_blitz_boost','balken','boost','gelb/blau','teilvoll'),('balken_herz_leben','balken','leben','koralle','voll'),
 ('wimpelkette_5','wimpel','wimpelkette','creme/blau/koralle/gelb/grau','normal'),('seil_knoten','sonstiges','seil','creme','normal'),
 ('panel_gross_wolke_seigaiha','panel_rahmen','panel_gross','creme/gelb/koralle','normal'),('panel_rahmen_ecken','panel_rahmen','panel_gross','creme/koralle/gelb','normal'),('panel_wolke_sonne','panel_rahmen','panel_gross','creme/blau/gelb','normal'),('ring_portraet_wolke','portraetrahmen','ring','creme/koralle/blau','normal'),
]

def g01_label(row, col, bbox):
    w, h = bbox[2], bbox[3]
    return (f'bett_r{row}c{col}', 'knopfbett_text', 'bett', 'sand', 'normal')

# Washi-Rohbögen: Hand-Benennung über Punkt in Vorschau-Koordinaten (Vorschau 1400 px breit)
WASHI_POINTS = {
 'washi_06': [((842,857),'schalter_aus_grau','schalter','aus (Knopf links)','grau'),((955,857),'schalter_an_gruen','schalter','an (Knopf rechts)','gruen'),
   ((180,915),'regler_blumenknopf','regler','normal','creme'),((470,915),'regler_rautenknopf','regler','normal','creme'),((750,920),'regler_punkte','regler','normal','creme'),
   ((1295,700),'regler_senkrecht_1','regler','normal','creme'),((1355,700),'regler_senkrecht_2','regler','normal','creme'),
   ((60,785),'eckig_chevron_links','pfeil_chevron','normal','creme'),((147,785),'eckig_chevron_rechts','pfeil_chevron','normal','creme'),((233,785),'eckig_doppelchevron_links','pfeil_chevron','normal','creme'),((320,785),'eckig_doppelchevron_rechts','pfeil_chevron','normal','creme'),
   ((410,785),'eckig_x','close_x','normal','creme/rot'),((495,785),'eckig_check','icon_eckig','normal','creme'),((580,785),'eckig_plus','icon_eckig','normal','creme'),((665,785),'eckig_minus','icon_eckig','normal','creme'),
   ((757,785),'eckig_chevron_hoch','pfeil_chevron','normal','creme'),((843,785),'eckig_chevron_runter','pfeil_chevron','normal','creme'),((930,785),'eckig_aufklappen','pfeil_chevron','normal','creme'),((1017,785),'eckig_zuklappen','pfeil_chevron','normal','creme'),
   ((1105,785),'eckig_menu','icon_eckig','normal','creme'),((1200,785),'eckig_liste','icon_eckig','normal','creme'),
   ((907,922),'rund_chevron_hoch','pfeil_chevron','normal','creme'),((970,922),'rund_chevron_runter','pfeil_chevron','normal','creme'),((1037,922),'rund_doppelchevron_hoch','pfeil_chevron','normal','creme'),((1100,922),'rund_doppelchevron_runter','pfeil_chevron','normal','creme'),
   ((1055,855),'kaestchen_leer','schalter','aus','creme'),((1140,855),'kaestchen_check','schalter','an','creme'),
   ((720,380),'tab_reihe_3','tab','normal','creme/bunt'),((720,445),'tab_reihe_3b','tab','normal','creme/bunt'),
   ((150,55),'slotleiste_1','aktionsleiste','normal','creme'),((165,135),'slotleiste_2','aktionsleiste','normal','creme'),((205,215),'slotleiste_3','aktionsleiste','normal','creme'),((240,295),'slotleiste_4','aktionsleiste','normal','creme'),((260,375),'slotleiste_5','aktionsleiste','normal','creme'),((280,455),'slotleiste_6','aktionsleiste','normal','creme'),((300,525),'slotleiste_lang','aktionsleiste','normal','creme')],
 'washi_07': [((150,70),'balken_signal_stufen','balken','teilvoll','creme/gelb'),((190,145),'balken_segmente_12','balken','teilvoll','creme'),((240,215),'balken_schraffur','balken','teilvoll','gelb'),((180,293),'balken_4_segmente','balken','teilvoll','gelb'),
   ((240,370),'balken_verlauf','balken','teilvoll','gelb/koralle'),((220,445),'balken_pillen_8','balken','voll','gelb/koralle'),
   ((70,550),'laterne_aus','benachrichtigung','aus','blau'),((200,550),'laterne_an','benachrichtigung','an','gelb'),((345,550),'laterne_leuchtend','benachrichtigung','leuchtend','gelb'),
   ((565,110),'drehregler_wolke','regler','normal','creme'),((810,110),'drehregler_sonne','regler','normal','creme'),((565,330),'drehregler_rund','regler','normal','creme'),((810,330),'drehregler_sechseck','regler','normal','creme'),
   ((510,525),'stern_abzeichen_leer','abzeichen','leer','creme'),((640,525),'stern_abzeichen_an','abzeichen','an','gelb'),((815,525),'stern_abzeichen_leuchtend','abzeichen','leuchtend','gelb'),
   ((560,655),'tacho','racer','normal','creme/koralle'),((815,655),'signal_panel','racer','normal','creme/gelb'),((125,820),'ringanzeige_1','racer','teilvoll','gelb'),((330,820),'ringanzeige_2','racer','teilvoll','gelb/koralle'),
   ((580,815),'fadenkreuz_eckig','sonstiges','normal','gelb'),((780,815),'fadenkreuz_rund','sonstiges','normal','gelb'),
   ((1160,140),'panel_wolke_sonne','panel_rahmen','normal','creme'),((1160,445),'panel_gross_kerben','panel_rahmen','normal','creme'),((1160,735),'leiste_wolke_seigaiha','knopfbett_text','normal','creme')],
 'washi_04': [((95,330),'funkgeraet','radio','normal','bunt'),((310,215),'kompass','kompass_karte','normal','creme'),((545,215),'minikarte','kompass_karte','normal','bunt'),
   ((400,55),'balken_herz_leben','balken','voll','koralle'),((780,55),'leiste_fluffkugeln_6','balken','voll','bunt'),((1160,55),'balken_blitz_boost','balken','teilvoll','gelb'),
   ((705,150),'pin_stern','kompass_karte','normal','rot'),((770,150),'pin_ausruf','kompass_karte','normal','gelb'),((835,150),'pin_frage','kompass_karte','normal','blau'),((900,150),'pin_totenkopf','kompass_karte','normal','rot'),((960,150),'pin_fahne','kompass_karte','normal','rot'),((1025,150),'pin_haus','kompass_karte','normal','blau'),
   ((710,268),'chevron_1','pfeil_chevron','normal','gelb'),((770,268),'chevron_2','pfeil_chevron','normal','gelb'),((850,268),'chevron_3','pfeil_chevron','normal','gelb'),((930,262),'bogenpfeil_blau','pfeil_chevron','normal','blau'),((1005,262),'bogenpfeil_rot','pfeil_chevron','normal','rot'),((915,315),'pfeil_zurueck','pfeil_chevron','normal','gelb'),
   ((1093,295),'fadenkreuz','sonstiges','normal','rot'),((1170,295),'klammer_rahmen','sonstiges','normal','creme'),((1255,288),'faehnchen','fahne','normal','rot'),((1325,290),'stern','abzeichen','normal','gelb'),
   ((275,385),'sprechblase_zacken','sprechblase','normal','creme'),((300,470),'sprechblase_wolke','sprechblase','normal','creme'),((240,550),'sprechblase_rund','sprechblase','normal','creme'),
   ((650,455),'panel_gross_sonne','panel_rahmen','normal','creme/blau'),((1025,455),'checkliste','panel_rahmen','normal','creme'),((1180,455),'leiste_senkrecht_pfeil','tab','normal','creme'),((1305,455),'karte_fuji','panel_rahmen','normal','creme'),
   ((430,645),'slotleiste_8_pfeile','aktionsleiste','normal','creme/rot'),((795,645),'slotleiste_3_eckig','aktionsleiste','normal','creme/blau'),((1005,645),'slotleiste_3_sechseck','aktionsleiste','normal','creme/blau'),((1195,645),'slotleiste_3_rund','aktionsleiste','normal','creme/blau')],
}

WASHI_POINTS['washi_01'] = [((975,805),'s_plus','icon','normal','gruen'),((1045,805),'s_minus','icon','normal','creme'),((1120,805),'s_check','icon','normal','gruen'),
  ((1200,805),'s_x_frei','close_x','normal','rot'),((970,860),'s_tri_hoch','pfeil_chevron','normal','rot'),((1040,860),'s_tri_runter','pfeil_chevron','normal','blau'),
  ((1120,860),'s_tri_links','pfeil_chevron','normal','creme'),((1170,860),'s_tri_rechts','pfeil_chevron','normal','creme'),((1020,925),'s_pfeil_rechts','pfeil_chevron','normal','creme'),
  ((700,140),'wimpelkette_6','wimpel','normal','bunt'),((1010,550),'anhaenger_koralle','wimpel','normal','koralle'),((1155,550),'anhaenger_gelb','wimpel','normal','gelb'),((1300,550),'anhaenger_blau','wimpel','normal','blau')]
