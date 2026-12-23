/* Where the buttons are on the two control panels, in dots of the square-on pictures in the TriCaster family manual:
   TC1LP page 229 (1868 x 722 dots), TC1SP page 242 (1399 x 713 dots).
   b: [part, x, y, width, colour, text]. Colours: w white, o orange, b blue, r red, g green, y yellow, and lighter ones of the LP. */
const TC_LP=(()=>{const b=[],C=i=>112+40.35*i,src=[...Array(16)].map((_,i)=>i+1+'').concat('DDR|1','DDR|2','GFX|1','GFX|2','M/E|1','M/E|2','M/E|3','M/E|4'),
 row=(id,y,w,c)=>src.forEach((s,i)=>b.push([id,C(i),y,w,c,s])),set=(id,c,l,w=31)=>l.forEach(([x,y,t])=>b.push([id,x,y,w,c,t]));
 row('l-key',259,34,'w');row('l-ac',323,38,'lb');row('l-bd',387,38,'lo');row('l-dsk',479,34,'w');row('l-pgm',543,38,'lr');row('l-pvw',608,38,'lg');
 const D=[1087,1120,1154,1188],K=n=>D.map((x,i)=>[x,0,n+'|'+(i+1)]),at=(l,y)=>l.map(a=>[a[0],y,a[2]]);
 set('l-mekey','w',at(K('KEY'),259));set('l-layer','w',[[1087,323,'A'],[1120,323,'C'],[1087,387,'B'],[1120,387,'D']]);set('l-show','w',[[1188,387,'SHOW|PREV']]);
 set('l-dskd','w',at(K('DSK'),479));set('l-macro','w',[[1087,608,'MACRO']]);set('l-shift','w',[[1120,608,'SHIFT']]);set('l-ctrl','w',[[1154,608,'CTRL']]);set('l-alt','w',[[1188,608,'ALT']]);
 set('l-rec','lr',[[932,137,'REC']]);set('l-strm','lr',[[966,137,'STRM']]);set('l-grab','w',[[1000,137,'GRAB']]);
 set('l-pabcd','b',[[1087,137,'A'],[1154,137,'C']]);set('l-pabcd','o',[[1120,137,'B'],[1188,137,'D']]);set('l-pkey','w',at(K('KEY'),173));
 set('l-pdsk','w',[1239,1273,1306,1340].map((x,i)=>[x,137,'DSK|'+(i+1)]));set('l-liveset','lo',[[1403,137,'LIVESET']]);set('l-shtl','y',[[1403,173,'SHTL|PTZ']]);
 set('l-pos','w',[[1461,137,'POS|SCALE']]);set('l-rot','w',[[1495,137,'ROT']]);set('l-crop','w',[[1529,137,'CROP']]);set('l-reset','w',[[1529,173,'RESET']]);
 set('l-ptzsel','w',[[1279,223,'PTZ|SEL']]);set('l-follow','w',[[1313,223,'FOLLW|PREV']]);set('l-pst','w',[[1346,223,'PST|STORE'],[1380,223,'PST|CALL']]);
 set('l-title','w',[[1279,259,'LAYER|STATE'],[1313,259,'PAGE|PST']]);set('l-auto','w',[[1346,259,'AUTO|FOCUS'],[1380,259,'AUTO|IRIS']]);set('l-selcg','g',[[1239,259,'SEL|CG']]);
 set('l-me','lo',[1279,1313,1346,1380].map((x,i)=>[x,352,i+1+'']));set('l-previs','lo',[[1239,387,'PREVIS']]);set('l-copy','lo',[[1279,387,'COPY|TO'],[1313,387,'COPY|FROM']]);set('l-mem','lo',[[1346,387,'MEM']]);set('l-comp','lo',[[1380,387,'COMP']]);
 const tr=(p,x,y,k)=>{set(p+'deleg','w',[[x,y,'BKGD'],...[1,2,3,4].map(i=>[x+34*i,y,k+'|'+i])]);set(p+'ftb','w',[[x+135,y+34,'FTB']]);set(p+'fade','w',[[x,y+47,'FADE'],[x,y+82,'TRANS']]);set(p+'take','w',[[x,y+128,'TAKE']]);set(p+'autob','w',[[x+41,y+128,'AUTO']])};
 tr('l-t',1433,259,'KEY');tr('l-m',1239,479.5,'DSK');
 [0,1,2,3].forEach(i=>{const u='KEY '+(i+1)+'|',d='DSK '+(i+1)+'|';set('l-uk','w',[[1717,259+42.7*i,u+'TAKE'],[1751,259+42.7*i,u+'AUTO']]);set('l-dk','w',[[1522,479+43*i,d+'TAKE'],[1556,479+43*i,d+'AUTO']])});
 set('l-mdel','y',['DDR|1','DDR|2','GFX|1','GFX|2','SND'].map((t,i)=>[1616+33.75*i,479,t]));set('l-mpre','y',[[1616,522,'PREV|PRESET'],[1650,522,'NEXT|PRESET']]);set('l-mloop','y',[[1684,522,'LOOP'],[1717,522,'SINGLE'],[1751,522,'AUTO|PLAY']]);
 set('l-mark','y',[[1717,565,'MARK|IN'],[1751,565,'MARK|OUT']]);set('l-mtr','y',[[1650,608,'@prev'],[1684,608,'@stop'],[1717,608,'@play'],[1751,608,'@next']]);
 const n=[...Array(24)].map((_,i)=>i+1);
 return {w:34.1,d:13.8,s:34.1/1868,oy:.36,b,h:.38,
  zone:[[34,421,1177,215],[1215,421,373,215],[1592,421,219,215],[1065,86,746,109],[1656,27,155,60]],
  line:[[88,221,1117],[1416,221,357],[88,441,1117],[1221,441,361],[1598,441,175],[913,107,147],[1069,107,480]],
  tx:[['KEY',84,259,'r',10],['A/C',84,324,'r',10],['B/D',84,388,'r',10],['DSK',84,479,'r',10],['PROGRAM',84,546,'r',10],['PREVIEW',84,609,'r',10],...n.map((v,i)=>[v+'',C(i),289,'c',10]),...n.map((v,i)=>[v+'',C(i),510,'c',10]),
   ['TriCaster',97,164,'l',33],['RECORD',913,98,'l',11],['POSITIONER',1549,98,'r',11],['M/E KEY DELEGATE',1137,212,'c',11],['M/E LAYER DELEGATE',1140,289,'c',11],['M/E',1239,348,'c',9],['DELEGATE',1239,357,'c',9],['M/E TRANSITION',1416,212,'l',11],['DELEGATE',1416,230,'l',10],['UPSTREAM KEY',1767,230,'r',10],['SELECT',1480,333,'c',9],['RATE',1522,333,'c',9],
   ['MAIN DSK DELEGATE',1137,433,'c',11],['MAIN TRANSITION',1221,433,'l',11],['DELEGATE',1221,450,'l',10],['DOWNSTREAM KEY',1579,450,'r',10],['SELECT',1284,552,'c',9],['RATE',1327,552,'c',9],['MEDIA PLAYERS',1598,433,'l',11],['DELEGATE',1598,450,'l',10]],
  kn:[['l-tsel',1479,307],['l-trate',1522,307],['l-msel',1284,526],['l-mrate',1327,526]],
  bar:[['l-ttbar',1641,262,395,'#c43bf0'],['l-mtbar',1445,484,620,'#f01f2c']],joy:['l-joy',1735,102,50]}})();
const TC_SP=(()=>{const b=[],X=[104,150,195,241,286,332,377,422,468,514],S=['1','2','3','4','5','6','7','8','DDR|1','DDR|2'],set=(id,c,l,w=34)=>l.forEach(([x,y,t,q])=>b.push([id,x,y,q||w,c,t]));
 const up=(id,y,w)=>{set(id,'o',X.map((x,i)=>[x,y,S[i]]),w);set(id,'b',[[560,y,'M/E|1']],w)};up('s-key',220,34);up('s-ac',293,41);up('s-bd',366,41);
 set('s-dsk','b',[...X.map((x,i)=>[x,444,S[i]]),[580,444,'M/E|1']]);set('s-dsk','w',[[618,444,'M/E|2'],[655,444,'BFR|1'],[693,444,'BLACK']]);
 const E=[[560,'M/E|1'],[605,'M/E|2'],[651,'BFR|1'],[696,'BLACK']],low=(id,y,c)=>set(id,c,[...X.map((x,i)=>[x,y,S[i]]),...E.map(e=>[e[0],y,e[1]])],41);low('s-pgm',517,'r');low('s-pvw',590,'g');
 set('s-shift','w',[[618,156,'SHIFT']]);set('s-ctrl','w',[[656,156,'CTRL']]);set('s-alt','w',[[693,156,'ALT']]);set('s-layers','o',[[656,220,'A|B'],[693,220,'C|D']]);
 set('s-rec','r',[[839,156,'REC']]);set('s-strm','r',[[877,156,'STRM']]);set('s-grab','w',[[914,156,'GRAB']]);set('s-macro','o',[[801,236,'MACRO']]);set('s-comp','o',[[801,282,'COMP']]);set('s-ptzsel','o',[[839,282,'PTZ|SEL']]);set('s-pst','o',[[877,282,'PTZ|STORE'],[914,282,'PTZ|CALL']]);
 set('s-me','o',[764,801,839,877].map((x,i)=>[x,370,i+1+'']));set('s-previz','g',[[914,370,'PRE|VIZ']]);
 set('s-mdel','y',[[764,473,'DDR|1'],[801,473,'DDR|2'],[839,473,'GFX'],[877,473,'SOUND']]);set('s-mtr','y',[[764,517,'@prev'],[801,517,'@stop'],[839,517,'@play'],[877,517,'@next']]);set('s-mpre','y',[[764,590,'PREV|PRESET'],[801,590,'NEXT|PRESET']]);set('s-mloop','y',[[839,590,'LOOP'],[877,590,'SINGLE'],[914,590,'AUTO|PLAY']]);
 set('s-pos','w',[[988,156,'POS/|SCALE']]);set('s-rot','w',[[1026,156,'ROT']]);set('s-crop','w',[[1064,156,'CROP']]);set('s-reset','w',[[1101,156,'RESET']]);
 set('s-lvset','o',[[988,311,'LVSET']]);set('s-pme','o',[[1026,311,'M/E|A/C'],[1064,311,'M/E|B/D']]);set('s-pkey','w',[[1101,311,'KEY|1'],[1138,311,'KEY|2']]);set('s-ptz','o',[[1262,311,'PTZ']]);set('s-shtl','y',[[1299,311,'SHTL']]);
 set('s-deleg','w',[[988,402,'BKGD'],[1026,402,'DSK|1'],[1063,402,'DSK|2']]);set('s-fade','w',[[988,448,'FADE'],[1026,448,'TRANS']]);set('s-take','w',[[991,590,'TAKE',41]]);set('s-autob','w',[[1049,590,'AUTO',67]]);
 set('s-dk','w',[[1262,402,'DSK 2|TAKE'],[1299,402,'DSK 2|AUTO'],[1262,448,'DSK 1|TAKE'],[1299,448,'DSK 1|AUTO']]);set('s-ftb','w',[[1300,590,'FTB_|M/E']]);
 const N=[...X,560].map((x,i)=>[i+1+'',x,255,'c',12]),M=[...X,578,617,655,694].map((x,i)=>[i+1+'',x,480,'c',12]);
 return {w:23.5,d:11.6,s:11.6/713,oy:0,b,h:.36,
  zone:[[14,406,716,233],[733,406,219,233],[956,100,378,238]],
  line:[[84,188,496],[823,123,123],[781,203,165],[743,331,203],[961,123,161],[968,361,367],[748,435,198]],
  tx:[['KEY',72,220,'r',12],['A/C',72,293,'r',12],['B/D',72,366,'r',12],['DSK',72,444,'r',12],['PROGRAM',72,518,'r',12],['PREVIEW',72,591,'r',12],...N,...M,['TriCaster',84,157,'l',41],['M/E LAYERS',674,189,'c',12],['RECORD',823,113,'l',12],['UTILITY',781,192,'l',12],['M/E DELEGATE',743,321,'l',12],['POSITIONER',1121,113,'r',12],['A',751,276,'c',12],['B',649,313,'c',12],['C',697,313,'c',12],
   ['TRANSITION',968,350,'l',12],['DELEGATE',968,370,'l',10],['DOWNSTREAM KEY',1325,370,'r',10],['SELECT',1001,540,'c',10],['RATE',1050,540,'c',10],['MEDIA PLAYERS',748,424,'l',12],['DELEGATE',748,444,'l',10]],
  kn:[['s-kb',649,284],['s-kc',698,284],['s-ka',751,247],['s-sel',1001,514],['s-rate',1050,514]],
  bar:[['s-tbar',1172,486,598,0]],led:[[1130,490],[1130,594]],joy:['s-joy',1253,185,64]}})();
