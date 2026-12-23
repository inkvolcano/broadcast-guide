/* Screens of the Insta360 Connect, redrawn from Insta360's own pictures (1280 x 800): Settings page Camera, the main control screen in BYOD Mode, and the sidebar during a meeting.
   The icons are also used on the keys of the remote control. */
const CNS=(()=>{
const W='#f2f2f3',GY='#8d8d92',TE='#1fe0bd',FF='Barlow,"Helvetica Neue",Arial,sans-serif';let g;
const tx=(t,x,y,s,c=W,al='left',b=400,mw)=>{g.font=`${b} ${s}px ${FF}`;g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y,mw)};
const path=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const box=(x,y,w,h,r,c)=>{path(x,y,w,h,r);g.fillStyle=c;g.fill()},rim=(x,y,w,h,r,c,l)=>{path(x,y,w,h,r);g.strokeStyle=c;g.lineWidth=l;g.stroke()},dot=(x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill()},cir=(x,y,r,c,l,a=0,b=6.2832)=>{g.beginPath();g.arc(x,y,r,a,b);g.strokeStyle=c;g.lineWidth=l;g.stroke()};
const ln=(p,c,l,close)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));if(close)g.closePath();g.strokeStyle=c;g.lineWidth=l;g.lineCap=g.lineJoin='round';g.stroke()};
/* icons: middle, size, color. u = unit */
const at=f=>(c,x,y,s,col)=>{const o=g;g=c||g;const P=(...p)=>p.map(([a,b])=>[x+a*s,y+b*s]);f(P,x,y,s,col);g=o};
const corners=(P,s,c)=>{for(const [a,b] of [[1,1],[1,-1],[-1,1],[-1,-1]])ln(P([a*.28,b*.5],[a*.5,b*.5],[a*.5,b*.28]),c,s*.07)};
const man=(P,x,y,s,c,ox,oy,k)=>{dot(x+ox*s,y+oy*s,.14*k*s,c);g.beginPath();g.arc(x+ox*s,y+(oy+.43*k)*s,.24*k*s,Math.PI,0);g.fillStyle=c;g.fill()};
const I={
 menu:at((P,x,y,s,c)=>{for(const q of [-.3,0,.3])ln(P([-.45,q],[.45,q]),c,s*.075)}),
 board:at((P,x,y,s,c)=>{rim(x-.48*s,y-.46*s,.96*s,.7*s,.1*s,c,s*.075);ln(P([-.28,-.08],[-.28,-.27],[-.08,-.27]),c,s*.07);ln(P([.28,-.14],[.28,.05],[.08,.05]),c,s*.07);ln(P([-.22,.3],[-.28,.46]),c,s*.075);ln(P([.22,.3],[.28,.46]),c,s*.075)}),
 back:at((P,x,y,s,c)=>{ln(P([-.2,-.42],[-.42,-.2],[-.2,.02]),c,s*.075);g.beginPath();g.moveTo(x-.42*s,y-.2*s);g.lineTo(x+.14*s,y-.2*s);g.arc(x+.14*s,y+.1*s,.3*s,-Math.PI/2,Math.PI/2);g.lineTo(x-.32*s,y+.4*s);g.strokeStyle=c;g.lineWidth=s*.075;g.stroke()}),
 mic:at((P,x,y,s,c)=>{box(x-.15*s,y-.48*s,.3*s,.56*s,.15*s,c);g.lineCap='round';cir(x,y-.06*s,.3*s,c,s*.08,.1,Math.PI-.1);ln(P([0,.28],[0,.44]),c,s*.08);ln(P([-.18,.46],[.18,.46]),c,s*.08)}),
 mute:at((P,x,y,s,c)=>{I.mic(g,x,y,s,c);ln(P([-.42,.42],[.46,-.42]),c,s*.075)}),
 plus:at((P,x,y,s,c)=>{cir(x-.06*s,y-.06*s,.36*s,c,s*.075);ln(P([.2,.2],[.46,.46]),c,s*.08);ln(P([-.22,-.06],[.1,-.06]),c,s*.07);ln(P([-.06,-.22],[-.06,.1]),c,s*.07)}),
 minus:at((P,x,y,s,c)=>{cir(x-.06*s,y-.06*s,.36*s,c,s*.075);ln(P([.2,.2],[.46,.46]),c,s*.08);ln(P([-.22,-.06],[.1,-.06]),c,s*.07)}),
 group:at((P,x,y,s,c)=>{corners(P,s,c);man(P,x,y,s,c,-.27,-.06,.62);man(P,x,y,s,c,.27,-.06,.62);man(P,x,y,s,c,0,-.12,.9)}),
 speaker:at((P,x,y,s,c)=>{corners(P,s,c);man(P,x,y,s,c,-.1,-.12,1);g.lineCap='round';cir(x+.05*s,y-.12*s,.17*s,c,s*.05,-.7,.7);cir(x+.05*s,y-.12*s,.3*s,c,s*.05,-.7,.7)}),
 gallery:at((P,x,y,s,c)=>{corners(P,s,c);ln(P([0,-.44],[0,.44]),c,s*.04);ln(P([-.44,0],[.44,0]),c,s*.04);for(const a of [-.21,.21])for(const b of [-.27,.18])man(P,x,y,s,c,a,b,.55)}),
 manual:at((P,x,y,s,c)=>{cir(x,y,.2*s,c,s*.055);for(const [a,b] of [[0,-1],[0,1],[1,0],[-1,0]]){g.beginPath();[[.5,0],[.38,.09],[.38,-.09]].forEach(([u,v],i)=>g[i?'lineTo':'moveTo'](x+(a*u-b*v)*s,y+(b*u+a*v)*s));g.fillStyle=c;g.fill()}}),
 cam:at((P,x,y,s,c)=>{rim(x-.5*s,y-.27*s,s,.54*s,.27*s,c,s*.07);cir(x-.23*s,y,.13*s,c,s*.07);dot(x-.23*s,y,.05*s,c);cir(x+.23*s,y,.13*s,c,s*.07)}),
 audio:at((P,x,y,s,c)=>{[.12,.3,.5,.34,.14].forEach((h,i)=>ln(P([(i-2)*.24,-h],[(i-2)*.24,h]),c,s*.07))}),
 disp:at((P,x,y,s,c)=>{rim(x-.48*s,y-.4*s,.96*s,.64*s,.04*s,c,s*.07);ln(P([-.26,.44],[.26,.44]),c,s*.07)}),
 net:at((P,x,y,s,c)=>{cir(x,y,.46*s,c,s*.07);g.beginPath();g.moveTo(x+.05*s,y-.45*s);g.quadraticCurveTo(x-.3*s,y,x-.1*s,y+.44*s);g.moveTo(x+.05*s,y-.45*s);g.quadraticCurveTo(x+.12*s,y+.1*s,x+.36*s,y+.3*s);g.moveTo(x-.45*s,y+.12*s);g.quadraticCurveTo(x+.1*s,y+.2*s,x+.42*s,y-.18*s);g.strokeStyle=c;g.lineWidth=s*.06;g.stroke()}),
 peri:at((P,x,y,s,c)=>{ln(P([.42,-.42],[-.46,-.42],[-.46,.42],[.12,.42]),c,s*.07);box(x+.22*s,y-.32*s,.24*s,.78*s,.03*s,c);dot(x+.34*s,y-.14*s,.055*s,'#111')}),
 conf:at((P,x,y,s,c)=>{rim(x-.42*s,y-.46*s,.84*s,.92*s,.06*s,c,s*.07);cir(x,y-.12*s,.15*s,c,s*.07);g.beginPath();g.arc(x,y+.36*s,.25*s,Math.PI,0);g.stroke()}),
 sys:at((P,x,y,s,c)=>{for(const [b,k] of [[-.32,.2],[0,-.2],[.32,.05]]){ln(P([-.45,b],[k-.12,b]),c,s*.07);ln(P([k+.12,b],[.45,b]),c,s*.07);ln(P([k,b-.1],[k,b+.1]),c,s*.09)}}),
 eq:at((P,x,y,s,c)=>{rim(x-.45*s,y-.45*s,.9*s,.9*s,.1*s,c,s*.08);ln(P([0,-.45],[0,.45]),c,s*.08);ln(P([-.45,0],[.45,0]),c,s*.08)}),
 one:at((P,x,y,s,c)=>{rim(x-.45*s,y-.45*s,.9*s,.9*s,.12*s,c,s*.08);rim(x-.28*s,y-.28*s,.56*s,.56*s,.05*s,c,s*.08)}),
 onen:at((P,x,y,s,c)=>{rim(x-.45*s,y-.45*s,.9*s,.9*s,.1*s,c,s*.08);ln(P([.12,-.45],[.12,.45]),c,s*.08);ln(P([.12,-.15],[.45,-.15]),c,s*.08);ln(P([.12,.15],[.45,.15]),c,s*.08)}),
 vol:at((P,x,y,s,c)=>{g.beginPath();[[-.45,-.18],[-.2,-.18],[.08,-.42],[.08,.42],[-.2,.18],[-.45,.18]].forEach((p,i)=>g[i?'lineTo':'moveTo'](x+p[0]*s,y+p[1]*s));g.fillStyle=c;g.fill();g.lineCap='round';cir(x+.08*s,y,.26*s,c,s*.08,-.8,.8)}),
 reset:at((P,x,y,s,c)=>{g.lineCap='round';cir(x,y,.38*s,c,s*.085,-2.6,2.6);ln(P([-.46,-.42],[-.36,-.16],[-.1,-.22]),c,s*.085)}),
 wifi:at((P,x,y,s,c)=>{g.lineCap='round';for(const r of [.3,.55,.8])cir(x,y+.34*s,r*s*.75,c,s*.08,-2.3,-.84);dot(x,y+.32*s,.07*s,c)})};
const chev=(x,y,s,d,c,l=3)=>ln([[x-d*s*.5,y-s],[x+d*s*.5,y],[x-d*s*.5,y+s]],c,l),down=(x,y,c)=>ln([[x-6,y-3],[x,y+3],[x+6,y-3]],c,3);
const tab=y=>{g.beginPath();g.moveTo(1280,y-34);g.lineTo(1258,y-12);g.quadraticCurveTo(1251,y,1258,y+12);g.lineTo(1280,y+34);g.fillStyle='#3b3b40';g.fill();chev(1269,y,7,-1,'#cfcfd2',2)};
const tog=(x,y,on)=>{box(x,y-13,44,26,13,on?'#12bfa0':'#48484c');dot(on?x+31:x+13,y,10,on?'#fff':'#9b9b9f')};
const TRK=[['group','Group Framing'],['speaker','Speaker Tracking'],['gallery','Gallery Mode'],['manual','Manual Control']],LAY=[['eq','Equal Division'],['one','Single Stream Full Screen'],['onen','1+N Mode']];
const P={
 /* Settings > Camera */
 set(s){g.fillStyle='#030304';g.fillRect(0,0,1280,800);chev(28,38,8,-1,TE);tx('Back',46,38,23,TE);tx('Settings',642,38,24,W,'center');ln([[0,78],[1280,78]],'#1d1d20',2);ln([[389,78],[389,800]],'#1d1d20',2);
  const q=g.createLinearGradient(18,0,340,0);q.addColorStop(0,'#0bd6ba');q.addColorStop(1,'#0ab093');box(18,94,322,75,6,q);
  [['cam','Camera'],['audio','Audio'],['disp','Display'],['net','Network'],['peri','Peripherals'],['conf','Conference Platform'],['sys','System']].forEach(([i,n],k)=>{const y=131+k*91.4,c=k?W:'#04150f';I[i](g,52,y,30,c);tx(n,86,y,24,c)});
  box(419,102,825,408,10,'#111114');tx('Camera Tracking Mode',439,138,23);
  TRK.forEach(([i,n],k)=>{const x=439+k*201,on=k==(s.trk??3),c=on?TE:W;box(x,170,182,148,6,on?'#0c211e':'#1c1c1f');I[i](g,x+91,223,46,c);tx(n,x+91,290,19,on?TE:'#a3a3a8','center')});
  tx('Multi-Camera Mode',451,378,23);tog(1168,378,s.multi??1);tx('Multi-camera Layout',451,462,23);tx(LAY[s.lay||0][1],1176,462,21,GY,'right');chev(1198,462,8,1,GY);
  box(419,542,825,270,10,'#111114');[['Anti-flicker','Auto'],['Whiteboard Settings'],['Camera Color Adjustment']].forEach(([n,v],k)=>{const y=585+k*87.5;tx(n,451,y,23);if(v)tx(v,1176,y,21,GY,'right');chev(1198,y,8,1,GY);if(k<2)ln([[451,y+43],[1213,y+43]],'#222226',2)});tab(399)},
 /* main control screen, with Multi-Camera Mode on */
 main(s){g.fillStyle='#030304';g.fillRect(0,0,1280,800);rim(35,22,25,17,2,GY,2);ln([[41,31],[54,31]],GY,2);ln([[33,44],[62,44]],GY,2);tx('BYOD Mode',72,33,19,GY);
  rim(1155,26,38,14,7,W,3);ln([[1165,33],[1183,33]],W,3);dot(1189,41,5,'#19c98d');ln([[1224,26],[1262,26],[1260,38],[1230,38]],W,3,1);dot(1257,41,5,'#f39a22');
  const C='#111114';box(41,77,201,682,14,C);tx('Camera Tracking',142,114,21,W,'center');tx('Mode',142,141,21,W,'center');TRK.forEach(([i,n],k)=>{const y=202+k*150.5,on=k==3;dot(142,y,40,on?'#0c2a25':'#1c1c1f');I[i](g,142,y,32,on?TE:W);tx(n,142,y+62,18,on?TE:'#a3a3a8','center')});
  box(262,77,846,82,10,C);const l=s.lay||0;box([264,546,828][l],79,[279,280,278][l],78,8,'#0c211e');I.eq(g,338,117,23,l==0?TE:W);tx('Equal Division',360,117,21,l==0?TE:GY);I.one(g,580,117,23,l==1?TE:W);tx('Single Stream Full',702,103,20,l==1?TE:GY,'center');tx('Screen',702,131,20,l==1?TE:GY,'center');if(l!=2&&l!=1)ln([[825,105],[825,130]],'#3a3a3e',2);I.onen(g,918,117,23,l==2?TE:W);tx('1+N Mode',939,117,21,l==2?TE:GY);
  box(262,178,533,581,14,C);['Built-in Camera','Camera 1','Camera 2','Camera 3'].forEach((n,k)=>{const x=264+k%2*267,y=269+(k>>1)*201,on=k==(s.cam||0);g.fillStyle=on?'#22302f':'#37363a';g.fillRect(x,y,264,197);down(x+26,y+30,W);tx(n,x+52,y+30,20,'#a3a3a8');const c=on?'#3c5552':'#504f54';cir(x+132,y+90,33,c,6);dot(x+132,y+90,14,c);cir(x+132,y+92,46,c,7,.9,2.24)});
  box(816,178,291,581,14,C);dot(845,207,15,'#3e3e42');tx('i',845,208,20,'#c9c9cc','center',600);tx(['Built-in Camera','Camera 1','Camera 2','Camera 3'][s.cam||0],961,207,21,W,'center');dot(961,436,109,'#1a1a1d');dot(961,436,36,'#26262a');I.reset(g,961,436,24,W);for(const [a,b] of [[0,-79],[0,79],[-79,0],[79,0]])dot(961+a,436+b,4,'#a3a3a8');box(836,679,250,56,28,'#1f1f22');I.minus(g,864,707,23,W);tx('1.0x',961,707,21,W,'center');I.plus(g,1059,707,23,W);
  box(1127,77,121,682,14,C);dot(1187,165,40,'#0c2a25');I.mic(g,1187,165,34,TE);box(1160,250,58,454,29,'#1b1b1e');box(1164,594,49,109,24,'#e4e4e6');dot(1188.5,619,24,'#cfcfd2');I.vol(g,1187,678,22,'#222');tab(399)},
 /* sidebar during a meeting */
 side(s){g.fillStyle='#3a3b41';g.fillRect(0,0,726,800);tx('15:34',25,31,17,'#1d1d21');const D='#25262a',R='#404147';for(const [x,y,r,n,i] of [[338,205,94,'Microphone','mic'],[581,205,94,'Video','vid'],[275,463,60,'Participants (1)','per'],[459,463,60,'Layout','lay'],[643,463,60,'Share Screen','sh'],[275,651,60,'Record','rec'],[459,651,60,'Subtitles','cc'],[643,651,60,'Meeting Details','det']]){dot(x,y,r,R);const k=r>70?60:34;
   if(i=='mic')I.mic(g,x,y,k,D);else if(i=='vid'){rim(x-32,y-22,46,44,4,D,4);ln([[x+16,y-8],[x+33,y-18],[x+33,y+18],[x+16,y+8]],D,4);dot(x-20,y-10,3,D)}else if(i=='per'){cir(x-2,y-8,9,D,3);g.beginPath();g.arc(x-2,y+20,14,Math.PI,0);g.stroke();ln([[x+13,y+8],[x+23,y+8]],D,3);ln([[x+18,y+3],[x+18,y+13]],D,3)}else if(i=='rec'){cir(x,y,16,D,3);dot(x,y,7,D)}else if(i=='det'){for(const q of [-10,0,10]){ln([[x-7,y+q],[x+15,y+q]],D,3);dot(x-14,y+q,2,D)}}else{rim(x-19,y-15,38,30,4,D,3);if(i=='cc')tx('CC',x,y+1,18,D,'center',700);else if(i=='sh'){ln([[x,y+8],[x,y-7]],D,3);ln([[x-6,y-1],[x,y-7],[x+6,y-1]],D,3)}else{dot(x,y-4,5,D);g.beginPath();g.arc(x,y+11,9,Math.PI,0);g.fill()}}
   tx(n,x,y+(r>70?121:86),17,'#1d1d21','center')}
  g.fillStyle='#131316';g.fillRect(726,0,554,800);I.wifi(g,1231,34,24,W);chev(777,97,9,-1,W);tx('Camera Control',802,97,23);const C='#262628';box(766,141,482,81,6,C);tx('Preview Screen',798,182,23);tog(1171,181,s.prev);
  TRK.forEach(([i,n],k)=>{const x=766+k%2*248,y=253+(k>>1)*121,on=k==(s.trk??3);box(x,y,234,k>1?97:105,6,C);I[i](g,x+117,y+34,32,W);tx(n,x+117,y+76,18,W,'center');dot(x+222,y+13,4,on?TE:'#3b3b3f')});
  box(766,487,482,233,6,C);g.beginPath();g.moveTo(1115,487);g.lineTo(1131,479);g.lineTo(1147,487);g.fillStyle=C;g.fill();[['eq','qual Divisio'],['one','Single St...'],['onen','1+N Mode']].forEach(([i,n],k)=>{const x=789+k*152,on=k==(s.lay||0);box(x,511,131,132,8,on?'#1d3330':'#3e3e42');I[i](g,x+65,555,32,on?TE:W);tx(k==0?'Equal Division':n,x+65,610,18,on?TE:'#b5b5ba','center',400,112)});
  tx('Multi-camera Layout',789,682,22);chev(1210,680,8,1,GY);box(766,745,482,80,6,C);tx('Camera Settings',798,787,23);chev(1202,787,8,1,GY)}};
/* tap areas: id, x, y, width, height */
const spots={set:[['back',10,8,130,60],['camera',18,94,322,75],['audio',18,186,322,75],['display',18,277,322,75],['network',18,368,322,75],['peri',18,460,322,75],['conf',18,551,322,75],['sys',18,643,322,75],['group',439,170,182,148],['speaker',640,170,182,148],['gallery',841,170,182,148],['manual',1042,170,182,148],['multi',419,340,825,80],['layout',419,424,825,80],['flicker',419,545,825,82],['board',419,632,825,82],['color',419,719,825,81],['tab',1240,355,40,88]],
 main:[['mode',25,12,155,44],['usb',1146,14,60,42],['hdmi',1214,14,60,42],['group',52,160,180,120],['speaker',52,310,180,120],['gallery',52,461,180,120],['manual',52,611,180,120],['l0',264,79,279,78],['l1',546,79,280,78],['l2',828,79,278,78],['c0',264,269,264,197],['c1',531,269,264,197],['c2',264,470,264,197],['c3',531,470,264,197],['info',822,184,48,48],['pad',852,327,218,218],['zoom',836,679,250,56],['mic',1140,120,96,96],['vol',1150,250,78,454],['tab',1240,355,40,88]],
 side:[['meet',150,100,560,620],['back',764,72,260,52],['prev',766,141,482,81],['group',766,253,234,105],['speaker',1014,253,234,105],['gallery',766,374,234,97],['manual',1014,374,234,97],['l0',789,511,131,132],['l1',941,511,131,132],['l2',1093,511,131,132],['layout',766,650,482,66],['camset',766,745,482,55]]};
const draw=(c,cw,ch,s)=>{g=c;s=s||{};g.save();g.setTransform(cw/1280,0,0,ch/800,0,0);(P[s.screen]||P.set)(s);g.restore()};
return {spots,draw,I}})();
