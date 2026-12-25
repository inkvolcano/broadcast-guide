/* Places of all keys, displays and printed names on the two ATEM Broadcast Panels, in mm from the top left corner of the panel laid flat.
   Measured in the vector drawings of the ATEM Operation Manual, November 2013: page 50 (1 M/E) and page 52 (2 M/E).
   t: k clear key, m menu key with a small screen, c knob, d big display, o small display, n source names, f fader, b fader light bar, j joystick, e light, x printed name, s black title bar, g outline, h guard.
   i: own id, c: part of the 3D guide that it belongs to, l: text ("A/B" = A above a line above B). */
window.BP_DOC='https://www.markertek.com/Attachments/ATEM_Operation_Manual_Nov_2013.pdf';
window.BP_LAYOUT=id=>{
 const E=[],a=(t,x,y,w,h,o={})=>{E.push({t,x,y,w,h,...o})},tx=(l,x,y,h=3,o={})=>a('x',x,y,0,h,{l,...o}),
 row=(c,p,x,y,n,L=[],o={})=>{const st=o.st||18.7,w=o.w||18;for(let i=0;i<n;i++)a(o.t||'k',x+i*st,y,w,o.h||w,{i:p+(i+1),c,l:L[i]||'',n:i,...o.x})},
 one=(i,x,y,l,o={})=>a('k',x,y,o.w||18,o.w||18,{i,c:o.c||i,l});
 if(id=='1me'){
  a('g',8.4,178.9,225.5,181.4);a('g',237.2,178.9,109,181.4);a('g',349.5,178.9,90.5,181.4);a('g',145,50.2,160.1,109.9);
  /* system control */
  for(let r=0;r<3;r++)row('menu','m'+r+'_',26.6,67.6+r*21.75,4,[],{t:'m',st:24.1,w:23.5,h:21.2});
  a('d',154.2,55.9,142.2,30.7,{i:'lcd',c:'lcd'});a('s',147,92.6,156.1,9.1,{l:'System Control'});a('s',8.5,142,136.5,9.1,{l:'System Control'});a('s',305.1,142,134.8,9.1,{l:'Joystick Control'});
  [168.7,202.8,236.9,271].forEach((x,i)=>a('c',x,113.8,10.9,10.9,{i:'kn'+(i+1),c:'knobs',n:i}));[167.3,201.4,235.4,269.5].forEach((x,i)=>a('k',x,137.3,13.8,13.8,{i:'so'+(i+1),c:'soft',l:'',n:i}));
  '1 2 3 4 5 6 7 8 9 CAM 0 CLR'.split(' ').forEach((l,i)=>a('k',324.6+i%3*16.05,69.5+(i/3|0)*16.05,16,16,{i:'nu'+l,c:'pad',l}));
  a('j',387.5,81.6,40.1,40.1,{i:'joy',c:'joy'});
  /* buses */
  a('o',26.2,195.5,39,12.9,{i:'dest',c:'dest'});tx('Select',17,213.8,2.9,{a:'left'});row('sel','se',17.6,217.9,10);one('cf',204.6,217.9,'CUT/FILL',{c:'cutfill'});
  a('n',16.8,251.1,189.2,13.8,{i:'src',c:'names',k:10});tx('Source\nNames',219.5,257.9,3.1);tx('Program',17,279.4,2.9,{a:'left'});row('pgm','pg',17.6,283.6,10);one('sh',204.6,283.6,'SHIFT',{c:'shift'});
  tx('Preview',17,317,2.9,{a:'left'});row('pvw','pv',17.6,321.1,10);one('pt',204.6,321.1,'PREV\nTRANS',{c:'prevtr'});
  /* transition */
  tx('ON AIR',255,202,3.4,{b:1});row('on','on',266.1,195.1,4,['ON','ON','ON','ON'],{st:18.7,w:13.5});tx('Next Transition',291.5,214.2,2.7);row('next','nx',245.2,218,5,['BKGD','KEY 1','KEY 2','KEY 3','KEY 4']);
  a('s',239.2,239.2,105,9.1,{l:'Transition Control'});one('ty1',245.2,252.4,'DIP/MIX',{c:'type'});one('ty2',270.1,252.4,'DVE/WIPE',{c:'type'});tx('Transition Type',266.6,275.6,2.7);
  tx('Transition\nRate',260.5,302.5,2.7);a('o',269.4,295.4,19.2,12.3,{i:'rate',c:'rate'});one('cut',245.2,321.1,'CUT');one('auto',270.1,321.1,'AUTO');
  a('a',292.6,256.3,45.4,78.8);a('b',296.4,267.2,13,57,{i:'bar',c:'bar'});a('f',324.2,264.7,9.4,62.1,{i:'fad',c:'fader',hw:50,hh:16});
  /* downstream keyers, fade to black, status */
  one('dt1',356.8,218,'DSK 1\nTIE',{c:'tie'});one('dt2',381.7,218,'DSK 2\nTIE',{c:'tie'});a('s',351.5,239.2,53.8,9.1,{l:'Downstream Keyers',f:4});a('s',406.6,239.2,33.4,9.1,{l:'Status',f:4});
  tx('DSK 1 Rate',365.7,261.2,2.6);tx('DSK 2 Rate',390.6,261.2,2.6);a('o',356.1,264.5,19.2,12.3,{i:'dr1',c:'dskrate'});a('o',381,264.5,19.2,12.3,{i:'dr2',c:'dskrate'});
  one('dc1',356.8,286.5,'DSK 1\nCUT',{c:'dskcut'});one('dc2',381.7,286.5,'DSK 2\nCUT',{c:'dskcut'});one('da1',356.8,321.1,'DSK 1\nAUTO',{c:'dskauto'});one('da2',381.7,321.1,'DSK 2\nAUTO',{c:'dskauto'});
  tx('FTB Rate',421.8,295.4,2.6);a('o',412.2,299,19.2,12.3,{i:'fr',c:'ftbrate'});one('ftb',412.9,321.1,'FTB');
  tx('Control Panel',409.8,188.4,2.7,{a:'left',b:1});tx('Switcher',409.8,216.8,2.7,{a:'left',b:1});[[195.7,'Main'],[205,'Backup'],[222.5,'Main'],[231.8,'Backup']].forEach(([y,l],i)=>{a('e',410.5,y-2.3,4.6,4.6,{i:'st'+(i+1),c:'status'});tx(l,417.3,y,2.7,{a:'left',b:1})});
  return{id,W:448.5,H:408,bend:175.6,E}}
 /* 2 M/E */
 a('g',29.6,31,416,179);a('g',468.6,31,131,179);a('g',604.3,31,178,179);a('g',861.9,31,56,52);a('g',785.6,87,133,65);a('g',849,155,69,109);a('g',29.6,222,416,177);a('g',468.3,222,180,176);a('g',652.6,222,130,176);a('g',786.1,268,59,130);a('g',849,268,69,130);
 const D2=[1,2,3,4].map(n=>'CUT/KEY '+n).concat('DIP/BORD','CUT/STNG','CUT/DVE','',[1,2,3,4,5,6].map(n=>`AUX ${n+6}/AUX ${n}`)),D1=[1,2,3,4].map(n=>'CUT/KEY '+n).concat('DIP/BORD','CUT/STNG','CUT/DVE','CUT/DSK 1','CUT/DSK 2','CUT/SSRC','BOX 1','BOX 2','BOX 3','BOX 4');
 for(const [v,dy,X,S,D] of [[2,0,0,0,D2],[1,193.3,-139.4,183.7,D1]]){const q=s=>v+s,sy=v==2?0:193.2;
  /* buses */
  row('dest'+v,q('de'),40.7,40+dy,14,D,{st:18.34});row('macro'+v,q('ma'),307.8,40+dy,5,[],{t:'m',st:20.1,w:20,h:18.4});one(q('ds'),416.9,40+dy,'DEST\nSHIFT',{c:'dshift'});
  tx('Destination',39.9,63+dy,2.8,{a:'left'});tx('Macros',307.5,63+dy,2.8,{a:'left'});
  row('sel'+v,q('se'),40.7,71.7+dy,20,[],{st:18.34});one(q('sh'),416.9,71.7+dy,'SHIFT',{c:'shift'});tx('Source Select',39.9,95.6+dy,2.8,{a:'left'});
  a('a',32,103+dy,411,26);a('n',39.9,104.5+dy,368,21.5,{i:q('src'),c:'names'+v,k:20});tx('Source\nNames',424,115.2+dy,3.1);
  tx(`M/E ${v} Program`,39.9,135.4+dy,2.8,{a:'left'});row('pgm'+v,q('pg'),40.7,141+dy,20,[],{st:18.34});tx(`M/E ${v} Preview`,39.9,173.4+dy,2.8,{a:'left'});row('pvw'+v,q('pv'),40.6,179+dy,20,[],{st:18.34});one(q('sh2'),416.9,179+dy,'SHIFT',{c:'shift'});
  /* transition: M/E 1 is 139.4 mm further to the left */
  tx('ON AIR',635.6+X,48.7+dy,3.4,{b:1});row('on'+v,q('on'),646.8+X,42+dy,4,['ON','ON','ON','ON'],{st:18.37,w:14});tx('Next Transition',671.5+X,64.8+dy,2.7);row('next'+v,q('nx'),626.4+X,68.2+dy,5,['BKGD','KEY 1','KEY 2','KEY 3','KEY 4'],{st:18.35});
  a('s',606+X+(v==1?4:0),94+dy,v==1?108:112,9,{l:'Transition Control M/E '+v,f:4.6});row('type'+v,q('ty'),626.4+X,109.6+dy,4,['DIP/MIX','WIPE','STNG','DVE'],{st:18.33});tx('Style',662.8+X,133.2+dy,2.7);
  one(q('pt'),627+X,148+dy,'PREV\nTRANS',{c:'prevtr',w:17});tx('Transition\nRate',686+X,151.4+dy,2.7);a('o',676.2+X,157+dy,20,12,{i:q('rate'),c:'rate'});one(q('cut'),649.2+X,179.3+dy,'CUT',{c:'cut'});one(q('auto'),676.7+X,179.3+dy,'AUTO',{c:'auto'});
  tx('FTB\nRate',764+X,45+dy,2.7);a('o',735.8+X,39+dy,20,12,{i:q('fr'),c:'ftbrate'});one(q('ftb'),736.4+X,68.6+dy,'FTB',{c:'ftb'});for(const x of [725.9,757.3])a('h',x+X,58+dy,8,40,{c:'guard'});
  a('a',722.1+X,104+dy,46,80);a('b',726+X,115+dy,13,58,{i:q('bar'),c:'bar'});a('f',754.3+X,112+dy,10,63,{i:q('fad'),c:'fader',hw:50,hh:16});
  /* system control: M/E 1 is 183.7 mm further to the right */
  a('d',473.3+S,42+sy,122,25,{i:q('lcd'),c:'lcd'+v});[489.7,515,540.4,565.7].forEach((x,i)=>a('c',x+S,87+sy,13,13,{i:q('kn'+(i+1)),c:'knobs',n:i}));a('s',471+S,104.6+sy,127,9,{l:'System Control M/E '+v,f:4.6});
  [489.1,514.4,539.8,565.1].forEach((x,i)=>a('k',x+S,118+sy,14,14,{i:q('so'+(i+1)),c:'soft',l:'',n:i}));for(let r=0;r<3;r++)row('menu'+v,q('m'+r+'_'),494.1+S,144.4+r*19.2+sy,4,[],{t:'m',st:20.1,w:20,h:18.7})}
 /* right side */
 a('s',864.3,33.3,51.5,10,{l:'Status',f:4.4});tx('Control Panel',868.4,49.2,2.5,{a:'left'});tx('Switcher',868.4,68.3,2.5,{a:'left'});[[49.2,'Main'],[56.4,'Backup'],[68.3,'Main'],[75.5,'Backup']].forEach(([y,l],i)=>{a('e',891.4,y-2.1,4.2,4.2,{i:'st'+(i+1),c:'status'});tx(l,897.5,y,2.5,{a:'left'})});
 [['M/E 2\nPATT','M/E 2\nKEY','BOX 4/BOX 2'],['M/E 1\nPATT','M/E 1\nKEY','BOX 3/BOX 1']].forEach((L,r)=>row('jsel','js'+r+'_',791.6,98.6+r*27.3,3,L,{st:18.35}));a('j',865.3,104,36,36,{i:'joy',c:'joy'});
 a('o',864.7,168,38,12,{i:'paddisp',c:'paddisp'});'1 2 3 4 5 6 7 8 9 CAM 0 CLR'.split(' ').forEach((l,i)=>a('k',859.5+i%3*16,192.3+(i/3|0)*16,16,16,{i:'nu'+l,c:'pad',l}));
 a('s',788.5,270.5,54.2,10,{l:'Multi Control',f:4.4});a('o',796.2,295,38,12,{i:'mcdisp',c:'multi'});for(let r=0;r<3;r++)for(const [j,x] of [[1,792],[2,819.5]])one('mc'+(r*2+j),x,317.4+r*27.4,'',{c:'multi'});
 a('s',851.4,270.5,64.2,10,{l:'Downstream Keyers',f:4.4});[1,2].forEach(n=>{const x=n==1?860.4:888;one('dt'+n,x,289.5,`DSK ${n}\nTIE`,{c:'tie'});tx(`DSK ${n} Rate`,x+9,318.8,2.5);a('o',x-.5,322,19.6,12,{i:'dr'+n,c:'dskrate'});one('dc'+n,x,344.8,`DSK ${n}\nCUT`,{c:'dskcut'});one('da'+n,x,372.3,`DSK ${n}\nAUTO`,{c:'dskauto'})});
 return{id,W:947,H:436,E}};
