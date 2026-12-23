/* The X4 Air screens that Insta360 shows: shooting (manual page 10), Shortcut Menu 1 to 3 (page 13), specifications (page 15), parameters Auto and M (page 17), album (page 20),
   Settings and Camera Info (page 35). Sharper copies: online manual, "Using the Touchscreen" and "Find Your Serial Number".
   Drawn on the 404 x 550 display. `spots` are the places you can tap: [id, x, y, w, h]. Screens without a picture of the X4 Air are not drawn. */
const X4AS={W:404,H:550,
spots:{
 shoot:[['storage',10,14,164,42],['battery',352,14,50,42],['shown',276,74,124,136],['fov',312,242,90,90],['lens',312,352,90,90],['mode',14,462,88,86],['spec',104,462,294,86]],
 sc1:[['rotation',34,60,94,94],['lock',156,60,94,94],['settings',278,60,94,94],['brightness',34,160,94,94],['sound',156,160,94,94],['light',278,160,94,94],['cloud',14,262,378,102],['highlights',14,373,185,134],['prerec',207,373,185,134]],
 sc2:[['gesture',12,69,185,115],['voice',205,69,185,115],['twist',12,191,185,116],['accessories',205,191,185,116],['preset',12,314,378,95],['bluetooth',12,417,378,95]],
 sc3:[['audio',13,61,378,103],['quickcap',13,172,378,103],['timed',13,282,378,104]],
 specs:[['hdr',13,33,186,105],['tone',206,33,186,105],['res',14,160,376,140],['fps',14,332,376,120]],
 params:[['filter',6,362,98,86],['ev',118,362,98,86],['wb',230,362,98,86],['more',342,362,60,86],['auto',14,469,188,69],['m',204,469,186,69]],
 paramsM:[['filter',6,362,98,86],['shutter',118,362,98,86],['iso',230,362,98,86],['more',342,362,60,86],['auto',14,469,188,69],['m',204,469,186,69]],
 album:[['all',8,8,58,54],['cat',112,14,166,46],['delete',342,8,58,54],['volume',8,246,62,60],['play',148,218,110,112],['star',314,246,62,60],['phone',12,396,50,58],['cloudup',338,402,62,48],['info',10,492,150,48],['time',306,492,90,48]],
 set1:[['back',14,8,54,56],['info',16,74,372,107],['general',16,198,372,90],['sd',16,290,372,108],['tc',16,400,372,72],['wifi',16,474,372,66]],
 info:[['back',14,8,54,56],['type',16,74,372,68],['serial',16,144,372,158],['fw',16,304,372,100],['mcu',16,406,372,102]]},
draw(g,w,h,st){const T=X4AS,W=T.W,H=T.H,scr=st?.screen||'shoot';g.save();g.fillStyle='#040404';g.fillRect(0,0,w,h);if(scr=='none')return g.restore();g.scale(w/W,h/H);
 const PI=Math.PI,F='"Barlow Semi Condensed",Barlow,Arial,sans-serif',t=(s,x,y,z,a='left',c='#fff',b=500)=>{g.font=`${b} ${z}px ${F}`;g.fillStyle=c;g.textAlign=a;g.textBaseline='middle';g.fillText(s,x,y)};
 const rr=(x,y,a,b,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+a,y,x+a,y+b,r);g.arcTo(x+a,y+b,x,y+b,r);g.arcTo(x,y+b,x,y,r);g.arcTo(x,y,x+a,y,r);g.closePath()},box=(x,y,a,b,r,c)=>{g.fillStyle=c;rr(x,y,a,b,r);g.fill()},disc=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 const pts=(p,z,c='#e8e8e8',open)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(!open)g.closePath();if(z){g.strokeStyle=c;g.lineWidth=z;g.lineJoin=g.lineCap='round';g.stroke()}else{g.fillStyle=c;g.fill()}},arc=(x,y,r,a,b,z,c='#e8e8e8')=>{g.beginPath();g.arc(x,y,r,a,b);g.strokeStyle=c;g.lineWidth=z;g.lineCap='round';g.stroke()};
 const cam=(x,y,k)=>{box(x,y,34*k,30*k,5*k,'#fff');pts([[x+37*k,y+15*k],[x+48*k,y+4*k],[x+48*k,y+26*k]],0,'#fff')};
 const bat=(x,y)=>{rr(x,y,34,26,5);g.strokeStyle='#eee';g.lineWidth=3;g.stroke();box(x+5,y+5,19,16,2,'#eee');box(x+37,y+8,3,10,1,'#eee')};
 /* icons, drawn round a middle point in a box of about 40 */
 const E='#e0e0e0',D='#202020',ic={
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
  twist(x,y){ic.gesture(x,y)},
  accessories(x,y){box(x-13.5,y-9,27,8,2,E);box(x-12,y+1,24,12.5,1.5,E);box(x-3,y-3,6,5,1,D);rr(x-6,y-14,12,6,1.5);g.strokeStyle=E;g.lineWidth=2.4;g.stroke()},
  preset(x,y){disc(x-3,y-8,8,E);g.fillStyle=E;g.beginPath();g.arc(x-3,y+14,14,PI,0);g.fill();box(x+3,y+2,15,14,2,D);box(x+5,y+4,12,11,2,E);t('C',x+11,y+10,10,'center',D,600)},
  endurance(x,y){rr(x-18,y-11,33,22,4);g.strokeStyle=E;g.lineWidth=3;g.stroke();box(x+17,y-4,3,8,1,E);g.fillStyle=E;g.beginPath();g.moveTo(x-10,y+9);g.quadraticCurveTo(x-12,y-11,x+10,y-10);g.quadraticCurveTo(x+9,y+9,x-10,y+9);g.fill();pts([[x-12,y+11],[x+3,y-3]],2.5,D,1)},
  bluetooth(x,y){pts([[x-8,y-8],[x+8,y+7],[x,y+15],[x,y-15],[x+8,y-7],[x-8,y+8]],3.5,E,1)},
  audio(x,y){pts([[x-13,y-9],[x-1,y-9]],2.2,E,1);arc(x-1,y-11.5,2.5,-2.6,1.57,2.2);pts([[x-13,y-1],[x-6,y-1]],2.2,E,1);pts([[x-13,y+7],[x-6,y+7]],2.2,E,1);arc(x-6,y+9.5,2.5,-1.57,2.6,2.2);disc(x+5,y-5,2.7,E);pts([[x-1,y-2],[x+4,y],[x+3,y+6],[x+8,y+9]],3,E,1);pts([[x+3,y+6],[x+1,y+13]],3,E,1);pts([[x+4,y],[x+9,y+4],[x+14,y+2]],2.6,E,1)},
  quickcap(x,y){g.save();g.translate(x,y);g.rotate(PI/4);g.fillStyle=E;g.beginPath();g.moveTo(0,-19);g.quadraticCurveTo(10,-8,7,9);g.lineTo(-7,9);g.quadraticCurveTo(-10,-8,0,-19);g.fill();pts([[-7,0],[-13,11],[-6,9]]);pts([[7,0],[13,11],[6,9]]);pts([[-4,12],[4,12],[0,20]]);disc(0,-5,3.4,D);g.restore()},
  timed(x,y){disc(x,y+1,14,E);pts([[x,y-6],[x,y+2],[x+6,y+2]],3,D,1);for(const s of [-1,1]){pts([[x+s*8,y-18],[x+s*17,y-11]],5,E,1);pts([[x+s*10,y+13],[x+s*13,y+18]],3.5,E,1)}}};
 const C='#1f1f1f',GR='#6e6e6e',BL='#3aa6e0';
 const dots=n=>{const w=[12,12,12];w[n]=24;let x=167-(n==2?1:0);w.forEach((q,i)=>{box(x,516,q,12,6,i==n?BL:'#2a2a2a');x+=q+12});home()},home=()=>box(155,534,96,8,4,'#666');
 const top=()=>{t('10:23',14,32,31);t('100%',340,32,31,'right');bat(355,19)};
 const card=(id,x,y,a,b,s,ix,iy,ty)=>{box(x,y,a,b,12,C);ic[id](x+ix,y+iy);g.save();g.beginPath();g.rect(x,y,a-14,b);g.clip();t(s,x+14,y+ty,28);g.restore()};
 const row=(id,y,b,a,c,x=16,tx=76)=>{box(x,y,373,b,12,C);ic[id](id=='cloud'?46:tx-26,y+b*.51);t(a,tx,y+b*.33,28);t(c,tx+(id=='cloud'?6:0),y+b*.7,24,'left',GR)};
 const go=y=>pts([[338,y-9],[347,y],[338,y+9]],2.6,'#999',1),ttl=n=>{pts([[42,21],[27,37],[42,53]],5,'#fff',1);t(n,202,37,34,'center','#fff',600)},it=(y,n,v,ar=1)=>{t(n,40,v?y-20:y,30,'left','#fff',600);if(v)t(v,40,y+21,27,'left',GR);if(ar)go(y)},sep=y=>{g.fillStyle='#262626';g.fillRect(40,y,324,1.5)};
 const rings=(x,y)=>{for(const [a,b] of [[0,-9],[-9,6],[9,7]]){disc(x+a,y+b,12.4,'#161616');disc(x+a,y+b,11,'#fff')}},iris=(x,y,r,c,d)=>{disc(x,y,r,c);for(let i=0;i<6;i++){const a=i*PI/3;pts([[x+r*Math.cos(a),y+r*Math.sin(a)],[x+r*.5*Math.cos(a+1.35),y+r*.5*Math.sin(a+1.35)]],2.4,d,1)}pts([0,1,2,3,4,5].map(i=>[x+r*.42*Math.cos(i*PI/3),y+r*.42*Math.sin(i*PI/3)]),0,d)},tag=(s,x,y,a,b,c,z)=>{box(x-a/2,y-b/2,a,b,4,c);t(s,x,y+1,z,'center','#111',600)};
 const star=(x,y,r)=>pts([...Array(10)].map((_,i)=>{const q=i%2?r*.47:r,a=-PI/2+i*PI/5;return [x+q*Math.cos(a),y+q*Math.sin(a)]}),3,'#fff');
 if(scr=='shoot'){pts([[22,24],[47,24],[56,32],[56,50],[19,50],[19,24]],0,'#fff');for(const y of [31,37,43])box(41,y-1,8,3,1,'#111');t('23h59m',64,38,31);bat(360,24);
  t('1/100',353,96,27,'right','#d4d4d4');iris(378,95,17,'#d0d0d0','#040404');t('200',353,145,27,'right','#d4d4d4');tag('ISO',378,144,34,27,'#d0d0d0',17);t('4200K',353,192,27,'right','#d4d4d4');tag('WB',378,192,34,27,'#d0d0d0',17);
  for(const y of [287,396]){disc(357,y,41,'#242424');arc(357,y,41,0,7,2,'#7d7d7d')}pts([[338,271],[376,271]],4,'#fff',1);pts([[338,302],[376,302]],4,'#fff',1);t('MEGA',357,287,18,'center','#fff',600);
  arc(357,396,18,-2.75,-.25,4.5,'#fff');arc(357,396,18,.4,2.9,4.5,'#fff');pts([[367,394],[378,397],[371,407]],0,'#fff');pts([[347,398],[336,395],[343,385]],0,'#fff');
  box(17,464,382,83,41.5,'#242424');rr(17,464,382,83,41.5);g.strokeStyle='#7d7d7d';g.lineWidth=2;g.stroke();arc(58,505.5,41.5,0,7,2,'#7d7d7d');cam(38,491,.9);disc(45,497,3,'#111');t('8K/30',247,506,35,'center')}
 else if(scr=='sc1'){top();['rotation','lock','settings','brightness','sound','light'].forEach((n,i)=>{const x=81+122.3*(i%3),y=107+100*(i/3|0);disc(x,y,43,C);ic[n](x,y)});row('cloud',265,98,'Sync files to the cloud','1 files to sync(30MB)',16,73);card('highlights',16,375,180,130,'AI Highlights Assistant',32,30,86);card('prerec',209,375,180,130,'Pre-recording',32,30,86);dots(0)}
 else if(scr=='sc2'){top();card('gesture',14,71,180,111,'Gesture Control',33,35,78);card('voice',207,71,180,111,'Voice Control',30,34,78);card('twist',14,194,180,110,'Twist to Shoot',33,35,77);card('accessories',207,194,180,110,'Accessories',25,34,74);row('preset',317,90,'Preset','Not set',14,75);row('bluetooth',420,90,'Bluetooth','Not connected',14,75);dots(1)}
 else if(scr=='sc3'){top();row('audio',63,99,'Audio Settings','Voice Enhancement');row('quickcap',174,99,'QuickCapture','Disabled');row('timed',285,99,'Timed Capture','Disabled');dots(2)}
 else if(scr=='specs'){box(155,9,96,8,4,'#666');for(const [x,a,b] of [[15,'Active HDR','Off'],[209,'Adaptive Ton','On']]){box(x,35,181,101,12,C);t(a,x+91,63,28,'center',GR);t(b,x+91,105,32,'center')}t('Resolution',203,182,31,'center',GR);t('8K',117,251,40,'center','#fff',600);t('6K',205,250,50,'center',BL,600);t('4K',293,251,40,'center','#fff',600);
  const l=g.createLinearGradient(30,0,374,0);l.addColorStop(0,'#0000');l.addColorStop(.5,'#3a3a3a');l.addColorStop(1,'#0000');g.fillStyle=l;g.fillRect(30,305,344,2);t('Frame Rate',203,354,31,'center',GR);t('50',37,423,36,'center','#8a8a8a',600);t('48',117,424,40,'center','#fff',600);t('30',202,422,50,'center',BL,600);t('25',289,424,40,'center','#fff',600);t('25',370,424,40,'center','#8a8a8a',600)}
 else if(scr=='params'||scr=='paramsM'){const M=scr=='paramsM',G='#a2a2a2';box(10,227,8,97,4,'#666');box(0,339,404,230,14,'#171717');rings(55,389);t('Standard',10,430,28,'left',G);
  if(M){iris(169,387,20,'#fff','#161616');t('1/200',171,430,28,'center',G);tag('ISO',281,387,40,32,'#fff',20);t('200',283,430,28,'center',G);tag('EV',393,387,40,32,'#fff',20);t('0',395,430,28,'center',G)}
  else{tag('EV',167,387,40,32,'#fff',20);t('0',169,430,28,'center',G);tag('WB',279,387,40,32,'#fff',20);t('Auto',281,430,28,'center',G);disc(390,387,17,'#fff');box(379,365,24,44,4,'#161616');box(383,367,18,40,3,'#fff');t('+',392,380,20,'center','#111',600);t('–',392,393,18,'center','#111',600);t('Auto',361,430,28,'left',G)}
  box(15,471,373,65,12,'#242424');box(M?203:15,471,186,65,12,'#fff');t('Auto',109,504,32,'center',M?'#9a9a9a':'#000',600);t('M',296,504,32,'center',M?'#000':'#9a9a9a',600)}
 else if(scr=='album'){/* the picture is our own stand-in */const s=g.createLinearGradient(0,0,0,330);s.addColorStop(0,'#1c4a86');s.addColorStop(1,'#7fa9d2');g.fillStyle=s;g.fillRect(0,0,W,H);pts([[0,330],[60,250],[110,300],[190,215],[260,300],[320,255],[404,320],[404,550],[0,550]],0,'#5b7387');pts([[0,380],[140,320],[404,400],[404,550],[0,550]],0,'#92a5b4');const b=g.createLinearGradient(0,440,0,550);b.addColorStop(0,'#0000');b.addColorStop(1,'#000b');g.fillStyle=b;g.fillRect(0,440,W,110);
  box(18,18,16,16,2,'#fff');disc(46,26,8.3,'#fff');box(18,38,16,16,2,'#fff');box(38,38,16,16,2,'#fff');t('All 1/100',176,37,30,'center');pts([[252,32],[262,42],[272,32]],3.5,'#fff',1);box(350,19,36,4,2,'#fff');box(361,16,14,4,2,'#fff');pts([[353,26],[383,26],[380,54],[356,54]],0,'#fff');for(const x of [364,372])box(x-1.5,32,3,16,1,'#3d6b9c');
  pts([[18,268],[26,268],[38,258],[38,293],[26,283],[18,283]],0,'#fff');arc(41,275,7,-.9,.9,3,'#fff');arc(41,275,14,-.8,.8,3,'#fff');disc(203,274,54,'#0a1018a0');pts([[191,254],[226,274],[191,294]],0,'#fff');pts([[191,254],[226,274],[191,294]],5,'#fff');star(345,275,20);
  rr(21,404,30,43,4);g.strokeStyle='#fff';g.lineWidth=2.6;g.stroke();pts([[36,416],[36,431]],2.6,'#fff',1);pts([[30,426],[36,432],[42,426]],2.6,'#fff',1);box(31,408,10,2.5,1,'#fff');box(29,440,14,2.5,1,'#fff');
  arc(355,430,9,1.7,4.6,3,'#fff');arc(369,422,13,3.5,6.1,3,'#fff');arc(383,430,8.5,-1.3,1.5,3,'#fff');pts([[356,439],[363,439]],3,'#fff',1);pts([[375,439],[383,439]],3,'#fff',1);pts([[369,441],[369,424]],3,'#fff',1);pts([[363,430],[369,424],[375,430]],3,'#fff',1);
  cam(17,500,.83);disc(24,506,3,'#333');t('4K/60',70,515,29);t('25:00',391,515,29,'right')}
 else if(scr=='set1'){ttl('Settings');box(16,74,372,107,12,'#141414');it(127,'Camera Info','v1.40.2');box(16,198,372,360,12,'#141414');it(243,'General');sep(289);it(344,'SD Card','100GB/256GB');sep(400);it(437,'Timecode');sep(473);it(528,'Wi-Fi Settings',' ');const f=g.createLinearGradient(0,490,0,550);f.addColorStop(0,'#0000');f.addColorStop(1,'#000d');g.fillStyle=f;g.fillRect(0,490,W,60);home()}
 else if(scr=='info'){ttl('Camera Info');box(16,74,372,438,12,'#141414');t('Device Type',40,108,30,'left','#fff',600);t('Camera Serial No',40,205,30,'left','#fff',600);t('XXXXXXXXXX',40,246,27,'left',GR);it(350,'Camera Firmware','v0.48',0);it(458,'Camera MCU','v0.34',0);home()}
 const b=T.spots[scr]?.find(q=>q[0]==st?.pick);if(b){g.strokeStyle='#ff4b57';g.lineWidth=5;rr(b[1]+3,b[2]+3,b[3]-6,b[4]-6,12);g.stroke()}
 g.restore()}};
