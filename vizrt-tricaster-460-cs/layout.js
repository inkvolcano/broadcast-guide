/* Where everything is on the TriCaster 460 CS, for tcPanel in ../vizrt-tricaster-860-cs/model.js and the practice panel.
   The places are those of the 450 CS, measured in figure 343 (page 370) of the family manual, where the 460 CS stands in front. The texts are those of figures 344 to 354 (pages 371 to 386).
   b: [part, x, y, width, colour, text]. */
const TC_D={};
{
const FR='#8d9396';
const make=()=>{const b=[],line=[],tx=[],set=(id,c,w,y,xs,l)=>l.forEach((t,i)=>b.push([id,xs[i],y,w,c,t])),
 fr=(x,y,w,h,t)=>{const g=t?t.length*6.4+12:-2;line.push([x,y,16,2,FR],[x+16+g,y,w-16-g,2,FR],[x,y,2,h,FR],[x+w,y,2,h,FR],[x,y+h,w+2,2,FR]);t&&tx.push([t,x+22,y+1,'l',10.5])},
 sub=(t,x,y,w)=>{const g=t.length*5+8;tx.push([t,x,y,'l',8.5]);line.push([x+g,y,w-g,1.5,FR])};
 return {b,line,tx,set,fr,sub}};
const com=(L,o)=>({body:'c-body',th:.5,edge:'wing',in:.4,ft:.24,H:1.29,tilt:.133,bh:1.76,js:[1.24,.81],h:.36,fi:.02,face:'#0a0b0c',kr:.19,kh:.62,bl:1.1,br:.9,sheets:3,sheetsY:2,px:230,live:1,zone:[],b:L.b,line:L.line,tx:L.tx,...o});
/* ---- all caps are white, the lights have colours ---- */
TC_D.c460=(()=>{const L=make(),{set,fr,sub,tx}=L,C=i=>145+46.15*i,X=n=>Array.from({length:n},(_,i)=>C(i)),A=['1','2','3','4','NET|1','NET|2','DDR|1','DDR|2','GFX 2_|GFX 1'],P=[1040,1078,1116,1154,1192],Q=[851,889,927,965],M=[812,851,889,927,965],R=[1318,1356],S=36,B=44;
 set('c-ov','w',S,470,X(11),[...A,'BLACK_|BFR','FX']);set('c-a','w',B,543,X(11),[...A,'BLACK_|BFR','FX']);set('c-b','w',B,617,X(11),[...A,'BLACK_|BFR','FX']);set('c-util','w',S,696,X(10),[...A,'BLACK_|BFR']);
 set('c-pgm','w',B,769,X(14),[...A,'BLACK_|BFR','M/E 1','M/E 2','M/E 3','M/E 4']);set('c-pvw','w',B,843,X(14),[...A,'BLACK_|BFR','M/E 1','M/E 2','M/E 3','M/E 4']);
 set('c-ubd','w',S,696,[626,663,701,739],['FX','AUX|OUT','DSK|1','DSK|2']);set('c-shift','w',S,405,[665],['SHIFT']);set('c-ctrl','w',S,405,[703],['CTRL']);set('c-macro','w',S,405,[740],['MACRO']);
 set('c-otake','w',S,470,[702],['KEY_|TAKE']);set('c-oauto','w',S,470,[741],['KEY_|AUTO']);set('c-rec','w',S,405,[889],['REC']);set('c-strm','w',S,405,[927],['STRM']);set('c-grab','w',S,405,[965],['GRAB']);
 set('c-anim','w',S,487,[851],['ANIM|ZOOM']);set('c-zoom','w',S,531,Q,['1','2','3','4']);set('c-v','w',S,620,M,['1','2','3','4']);set('c-follow','w',S,620,[965],['FOLLOW|PVW']);
 set('c-mdel','w',S,723,M,['DDR|1','DDR|2','GFX','SOUND']);set('c-prev','w',S,769,[812],['@prev']);set('c-stop','w',S,769,[851],['@stop']);set('c-play','w',S,769,[889],['@play']);set('c-next','w',S,769,[927],['@next']);set('c-mpre','w',S,843,M,['PREV|PRESET','NEXT|PRESET']);set('c-loop','w',S,843,[889],['LOOP']);set('c-single','w',S,843,[926],['SINGLE']);set('c-autop','w',S,843,[964],['AUTO|PLAY']);
 set('c-pos','w',S,405,[P[0]],['POS/|SCALE']);set('c-rot','w',S,405,[P[1]],['ROT']);set('c-crop','w',S,405,[P[2]],['CROP']);set('c-reset','w',S,405,[P[3]],['RESET']);
 set('c-pd','w',S,561,P,['M/E|A','M/E|B','M/E|KEY','DSK|1','DSK|2']);set('c-vz','w',S,561,[R[0]],['VIRTUAL|ZOOM']);set('c-shtl','w',S,561,[R[1]],['SHTL']);
 set('c-deleg','w',S,653,P,['BKGD','DSK|1','DSK|2']);set('c-fade','w',S,699,[P[0]],['FADE']);set('c-trans','w',S,699,[P[1]],['TRANS']);set('c-d2','w',S,653,R,['DSK 2|TAKE','DSK 2|AUTO']);set('c-d1','w',S,699,R,['DSK 1|TAKE','DSK 1|AUTO']);
 set('c-take','w',B,843,[1044],['TAKE']);set('c-auto','w',70,843,[1104],['AUTO']);set('c-me','w',S,843,[1356],['FTB_|M/E']);
 fr(778,360,217,74,'RECORD');fr(778,451,217,114,'LIVESET');fr(778,580,217,72,'M/E');fr(778,664,217,208,'MEDIA PLAYERS');fr(601,671,165,47,'UTILITY BUS DELEGATE');fr(1011,360,374,234,'POSITIONER');fr(1011,608,374,264,'TRANSITION');
 sub('DELEGATE',793,594,195);sub('DELEGATE',793,694,194);sub('DELEGATE',1018,531,352);sub('DELEGATE',1018,624,114);
 [['KEY',470],['A',543],['B',617],['UTILITY',696],['PROGRAM',769],['PREVIEW',843]].forEach(([t,y])=>tx.push([t,111,y,'r',10]));
 tx.push(['NewTek',112,349,'l',19,700],['TriCaster',112,384,'l',34,600],['TRANS',697,561,'c',8.5],['SELECT',697,571,'c',8.5],['TRANS',746,561,'c',8.5],['RATE',746,571,'c',8.5],['ZOOM',800,521,'c',8.5],['RATE',800,531,'c',8.5],['SELECT',1056,790,'c',9],['RATE',1106,790,'c',9]);
 const s=.744/46.15;return com(L,{w:23.5,d:11.6,s,ox:.08,oy:-256*s,S:.21,sq:B,cl:{w:['#6f757a','#979da1']},lc:{'c-ov':'o','c-a':'o','c-b':'o','c-util':'b','c-pgm':'r','c-pvw':'g','c-rec':'r','c-strm':'r','c-anim':'o','c-zoom':'o','c-v':'o','c-mdel':'y','c-prev':'y','c-stop':'y','c-play':'y','c-next':'y','c-loop':'y','c-single':'y','c-autop':'y','c-pd':'y','c-follow':'g'},
  kn:[['c-osel',697,533],['c-orate',746,533],['c-zrate',800,495],['c-sel',1056,768],['c-rate',1106,768]],bar:[['c-tbar',1227,736,848,848,0,'plain']],led:[[1195,748],[1195,838]],joy:[['c-joy',1306,438,52]],vx:0,vy:256,vw:1450,vh:680,kv:15,hw:69,hh:32})})();
}
