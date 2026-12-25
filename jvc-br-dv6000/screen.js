/* The pictures of the BR-DV6000: the monitor (status text, menus, messages) and the LCD on the front. Positions follow the figures of LLT0033-001C-H, printed pages 20 to 27, 54 and 69.
   The picture behind the text is our own drawing. s: state from sim.js */
function drawScreen(g,W,H,s){
 const w=640,h=480,P=22,F='"Barlow Semi Condensed",Barlow,Arial,sans-serif';g.setTransform(W/w,0,0,H/h,0,0);
 const T=(t,x,y,a='left',z=28,o=1)=>{g.font=`600 ${z}px ${F}`;g.textAlign=a;g.textBaseline='middle';if(o){g.lineWidth=5;g.lineJoin='round';g.strokeStyle='rgba(0,0,0,.7)';g.strokeText(t,x,y)}g.fillStyle='#fff';g.fillText(t,x,y)};
 const G=(t,x,y,p=P)=>[...String(t)].forEach((c,i)=>c!=' '&&T(c,x+(i+.5)*p,y,'center')),R=(t,y)=>G(t,612-t.length*17.5,y,17.5),L=(t,y)=>G(t,30,y,17.5),C=(t,y)=>G(t,320-t.length*8.75,y,17.5);
 g.fillStyle='#07090b';g.fillRect(0,0,w,h);if(s.off)return;
 if(s.pic=='std'){g.save();g.translate(-40,0);g.scale(480/450,480/450);scene(g,s.t||0);g.restore();if(s.srch){g.fillStyle='rgba(230,235,240,.55)';for(let i=0;i<3;i++)g.fillRect(0,(90+i*150+s.t*230)%480,w,7)}}
 if(s.menu){const m=s.menu;g.fillStyle=s.pic?'rgba(0,0,0,.62)':'rgba(0,0,0,0)';g.fillRect(0,0,w,h);const t='–––'+m.title+'–––';G(t,320-t.length*P/2,39);
  m.rows.forEach((r,i)=>{const y=85+i*33.5;if(r.cur){g.strokeStyle='#fff';g.lineWidth=2.6;g.beginPath();g.moveTo(12,y-9);g.lineTo(28,y);g.lineTo(12,y+9);g.closePath();g.stroke()}
   G(r.t,32,y,r.t.length*P>(m.vx||30)*P-4&&r.v!=null?(m.vx*P-6)/r.t.length:P);if(r.v!=null){const x=32+m.vx*P;if(r.dig)r.dig.forEach(([q,on],j)=>{const n=r.dig.slice(0,j).reduce((a,b)=>a+b[0].length,0);if(!(on&&s.bl))G(q,x+n*P,y)});else if(!(r.ed&&s.bl)){const k=Math.min(P,(632-x)/r.v.length);G(r.v,x,y,k)}}});return}
 const Y=[42,414,446];
 for(const [t,pos] of s.txt||[]){if(pos=='ul')L(t,Y[0]);if(pos=='ur')R(t,Y[0]);if(pos=='l1')L(t,Y[1]);if(pos=='l2')L(t,Y[2]);if(pos=='r1')R(t,Y[1]);if(pos=='r2')R(t,Y[2]);if(pos=='c')C(t,240)}
 if(s.a)C(s.a,170);if(s.b)C(s.b,204);
 function scene(g,t){const w=800,h=450,q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#7fb3c9');q.addColorStop(.62,'#dfe9e4');q.addColorStop(.63,'#6c8a6a');q.addColorStop(1,'#3f5a45');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#8a6f57';g.fillRect(500,170,170,140);g.fillStyle='#b5483c';g.beginPath();g.moveTo(480,175);g.lineTo(585,95);g.lineTo(690,175);g.fill();g.fillStyle='#e9e2c8';g.fillRect(530,205,36,40);g.fillRect(605,205,36,40);
  const cx=300+Math.sin(t*6.283)*70;g.fillStyle='#e6b48e';g.beginPath();g.arc(cx,190,48,0,7);g.fill();g.fillStyle='#2d4a78';g.beginPath();g.ellipse(cx,345,92,112,0,Math.PI,0);g.fill();g.fillRect(cx-92,343,184,110)}
}
/* the LCD. s.lcd: 0 enlarged text, 1 picture with enlarged text, 2 picture with text, 3 picture, 4 off. s.e: values of the enlarged text */
function drawLcd(g,W,H,s){
 const clr=()=>{g.setTransform(1,0,0,1,0,0);g.fillStyle='#0a0b10';g.fillRect(0,0,W,H)};if(s.off||s.lcd==4){clr();return}
 if(s.menu||s.lcd>1){drawScreen(g,W,H,s.lcd==3&&!s.menu?{...s,txt:[],a:'',b:''}:s);g.setTransform(1,0,0,1,0,0);return}
 if(s.lcd==1)drawScreen(g,W,H,{...s,txt:[],a:'',b:''});else clr();
 g.setTransform(W/640,0,0,H/480,0,0);const e=s.e,F='"Barlow Semi Condensed",Barlow,Arial,sans-serif',w='#f3f6f5';
 if(s.lcd==1){g.fillStyle='rgba(0,0,0,.38)';g.fillRect(0,0,640,480)}
 const T=(t,x,y,z=36,a='left',c=w)=>{g.font=`600 ${z}px ${F}`;g.textAlign=a;g.textBaseline='middle';g.fillStyle=c;g.fillText(t,x,y)};
 const box=(t,x,y,bw,z=24,c=w,h=30)=>{g.fillStyle=c;g.beginPath();g.roundRect?g.roundRect(x,y-h/2,bw,h,6):g.rect(x,y-h/2,bw,h);g.fill();T(t,x+bw/2,y+1,z,'center','#0a0b10')};
 g.fillStyle=w;g.fillRect(0,172,640,3);g.fillRect(0,296,640,3);
 T(e.ch[0],62,54,35,'center');T(e.ch[1],62,129,35,'center');box(e.khz,32,92,46);if(e.lock)box('L',86,92,24);
 for(const j of [0,1]){const y=j?129:54;for(let i=0;i<17;i++){g.fillStyle=i<e.lev[j]?w:'#3a3f44';g.fillRect(145+i*24.3,y-13,15,26)}box('OVER',558,y,64,21,e.lev[j]>17?'#ff4a44':'#3a3f44',26)}
 [['–∞',0],['40',2],['30',4],['20',8],['10',12],['0',16]].forEach(([t,i])=>T(t,152+i*24.3,92,22,'center'));T('dB',585,92,22,'center');
 T(e.fr,99,219,31,'right');T(e.md,99,253,31,'right');g.fillStyle=w;g.fillRect(105,207,34,58);T(e.cm[0],115,223,25,'center','#0a0b10');T(e.cm[1],129,249,25,'center','#0a0b10');
 e.d.forEach(([t,on],i)=>{const x=[193,317,448,563][i];if(on&&s.bl){const q=String(t),k=on===true?null:on-1;if(k!=null)[...q].forEach((c,n)=>n!=k&&T(c,x+(n?17:-17),235,84,'center'))}else T(t,x,235,84,'center');if(e.cm!='UB')T('HMSF'[i],[241,371,500,612][i],257,30)});if(e.neg)T('–',146,235,50);
 T(e.mode,16,338,35);const y=391;g.fillStyle=w;const tri=(x,d)=>{g.beginPath();g.moveTo(x,y-19);g.lineTo(x+d*34,y);g.lineTo(x,y+19);g.fill()},bars=x=>{g.fillRect(x,y-17,10,34);g.fillRect(x+17,y-17,10,34)};
 const q=e.sym;if(q=='play')tri(36,1);if(q=='stop')g.fillRect(34,y-17,34,34);if(q=='still')bars(36);if(q=='ff'){tri(26,1);tri(58,1)}if(q=='rew'){tri(60,-1);tri(92,-1)}if(q=='eject'){g.beginPath();g.moveTo(30,y+4);g.lineTo(51,y-19);g.lineTo(72,y+4);g.fill();g.fillRect(31,y+10,40,8)}
 if(/^rec/.test(q)){g.fillStyle='#ff4a44';g.beginPath();g.arc(50,y,17,0,7);g.fill();g.fillStyle=w;if(q=='recp')bars(80)}if(/^dub/.test(q)){g.beginPath();g.arc(50,y,17,0,7);g.fill();g.fillStyle='#0a0b10';g.fillRect(30,y-3,40,6);g.fillStyle=w;if(q=='dubp')bars(80)}
 if(e.tape){const c=e.tape=='save'?'#ffd93b':w;g.fillStyle=c;g.beginPath();g.rect(146,327,44,24);g.fill();g.fillStyle='#0a0b10';for(const x of [157,179]){g.beginPath();g.arc(x,339,6.5,0,7);g.fill()}T(e.rem,196,338,35);T('min',196+g.measureText(e.rem).width+3,341,26)}
 T(e.date,338,386,35,'right');T(e.time,338,430,35,'right');if(e.ampm)T(e.ampm,146,432,25);
 if(e.sig&&!(e.sigB&&s.bl))box(e.sig,374,386,e.sig.length>3?66:56,24);if(e.timer){g.strokeStyle=e.timer;g.lineWidth=4;g.beginPath();g.arc(604,428,14,0,7);g.moveTo(604,418);g.lineTo(604,429);g.lineTo(595,429);g.stroke()}
 g.setTransform(1,0,0,1,0,0)}
/* what the LCD on the model shows before the working copy runs: an example without a tape */
const LCD0={lcd:0,bl:false,e:{ch:['CH1','CH2'],khz:'48k',lock:1,lev:[0,0],fr:'DF',md:'REGN',cm:'TC',d:[['00',0],['00',0],['00',0],['00',0]],mode:'NOCAS',sym:'',date:'– –',time:'– –',sig:''}};
