/* The display of the Insta360 Pro (first model, 128 x 64 dots): only the screens that the manual shows (page per screen in menu.html).
   Words, values and layout are the ones in those pictures; the letters are a plain font turned into dots, so their shape differs a little.
   `spots` are the places you can tap: [id, x, y, w, h] in dots. */
const IP1S=(()=>{
const W=128,H=64,rows=(a,x=27,w=99)=>a.map((n,i)=>[n,x,17+i*15.5,w,15]);
const top=[['wifi',0,1,12,14],['ip',13,1,72,14],['battery',100,1,28,14]],home=n=>[...top,['photo',12,21,24,18],['video',52,21,24,18],['live',92,21,24,18],['wifiswitch',12,43,24,18],[n,52,43,24,18],['settings',92,43,24,18]];
const sh=(m,...r)=>[...top,[m,1,20,24,26],['status',30,24,62,18],...r,['rts',102,33,26,14],['size',0,49,60,15]];
const spots={
 home:home('calib'),home2:home('card'),
 photo:sh('mode',['left',90,49,38,15]),shooting:sh('mode',['left',90,49,38,15]),processing:sh('mode',['left',90,49,38,15]),
 video:sh('vmode',['hdr',102,18,26,14],['time',74,49,54,15]),
 wifiap:rows(['wifimode','ethernet','frequency']),wificl:rows(['wifimode','ethernet','flat']),ethd:rows(['wifimode','ethernet','frequency']),ethx:rows(['wifimode','ethernet','frequency']),
 raw:rows(['ethernet','frequency','rawphoto']),gyro:rows(['gyrocal','fan','sample']),last:rows(['segment','box','storage']),
 gyro1:[['msg',10,16,108,48]],gyro2:[['msg',10,20,108,34]],
 storage:[['sd',26,17,102,14],['usb',26,33,102,15]],fmt:[['exfat',40,17,88,14]],
 confirm:[['msg',8,17,112,46]],running:[['msg',10,17,108,46]],done:[['msg',10,17,108,40]],frag:[['msg',0,17,128,46]],fail:[['msg',2,17,124,46]],
 test1:[['msg',4,14,120,50]],test2:[['msg',4,14,120,50]],test3:[['msg',4,14,120,34]]};
/* drawn with smooth letters, as in the manual */
const FINE=['photo','shooting','processing','video'];
let off,inv=[];const buf=()=>off||=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c})();
const paint=(g,s)=>{
 inv=[];g.fillStyle='#000';g.fillRect(0,0,W,H);
 const t=(x,cx,y,w,o={})=>{g.font=`${o.b?'bold ':''}${o.h||12}px Arial,Helvetica,sans-serif`;g.textBaseline='middle';g.textAlign='left';g.fillStyle=o.c||'#fff';const n=g.measureText(x).width,k=w?w/n:1;g.save();g.translate(o.r?cx-n*k:o.m?cx-n*k/2:cx,y);g.scale(k,1);g.fillText(x,0,0);g.restore()};
 const box=(x,y,w,h,c='#fff')=>{g.fillStyle=c;g.fillRect(x,y,w,h)},dot=(x,y,r,c='#fff')=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 const wifi=(x,y,r,b=2)=>{dot(x,y,b);g.strokeStyle='#fff';const m=r<8?2:3;g.lineWidth=1.15;for(let i=1;i<=m;i++){g.beginPath();g.arc(x,y,b+.6+r*i/m,-Math.PI*.78,-Math.PI*.22);g.stroke()}};
 const cam=(x,y,c='#fff',d='#000')=>{box(x-7,y-3,14,8,c);box(x-6,y-4,12,10,c);box(x-3,y-7,6,4,c);box(x-4,y-6,8,3,c);dot(x,y+1,3,d)};
 const vid=(x,y)=>{box(x-7,y-4,11,9);g.beginPath();g.moveTo(x+3,y);g.lineTo(x+7.5,y-4.5);g.lineTo(x+7.5,y+5);g.fill()};
 const gear=(x,y)=>{box(x-4,y-4,9,9);box(x-1,y-7,3,15);for(const q of [-1,1])for(const u of [-1,1])box(x+.5+q*5-1.5,y+.5+u*3.5-1.5,3,3);dot(x+.5,y+.5,3.2,'#000')};
 const status=(ip='192.168.43.1',w=71,off,pc='100')=>{wifi(6,11,6);if(off){g.strokeStyle='#000';g.lineWidth=2.4;g.beginPath();g.moveTo(0,3);g.lineTo(12,14);g.stroke();g.strokeStyle='#fff';g.lineWidth=1;g.beginPath();g.moveTo(1,2);g.lineTo(12.5,13.5);g.stroke()}t(ip,13,8,w);g.strokeStyle='#fff';g.lineWidth=1;g.strokeRect(103.5,4.5,5,9);box(105,3,2,1);box(105,7,2,5);t(pc,110,8,pc.length*6)};
 const hr=y=>box(2,y,124,1),side=(f)=>{f();box(24,18,1,44)};
 const list=(a,on,f,x0=27)=>{hr(16);a.forEach((x,i)=>{const y=25+i*15.5;if(i==on)inv.push([x0,y-6,x[2]||92,12]);t(x[0],x0+1.5,y+.5,x[1])});side(f||(()=>gear(11.5,40)))};
 const mid=(a,y=25,d=15.5)=>a.forEach(([x,w],i)=>t(x,64,y+i*d,w,{m:1}));
 /* the photo and video screens are drawn differently in the manual: other address, battery without a frame */
 const shoot=(ic,st,w,size,sw,l,lw,hdr)=>{wifi(9.5,11,6.5,1.4);t('192.168.77.168',30,8,55);box(101,4,5.5,9);box(102.5,3,2.5,1);t('100%',107,8,19);hr(15);ic();t(st,st=='Ready'?63:67,32,w,{m:1,h:13});if(hdr)t('HDR',124,25,17,{r:1,h:10});t('RTS',124,hdr?35:37,12,{r:1,h:9});hr(47);t(size,4,55.5,sw,{h:10});t(l,122.5,55.5,lw,{r:1,h:10})};
 const cards=(y)=>{box(57,y,12,14);box(68,y+3,2,10);for(const x of [59,61,63,65])box(x,y+1,1,3,'#000');box(59.5,y+7,7,6,'#000')};
 if(s=='home'||s=='home2'){s=='home'?status():status('192.168.100.121',87,1);hr(16);if(s=='home'){box(12,22,24,16);cam(24,30,'#000','#fff')}else cam(24,31);vid(64,30);box(97,26,14,11);g.strokeStyle='#fff';g.lineWidth=1;g.beginPath();g.moveTo(101,23);g.lineTo(104,26);g.lineTo(107,23);g.stroke();g.fillStyle='#000';g.beginPath();g.moveTo(102.4,28.5);g.lineTo(106.6,31.5);g.lineTo(102.4,34.6);g.fill();
  wifi(24,57,9,1.8);if(s=='home2'){g.strokeStyle='#000';g.lineWidth=2;g.beginPath();g.moveTo(15,46);g.lineTo(34,60);g.stroke();g.strokeStyle='#fff';g.lineWidth=1;g.beginPath();g.moveTo(14,46);g.lineTo(33,60);g.stroke();inv.push([12,45,24,16]);cards(46)}
  else{for(const q of [-1,1]){g.fillStyle=g.strokeStyle='#fff';g.lineWidth=1.4;g.strokeRect(64+(q<0?-8:2.5),47.5,5.5,9.5);if(q>0)g.fillRect(66.5,47.5,5.5,9.5)}box(63.5,45,1.2,15)}gear(103.5,51.5)}
 else if(s=='photo'||s=='shooting'||s=='processing')shoot(()=>{box(5,26,17,13);box(10,24,7,3);dot(13.5,32.5,5.4,'#000');dot(13.5,32.5,3.9);dot(13.5,32.5,2.9,'#000')},{photo:'Ready',shooting:'Shooting',processing:'Processing'}[s],{photo:44,shooting:54,processing:60}[s],'8K|3D|OF',41,'9999',17);
 else if(s=='video')shoot(()=>{box(4.5,27,11.5,12);g.fillStyle='#fff';g.beginPath();g.moveTo(15,33);g.lineTo(21.5,28);g.lineTo(21.5,38);g.fill()},'Ready',35,'4K|30F|3D',44,'01:59:59',31,1);
 else if(s=='wifiap'){status('192.168.43.1',71,0,'71');list([['WiFi:AP',42],['Ethernet:DHCP',77],['Frequency:50Hz',82]],0)}
 else if(s=='wificl'){status();list([['WiFi:Wi-Fi',52],['Ethernet:Direct',77],['Flat Color:Off',71]],0)}
 else if(s=='ethd'||s=='ethx'){status('192.168.9.244',77);t('',0,0);list([['WiFi:Wi-Fi',52],[s=='ethd'?'Ethernet:DHCP':'Ethernet:Direct',77],['Frequency:50Hz',82]],1)}
 else if(s=='raw'){status();list([['Ethernet:DHCP',76],['Frequency:50Hz',82],['RAW Photo:Off',78]],0)}
 else if(s=='gyro'){status('192.168.43.1',71,0,'15');list([['Gyro calibration',76,90],['Fan:Off',40],['Sample fan noise',86]],0)}
 else if(s=='last'){status();list([['Video segment:Off',90],['Stitching Box',66],['Storage',39,91]],2);g.strokeStyle='#fff';g.lineWidth=1;g.strokeRect(120.5,18.5,4,44);box(121,19,4,13)}
 else if(s=='gyro1'){status('192.168.43.1',71,0,'15');mid([['Keep camera',55],['still and level',58],['power to continue',80]])}
 else if(s=='gyro2'){status('192.168.43.1',71,0,'15');mid([['Gyroscope',48],['calibrating...',57]],30)}
 else if(s=='storage'){status();list([['SD:NONE',47],['USB:1024M/1999G',95,101]],1,()=>{t('Stor-',.5,32,23);t('age',1.5,47,18)},26)}
 else if(s=='fmt'){status();hr(16);t('SD',9,32,14);t('Format',1,46,34);box(37,18,1,44);inv.push([40,19,85,12]);t('EXFAT',42,25.5,33)}
 else if(s=='confirm'){status();hr(16);mid([['Confirm formatting?',98],['This will format',79],['and erase all files.',98]],25)}
 else if(s=='running'){status();hr(16);mid([['SD card',41],['formatting...',64]],31)}
 else if(s=='done'){status();hr(16);mid([['SD card',41],['formatted success',93]],31)}
 else if(s=='frag'){status();hr(16);mid([['Formatted completed with',125],['fragments left.Replace',114],['with other SD card.',98]],25)}
 else if(s=='fail'){status();hr(16);mid([['SD card drive',70],['format failed,',69],['write protect enabled?',114]],25)}
 else if(s=='test1')mid([['Need to test your',95],['SD card speed',77],['press power to continue',118]],24,16);
 else if(s=='test2')mid([['Testing...',51],['do not remove',75],['your SD card please',106]],24,16);
 else if(s=='test3')mid([['Storage device',75],['speed OK',50]],24,16)};
return {W,H,spots,draw(g,w,h,{screen='home',pick}={}){const c=buf(),b=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#030405';g.fillRect(0,0,w,h);if(!spots[screen])return;const u=w/W,v=h/H;if(FINE.includes(screen)){g.save();g.scale(u,v);paint(g,screen);g.restore()}else{paint(b,screen);const d=b.getImageData(0,0,W,H).data;g.fillStyle='#e9f1f6';for(let y=0;y<H;y++)for(let x=0;x<W;x++)if((d[(y*W+x)*4]>115)!=inv.some(q=>x>=q[0]&&x<q[0]+q[2]&&y>=q[1]&&y<Math.floor(q[1])+q[3]))g.fillRect(x*u,y*v,u*.94+.4,v*.94+.4);}
 const s=pick&&spots[screen].find(q=>q[0]==pick);if(s){g.strokeStyle='#e5484d';g.lineWidth=u*.7;g.strokeRect((s[1]+.5)*u,(s[2]+.3)*v,(s[3]-1)*u,(s[4]-.8)*v)}}}})();
