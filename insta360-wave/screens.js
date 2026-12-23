/* Round touchscreen of the Insta360 Wave, redrawn from Insta360's own pictures (1000 x 1000, only the circle is the screen).
   Only screens that Insta360 shows: main screen, recording, more functions, the pages for Link 2, Wi-Fi and About.
   The five pickup patterns are diagrams from the manual, not pages of the device. */
const WVS=(()=>{
const w='#fff',D1='#1b1b1c',DIM='#8b8b8b',GR='#22cf72',FF='Barlow,"Helvetica Neue",Arial,sans-serif';let g;
const tx=(t,x,y,s,c=w,al='left',b=500,mw)=>{g.font=`${b} ${s}px ${FF}`;g.fillStyle=c;g.textAlign=al;g.textBaseline='alphabetic';g.fillText(t,x,y,mw)};
const rr=(x,y,ww,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+ww,y,x+ww,y+h,r);g.arcTo(x+ww,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+ww,y,r);g.closePath()};
const box=(x,y,ww,h,r,c)=>{rr(x,y,ww,h,r);g.fillStyle=c;g.fill()},dot=(x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill()},cir=(x,y,r,c,l,a=0,b=7)=>{g.beginPath();g.arc(x,y,r,a,b);g.strokeStyle=c;g.lineWidth=l;g.stroke()};
const ln=(p,c,l)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.strokeStyle=c;g.lineWidth=l;g.lineCap=g.lineJoin='round';g.stroke()};
const glow=(x,y,r,c,a=1)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=a;g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.globalAlpha=1};
/* icons: middle, size, color */
const mic=(x,y,s,c)=>{box(x-.17*s,y-.5*s,.34*s,.62*s,.17*s,c);g.lineCap='round';cir(x,y-.05*s,.34*s,c,.1*s,.1,Math.PI-.1);ln([[x,y+.3*s],[x,y+.48*s]],c,.1*s)};
const spk=(x,y,s,c)=>{g.beginPath();[[-.45,-.17],[-.22,-.17],[.05,-.42],[.05,.42],[-.22,.17],[-.45,.17]].forEach((p,i)=>g[i?'lineTo':'moveTo'](x+p[0]*s,y+p[1]*s));g.fillStyle=c;g.fill();g.lineCap='round';cir(x+.05*s,y,.19*s,c,.08*s,-.9,.9);cir(x+.05*s,y,.38*s,c,.08*s,-.95,.95)};
const wifi=(x,y,s,c)=>{g.lineCap='butt';for(const r of [.4,.68,.96])cir(x,y+.42*s,r*s*.88,c,.15*s,-2.32,-.82);dot(x,y+.36*s,.11*s,c)};
const wifiS=(x,y,s,c)=>{g.beginPath();g.moveTo(x-.5*s,y-.1*s);g.quadraticCurveTo(x,y-.55*s,x+.5*s,y-.1*s);g.lineTo(x,y+.4*s);g.closePath();g.strokeStyle=c;g.lineWidth=.09*s;g.lineJoin='round';g.stroke();g.save();g.clip();g.fillStyle=c;g.fillRect(x-.5*s,y-.02*s,s,s);g.restore()};
const batt=(x,y,s,c)=>{box(x-.16*s,y-.5*s,.32*s,.14*s,.03*s,c);box(x-.27*s,y-.38*s,.54*s,.84*s,.08*s,c);box(x-.18*s,y-.28*s,.36*s,.2*s,.02*s,'#000')};
const usb=(x,y,s,c)=>{ln([[x,y+.4*s],[x,y-.4*s]],c,.09*s);g.beginPath();g.moveTo(x,y-.56*s);g.lineTo(x+.14*s,y-.32*s);g.lineTo(x-.14*s,y-.32*s);g.fillStyle=c;g.fill();ln([[x,y+.2*s],[x-.27*s,y],[x-.27*s,y-.12*s]],c,.08*s);ln([[x,y+.3*s],[x+.27*s,y+.06*s],[x+.27*s,y-.1*s]],c,.08*s);dot(x-.27*s,y-.14*s,.08*s,c);box(x+.19*s,y-.22*s,.16*s,.16*s,0,c);dot(x,y+.42*s,.11*s,c)};
const mode=(x,y,s,c)=>{g.lineCap='round';for(let i=0;i<4;i++)cir(x,y,.46*s,c,.07*s,i*Math.PI/2+.22,(i+1)*Math.PI/2-.22);mic(x,y,.5*s,c)};
const modeS=(x,y,s,c)=>{g.lineCap='butt';for(let i=0;i<4;i++)cir(x,y,.44*s,c,.08*s,i*Math.PI/2+.25,(i+1)*Math.PI/2-.25);box(x-.09*s,y-.22*s,.18*s,.44*s,.05*s,c)};
const gear=(x,y,s,c)=>{ln([0,1,2,3,4,5,6].map(i=>[x+.5*s*Math.sin(i*Math.PI/3),y-.5*s*Math.cos(i*Math.PI/3)]),c,.08*s);cir(x,y,.17*s,c,.08*s)};
const folder=(x,y,s,c)=>ln([[-.5,.34],[-.5,-.38],[-.16,-.38],[-.04,-.24],[.5,-.24],[.5,.34],[-.5,.34]].map(p=>[x+p[0]*s,y+p[1]*s]),c,.08*s);
const link=(x,y,s,c)=>{rr(x-.5*s,y-.42*s,.78*s,.42*s,.08*s);g.strokeStyle=c;g.lineWidth=.07*s;g.stroke();cir(x-.3*s,y-.21*s,.08*s,c,.06*s);ln([[x+.4*s,y-.42*s],[x+.4*s,y-.05*s],[x+.12*s,y+.16*s],[x-.28*s,y+.16*s]],c,.07*s);rr(x-.34*s,y+.2*s,.52*s,.22*s,.06*s);g.stroke()};
const chev=(x,y,s,c,d,l)=>{const v={u:[[-1,.5],[0,-.5],[1,.5]],d:[[-1,-.5],[0,.5],[1,-.5]],l:[[.5,-1],[-.5,0],[.5,1]],r:[[-.5,-1],[.5,0],[-.5,1]]}[d];ln(v.map(p=>[x+p[0]*s,y+p[1]*s]),c,l)};
const top=()=>{rr(267,-120,451,299,95);g.fillStyle='#111112';g.fill()},foot=d=>{g.beginPath();g.ellipse(500,1005,133,104,0,Math.PI,0);g.fillStyle=D1;g.fill();chev(500,946,24,'#d6d6d6',d,7)},back=()=>chev(56,466,22,'#5b5b5b','l',8);
const scroll=(a,b)=>{g.lineCap='round';cir(500,500,473,'#1d1d1e',11,a,a+.36);cir(500,500,473,w,12,a,b)};
const rule=()=>{g.setLineDash([3,6]);ln([[60,238],[940,238]],'#4b4b4b',2);g.setLineDash([])};
const round=(x,y,ic,s,t,ty,icY,two)=>{dot(x,y,143,'#151516');ic(x,icY,s,w);tx(t,x,ty,47,w,'center',400);if(two)tx(two,x,ty+58,47,w,'center',400)};
const P={
 main(){glow(330,640,330,'#0b5a72',.9);glow(560,560,360,'#0b6a4d',.95);g.save();g.filter='blur(14px)';g.beginPath();g.ellipse(500,650,345,318,0,Math.PI*1.03,Math.PI*1.97);g.strokeStyle='#18b56c';g.lineWidth=26;g.stroke();g.filter='none';g.restore();g.beginPath();g.ellipse(500,650,350,320,0,Math.PI*1.06,Math.PI*1.94);g.strokeStyle='#1fae6b';g.lineWidth=5;g.stroke();
  top();tx('JUN 11 MON',75,293,42,DIM,'left',400,226);wifiS(689,280,48,DIM);batt(759,278,46,DIM);usb(832,278,46,DIM);modeS(901,278,46,DIM);
  tx('10:09',494,565,196,w,'center',300,463);for(const [x,f] of [[145,spk],[855,mic]]){dot(x,640,94,'rgba(16,44,48,.78)');cir(x,640,94,'#2b4a48',2);f(x,640,78,w)}
  const q=g.createLinearGradient(275,640,725,829);q.addColorStop(0,'#0c8a72');q.addColorStop(1,'#168a44');box(275,640,450,189,94,q);rr(275,640,450,189,94);g.strokeStyle='#2fc873';g.lineWidth=3;g.stroke();tx('Record',500,755,58,w,'center',400);foot('u')},
 rec(){glow(500,1010,560,'#0c7f8c',.9);top();tx('21:00',172,212,44,DIM,'left',400);wifiS(706,200,48,DIM);batt(778,198,46,DIM);usb(850,198,46,GR);tx('I\u2019m currently revising the',500,322,66,w,'center',400,760);box(366,380,268,112,24,'#d3202a');tx('02:06',500,460,76,w,'center',400);for(const [x,f] of [[140,spk],[860,mic]]){dot(x,560,96,'#263638');f(x,560,80,w)}dot(352,760,126,'#2a3a3d');dot(648,760,126,'#2a3a3d');box(312,720,80,80,8,'#ee3b43');box(616,716,20,88,5,w);box(660,716,20,88,5,w)},
 more(){top();rule();round(171,554,folder,82,'Files',622,521);round(829,554,gear,80,'Settings',622,521);round(500,705,mode,92,'Audio Mode',772,671);foot('d')},
 more2(){top();rule();round(171,442,link,84,'Link 2',515,409);round(829,442,gear,80,'Settings',515,409);round(325,734,folder,82,'Files',803,697);round(679,734,mode,92,'Audio',774,668,'Mode');foot('d')},
 cam(){top();tx('Camera Control',500,318,58,w,'center',500);back();box(142,376,712,379,42,D1);ln([[142,566],[854,566]],'#333',3);cir(237,471,28,GR,6);dot(237,471,19,GR);tx('Auto',303,460,50,w);tx('Speaker Focus',303,522,48,DIM,'left',400);cir(237,661,28,DIM,5);tx('Manual',303,650,50,w);tx('Manual adjust',303,712,48,DIM,'left',400);chev(766,661,16,w,'r',7);scroll(-.06,.24)},
 focus(){top();tx('Speaker Focus',500,332,58,w,'center',500);back();tx('Automatically follow the speaker first',500,471,48,DIM,'center',400,803);tx('based on the source of the sound.',500,533,48,DIM,'center',400,720);
  for(const x of [370,635]){dot(x,758,x<400?46:50,w);g.beginPath();g.moveTo(x-80,868);g.quadraticCurveTo(x-78,828,x-24,816);g.lineTo(x-20,780);g.lineTo(x+20,780);g.lineTo(x+24,816);g.quadraticCurveTo(x+78,828,x+80,868);g.closePath();g.fill()}box(585,740,100,78,18,w);g.lineCap='round';for(const r of [22,46,70])cir(430,790,r,w,9,-.7,.7)},
 manual(){top();tx('Manual Adjust',485,328,58,w,'center',500);back();g.lineCap='round';cir(850,310,27,w,7,-2.5,2.6);chev(823,286,8,w,'d',7);for(const [x,y,d] of [[390,507,'u'],[230,668,'l'],[551,668,'r'],[390,828,'d']]){dot(x,y,80,w);const v={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]}[d];g.beginPath();g.moveTo(x+v[0]*20,y+v[1]*20);g.lineTo(x-v[0]*14+v[1]*32,y-v[1]*14+v[0]*32);g.lineTo(x-v[0]*14-v[1]*32,y-v[1]*14-v[0]*32);g.fillStyle='#000';g.fill()}
  box(690,493,160,339,80,D1);for(const [y,p] of [[566,1],[755,0]]){cir(768,y-2,29,w,6);ln([[789,y+19],[803,y+33]],w,6);ln([[755,y-2],[781,y-2]],w,6);if(p)ln([[768,y-15],[768,y+11]],w,6)}},
 wifi(){top();tx('Wi-Fi Connection',500,322,64,w,'center',600);back();box(144,425,712,189,44,D1);tx('Wi-Fi',203,537,50,w,'left',400);box(666,481,141,78,39,GR);dot(767,520,33,w);box(144,634,712,191,44,D1);tx('insta360',203,712,48,w,'left',400);tx('Connected',203,781,48,GR,'left',400);box(618,694,36,30,5,w);g.lineCap='butt';cir(636,692,12,w,5,Math.PI,0);wifi(706,697,54,w);cir(777,697,24,w,4);for(const x of [-11,0,11])dot(777+x,697,4.5,w);tx('Available network',170,919,48,DIM,'left',400);scroll(-.31,-.03)},
 about(){top();tx('About',500,320,58,w,'center',500);back();tx('Device Model',214,461,52,w);tx('CINSABCA',214,548,50,DIM,'left',400);tx('Serial Number',214,691,52,w);tx('XXXXXXXXXXXXX',214,778,50,DIM,'left',400);tx('Firmware Version',214,920,52,w);scroll(-.31,-.03)}};
/* pickup patterns, as drawn in the manual: seen from above, front at the bottom */
const pat=k=>{const st=k=='stereo';if(st){const q=g.createLinearGradient(0,0,1000,0);q.addColorStop(0,'#15a868');q.addColorStop(.35,'#12834f');q.addColorStop(.5,'#4b8f84');q.addColorStop(.65,'#0a5e80');q.addColorStop(1,'#1f8fa5');g.fillStyle=q;g.fillRect(0,0,1000,1000)}
 const F='rgba(40,110,80,.62)',E='#3f9a74';g.fillStyle=F;g.strokeStyle=E;g.lineWidth=5;g.beginPath();
 if(k=='omni')g.arc(500,500,496,0,7);
 if(k=='cardioid'){g.moveTo(500,450);g.bezierCurveTo(420,330,230,300,130,420);g.bezierCurveTo(-20,610,130,990,500,993);g.bezierCurveTo(870,990,1020,610,870,420);g.bezierCurveTo(770,300,580,330,500,450)}
 if(k=='super'){g.moveTo(500,500);g.bezierCurveTo(440,440,300,440,235,540);g.bezierCurveTo(130,700,300,985,500,987);g.bezierCurveTo(700,985,870,700,765,540);g.bezierCurveTo(700,440,560,440,500,500)}
 if(k=='eight'){for(const [a,s] of [[495,-1],[505,1]]){g.moveTo(500,a);g.bezierCurveTo(330,a,167,a+s*30,167,a+s*215);g.bezierCurveTo(167,a+s*390,330,a+s*485,500,a+s*485);g.bezierCurveTo(670,a+s*485,833,a+s*390,833,a+s*215);g.bezierCurveTo(833,a+s*30,670,a,500,a)}}
 if(!st){g.fill();g.stroke()}
 const L='rgba(255,255,255,.2)';if(st)for(const q of [-1,1])for(const r of [90,150,215,290,380]){g.beginPath();g.ellipse(500+q*r*1.02,500,r,r*1.05,0,0,7);g.strokeStyle=L;g.lineWidth=2.5;g.stroke()}else{for(const r of [220,313,407])cir(500,500,r,L,2.5);ln([[0,500],[1000,500]],L,2.5);ln([[500,0],[500,1000]],L,2.5)}
 box(467,353,66,184,22,w);box(494,392,12,120,6,st?'#12834f':'#1b3a2e');box(488,530,24,30,0,w);g.beginPath();g.moveTo(476,560);g.lineTo(524,560);g.lineTo(543,602);g.lineTo(520,618);g.lineTo(480,618);g.lineTo(457,602);g.fillStyle=w;g.fill();g.beginPath();g.ellipse(500,578,24,11,0,0,7);g.fillStyle='#1b3a2e';g.fill();
 g.lineCap='round';for(const [y,r] of [[728,112],[790,72],[842,32]])cir(500,y+r*.9,r*1.2,'rgba(255,255,255,.75)',8,-2.2,-.94);dot(500,903,15,w)};
const PAT=['omni','cardioid','super','eight','stereo'];
/* tap areas: id, x, y, width, height */
const spots={main:[['status',70,240,860,78],['time',255,410,480,170],['spk',50,545,190,190],['mic',760,545,190,190],['rec',275,640,450,189],['more',370,890,260,105]],
 rec:[['clock',160,160,140,70],['usb',670,155,220,85],['text',110,255,780,95],['dur',366,376,268,120],['spk',44,464,192,192],['mic',764,464,192,192],['stop',226,634,252,252],['pause',522,634,252,252]],
 more:[['files',28,411,286,286],['set',686,411,286,286],['mode',357,562,286,286],['back',370,890,260,105]],more2:[['link',28,299,286,286],['set',686,299,286,286],['files',182,591,286,286],['mode',536,591,286,286],['back',370,890,260,105]],
 cam:[['auto',142,376,712,188],['man',142,568,712,187],['back',20,410,90,112]],focus:[['what',90,420,820,130],['back',10,410,78,112]],
 manual:[['reset',795,255,110,110],['up',310,427,160,160],['left',150,588,160,160],['right',471,588,160,160],['down',310,748,160,160],['in',690,493,160,150],['out',690,680,160,150],['back',10,410,90,112]],
 wifi:[['on',144,425,712,189],['net',144,634,712,191],['avail',165,868,400,72],['back',10,410,90,112]],about:[['model',205,400,590,160],['sn',205,632,590,160],['fw',205,865,590,72],['back',10,410,90,112]]};
const draw=(c,cw,ch,s)=>{g=c;s=s||{};g.save();g.setTransform(cw/1000,0,0,ch/1000,0,0);g.clearRect(0,0,1000,1000);g.beginPath();g.arc(500,500,500,0,7);g.clip();g.fillStyle='#000';g.fillRect(0,0,1000,1000);PAT.includes(s.pat)?pat(s.pat):(P[s.screen]||P.main)();g.restore()};
return {spots,draw,PAT}})();
