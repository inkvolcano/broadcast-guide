/* Display of the RTS ODIN front panel, 576 x 90 dots (manual p. 17). Redrawn after the pictures in the manual, chapters 2 and 5. */
const ODINLCD=(()=>{
const GR='#00e88f',GRD='#00a066',YE='#ffbd1c',BL='#4bd0ff',PU='#b14cf0',LAB='#c257f0',RD='#ff5a36',WH='#fff',GY='#a7a7a7',F='"Noto Sans","Open Sans","DejaVu Sans",sans-serif',MO='"Noto Sans Mono","DejaVu Sans Mono",monospace';
let g;
const c=(x,y,r,f,s,w)=>{g.beginPath();g.arc(x,y,r,0,7);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w||2;g.stroke()}};
const r=(x,y,w,h,f,q=0,s,lw)=>{g.beginPath();q=Math.min(q,w/2,h/2);g.moveTo(x+q,y);g.arcTo(x+w,y,x+w,y+h,q);g.arcTo(x+w,y+h,x,y+h,q);g.arcTo(x,y+h,x,y,q);g.arcTo(x,y,x+w,y,q);g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw||1.5;g.stroke()}};
const l=(p,s=WH,w=2)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.strokeStyle=s;g.lineWidth=w;g.stroke()};
const p=(q,f)=>{g.beginPath();q.forEach((a,i)=>i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]));g.closePath();g.fillStyle=f;g.fill()};
const t=(s,x,y,z=10,f=WH,a='center',b='bold ')=>{g.font=b+z+'px '+F;g.textAlign=a;g.fillStyle=f;g.fillText(s,x,y)};
const cap=(s)=>t(s,24,47,s.length>7?9:11);
/* building blocks */
const rack=(y,x=0,w=48)=>{r(x,y,w,8,'#4a4d50',1);r(x+w*.36,y+3,w*.32,2.4,'#3db4ff');c(x+w*.28,y+4,1.4,WH);c(x+w*.76,y+4,1.4,WH);c(x+w*.88,y+4,1.2,'#6fdc3c')};
const rj=(x,y,s)=>{r(x,y,s,s*.88,'#d4d4d4',s*.06);r(x+s*.1,y+s*.08,s*.8,s*.56,'#171717');r(x+s*.28,y+s*.55,s*.44,s*.2,'#171717');for(let i=0;i<7;i++)r(x+s*(.2+i*.09),y+s*.1,s*.045,s*.16,'#e8b52a');r(x+s*.06,y+s*.7,s*.14,s*.1,'#f0c020');r(x+s*.8,y+s*.7,s*.14,s*.1,'#3ec95f')};
const gear=(x,y,q,f='#d9d9d9')=>{g.save();g.translate(x,y);for(let i=0;i<8;i++){g.rotate(Math.PI/4);r(-q*.2,-q,q*.4,q*.5,f)}c(0,0,q*.76,f);c(0,0,q*.34,'#111');g.restore()};
const globe=(x,y,q)=>{c(x,y,q,'#3a9ae0');p([[x-q*.6,y-q*.5],[x,y-q*.7],[x+q*.1,y-q*.1],[x-q*.3,y+q*.1]],'#1e5f9e');p([[x+q*.1,y+q*.1],[x+q*.6,y],[x+q*.3,y+q*.7]],'#1e5f9e')};
const ring=(x,y,s)=>{c(x,y,11*s,null,YE,2.4*s);p([[x-7*s,y],[x+1*s,y-7*s],[x+1*s,y-3*s],[x+11*s,y-3*s],[x+11*s,y+3*s],[x+1*s,y+3*s],[x+1*s,y+7*s]],'#c65cff');p([[x+31*s,y],[x+22*s,y-7*s],[x+22*s,y-3*s],[x+12*s,y-3*s],[x+12*s,y+3*s],[x+22*s,y+3*s],[x+22*s,y+7*s]],'#2fd08a')};
const xlr=(x,y,s)=>{r(x,y,s,s,'#cfcfcf',3);c(x+s/2,y+s/2,s*.4,'#2a2a2a');for(const [a,b] of [[-.16,-.08],[.16,-.08],[0,.18]])c(x+s*(.5+a),y+s*(.5+b),s*.08,'#ddd')};
const kp=()=>{r(0,20,48,17,'#d5d5d5',2);r(16,24,16,9,'#222');['#f55','#fc3','#5d6','#5af','#c6f','#fff','#fa4','#6ef'].forEach((q,i)=>r(17+i%4*3.7,25+(i>>2)*4,3,3,q));c(40,28.5,5,'#555');c(7,29,3,'#222');l([[7,29],[7,18],[11,13],[20,13]],'#ccc',2);r(18,10.5,9,5,'#888',2)};
const node=(x,y,f=BL,s=7)=>r(x-s/2,y-s/2,s,s,f,1);
const lock=(x,y,s,f=YE)=>{g.beginPath();g.arc(x+s/2,y,s*.32,Math.PI,0);g.strokeStyle='#ddd';g.lineWidth=s*.13;g.stroke();r(x,y,s,s*.75,f,1.5);c(x+s/2,y+s*.3,s*.11,'#222');r(x+s*.45,y+s*.3,s*.1,s*.25,'#222')};
const sq=(a)=>{r(3,2,44,44,'#e8b400',3);r(3,2,44,22,a=='IP'?'#c65cff':'#16b98a',3);r(3,22,10,22,'#e8b400');r(12,24,35,22,'#19c58c',3);p([[25,7],[42,24],[25,41],[8,24]],'#eee');t(a,25,29,13,'#111')};
const fibre=()=>{for(const [a,b] of [[0,0],[12,8]]){l([[8+a,44+b*.2],[26+a,22+b*.2]],YE,8);l([[26+a,22+b*.2],[34+a,12+b*.2]],'#7fd8ff',5);c(36+a*.9,10+b*.2,2.6,WH)}};
const pl=()=>{g.beginPath();g.ellipse(24,13,18,9,0,0,7);g.fillStyle='#e3e3e3';g.fill();p([[9,16],[7,30],[17,20]],'#e3e3e3');p([[19,20],[24,33],[29,20]],'#e3e3e3');p([[39,16],[41,30],[31,20]],'#e3e3e3');c(6,38,4.4,'#1fc787');c(24,42,4.4,'#c65cff');c(42,38,4.4,'#ddd')};
const ba=(x=0)=>{g.beginPath();g.moveTo(6+x,40);g.bezierCurveTo(12+x,34,8+x,12,22+x,10);g.bezierCurveTo(34+x,12,30+x,34,37+x,40);g.closePath();g.fillStyle='#ffc21c';g.fill();c(22+x,44,3,'#e09a00')};
const therm=(x,y,h)=>{l([[x,y+3],[x,y+h-8]],'#ddd',7);c(x,y+h-6,6.4,'#e2512f');l([[x,y+h*.35],[x,y+h-8]],'#e2512f',4)};
const fan=(x,y,s)=>{r(x,y,s,s,'#39a9ee',2);c(x+s/2,y+s/2,s*.42,'#123');g.save();g.translate(x+s/2,y+s/2);for(let i=0;i<3;i++){g.rotate(Math.PI*2/3);g.beginPath();g.ellipse(0,-s*.21,s*.12,s*.2,.5,0,7);g.fillStyle='#e6e6e6';g.fill()}g.restore();c(x+s/2,y+s/2,s*.07,'#888')};
const clk=()=>{l([[0,16],[9,16],[9,4],[21,4],[21,16],[33,16],[33,4],[47,4]],YE,2.4);c(24,34,12,'#dcdcdc');l([[24,34],[18,30]],'#222',1.8);l([[24,34],[31,32]],'#222',1.8)};
const fold=(s)=>{p([[0,9],[2,7],[30,7],[34,2],[47,2],[48,4],[48,42],[0,42]],'#e6a800');r(0,10,48,32,'#ffc21c',1.5);if(s)t(s,24,35,24,'#5b4200')};
const mag=(x,y,q)=>{l([[x+q*.7,y+q*.7],[x+q*2,y+q*2]],BL,5);c(x,y,q,'rgba(200,215,225,.35)','#ddd',2.4)};
const dots=(f,s)=>{[[0,-1,1],[.87,-.5,1],[.87,.5,1],[0,1,0],[-.87,.5,1],[-.87,-.5,0]].forEach(([a,b,k],i)=>{const on=s=='…'?i%2:k;c(24+a*18,24+b*18,5,on?'#1fc787':'#d5d5d5');if(on)l([[24+a*18-2.4,24+b*18],[24+a*18-.4,24+b*18+2],[24+a*18+2.6,24+b*18-2.4]],'#08341f',1.6)});c(24,24,9,f);t(s=='…'?'•••':'+',24,s=='…'?27:31,s=='…'?8:20,'#4a3600')};
const arr=(a,b,f)=>{const q=Math.atan2(b[1]-a[1],b[0]-a[0]);l([a,b],f,2);p([[b[0]+4*Math.cos(q),b[1]+4*Math.sin(q)],[b[0]+4*Math.cos(q+2.3),b[1]+4*Math.sin(q+2.3)],[b[0]+4*Math.cos(q-2.3),b[1]+4*Math.sin(q-2.3)]],f)};
const card=()=>{r(1,3,46,41,'#e4e4e4',4);r(1,3,46,8,'#1fc787',3);r(1,37,46,7,'#e2512f',3);t('N001',24,30,15,'#222')};
const wide=()=>p([[0,14],[11,3],[11,9],[37,9],[37,3],[48,14],[37,25],[37,19],[11,19],[11,25]],'#3aa8f5');
const pap=(s)=>{for(let i=0;i<4;i++){c(5,5+i*8,3,'#ffb400');l([[9,5+i*8],[17,5+i*8]],WH,2)}l([[17,4],[17,30]],WH,2);arr([32,16],[25,9],WH);c(37,20,4,'#ddd');cap(s)};
const IC={
 system(){for(const q of [9,16,23])c(24,24,q,null,'#b9b9b9',1.6);c(24,24,5,YE);c(15,11,3,BL);c(34,20,2.4,BL);c(8,40,4,BL)},
 ver(){for(let i=0;i<9;i++)l([[5+i*4.8,2],[5+i*4.8,46]],'#aaa',1.6);r(1,7,46,34,'#75787b',2);t('Ver x.x.x',24,28,9)},
 az(){sq('AZ')},ip(){sq('IP')},
 net(){rj(1,1,24);g.save();g.translate(4,6);g.scale(.85,.85);fibre();g.restore()},
 ctrl(){rj(0,1,40);g.save();g.translate(26,25);g.scale(.46,.46);sq('AZ');g.restore()},
 sfp(){g.save();g.scale(.95,.8);fibre();g.restore();cap('OMNEO')},rj45(){rj(4,0,40);cap('OMNEO')},
 rvn(){rj(0,0,26);globe(35,22,13);cap('RVON')},mgmt(){rj(0,2,26);gear(36,16,11);gear(29,37,9)},
 ports(){ring(13,24,1.05)},omneo(){ring(13,18,1.05);cap('OMNEO')},rvon(){ring(10,11,.85);globe(36,22,12);cap('RVON')},
 aio(){ring(9,11,.75);l([[14,34],[18,24],[22,24],[27,34],[31,34],[36,24],[40,24],[45,32]],'#eee',2);cap('AIO')},
 w2(){xlr(23,5,25);ring(10,12,.8);cap('2W')},kp,
 tif(){r(6,3,34,30,'#777',4);r(10,3,10,30,'#999',4);for(let i=0;i<9;i++)r(25+i%3*4.4,14+(i/3|0)*4.4,3,3,'#222');r(0,33,48,12,'#d8d8d8',2);r(18,37,22,4,'#3db4ff')},
 per(){const q=['#1fc787','#ffc21c','#c65cff','#ffc21c','#1fc787','#c65cff'];[[24,4],[7,6],[41,6],[24,44],[7,42],[41,42]].forEach(([x,y],i)=>{l([[24,24],[x,y]],'#ccc',1.6);node(x,y,q[i])});rack(20)},
 tm(){[[22,4],[40,12],[43,32],[24,44],[8,38],[5,18]].forEach(([x,y])=>{l([[24,24],[x,y]],'#ccc',1.6);node(x,y,BL,8)});c(24,24,9,'#ffb400');t('TM',24,28,10,'#222')},
 gpio16(){wide();r(0,27,48,9,'#4a4d50',1);for(let i=0;i<20;i++)r(3+i%10*4.3,28.6+(i/10|0)*3.6,2.6,2.4,'#e2512f');cap('GPIO-16')},
 lcp(){for(let i=0;i<4;i++){const x=6+i*12;l([[x,1],[x,14]],'#ddd',1.6);l([[x,23],[x,35]],'#ddd',1.6);r(x-3.4,4+i%2*4,6.8,4,BL);r(x-3.4,27+i%2*3,6.8,4,BL);c(x,18.5,2.8,'#ffb400')}cap('LCP-102')},
 pap32(){pap('PAP-32')},pap5032(){pap('PAP-5032')},
 icom(){rack(4);mag(18,24,10)},gpio(){wide();t('GPIO',24,18,10,'#04263f');rack(31)},
 xp(){for(const y of [7,16])l([[0,y],[48,y]],'#bbb',1.6);for(const x of [26,37])l([[x,0],[x,30]],'#bbb',1.6);c(26,7,3.4,'#ffb400');c(37,16,3.4,'#ffb400');mag(17,24,11);c(17,24,5,'#ffb400')},
 f2f(){const q=[0,1,2,3,4,5].map(i=>[24+20*Math.sin(i*Math.PI/3),24-20*Math.cos(i*Math.PI/3)]);q.forEach((a,i)=>q.slice(i+1).forEach(b=>l([a,b],'#ccc',1.2)));q.forEach(a=>node(...a,BL,8))},
 ifl(){c(24,24,20,null,'#ccc',2);l([[10,30],[14,18],[18,32],[22,16],[26,32],[30,16],[34,32],[38,20]],'#eee',2.2);node(24,4,BL,9);node(6,36,BL,9);node(42,36,BL,9)},
 hw(){therm(8,6,36);fan(22,13,25)},psu(){r(26,2,20,34,'#d8d8d8',3);r(29,5,14,7,'#611');t('12.0',36,11,6.5,'#ff6a4a');c(36,21,5,'#777');l([[2,12],[20,12]],WH,2);l([[2,16],[20,16]],WH,1.4);t('DC',11,29,10);l([[6,44],[24,44],[30,36]],'#e2512f',2);l([[6,40],[22,40],[34,36]],'#ddd',2)},
 fans(){fan(2,2,44)},temp(){therm(18,2,44);for(let i=0;i<6;i++)l([[32,4+i*5],[32+(i%2?4:7),4+i*5]],'#ccc',1.4)},clock:clk,
 size(){[['#ffc21c',17,4],['#3aa8f5',10,12],['#1fc787',25,12],['#c65cff',2,20],['#ddd',17,20],['#1fc787',32,20]].forEach(([f,x,y])=>{r(x,y,14,7.4,f,1);r(x+2,y-1.6,3,2,f);r(x+8,y-1.6,3,2,f)});rack(34)},
 recon(){[['#c65cff',3,3],['#ffc21c',12,2],['#1fc787',21,6],['#3aa8f5',30,4],['#ddd',39,1]].forEach(([f,x,n])=>{for(let i=0;i<n;i++)r(x,31-i*5,7,4.2,f)});rack(39)},
 add(){rack(2);rack(15);rack(28);c(24,37,9,'#1fc787');l([[18,37],[30,37]],'#06351f',3);l([[24,31],[24,43]],'#06351f',3)},rem(){rack(2);rack(15);rack(28);c(24,37,9,'#e2512f');l([[18,37],[30,37]],'#410f04',3)},
 split(){rack(2,6,36);rack(11,6,36);g.setLineDash([3,2]);l([[0,24],[48,24]],'#ddd',1.6);g.setLineDash([]);rack(29,6,36);rack(38,6,36)},
 map(){[2,11,20,38].forEach((y,i)=>{rack(y,10,32);t(''+(i+1),4,y+8,9)});l([[43,6],[46,6],[46,32]],WH,1.6);arr([46,32],[38,32],WH)},
 pat(){t('OMNEO',24,8,9);t('RVON',24,48,9);r(12,12,12,12,'#c65cff');r(25,12,12,12,'#ffc21c');r(12,25,12,12,'#3aa8f5');r(25,25,12,12,'#1fc787');c(24,18,2.6,'#c65cff');c(31,24,2.6,'#ffc21c');g.save();g.translate(9,24);g.rotate(-Math.PI/2);t('AIO',0,0,9);g.restore();g.save();g.translate(41,24);g.rotate(Math.PI/2);t('2W',0,0,9);g.restore()},
 name(){g.save();g.translate(22,28);g.rotate(-.78);r(-21,-9,38,18,'#4ab8f7',3);p([[17,-9],[24,-3],[24,3],[17,9]],'#4ab8f7');t('ODIN',-4,4.5,11,'#0a2b44');c(19,0,2,'#111');g.restore();c(40,8,5,null,'#ccc',1.6)},
 auth(){p([[24,1],[44,8],[42,28],[24,46],[6,28],[4,8]],'#d89c00');p([[24,4],[41,10],[39,27],[24,42],[9,27],[7,10]],'#ffc21c');lock(15,20,18,'#e0e0e0')},
 fpan(){for(let i=0;i<12;i++)r(1+i%3*11,1+(i/3|0)*11,10,10,'#0c2233',1,'#3a7fb0',1);for(const [x,y,d] of [[17,6,0],[6,17,1],[28,17,2],[17,28,3]])arr([x+(d==1?3:d==2?-3:0),y+(d==0?3:d==3?-3:0)],[x+(d==1?-1:d==2?1:0),y+(d==0?-1:d==3?1:0)],BL);lock(26,30,20)},
 mgmtl(){rj(0,2,24);gear(37,14,10);gear(31,33,9);lock(1,30,17)},
 debug(){l([[10,8],[18,16]],YE,2);l([[38,8],[30,16]],YE,2);for(const y of [22,30,38])l([[6,y+3],[14,y],[34,y],[42,y+3]],'#c98b00',2);g.beginPath();g.ellipse(24,30,9,14,0,0,7);g.fillStyle='#ffb400';g.fill();c(24,14,6,'#d99500');l([[4,46],[45,3]],RD,3)},
 ui(){c(14,10,8,'#d8d8d8');g.beginPath();g.ellipse(14,30,14,12,0,Math.PI,0);g.fillStyle='#c4c4c4';g.fill();g.beginPath();g.ellipse(33,33,14,12,0,0,7);g.fillStyle='#d89b3a';g.fill();c(40,30,3,'#1fc787');c(37,39,3,'#3aa8f5');c(28,40,3,'#e2512f');l([[22,34],[42,12]],'#ffc21c',4)},
 bright(){for(let i=0;i<16;i++){const a=i*Math.PI/8;l([[24+13*Math.cos(a),24+13*Math.sin(a)],[24+(i%2?19:23)*Math.cos(a),24+(i%2?19:23)*Math.sin(a)]],YE,2)}c(24,24,12,'#ffb91c')},
 saver(){c(30,27,18,'#3aa8f5');c(22,20,17,'#000');for(const [x,y,s] of [[12,10,6],[5,24,3.6]]){g.save();g.translate(x,y);const q=[];for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,d=i%2?s*.45:s;q.push([d*Math.cos(a),d*Math.sin(a)])}p(q,YE);g.restore()}},
 alpha(){['ABCD','ABCDEF','ABCDEFGH'].forEach((s,i)=>t(s,8,14+i*13,9,BL,'left',''));p([[1,31],[6,34.5],[1,38]],WH)},
 keypad(){for(let i=0;i<12;i++)r(2+i%3*15,1+(i/3|0)*11.6,14,10.6,'#0b0b0b',1,'#aaa',1);const n='1↑3←5→7↓9*0#';[...n].forEach((s,i)=>t(s,9+i%3*15,10+(i/3|0)*11.6,9));l([[1,46],[47,2]],'#ccc',1.4)},
 opts(){dots('#d5d5d5','…')},adv(){dots('#ffc21c','+')},
 dhcp(){r(0,8,48,22,'#c65cff',2);for(const y of [13,19,25]){c(0,y,2,'#000');c(48,y,2,'#000')}t('192.168…',21,23,9,'#22072f');g.setLineDash([2,2]);l([[41,9],[41,29]],'#22072f',1.4);g.setLineDash([]);cap('DHCP')},
 snmp(){r(13,1,22,17,'#ddd',2);r(15,3,18,12,'#3aa8f5');p([[11,18],[37,18],[41,24],[7,24]],'#bbb');l([[2,31],[46,31]],'#bbb',1.6);c(24,31,3,'#ddd');cap('SNMP')},
 reset(){g.beginPath();g.arc(24,25,20,-1.1,4);g.strokeStyle='#3aa8f5';g.lineWidth=5;g.stroke();p([[4,12],[18,2],[18,15]],'#3aa8f5');c(24,25,12,'#ffb400');g.beginPath();g.arc(24,26,6,-.9,4);g.strokeStyle='#5b3a00';g.lineWidth=2.4;g.stroke();l([[24,17],[24,25]],'#5b3a00',2.4)},
 stored(){fold('');gear(33,25,7,'#6d5000');l([[10,20],[26,36]],'#6d5000',5)},
 s1(){fold('1')},s2(){fold('2')},s3(){fold('3')},s4(){fold('4')},
 keys:card,pages(){for(const d of [14,7,0]){r(4+d,16-d,30,31,'#e8e8e8',1,'#888',1)}r(8,27,22,16,'#e4e4e4',2);r(8,27,22,3.6,'#1fc787');r(8,40,22,3.6,'#e2512f');t('N001',19,38,7.6,'#222')},
 scroll(){g.save();g.scale(.72,.72);card();g.restore();g.beginPath();g.ellipse(30,35,17,9,0,0,7);g.fillStyle='#ddd';g.fill();c(30,35,7,'#3aa8f5');c(30,35,3,'#111');l([[14,47],[45,18]],RD,2.6)},
 res(){r(6,17,36,13,'#e2512f',6);for(const [a,b] of [[14,2],[26,1]])l([[a+6,16],[a,b]],'#ddd',4);l([[36,16],[40,3]],'#bbb',3);l([[20,30],[16,45]],'#ddd',3);l([[32,30],[36,38],[33,46]],'#bbb',2)},
 pl,ifb(){c(5,10,4,'#1fc787');c(5,36,4,'#ffb400');c(43,36,4,'#ddd');l([[10,10],[26,10],[26,36]],'#1fc787',2);arr([26,36],[34,36],'#1fc787');l([[10,36],[20,36]],'#ffb400',2);l([[20,31],[20,41]],'#ffb400',2)},
 sl(){c(5,6,4,'#1fc787');for(const y of [6,23,40]){c(42,y,4,'#c65cff');arr([24,y],[33,y],WH)}arr([24,6],[14,6],WH);l([[24,6],[24,40]],WH,2)},
 relay(){c(5,26,4,'#ffb400');l([[10,25],[30,20]],WH,2);p([[22,10],[32,10],[27,19]],WH);p([[22,38],[32,38],[27,29]],WH);l([[27,11],[47,11]],WH,2);l([[27,37],[47,37]],WH,2)},
 iso(){c(10,24,5,'#1fc787');g.setLineDash([4,3]);c(10,24,9,null,WH,2);g.setLineDash([]);arr([20,24],[27,24],WH);c(38,24,4,'#ddd');c(38,24,9,null,WH,2)},
 gains(){for(let i=0;i<19;i++){const a=2.4+i*.245;l([[24+19*Math.cos(a),26+19*Math.sin(a)],[24+23*Math.cos(a),26+23*Math.sin(a)]],i<13?BL:'#555',1.4)}c(24,26,15,'#c9c9c9');l([[30,20],[34,16]],'#222',2.2)},
 xpg(){for(const v of [9,24,39]){l([[1,v],[47,v]],'#bbb',1.6);l([[v,1],[v,47]],'#bbb',1.6)}c(9,9,4,'#ffb400');c(39,24,4,'#ffb400');c(24,39,4,'#ffb400')},
 alphas(){r(0,8,48,34,'#e4e4e4',2);r(0,8,48,10,'#e2512f',2);r(0,37,48,5,'#e2512f',2);t('Hello…',24,16,8);t('N001',24,33,14,'#222')},
 unack(){ba(-6);g.save();g.translate(34,14);for(let i=0;i<12;i++){g.rotate(Math.PI/6);p([[-3.6,-10],[0,-14],[3.6,-10]],'#e2512f')}c(0,0,11,'#e2512f');t('!',0,7,20);g.restore()},
 active(){ba(-6);r(27,0,21,26,'#eee');for(let i=0;i<7;i++)l([[30,4+i*3],[45,4+i*3]],'#777',1)}};
const icon=(n,x,y,s=48)=>{g.save();g.translate(x,y);g.scale(s/48,s/48);g.lineJoin='round';g.lineCap='butt';(IC[n]||IC.system)();g.restore()};
/* ---------- parts of a form ---------- */
const led=(x,y,f)=>{c(x,y,7,{g:'#1fc040',r:'#e0442a',y:'#ffb200',x:'#7d7d7d'}[f]);c(x-1.6,y-2.2,2.6,'rgba(255,255,255,.45)')};
const tick=(x,y,f='#00e88f')=>l([[x-6,y+1],[x-2,y+6],[x+6,y-6]],f,3),cross=(x,y,f='#ff5a36')=>{l([[x-4,y-5],[x+4,y+5]],f,3);l([[x+4,y-5],[x-4,y+5]],f,3)};
const COL={status:YE,config:GR,setup:BL,alarms:RD};
const tw=(s,z,b='')=>{g.font=b+z+'px '+F;return g.measureText(s).width};
const fit=(s,z,w)=>{while(z>9&&tw(s,z)>w)z-=.5;return z};
function head(v){const k=COL[v.sec];if(v.bar){r(1,1,574,22,k,8);t(v.title,6,17,16.5,'#000','left');return}
 const y=v.sy||0;t(v.title,6,17-y,fit(v.title,17,540),k,'left');const x=Math.min(560,12+tw(v.title,fit(v.title,17,540),'bold '));l([[x,11-y],[562,11-y]],k,1);g.globalAlpha=1}
function cell(q,v){const y=q.y-(v.sy||0);if(y>92||y<-22)return;
 if(q.t=='L')return t(q.s,q.x,y+16,16,q.dim?GY:LAB,'right','');
 if(q.t=='l')return t(q.s,q.x,y+16,16,LAB,'left','');
 if(q.t=='H'){const w=tw(q.s,16),m=(q.x+q.x2)/2;t(q.s,m,y+16,16,LAB,'center','');for(const [a,b] of [[q.x,m-w/2-1],[m+w/2+1,q.x2]])if(b-a>2)l([[a,y+10.5],[b,y+10.5]],LAB,1);return}
 if(q.t=='O')return led(q.x,y+10.5,q.v);
 if(q.t=='T')return t(q.s,q.x,y+16,q.z||16,q.f||LAB,q.a||'left',q.b||'');
 if(q.t=='Z'){const on=q.foc;r(q.x,y,q.w,24,on?BL:null,4,BL,1.6);t(q.v,q.x+q.w/2,y+17,16,on?WH:q.off?GY:BL,'center','');return}
 r(q.x+.5,y+.5,q.w-1,21,q.foc?'#0c2a2e':'#000',0,q.ed?BL:'#0f4650',1);
 const f=q.mod?'#ffd84a':q.ro?GY:BL,s=q.v;
 if(q.k||s==='✔'||s==='✘'){(s===true||s===1||s==='✔')?tick(q.x+q.w/2,y+10.5):s==='-'?t('-',q.x+q.w/2,y+15,16,GY,'center',''):cross(q.x+q.w/2,y+10.5);return}
 if(s==null||s==='')return;const z=fit(String(s),16,q.w-4);
 if(q.c)return t(s,q.x+q.w/2,y+16,z,q.f||f,'center','');
 if(q.ed&&q.cur!=null){g.font=z+'px '+F;const a=String(s),x0=q.x+2+g.measureText(a.slice(0,q.cur)).width,w=g.measureText(a[q.cur]||'n').width;r(x0-.5,y+2,w+1,18,BL);g.textAlign='left';g.fillStyle=f;g.fillText(a,q.x+2,y+16);g.fillStyle='#000';g.fillText(a[q.cur]||'',x0,y+16);return}
 t(s,q.x+2,y+16,z,q.ed?WH:f,'left','');if(q.ed){p([[q.x+q.w-13,y+9],[q.x+q.w-3,y+9],[q.x+q.w-8,y+4]],WH);p([[q.x+q.w-13,y+13],[q.x+q.w-3,y+13],[q.x+q.w-8,y+18]],WH)}}
const btn=(x,y,w,s,on,k)=>{r(x,y,w,24,on?k:'rgba(0,0,0,.35)',5,k,2);t(s,x+w/2,y+17.5,16,on?WH:k==RD?GY:k)};
function popup(q){g.fillStyle='rgba(0,0,0,.66)';g.fillRect(0,0,576,90);const k={ask:['#3b1551',PU],info:['#133a48',BL],warn:['#4b1a12',RD],save:['#4a3a0c',YE],id:['#0c4f35',GR],note:['#3b1551',PU]}[q.k],w=Math.min(568,q.w||Math.max(250,tw(q.t,17,'bold ')+90)),x=288-w/2;
 r(x,5,w,80,k[0],14,k[1],3);const X=x+37,big=!q.b&&!q.t2;if(q.k!='alarm'){c(X,45,20,q.k=='warn'||q.k=='save'?'#ffc21c':'#29a7ea');t(q.k=='warn'||q.k=='save'?'!':q.k=='ask'?'?':'i',X,56,30,WH)}
 const m=x+66+(w-78)/2,ws=w-84;let z=big?22:16;while(z>9&&tw(q.t,z,'bold ')>ws)z-=.5;t(q.t,m,big?q.bar!=null?36:53:q.t2?39:30,z,q.k=='warn'&&q.b||q.k=='save'&&0?'#ffb000':WH);if(q.t2)t(q.t2,m,60,z);
 if(q.b){const ww=q.b.map(s=>Math.max(66,tw(s,16,'bold ')+16)),tt=ww.reduce((a,b)=>a+b+10,-10);let bx=m-tt/2;q.b.forEach((s,i)=>{btn(bx,44,ww[i],s,q.i==i,k[1]==PU?BL:k[1]);bx+=ww[i]+10})}}
function home(v){r(2,14,150,58,null);t('RTS',78,66,58,'#e8e8e8','center','italic bold ');t('Intercom',157,17,16,LAB,'left','');l([[224,11],[402,11]],LAB,1);
 [['Ver:','ODIN Intercom V1.1.1'],['Name:',v.name],['Frame:','1','(of 3)'],['Ports:','1-128','(128 of 384)']].forEach(([a,b,d],i)=>{t(a,223,38+i*16,16,BL,'right','');t(b,230,38+i*16,16,WH,'left','');if(d)t(d,301,38+i*16,16,WH,'left','')});
 [[424,1,YE,'#6b4d00'],[500,1,GR,'#0c4d35'],[424,46,RD,'#5a1c10'],[500,46,BL,'#1a4a5e']].forEach(([x,y,k,d],i)=>{const on=i==v.sel;r(x+1,y+1,73,42,on&&i==0?'#ffb000':on?k:d,3,k,2);const X=x+37,Y=y+22,W='#eee';
  if(i==0){r(X-20,Y-15,40,30,'#111',2,W,2);l([[X-16,Y],[X-7,Y],[X-4,Y-9],[X,Y+9],[X+3,Y-3],[X+6,Y],[X+16,Y]],W,1.6)}
  if(i==1){l([[X-12,Y+15],[X-12,Y-13]],W,3);l([[X-22,Y-10],[X+12,Y-10]],W,2.4);l([[X-12,Y-15],[X+10,Y-10]],W,1);l([[X+7,Y-10],[X+7,Y-2]],W,1);for(const [a,b] of [[2,10],[10,10],[18,10],[10,3],[18,3],[18,-4]])r(X+a,Y+b-3,7,6,W)}
  if(i==2){g.beginPath();g.moveTo(X-13,Y+9);g.bezierCurveTo(X-6,Y+4,X-10,Y-13,X,Y-14);g.bezierCurveTo(X+10,Y-13,X+6,Y+4,X+13,Y+9);g.closePath();g.fillStyle=W;g.fill();c(X,Y+12,3,W);for(const d of [17,22]){g.beginPath();g.arc(X,Y-2,d,-.55,.55);g.strokeStyle=W;g.lineWidth=2;g.stroke();g.beginPath();g.arc(X,Y-2,d,Math.PI-.55,Math.PI+.55);g.stroke()}}
  if(i==3){l([[X-21,Y-11],[X-3,Y+9]],W,6);c(X-20,Y-10,6,W);c(X-23,Y-13,3,d);gear(X+13,Y-1,12,W)}
  if(on)r(x-1,y-1,77,46,null,4,'#d06bff',2.5)})}
/* p. 38: colours of the port status picture */
const PC={r:'#37a8e8',a:'#19b981',w:'#ffbd1c',o:'#c257f0',g:'#ff5aa8',n:'#7a2a18',u:'#555'};
function portsv(v){t('Port Status : Ports 1 - 128',2,18,16,WH,'left','');l([[200,12],[560,12]],GY,1);['001 - 032','033 - 064','065 - 096','097 - 128'].forEach((s,i)=>t(s,494,35+i*15,14,GY,'left',''));
 const m=v.map;for(let i=0;i<128;i++){const q=i%32,x=6+q*14.5+(q>>3)*5.5,y=24+(i>>5)*15,s=m[i],k=PC[s[0]];r(x,y,12,12,s[1]=='-'?null:k,1,k,1.4);if(s[1]=='k')l([[x+2.5,y+6],[x+5,y+9],[x+9.5,y+3]],'#000',1.8);if(s[1]=='^')arr([x+6,y+10],[x+6,y+5],'#000');if(s[1]=='v')arr([x+6,y+2],[x+6,y+7],'#000')}
 }
function linkv(){const L=(s,x,y,f=BL,a='right')=>t(s,x,y,15.5,f,a,'');t('Ethernet',5,15,16,LAB,'left','');t('IFL / F2F',215,15,16,LAB,'left','');t('Misc.',389,15,16,LAB,'left','');l([[74,9],[208,9]],LAB,1);l([[286,9],[380,9]],LAB,1);l([[432,9],[570,9]],LAB,1);for(const x of [208,382])l([[x,2],[x,88]],LAB,1.4);for(const x of [88,290,501])l([[x,12],[x,88]],'#3b1551',1);
 L('CTRL:',60,37);led(72,32,'g');L('RVON:',60,59);led(72,54,'x');L('MGMT:',60,81);led(72,76,'r');L('OMNEO:',161,37);L('R',177,37,'#444');L('S',195,37,'#444');L('1',161,59,'#444');led(173,54,'g');led(191,54,'x');L('2',161,81,'#444');led(173,76,'x');led(191,76,'x');
 L('IFL:',244,37);L('1',260,37,'#444');L('2',279,37,'#444');p([[229,60],[241,60],[235,50]],'#1c4a60');p([[229,71],[241,71],[235,81]],'#1c4a60');led(255,54,'x');led(273,54,'x');led(255,76,'r');led(273,76,'r');L('F2F:',327,37);led(307,54,'x');led(326,54,'y');led(345,54,'y');
 L('Alarms:',447,37);L('5/5',450,37,RD,'left');L('AZedit:',447,59);L('0',451,59,YE,'left');L('IPedit:',447,81);L('0',451,81,YE,'left');L('CLK:',541,37);led(553,32,'g');L('TM:',541,59);led(553,54,'x')}
function alarms(v){v.rows.forEach((q,i)=>{const y=25+i*38-(v.sy||0);if(y>90||y<-38)return;r(12,y,549,37,i==v.sel?'#0c2226':'#000',0,'#0f4650',1);if(q.next){t('Alarms 1-20',16,y+14,12,GY,'left','');t('Page 1/2',558,y+14,12,GY,'right','');t('Next Page',286,y+23,15,BL,'center','');return}t(q.d,16,y+14,12,GY,'left','');t(q.a,558,y+14,12,GY,'right','');t(q.t,16,y+30,15,BL,'left','');r(523,y+19,19,18,null,0,'#0f4650',1);r(542,y+19,19,18,null,0,'#0f4650',1);if(q.ack)tick(532,y+28);if(q.clr)cross(551,y+28)});
 const h=v.sy||0;if(h){g.fillStyle='#000';g.fillRect(0,0,576,24)}head({sec:'alarms',title:v.title})}
function draw(G,W,H,v){g=G;g.save();g.setTransform(W/576,0,0,H/90,0,0);g.fillStyle='#000';g.fillRect(0,0,576,90);g.textBaseline='alphabetic';
 if(v.t=='home')home(v);if(v.t=='ports')portsv(v);if(v.t=='link')linkv();
 if(v.t=='menu'){v.items.forEach((n,i)=>{const x=24+i*80;icon(n,x,34);if(v.ok==i)(c(x+37,73,8,'#06351f'),tick(x+37,73));if(i==v.sel)r(x-7,28,62,59,null,5,'#b45cff',2.4)});head({...v,bar:1})}
 if(v.t=='form'){v.cells.forEach(q=>cell(q,v));head(v);if(v.max>90){const h=66;l([[570,14],[570,14+h]],'#222',2);l([[570,14+(v.sy||0)/v.max*h],[570,14+((v.sy||0)+90)/v.max*h]],'#777',2)}}
 if(v.t=='alarms')alarms(v);
 if(v.t=='text'){t(v.title,288,v.sub?40:52,20,WH,'center','');if(v.sub)t(v.sub,288,66,14,GY,'center','')}
 if(v.t=='saver'){t('ODIN Intercom',288,40,24);t('by RTS Systems',288,68,20)}
 if(v.pop){if(v.pop.k=='alarm'){g.fillStyle='rgba(0,0,0,.66)';g.fillRect(0,0,576,90);r(21,8,534,74,'#4b1a12',14,RD,3);t('ALARM: '+v.pop.d,36,37,16,'#ffb91c','left');t(v.pop.n,538,37,16,'#ffb91c','right');t(v.pop.t,36,63,16,WH,'left')}else popup(v.pop)}
 g.restore()}
return {draw,IC,start:()=>({t:'home',sel:0,name:'ODIN'})}})();
