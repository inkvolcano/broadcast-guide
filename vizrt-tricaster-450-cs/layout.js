/* Where everything is on the TriCaster 450 CS and 850 CS, for tcPanel in ../vizrt-tricaster-860-cs/model.js and the practice panel. Both are measured in the picture on page 9 (and 23) of the TriCaster Control Surfaces User Guide of 2011, at 1794 x 918 dots.
   The 450 CS is in front and complete. Of the 850 CS, behind it, the picture shows the top and the right side. The rest comes from a photo of the whole panel with numbers on it, scaled to the same dots.
   b: [part, x, y, width, colour, text]. Ids are the same on both panels. */
const TC_D={};
{
const FR='#8d9396';
const make=(big)=>{const b=[],line=[],tx=[],set=(id,c,w,y,xs,l)=>l.forEach((t,i)=>b.push([id,xs[i],y,w,c,t])),
 fr=(x,y,w,h,t)=>{const g=t?t.length*6.4*(big?.93:1)+12:-2;line.push([x,y,16,2,FR],[x+16+g,y,w-16-g,2,FR],[x,y,2,h,FR],[x+w,y,2,h,FR],[x,y+h,w+2,2,FR]);t&&tx.push([t,x+22,y+1,'l',big?9.5:10.5])},
 sub=(t,x,y,w)=>{const g=t.length*5+8;tx.push([t,x,y,'l',big?7.5:8.5]);line.push([x+g,y,w-g,1.5,FR])};
 return {b,line,tx,set,fr,sub}};
const com=(L,o)=>({body:'c-body',th:.5,edge:'wing',in:.4,ft:.24,H:1.29,tilt:.133,bh:1.76,js:[1.24,.81],h:.36,fi:.02,face:'#0a0b0c',kr:.19,kh:.62,bl:1.1,br:.9,sheets:3,sheetsY:2,px:230,live:1,zone:[],b:L.b,line:L.line,tx:L.tx,...o});
/* ---- 450 CS: all caps are white, the lights have colours ---- */
TC_D.c450=(()=>{const L=make(0),{set,fr,sub,tx}=L,C=i=>145+46.15*i,X=n=>Array.from({length:n},(_,i)=>C(i)),A=['1','2','3','4','NET|1','NET|2','DDR|1','DDR|2','GFX'],P=[1040,1078,1116,1154,1192],Q=[851,889,927,965],M=[812,851,889,927,965],R=[1318,1356],S=36,B=44;
 set('c-ov','w',S,470,X(11),[...A,'VIRTUAL|BFR','FX']);set('c-a','w',B,543,X(11),[...A,'VIRTUAL|BFR','FX']);set('c-b','w',B,617,X(11),[...A,'VIRTUAL|BFR','FX']);set('c-util','w',S,696,X(10),[...A,'FRM|BFR']);
 set('c-pgm','w',B,769,X(14),[...A,'FRM|BFR','V1','V2','V3','V4']);set('c-pvw','w',B,843,X(14),[...A,'FRM|BFR','V1','V2','V3','V4']);
 set('c-ubd','w',S,696,[626,663,701,739],['FX','AUX|OUT','DSK|1','DSK|2']);set('c-shift','w',S,405,[665],['SHIFT']);set('c-ctrl','w',S,405,[703],['CTRL']);set('c-alt','w',S,405,[740],['ALT']);
 set('c-otake','w',S,470,[702],['OVERLAY|TAKE']);set('c-oauto','w',S,470,[741],['OVERLAY|AUTO']);set('c-rec','w',S,405,[889],['REC']);set('c-strm','w',S,405,[927],['STRM']);set('c-grab','w',S,405,[965],['GRAB']);
 set('c-anim','w',S,487,[851],['ANIM|ZOOM']);set('c-zoom','w',S,531,Q,['ZOOM|1','ZOOM|2','ZOOM|3','ZOOM|4']);set('c-v','w',S,620,M,['V1','V2','V3','V4']);set('c-follow','w',S,620,[965],['FOLLOW|PVW']);
 set('c-mdel','w',S,723,M,['DDR|1','DDR|2','GFX','SOUND']);set('c-prev','w',S,769,[812],['@prev']);set('c-stop','w',S,769,[851],['@stop']);set('c-play','w',S,769,[889],['@play']);set('c-next','w',S,769,[927],['@next']);set('c-mpre','w',S,843,M,['PREV|PRESET','NEXT|PRESET']);set('c-loop','w',S,843,[889],['LOOP']);set('c-single','w',S,843,[926],['SINGLE']);set('c-autop','w',S,843,[964],['AUTO|PLAY']);
 set('c-pos','w',S,405,[P[0]],['POS/|SCALE']);set('c-rot','w',S,405,[P[1]],['ROT']);set('c-crop','w',S,405,[P[2]],['CROP']);set('c-reset','w',S,405,[P[3]],['RESET']);
 set('c-pd','w',S,561,P,['VIRTUAL|A','VIRTUAL|B','VIRTUAL|OVERLAY','DSK|1','DSK|2']);set('c-vz','w',S,561,[R[0]],['VIRTUAL|ZOOM']);set('c-shtl','w',S,561,[R[1]],['SHTL']);
 set('c-deleg','w',S,653,P,['BKGD','DSK|1','DSK|2']);set('c-fade','w',S,699,[P[0]],['FADE']);set('c-trans','w',S,699,[P[1]],['TRANS']);set('c-d2','w',S,653,R,['DSK 2|TAKE','DSK 2|AUTO']);set('c-d1','w',S,699,R,['DSK 1|TAKE','DSK 1|AUTO']);
 set('c-take','w',B,843,[1044],['TAKE']);set('c-auto','w',70,843,[1104],['AUTO']);set('c-ftb','w',S,843,[1356],['FTB']);
 fr(778,360,217,74,'RECORD');fr(778,451,217,114,'LIVESET');fr(778,580,217,72,'VIRTUAL INPUT');fr(778,664,217,208,'MEDIA PLAYERS');fr(601,671,165,47,'UTILITY BUS DELEGATE');fr(1011,360,374,234,'POSITIONER');fr(1011,608,374,264,'TRANSITION');
 sub('DELEGATE',793,594,195);sub('DELEGATE',793,694,194);sub('DELEGATE',1018,531,352);sub('DELEGATE',1018,624,114);
 [['OVERLAY',470],['A',543],['B',617],['UTILITY',696],['PROGRAM',769],['PREVIEW',843]].forEach(([t,y])=>tx.push([t,111,y,'r',10]));
 tx.push(['NewTek',112,349,'l',19,700],['TriCaster',112,384,'l',34,600],['TRANS',697,561,'c',8.5],['SELECT',697,571,'c',8.5],['TRANS',746,561,'c',8.5],['RATE',746,571,'c',8.5],['ZOOM',800,521,'c',8.5],['RATE',800,531,'c',8.5],['SELECT',1056,790,'c',9],['RATE',1106,790,'c',9]);
 const s=.744/46.15;return com(L,{w:23.5,d:11.6,s,ox:.08,oy:-256*s,S:.21,sq:B,cl:{w:['#6f757a','#979da1']},lc:{'c-ov':'o','c-a':'o','c-b':'o','c-util':'b','c-pgm':'r','c-pvw':'g','c-rec':'r','c-strm':'r','c-anim':'o','c-zoom':'o','c-v':'o','c-mdel':'y','c-prev':'y','c-stop':'y','c-play':'y','c-next':'y','c-loop':'y','c-single':'y','c-autop':'y','c-pd':'y'},
  kn:[['c-osel',697,533],['c-orate',746,533],['c-zrate',800,495],['c-sel',1056,768],['c-rate',1106,768]],bar:[['c-tbar',1227,736,848,848,0,'plain']],led:[[1195,748],[1195,838]],joy:[['c-joy',1306,438,52]],vx:0,vy:256,vw:1450,vh:680,kv:15,hw:69,hh:32})})();
/* ---- 850 CS: coloured caps ---- */
TC_D.c850=(()=>{const L=make(1),{set,fr,sub,tx}=L,C=i=>312.4+42.9*i,X=n=>Array.from({length:n},(_,i)=>C(i)),A=['1','2','3','4','5','6','7','8','NET|1','NET|2','DDR|1','DDR|2','STILL','TITLE'],V=[1,2,3,4,5,6,7,8].map(i=>'V'+i),P=[1369,1404,1440,1475,1511],Q=[1195,1231,1266,1302],R=[1624,1660],S=33.5,B=41,r=[197,264.7,333.4,406.7,474.6,543.3];
 ['c-ov','c-a','c-b'].forEach((id,i)=>{set(id,'p',i?B:S,r[i],X(16),[...A,'VIRTUAL|BFR','BLACK']);set(id,'b',i?B:S,r[i],[C(16)],['FX'])});set('c-util','b',S,r[3],X(16),[...A,'FRM|BFR','BLACK']);
 set('c-pgm','r',B,r[4],X(24),[...A,'FRM|BFR','BLACK',...V]);set('c-pvw','g',B,r[5],X(24),[...A,'FRM|BFR','BLACK',...V]);
 set('c-ubd','w',S,r[3],Q,['FX','AUX|OUT','DSK|1','DSK|2']);set('c-shift','w',S,97,[1016],['SHIFT']);set('c-ctrl','w',S,97,[1051],['CTRL']);set('c-alt','w',S,97,[1087],['ALT']);
 set('c-otake','p',S,197,[1052],['OVERLAY|TAKE']);set('c-oauto','p',S,197,[1088],['OVERLAY|AUTO']);set('c-rec','r',S,97,[1229],['REC']);set('c-strm','r',S,97,[1265],['STRM']);set('c-grab','w',S,97,[1301],['GRAB']);
 set('c-anim','w',S,195,[1195],['ANIM|ZOOM']);set('c-zoom','p',S,237,Q,['ZOOM|1','ZOOM|2','ZOOM|3','ZOOM|4']);set('c-v','p',S,296,Q,V.slice(0,4));set('c-v','p',S,339,Q,V.slice(4));set('c-follow','g',S,339,[1156],['FOLLOW|PVW']);
 set('c-mdel','y',S,291,P,['DDR|1','DDR|2','STILL','TITLE','SOUND']);set('c-prev','y',S,334,[P[0]],['@prev']);set('c-stop','y',S,334,[P[1]],['@stop']);set('c-play','y',S,334,[P[2]],['@play']);set('c-next','y',S,334,[P[3]],['@next']);set('c-mpre','y',S,291,R,['PREV|PRESET','NEXT|PRESET']);set('c-loop','y',S,334,[1588],['LOOP']);set('c-single','y',S,334,[1624],['SINGLE']);set('c-autop','y',S,334,[1660],['AUTO|PLAY']);
 set('c-pos','w',S,163,[P[0]],['POS/|SCALE']);set('c-rot','w',S,163,[P[1]],['ROT']);set('c-crop','w',S,163,[P[2]],['CROP']);set('c-reset','w',S,163,[P[3]],['RESET']);
 set('c-pd','w',S,218,P,['VIRTUAL|A','VIRTUAL|B','VIRTUAL|OVERLAY','DSK|1','DSK|2']);set('c-vz','w',S,218,[R[0]],['VIRTUAL|ZOOM']);set('c-shtl','w',S,218,[R[1]],['SHTL']);
 set('c-deleg','w',S,403,P,['BKGD','DSK|1','DSK|2']);set('c-fade','w',S,444,[P[0]],['FADE']);set('c-trans','w',S,444,[P[1]],['TRANS']);set('c-d2','w',S,403,R,['DSK 2|TAKE','DSK 2|AUTO']);set('c-d1','w',S,444,R,['DSK 1|TAKE','DSK 1|AUTO']);
 set('c-take','w',B,537,[1373],['TAKE']);set('c-auto','w',65,537,[1429],['AUTO']);set('c-ftb','w',S,537,[R[1]],['FTB']);
 fr(1119,52,206,74,'RECORD');fr(1119,167,206,95,'LIVESET');fr(1119,272,206,91,'');fr(1119,380,206,49,'');fr(1339,52,342,190,'POSITIONER');fr(1339,252,342,105,'MEDIA PLAYERS');fr(1339,367,342,203,'TRANSITION');
 sub('DELEGATE',1347,190,328);sub('DELEGATE',1347,268,178);sub('DELEGATE',1347,382,104);
 [['OVERLAY',r[0]],['A',r[1]],['B',r[2]],['UTIL',r[3]],['PGM',r[4]],['PREV',r[5]]].forEach(([t,y])=>tx.push([t,280,y,'r',9.5]));
 tx.push(['NewTek',285,87,'l',18,700],['TriCaster',285,119,'l',32,600],['TCXD850 CS',470,141,'r',13,600],['TRANS',1055,284,'c',8],['SELECT',1055,294,'c',8],['TRANS',1093,284,'c',8],['RATE',1093,294,'c',8],['ZOOM',1147,231,'c',8],['RATE',1147,241,'c',8],['VIRTUAL',1149,289,'c',8],['INPUT',1149,299,'c',8],['DELEGATE',1149,309,'c',8],['UTIL BUS',1149,401,'c',8],['DELEGATE',1149,411,'c',8],['SELECT',1373,466,'c',8.5],['RATE',1423,466,'c',8.5]);
 const s=.744/42.9;return com(L,{w:28.5,d:11.6,s,ox:-173*s+.2,oy:-2*s,S:.18,sq:B,cl:{w:['#6f757a','#8f959a'],p:['#9a5a3c','#b78672'],r:['#8f2b30','#b0585c'],g:['#1c6e30','#3f9455'],b:['#2b3f9c','#4c66c4'],y:['#8a7a14','#b39f22']},lit:{p:'#ffa630',y:'#ffdc20'},
  kn:[['c-osel',1055,261],['c-orate',1093,261],['c-zrate',1148,208],['c-sel',1373,489],['c-rate',1423,489]],bar:[['c-tbar',1532,428,545,545,0,'plain']],led:[[1501,441],[1501,540]],joy:[['c-joy',1627,118,48]],vx:173,vy:0,vw:1614,vh:652,kv:14,hw:59,hh:28,px:200,sheets:4})})();
}
