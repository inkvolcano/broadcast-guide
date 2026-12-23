/* The X4 screens that the manual shows: shooting (page 17), Shortcut Menu 1 and 2 (pages 20 and 21), specifications (page 22), parameters Auto and M (page 24) and album (page 28).
   Settings, Camera Info, Lens Guards Mode, Screen Reader and the mode page come from pictures in the online manual (menu.html names the page per screen).
   Drawn on the 440 x 696 display. `spots` are the places you can tap: [id, x, y, w, h]. Screens without an official picture are not drawn. */
const X4S={W:440,H:696,
spots:{
 shoot:[['storage',8,8,190,46],['battery',376,8,58,46],['fov',340,480,86,84],['lens',340,594,86,86],['mode',16,596,86,84],['spec',104,596,220,84]],
 sc1:[['rotation',20,79,120,120],['lock',158,79,120,120],['brightness',297,79,120,120],['guards',20,217,120,120],['reader',158,217,120,120],['sound',297,217,120,120],['highlights',20,355,120,120],['gesture',158,355,120,120],['voice',297,355,120,120],['quickcap',20,493,120,120],['prerec',158,493,120,120],['timed',297,493,120,120]],
 sc2:[['light',20,79,120,120],['audio',158,79,120,120],['dive',297,79,120,120],['buds',20,217,120,120],['remote',158,217,120,120],['preset',297,217,120,120],['settings',20,355,120,120]],
 specs:[['res',12,196,416,130],['fps',12,408,416,130]],
 params:[['filter',12,496,100,106],['ev',140,496,100,106],['wb',268,496,104,106],['more',400,496,38,106],['auto',12,614,206,66],['m',220,614,206,66]],
 paramsM:[['filter',12,496,100,106],['shutter',140,496,100,106],['iso',268,496,104,106],['more',400,496,38,106],['auto',12,614,206,66],['m',220,614,206,66]],
 album:[['shapes',8,8,60,60],['count',170,8,110,56],['bin',374,8,66,60],['volume',4,314,66,66],['play',160,290,118,118],['star',352,314,66,66],['phone',10,520,56,70],['format',8,630,146,60],['time',346,630,90,60]],
 set1:[['back',14,8,56,60],['info',15,82,410,106],['sd',15,206,410,104],['sleep',15,314,410,106],['off',15,424,410,106],['poff',15,534,410,106]],
 info:[['back',14,8,56,60],['type',15,90,410,54],['serial',15,150,410,166],['fw',15,322,410,86],['mcu',15,428,410,86],['hw',15,536,410,96]],
 guards:[['back',14,12,56,60],['about',386,12,46,60],['gauto',28,82,390,74],['gstd',28,164,390,74],['gprem',28,244,390,74],['gno',28,324,390,74],['gnote',36,416,370,176]],
 reader:[['back',14,44,70,80],['main',14,128,412,106],['rshoot',14,308,412,100],['rmode',14,416,412,100],['rbatt',14,524,412,100]],
 mode360:[['m360',18,66,206,76],['msingle',228,66,206,76],['name',100,220,240,70],['prev',14,360,96,96],['mode',142,314,164,176],['next',342,360,96,96],['text',20,536,404,92]],
 modeS:[['m360',18,84,190,76],['msingle',214,84,214,76],['name',120,230,210,70],['prev',22,360,96,96],['mode',142,320,160,168],['next',334,360,96,96],['text',80,540,280,52]]},
draw(g,w,h,st){const T=X4S,W=T.W,H=T.H,scr=st?.screen||'shoot';g.save();g.fillStyle='#050506';g.fillRect(0,0,w,h);if(scr=='none')return g.restore();g.scale(w/W,h/H);
 const PI=Math.PI,F='"Barlow Semi Condensed",Barlow,Arial,sans-serif',t=(s,x,y,z,a='left',c='#fff',b=500)=>{g.font=`${b} ${z}px ${F}`;g.fillStyle=c;g.textAlign=a;g.textBaseline='middle';g.fillText(s,x,y)};
 const rr=(x,y,a,b,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+a,y,x+a,y+b,r);g.arcTo(x+a,y+b,x,y+b,r);g.arcTo(x,y+b,x,y,r);g.arcTo(x,y,x+a,y,r);g.closePath()},box=(x,y,a,b,r,c)=>{g.fillStyle=c;rr(x,y,a,b,r);g.fill()},disc=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 const pts=(p,z,c='#e8e8e8',open)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(!open)g.closePath();if(z){g.strokeStyle=c;g.lineWidth=z;g.lineJoin=g.lineCap='round';g.stroke()}else{g.fillStyle=c;g.fill()}},arc=(x,y,r,a,b,z,c='#e8e8e8')=>{g.beginPath();g.arc(x,y,r,a,b);g.strokeStyle=c;g.lineWidth=z;g.lineCap='round';g.stroke()};
 const cam=(x,y,k)=>{box(x,y,34*k,30*k,5*k,'#fff');pts([[x+37*k,y+15*k],[x+48*k,y+4*k],[x+48*k,y+26*k]],0,'#fff')};
 const bat=(x,y)=>{rr(x,y,34,26,5);g.strokeStyle='#eee';g.lineWidth=3;g.stroke();box(x+5,y+5,19,16,2,'#eee');box(x+37,y+8,3,10,1,'#eee')};
 /* icons, drawn round a middle point in a box of about 40 */
 const E='#e8e8e8',D='#232324',ic={
  rotation(x,y){arc(x,y,20,-2.5,1.0,4);arc(x,y,20,1.6,3.2,4);pts([[x+15,y-2],[x+27,y-2],[x+21,y+7]]);box(x-8,y-2,16,12,2,E);arc(x-1,y-3,5.5,PI,PI*1.9,3)},
  lock(x,y){box(x-16,y-4,32,24,4,E);arc(x,y-6,10,PI,0,5)},
  settings(x,y){pts([0,1,2,3,4,5].map(i=>[x+22*Math.cos(i*PI/3),y+22*Math.sin(i*PI/3)]));disc(x,y,9,D)},
  brightness(x,y){disc(x,y,11,E);for(let i=0;i<8;i++){const a=i*PI/4;pts([[x+18*Math.cos(a),y+18*Math.sin(a)],[x+22*Math.cos(a),y+22*Math.sin(a)]],4,E,1)}},
  sound(x,y){pts([[x-22,y-8],[x-13,y-8],[x-2,y-18],[x-2,y+18],[x-13,y+8],[x-22,y+8]]);for(const r of [8,15,22])arc(x+0,y,r,-.75,.75,3)},
  light(x,y){g.fillStyle=E;g.beginPath();g.arc(x,y,12,PI,0);g.lineTo(x+12,y+12);g.lineTo(x-12,y+12);g.fill();box(x-17,y+14,34,5,2,E);for(const a of [-2.6,-1.57,-.54])pts([[x+18*Math.cos(a),y+18*Math.sin(a)],[x+24*Math.cos(a),y+24*Math.sin(a)]],4,E,1);pts([[x-24,y],[x-19,y]],4,E,1);pts([[x+24,y],[x+19,y]],4,E,1)},
  cloud(x,y){g.fillStyle='#5aa9e6';g.beginPath();g.arc(x-9,y+4,10,0,7);g.arc(x+1,y-4,13,0,7);g.arc(x+11,y+4,9,0,7);g.fill();g.fillRect(x-9,y+3,20,11)},
  highlights(x,y){box(x-16,y-13,28,26,3,E);pts([[x-5,y-6],[x+5,y],[x-5,y+6]],0,D);for(const i of [-8,0,8])box(x-14,y+i-2,4,4,1,D);box(x+1,y+3,18,13,0,D);t('AI',x+10,y+10,15,'center',E,600)},
  prerec(x,y){box(x-17,y-11,26,22,3,E);t('PRE',x-4,y+1,12,'center',D,600);pts([[x+11,y-1],[x+18,y-8],[x+18,y+8]])},
  gesture(x,y){for(const [a,b,c] of [[-9,-8,14],[-3,-14,20],[3,-13,20],[9,-9,16]])box(x+a-2.4,y+b,4.8,c,2.4,E);box(x-11.5,y-1,23,16,7,E);pts([[x-11,y+7],[x-17,y+1]],5,E,1)},
  voice(x,y){g.fillStyle=E;g.beginPath();g.arc(x+5,y-3,11,0,7);g.fill();box(x+1,y+2,12,13,2,E);pts([[x-6,y-4],[x-9,y+3],[x-4,y+4]]);arc(x-8,y+1,6,2.4,3.9,2.5);arc(x-8,y+1,11,2.5,3.8,2.5)},
  twist(x,y){g.save();g.translate(x-3,y-3);g.rotate(-.8);box(-6,-15,12,26,3,E);disc(0,-9,3.4,D);box(-1.5,11,3,9,1,E);g.restore();arc(x+3,y+3,14,.1,1.5,3);pts([[x+12,y+2],[x+21,y+2],[x+17,y-5]])},
  accessories(x,y){pts([0,1,2,3,4,5].map(i=>[x+17*Math.cos(i*PI/3+PI/6),y+17*Math.sin(i*PI/3+PI/6)]));for(const a of [PI/2,-PI/6,-PI*5/6])pts([[x,y],[x+12*Math.cos(a),y+12*Math.sin(a)]],3,D,1)},
  preset(x,y){disc(x-3,y-8,8,E);g.fillStyle=E;g.beginPath();g.arc(x-3,y+14,14,PI,0);g.fill();box(x+3,y+2,15,14,2,D);box(x+5,y+4,12,11,2,E);t('C',x+11,y+10,10,'center',D,600)},
  endurance(x,y){rr(x-18,y-11,33,22,4);g.strokeStyle=E;g.lineWidth=3;g.stroke();box(x+17,y-4,3,8,1,E);g.fillStyle=E;g.beginPath();g.moveTo(x-10,y+9);g.quadraticCurveTo(x-12,y-11,x+10,y-10);g.quadraticCurveTo(x+9,y+9,x-10,y+9);g.fill();pts([[x-12,y+11],[x+3,y-3]],2.5,D,1)},
  bluetooth(x,y){pts([[x-8,y-8],[x+8,y+7],[x,y+15],[x,y-15],[x+8,y-7],[x-8,y+8]],3.5,E,1)},
  audio(x,y){box(x-4.5,y-12,9,16,4.5,E);arc(x,y-1,9,0,PI,3);pts([[x,y+8],[x,y+13]],3,E,1);for(const s of [0,PI]){arc(x,y,15,s-.7,s+.7,2.5);arc(x,y,21,s-.7,s+.7,2.5)}},
  quickcap(x,y){g.save();g.translate(x,y);g.rotate(PI/4);g.fillStyle=E;g.beginPath();g.moveTo(0,-19);g.quadraticCurveTo(10,-8,7,9);g.lineTo(-7,9);g.quadraticCurveTo(-10,-8,0,-19);g.fill();pts([[-7,0],[-13,11],[-6,9]]);pts([[7,0],[13,11],[6,9]]);pts([[-4,12],[4,12],[0,20]]);disc(0,-5,3.4,D);g.restore()},
  timed(x,y){disc(x,y+1,14,E);pts([[x,y-6],[x,y+2],[x+6,y+2]],3,D,1);for(const s of [-1,1]){pts([[x+s*8,y-18],[x+s*17,y-11]],5,E,1);pts([[x+s*10,y+13],[x+s*13,y+18]],3.5,E,1)}},
  /* X4 tiles: the little label covers a corner of the icon */
  tag(x,y,w,n){box(x-2,y-2,w+4,24,3,D);box(x,y,w,20,2,E);t(n,x+w/2,y+11,n=='AUTO'?15:16.5,'center',D,600)},
  guards(x,y){arc(x,y,26,PI*.62,PI*1.3,4);arc(x,y,26,-PI*.3,PI*.38,4);disc(x,y,19,'#6b6b6b');box(x-10,y-25,20,50,3,D);box(x-8,y-24,16,46,3,'#7d7d7d')},
  reader(x,y){g.fillStyle=E;g.beginPath();g.ellipse(x,y-2,26,22,0,0,7);g.fill();pts([[x-20,y+8],[x-20,y+25],[x-6,y+18]]);box(x-14,y-14,11,11,2,D);box(x+1,y-14,15,11,2,D);box(x-14,y+1,11,11,2,D)},
  gear(x,y){pts([...Array(36)].map((_,i)=>{const a=i*PI/18,r=22.5+2.2*Math.tanh(2.5*Math.cos(a*6+PI));return [x+r*Math.sin(a),y+r*Math.cos(a)]}));disc(x,y,10,D)},
  wind(x,y){pts([[x-24,y-15],[x+12,y-15]],4,E,1);arc(x+14,y-20,5,-1.2,PI/2,4);pts([[x-24,y-1],[x-10,y-1]],4,E,1);pts([[x-24,y+13],[x-14,y+13]],4,E,1);arc(x-14,y+18,5,-PI/2,1.2,4);box(x+6,y-9,13,20,6.5,E);arc(x+12.5,y+4,12,0,PI,3.5);pts([[x+12.5,y+16],[x+12.5,y+22]],4,E,1)},
  dive(x,y){arc(x,y-9,16,PI*.86,PI*2.14,4.5);pts([[x-14,y-2],[x-12,y+6],[x-12,y+23],[x+12,y+23],[x+12,y+6],[x+14,y-2]],4.5,E,1);box(x-7,y-17,14,34,4,E);disc(x,y-9,4,D)},
  buds(x,y){for(const q of [-1,1]){g.fillStyle=E;g.beginPath();g.ellipse(x+q*13,y-10,11,10,q*.3,0,7);g.fill();box(x+q*7-3.5,y-8,7,28,3,E);disc(x+q*13,y-11,2.5,D)}},
  remote(x,y){g.save();g.translate(x+8,y+7);g.rotate(-.75);box(-10,-17,20,34,5,E);box(-5,-9,10,10,3,D);disc(0,9,3.4,D);g.restore();arc(x-1,y+1,16,PI*1.02,PI*1.45,4);arc(x-1,y+1,24,PI*1.02,PI*1.45,4)}};
 const dots=(n,y)=>{[197,223.5,250].forEach((x,i)=>i==n?box(x-(i==1?12:12),y-5,24,10,5,'#2aa3dc'):disc(x,y,5,'#4a4d4d'));box(172,y+25,96,7,3.5,'#5a5d5d')};
 const top=()=>{t('22:03',23,32,31);t('80%',369,32,31,'right');bat(376,19)};
 const card=(id,x,y,a,b,txt,off,small)=>{box(x,y,a,b,12,'#1f2222');disc(x+51,y+44,28,D);ic[id](x+51,y+44);if(off)t('OFF',x+a-25,y+44,23,'right','#5d6161');txt.forEach((s,i)=>t(s,x+24,y+(txt.length>1?90+i*32:107)+(small||0),23))};
 const row=(id,y,b,a,c)=>{box(23,y,395,b,12,'#1f2222');disc(76,y+b/2,28,D);ic[id](76,y+b/2);t(a,128,y+b/2-16,27);t(c,128,y+b/2+22,23,'left','#8a8e8e')};
 /* pages from the online manual */
 const go=(x,y)=>pts([[x-6,y-12],[x+6,y],[x-6,y+12]],4,'#c9c9c9',1),bk=y=>pts([[44,y-17],[26,y],[44,y+17]],5,'#fff',1),home=()=>box(170,672,100,7,3.5,'#ddd'),ttl=(n,y)=>{bk(y);t(n,220,y,38,'center','#fff',600)};
 const it=(y,n,v,x=38)=>{t(n,x,v?y-20:y,33);if(v)t(v,x,y+22,29,'left','#a3a6a6');go(404,y)},sep=(y,x=38)=>{g.fillStyle='#2b2f2f';g.fillRect(x,y,404-x,2)},cut=(y,h,f)=>{g.save();g.beginPath();g.rect(0,y,W,h);g.clip();f();g.restore()};
 const sw=(x,y,on)=>{box(x,y-21,78,42,21,on?'#22aef0':'#26282b');disc(on?x+56:x+22,y,20,'#fff')};
 const loop=(x,y)=>{box(x-28,y-25,44,50,7,'#ececec');pts([[x+19,y-14],[x+29,y-20],[x+29,y+20],[x+19,y+14]],0,'#9b9b9b');arc(x-9,y,10,2.2,4.3,4,'#222');arc(x-3,y,10,-.9,1.2,4,'#222');pts([[x-13,y-15],[x-3,y-9],[x-13,y-4]],0,'#222');pts([[x+1,y+15],[x-9,y+9],[x+1,y+4]],0,'#222')};
 const menu=q=>{
  if(q=='set1'){ttl('Settings',38);box(15,82,410,106,12,'#212122');it(136,'Camera Info','v0.1.21');box(15,205,410,436,12,'#212122');[[258,'SD Card','27.0GB/128G'],[368,'Sleep Auto Sleep','90s'],[479,'Auto Power Off','3min'],[588,'Power-off Charging','charge only']].forEach(([y,n,v],i)=>{it(y,n,v);if(i<2)sep(y+54)});box(172,675,96,8,4,'#4b4b4c')}
  if(q=='info'){ttl('Camera Info',38);box(15,88,410,546,12,'#212122');t('Device Type',40,124,33);cut(150,166,()=>t('XXXXXXXXXXXXXX',133,237,40,'left','#777'));[[363,'Camera Firmware','V0.1.0'],[473,'Camera MCU','MCU_0.4.1.0'],[582,'Camera Hardware','4']].forEach(([y,n,v])=>{t(n,40,y-20,33);t(v,40,y+22,29,'left','#a3a6a6')});cut(652,40,()=>{box(15,652,410,90,12,'#1a1a1b');t('Export LOG',40,692,33,'left','#5c5c5d')});box(172,675,96,8,4,'#4b4b4c')}
  if(q=='guards'){ttl('Lens Guards Mode',44);arc(408,44,18,0,7,4,'#fff');t('i',408,45,26,'center','#fff',600);box(30,86,384,308,12,'#211f25');[[126,'Auto','AUTO','#eee'],[204,'Standard Lens Guards','STD','#1e9be8'],[284,'Premium Lens Guards','PREM','#e97a1e'],[362,'No Lens Guards','OFF','#eee']].forEach(([y,n,l,c],i)=>{arc(70,y-2,16,2.2,4.4,3);arc(70,y-2,16,-1.2,.7,3);box(62,y-18,15,26,3,'#c9c9c9');box(55,y+2,32,15,2,c);t(l,71,y+10,12,'center','#111',600);t(n,96,y,31,'left',i?'#eee':'#2f9df0');if(i<3)sep(y+40,54)});pts([[368,127],[379,137],[398,115]],5,'#2f9df0',1);['When using Lens Guards, please','select the correct mode before','using the camera. 360° files can','be adjusted again in the App or','Studio.'].forEach((q,i)=>t(q,42,436+i*34.5,27,'left','#cfcfd2'));box(176,674,94,7,3.5,'#ddd')}
  if(q=='reader'){ttl('Screen Reader',84);box(15,130,410,102,12,'#1a1b22');t('Screen Reader',40,180,33);sw(322,180,1);t('Activate for',40,272,29,'left','#a3a6a6');[[358,'Shooting'],[466,'Switching modes'],[574,'Low battery']].forEach(([y,n],i)=>{t(n,40,y,33);sw(322,y,1);if(i<2)sep(y+54,40)});home()}
  if(q=='mode360'){box(18,66,408,76,10,'#15161b');box(20,68,204,72,10,'#f3f4fa');t('360°',122,105,35,'center','#111');t('Single-Lens',326,105,35,'center');t('Bullet Time',222,254,54,'center','#fff',600);disc(224,402,80,'#2aa7ee');arc(224,402,42,-2.4,2.2,7,'#9fdcff');g.fillStyle='#fff';g.fillRect(212,386,8,32);g.beginPath();g.moveTo(224,386);g.lineTo(240,386);g.quadraticCurveTo(262,390,266,402);g.quadraticCurveTo(262,414,240,418);g.lineTo(224,418);g.fill();for(const [y,a] of [[390,190],[402,178],[414,190]])pts([[a,y],[206,y]],4,'#fff',1);
   arc(62,402,31,1.6,4.7,5,'#ddd');for(let i=0;i<7;i++){const a=-1.4+i*.42;disc(62+31*Math.cos(a),402+31*Math.sin(a),2.4,'#ddd')}disc(67,386,5,'#fff');pts([[64,394],[57,406],[66,412],[62,424]],6,'#fff',1);pts([[57,406],[46,414]],5,'#fff',1);pts([[52,394],[64,394],[74,402]],4,'#fff',1);loop(386,402);t('Slow-motion video with 360° rota-',222,554,29,'center');t('tion',222,594,29,'center');box(106,636,230,8,4,'#24262a');box(278,636,24,8,4,'#fff')}
  if(q=='modeS'){box(24,84,404,74,10,'#121316');box(216,86,208,70,10,'#f3f4fa');t('360°',118,122,35,'center','#bbb');t('Single-Lens',320,122,34,'center','#111');t('Photo',222,264,54,'center','#fff',600);disc(222,403,77,'#1273ec');box(182,380,80,60,8,'#eef4ff');pts([[202,380],[210,366],[234,366],[242,380]],0,'#9cc7ff');arc(222,409,16,0,7,7,'#1273ec');loop(66,403);box(344,378,54,50,7,'#d5d5d5');disc(354,389,4,'#222');pts([[402,392],[414,384],[414,422],[402,414]],0,'#8f8f8f');t('Take a single photo',222,564,29,'center','#a9b0bb');box(106,621,230,8,4,'#24262a');box(106,621,48,8,4,'#fff')}
};
 const tile=(ids)=>{t('22:03',21,38,34);bat(374,25);ids.forEach((q,i)=>{const [n,l,w]=[].concat(q),x=[80,218,357][i%3],y=[139,277,414.5,553][i/3|0];box(x-60,y-60,120,120,22,'#212122');g.save();g.translate(x,y);const z={highlights:1.3,gesture:1.3,voice:1.25,quickcap:1.25,prerec:1.4,timed:1.2,preset:1.4,sound:1.2,gear:1.05}[n]||1.1;g.scale(z,z);ic[n](0,0);g.restore();if(l)ic.tag(x+(w||36)/-2+(l=='AUTO'?6:10),y+9,w||36,l)});box(194,634,24,12,6,'#2aa9f5');disc(236,640,6,'#3a3a3b');box(171,674,97,9,4.5,'#4b4b4c')};
 if(scr=='shoot'){box(15,18,40,28,5,'#fff');for(const y of [24,31,38])box(41,y,12,3,1,'#111');t('23h59m',65,34,34);bat(386,18);
  for(const y of [521,637]){disc(382,y,41,'#242425');arc(382,y,41,0,7,2,'#3d3d3e')}t('ULTRA',382,522,21,'center','#fff',600);arc(382,570,68,-1.86,-1.28,4);arc(382,474,68,1.28,1.86,4);
  arc(382,637,18,-2.8,-.35,5);arc(382,637,18,.35,2.8,5);pts([[391,627],[405,627],[401,641]]);pts([[373,647],[359,647],[363,633]]);
  box(15,596,310,82,41,'#242425');rr(15,596,310,82,41);g.strokeStyle='#3d3d3e';g.lineWidth=2;g.stroke();g.fillStyle='#343435';g.fillRect(99,617,2,40);
  box(44,623,32,30,5,'#fff');pts([[78,634],[86,626],[86,650],[78,642]],0,'#fff');arc(56,638,5,PI*.5,PI*1.5,3.5,'#242425');arc(64,638,5,-PI*.5,PI*.5,3.5,'#242425');t('8K/24',206,638,36,'center')}
 else if(scr=='sc1')tile(['rotation','lock','brightness',['guards','AUTO',42],['reader','OFF'],'sound','highlights',['gesture','OFF'],['voice','OFF'],['quickcap','OFF'],'prerec',['timed','OFF',30]]);
 else if(scr=='sc2')tile(['light','wind','dive','buds','remote','preset','gear']);
 else if(scr=='specs'){box(172,9,96,9,4,'#4b4b4c');const f=(q,y,m,x0,x1)=>{const l=g.createLinearGradient(x0,0,x1,0);l.addColorStop(0,'#0000');l.addColorStop(1,'#eee');t(q,...m,l,600)};
  t('Resolution',220,214,31,'center','#686868');f('.7K+',0,[104,281,42,'right'],24,62);t('5.7K',213,281,58,'center','#1fb4f5',600);t('4K',346,281,46,'center','#eee',600);
  const l=g.createLinearGradient(30,0,410,0);l.addColorStop(0,'#0000');l.addColorStop(.5,'#444');l.addColorStop(1,'#0000');g.fillStyle=l;g.fillRect(30,358,380,2);
  t('Frame Rate',220,430,31,'center','#686868');cut(470,60,()=>{g.save();g.beginPath();g.rect(22,470,14,60);g.clip();t('0',26,497,46,'center','#444',600);g.restore();g.save();g.beginPath();g.rect(402,470,14,60);g.clip();t('2',414,497,46,'center','#444',600);g.restore()});t('50',113,497,46,'center','#eee',600);t('30',220,497,58,'center','#1fb4f5',600);t('25',326,497,46,'center','#eee',600)}
 else if(scr=='params'||scr=='paramsM'){const M=scr=='paramsM';box(10,300,8,95,4,'#9a9a9a');box(0,484,440,212,18,'#1f1f20');const F=E,tg=(x,n)=>{box(x-20,516,40,32,4,'#fff');t(n,x,533,22,'center','#1f1f20',600)};
  for(const [a,b] of [[62,523],[52,539],[71,539]]){disc(a,b,12.5,'#1f1f20');disc(a,b,11,'#fff')}t('Vivd',62,583,29,'center','#9b9b9b');
  if(M){disc(190,532,20,'#fff');for(let i=0;i<6;i++){const a=i*PI/3;pts([[190+20*Math.cos(a),532+20*Math.sin(a)],[190+8*Math.cos(a+1.3),532+8*Math.sin(a+1.3)]],3,'#1f1f20',1)}disc(190,532,7,'#1f1f20');tg(318,'ISO')}else{tg(190,'EV');tg(318,'WB')}
  t(M?'1/200':'0',190,583,29,'center','#9b9b9b');t(M?'800':'Auto',318,583,29,'center','#9b9b9b');if(M){box(427,516,30,32,4,'#fff')}else{disc(445,532,18,'#fff');t('O',425,583,29,'left','#9b9b9b')}
  box(14,615,409,65,12,M?'#29292a':'#313132');box(M?219:14,615,M?205:204,65,12,'#fff');t('Auto',116,649,34,'center',M?'#8d8d8d':'#111',M?500:600);t('M',321,649,34,'center',M?'#111':'#8d8d8d',M?600:500)}
 else if(scr=='album'){/* the photo is our own stand-in */const s=g.createLinearGradient(0,0,0,500);s.addColorStop(0,'#28518c');s.addColorStop(1,'#8fb6dc');g.fillStyle=s;g.fillRect(0,0,W,500);g.fillStyle='#c9d6e2';g.fillRect(0,496,W,200);g.fillStyle='#22384c';g.fillRect(0,494,W,5);const b=g.createLinearGradient(0,560,0,696);b.addColorStop(0,'#2b384400');b.addColorStop(1,'#1c262fe0');g.fillStyle=b;g.fillRect(0,560,W,136);
  box(18,18,16,16,2,'#fff');disc(46,26,8.5,'#fff');box(18,38,16,16,2,'#fff');box(38,38,16,16,2,'#fff');t('53/55',220,36,37,'center','#fff',600);rr(388,26,28,27,3);g.strokeStyle='#fff';g.lineWidth=5;g.stroke();pts([[385,21],[419,21]],5,'#fff',1);pts([[396,17],[408,17]],5,'#fff',1);for(const x of [397,407])pts([[x,34],[x,45]],4,'#fff',1);
  pts([[14,338],[23,338],[37,326],[37,366],[23,355],[14,355]],0,'#fff');arc(37,346,11,-.8,.8,4,'#fff');arc(37,346,20,-.8,.8,4,'#fff');disc(219,347,55,'#33404ccc');pts([[204,325],[241,347],[204,369]],0,'#fff');pts([...Array(10)].map((_,i)=>{const r=i%2?9:20,a=-PI/2+i*PI/5;return [385+r*Math.cos(a),348+r*Math.sin(a)]}),0,'#fff');box(420,300,7,95,3.5,'#ffffff66');
  rr(22,533,28,42,4);g.strokeStyle='#fff';g.lineWidth=5;g.stroke();pts([[36,543],[36,562]],4,'#fff',1);pts([[29,555],[36,563],[43,555]],4,'#fff',1);cam(15,645,.85);t('8K/30',68,659,33);t('25:00',426,659,33,'right')}
 else menu(scr);
 const b=T.spots[scr]?.find(q=>q[0]==st?.pick);if(b){g.strokeStyle='#ff4b57';g.lineWidth=5;rr(b[1]+3,b[2]+3,b[3]-6,b[4]-6,12);g.stroke()}
 g.restore()}};
