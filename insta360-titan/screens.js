/* The display of the Insta360 TITAN (128 x 64 dots): only the screens that the manual shows (page per screen in menu.html).
   Words, values and layout are the ones in those pictures; the letters are a plain font turned into dots, so their shape differs a little.
   `spots` are the places you can tap: [id, x, y, w, h] in dots. */
const TIS=(()=>{
const W=128,H=64,rows=(a,x=27,w=99)=>a.map((n,i)=>[n,x,17+i*15.5,w,15]);
const top=[['wifi',0,1,12,14],['ip',13,1,72,14],['battery',100,1,28,14]];
const spots={
 home:[...top,['photo',12,21,24,18],['video',52,21,24,18],['live',92,21,24,18],['wifiswitch',12,43,24,18],['read',52,43,24,18],['settings',92,43,24,18]],
 photo:[...top,['mode',1,20,22,26],['status',30,24,60,18],['gps',104,17,24,13],['rts',102,33,26,14],['size',0,49,60,15],['left',90,49,38,15]],
 shooting:[...top,['mode',1,20,22,26],['status',30,24,62,18],['origin',96,17,32,13],['rts',102,33,26,14],['size',0,49,60,15],['left',90,49,38,15]],
 processing:[...top,['mode',1,20,22,26],['status',30,24,62,18],['origin',96,17,32,13],['rts',102,33,26,14],['size',0,49,60,15],['left',90,49,38,15]],
 video:[...top,['vmode',1,20,22,26],['status',30,24,60,18],['gps',104,17,24,13],['rts',102,33,26,14],['size',0,49,60,15],['time',72,49,56,15]],
 set1:rows(['ethernet','frequency','raw']),set1d:rows(['ethernet','frequency','raw']),set2:rows(['ethernet','frequency','calibrate']),set3:rows(['gyro','gyrocal','fan']),
 gyro1:[['msg',10,16,108,48]],gyro2:[['msg',10,20,108,34]],
 storage:[['space',26,17,102,14],['test',26,33,102,15]],space:[['sd0',1,17,126,14],['sd1',1,33,126,15],['sd2',1,49,126,15]],
 farsight:[...top,['photo',12,21,24,18],['video',52,21,24,18],['live',92,21,24,18],['wifiswitch',12,43,24,18],['read',52,43,24,18],['settings',92,43,24,18]],reading:[...top,['msg',0,17,128,33]],
 fmt:[['one',1,17,126,14],['all',1,33,126,15]],confirm:[['msg',8,17,112,46]],done:[['msg',10,17,108,31]],frag:[['msg',0,17,128,46]],fail:[['msg',2,17,124,46]],
 test1:[['msg',4,8,120,46]],test2:[['msg',4,8,120,46]],test3:[['msg',4,8,120,46]]};
let off,inv=[];const buf=()=>off||=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c})();
const paint=(g,s)=>{
 inv=[];g.fillStyle='#000';g.fillRect(0,0,W,H);
 const t=(x,cx,y,w,o={})=>{g.font=`${o.b?'bold ':''}${o.h||12}px Arial,Helvetica,sans-serif`;g.textBaseline='middle';g.textAlign='left';g.fillStyle=o.c||'#fff';const n=g.measureText(x).width,k=w?w/n:1;g.save();g.translate(o.r?cx-n*k:o.m?cx-n*k/2:cx,y);g.scale(k,1);g.fillText(x,0,0);g.restore()};
 const box=(x,y,w,h,c='#fff')=>{g.fillStyle=c;g.fillRect(x,y,w,h)},dot=(x,y,r,c='#fff')=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 const wifi=(x,y,r,b=2)=>{dot(x,y,b);g.strokeStyle='#fff';const m=r<8?2:3;g.lineWidth=1.15;for(let i=1;i<=m;i++){g.beginPath();g.arc(x,y,b+.6+r*i/m,-Math.PI*.78,-Math.PI*.22);g.stroke()}};
 const cam=(x,y,c='#fff',d='#000')=>{box(x-7,y-3,14,8,c);box(x-6,y-4,12,10,c);box(x-3,y-7,6,4,c);box(x-4,y-6,8,3,c);dot(x,y+1,3,d)};
 const vid=(x,y)=>{box(x-7,y-4,11,9);g.beginPath();g.moveTo(x+3,y);g.lineTo(x+7.5,y-4.5);g.lineTo(x+7.5,y+5);g.fill()};
 const gear=(x,y)=>{box(x-4,y-4,9,9);box(x-1,y-7,3,15);for(const q of [-1,1])for(const u of [-1,1])box(x+.5+q*5-1.5,y+.5+u*3.5-1.5,3,3);dot(x+.5,y+.5,3.2,'#000')};
 const status=(ip='192.168.43.1',iw=71,no)=>{wifi(6,11,6);if(no){g.strokeStyle='#000';g.lineWidth=1.6;g.beginPath();g.moveTo(1,3.5);g.lineTo(11,13);g.stroke();g.strokeStyle='#fff';g.lineWidth=1;g.beginPath();g.moveTo(.5,2.5);g.lineTo(11,12.5);g.stroke()}t(ip,13,8,iw);g.strokeStyle='#fff';g.lineWidth=1;g.strokeRect(103.5,4.5,5,9);box(105,3,2,1);box(105,7,2,5);t('100',110,8,18)};
 const hr=y=>box(2,y,124,1),bar=(f)=>{f();box(24,18,1,44)};
 const list=(a,on)=>{status();hr(16);a.forEach((x,i)=>{const y=25+i*15.5,w=x[1];if(i==on)inv.push([27,y-6,x[2]||w+4,12]);t(x[0],28.5,y+.5,w)})};
 const mid=(a,y=25,d=15.5)=>a.forEach(([x,w],i)=>t(x,64,y+i*d,w,{m:1}));
 const shoot=(ic,st,w,r1,rw,size,sw,l,lw)=>{status();hr(16);ic();t(st,68-(st=='Ready'?10:8),32,w,{m:1});t(r1,126,23,rw,{r:1});t('RTS',126,41,21,{r:1});hr(47);t(size,2.5,56,sw);t(l,126,56,lw,{r:1})};
 if(s=='home'||s=='farsight'){const f=s=='farsight';f?status('192.168.100.121',87,1):status();if(f){inv.push([12,45,24,16]);cam(24,31)}else{box(12,22,24,16);cam(24,30,'#000','#fff')}vid(64,30);box(97,26,14,11);g.strokeStyle='#fff';g.beginPath();g.moveTo(101,23);g.lineTo(104,26);g.lineTo(107,23);g.stroke();g.fillStyle='#000';g.beginPath();g.moveTo(102.4,28.5);g.lineTo(106.6,31.5);g.lineTo(102.4,34.6);g.fill();wifi(24,57,9,1.8);if(f){g.strokeStyle='#fff';g.lineWidth=1.1;g.beginPath();g.moveTo(16,46);g.lineTo(31,60);g.stroke()}box(57,45,12,14);box(68,48,2,10);for(const x of [59,61,63,65])box(x,46,1,3,'#000');box(59.5,52,7,6,'#000');gear(103.5,51.5)}
 else if(s=='photo')shoot(()=>cam(10,33),'Ready',30,'GPS',19,'11K|3D',34,'999',18);
 else if(s=='shooting')shoot(()=>cam(10,33),'Shooting',42,'Origin',28,'11K|3D',34,'999',18);
 else if(s=='processing')shoot(()=>cam(10,33),'Processing',53,'Origin',28,'11K|3D',34,'999',18);
 else if(s=='video')shoot(()=>vid(10,32),'Ready',30,'GPS',19,'8K|30F',31,'00:45:30',47);
 else if(s=='set1'||s=='set1d'){list([[s=='set1'?'Ethernet:DHCP':'Ethernet:Direct',s=='set1'?77:77,92],['Frequency:50Hz',82],['RAW Photo:Off',78]],0);bar(()=>gear(11.5,40))}
 else if(s=='set2'){list([['Ethernet:DHCP',76],['Frequency:50Hz',82],['Calibrate Stitching',86,92]],2);bar(()=>gear(11.5,40))}
 else if(s=='set3'){list([['Gyro:Off',42],['Gyro Calibration',73,88],['Fan:On',36]],1);bar(()=>gear(11.5,40))}
 else if(s=='gyro1'){status();mid([['Keep camera',55],['still and level',70],['power to continue',94]])}
 else if(s=='gyro2'){status();mid([['Gyroscope',52],['calibrating...',64]],30)}
 else if(s=='storage'){list([['Storage Space',70,101],['Test Write Speed',85]],0);box(24,18,1,44);t('Stor-',.5,32,23);t('age',1.5,47,18)}
 else if(s=='space'){status();hr(16);inv.push([2,18,124,12]);t('SD0:',2.5,24.5,24);t('15.9G/119G',30.5,24.5,61);t('SD1:',2.5,40.5,24);t('37.4G/119G',30.5,40.5,61);t('SD2:',2.5,56,24);t('37.4G/119G',30.5,56,61)}
 else if(s=='reading'){status('192.168.1.188',77);hr(16);mid([['Reading  storage  devices',126],['ServerIP:192.168.1.188',119]],24.5,15)}
 else if(s=='fmt'){status();hr(16);inv.push([2,18,124,12]);t('Format this card to Exfat',2.5,24.5,121);t('Format all device to Exfat',2.5,40.5,123)}
 else if(s=='confirm'){status();hr(16);mid([['Confirm formatting?',98],['This will format',79],['and erase all files.',98]],25)}
 else if(s=='done'){status();hr(16);mid([['SD card',41],['formatted success',93]],25)}
 else if(s=='frag'){status();hr(16);mid([['Formatted completed with',126],['fragments left.Replace',114],['with other SD card.',102]],25)}
 else if(s=='fail'){status();hr(16);mid([['SD card',41],['format failed,',68],['write protect enabled?',114]],25)}
 else if(s=='test1')mid([['Need to test your',94],['storage device speed',110],['press power to continue',118]],16,16);
 else if(s=='test2')mid([['Testing...',51],['do not remove your',103],['storage device please',112]],18,16);
 else if(s=='test3')mid([['All storage',55],['devices write',66],['speed are sufficient...',116]],18,16)};
return {W,H,spots,draw(g,w,h,{screen='home',pick}={}){const c=buf(),b=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#030405';g.fillRect(0,0,w,h);if(!spots[screen])return;paint(b,screen);const d=b.getImageData(0,0,W,H).data,u=w/W,v=h/H;g.fillStyle='#e9f1f6';for(let y=0;y<H;y++)for(let x=0;x<W;x++)if((d[(y*W+x)*4]>115)!=inv.some(q=>x>=q[0]&&x<q[0]+q[2]&&y>=q[1]&&y<Math.floor(q[1])+q[3]))g.fillRect(x*u,y*v,u*.94+.4,v*.94+.4);
 const s=pick&&spots[screen].find(q=>q[0]==pick);if(s){g.strokeStyle='#e5484d';g.lineWidth=u*.7;g.strokeRect((s[1]+.5)*u,(s[2]+.3)*v,(s[3]-1)*u,(s[4]-.8)*v)}}}})();
