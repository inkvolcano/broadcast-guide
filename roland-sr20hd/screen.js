/* SR-20HD: the display and the lights of the buttons. Used by the 3D model and the practice panel. Everything in S is plain data.
   Basic screen and the area with four settings: Reference Manual pages 8, 24, 28, 39 to 43 and 46. Menu and questions: the pictures on pages 7 to 51. Button colours: pages 4, 5, 8, 12, 47, 57 and 67, and Roland's product photo. */
{
const C={off:'#c9cccd',dark:'#a9adae',Red:'#ff3b2f',Green:'#1fd65f',Blue:'#2f7bff',Cyan:'#1fc8ff',Magenta:'#ff63e6',Yellow:'#ffd52b',white:'#ffffff',led:'#8f9496'};
/* P = what is on air: 'i1' to 'i4' (the four INPUT buttons) or a scene 'A' to 'E'. Q = what it changes to, t = progress. V = preview when PGM Direct is off.
   s1 = what STILL 1 holds, s2 = what STILL 2 holds. sc = the scenes as plain data. run: 0, 'STAND BY' or 'ON AIR' */
const start=()=>({pw:1,P:'i1',Q:'',t:0,tt:'mix',V:'i1',pd:1,pv:'i1',s1:null,s2:null,key:0,ks:'i3',fd:0,fc:'#000',as:0,al:0,sc:{},run:0,el:0,rec:{},sav:0,show:'',pa:null,mn:null,dlg:null,fl:[0,0,0,0,0,0],mu:[0,0,0,0,0,0],am:0,ap:{},vp:0,sf:{},af:{},sd:1,te:0,vb:'6,000kbps',vq:.3,sr:0,lk:0,kn:[0,0,0,0]});
const HUE={i1:8,i2:205};
const MF='"Noto Sans Mono","DejaVu Sans Mono",Menlo,Consolas,monospace';
const nm={i1:'HDMI IN 1',i2:'HDMI IN 2',i3:'STILL 1',i4:'STILL 2'};
/* a plain tile with the name of the source stands in for every picture */
function tile(g,x,y,w,h,S,k){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const c=k=='i3'?S.s1:k=='i4'?S.s2:{h:HUE[k],n:nm[k]};if(!c){g.fillStyle='#000';g.fillRect(x,y,w,h);g.restore();return}
 g.fillStyle=`hsl(${c.h} 34% 36%)`;g.fillRect(x,y,w,h);g.fillStyle=`hsl(${c.h} 34% 46%)`;g.beginPath();g.moveTo(x,y+h);g.lineTo(x+w*.38,y+h*.36);g.lineTo(x+w*.62,y+h*.7);g.lineTo(x+w*.78,y+h*.5);g.lineTo(x+w,y+h);g.fill();
 g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';let f=h*.13;g.font=`600 ${f}px Barlow,Arial,sans-serif`;const m=g.measureText(c.n).width;if(m>w*.92){f*=w*.92/m;g.font=`600 ${f}px Barlow,Arial,sans-serif`}g.fillText(c.n,x+w/2,y+h*.26);g.restore()}
/* a scene as a list of windows: {k, x, y, w, h} = window in parts of the screen; f = the whole picture that is seen through it */
function wins(S,id){if(id[0]=='i')return [{k:id,w:[0,0,1,1],f:[0,0,1,1]}];const q=S.sc[id];if(!q)return [];if(q.ty=='PinP')return [{k:q.bg,w:[0,0,1,1],f:[0,0,1,1]},box(q.a)];
 if(q.ty=='PbyP')return q.lo=='B/A'?[box(q.a),box(q.b)]:[box(q.b),box(q.a)];
 const c=q.c/100,v=q.pt[0]=='V',st=/Stretch/.test(q.pt),W1=v?[0,0,c,1]:[0,0,1,c],W2=v?[c,0,1-c,1]:[0,c,1,1-c],full=(W,d)=>st?W:v?[W[0]+W[2]/2-.5+d/100,0,1,1]:[0,W[1]+W[3]/2-.5+d/100,1,1];return [{k:q.ka,w:W1,f:full(W1,q.da)},{k:q.kb,w:W2,f:full(W2,q.db)}]}
/* a still in STILL 2 is never made smaller (page 14). Positions are counted from the centre in % of the screen: that is the only reading that puts the factory PbyP windows side by side */
function box(b){const s=b.s/100,ar={'1:1':9/16,'4:3':3/4,'3:2':27/32,'16:9':1}[b.ar],cx=.5+b.h/100,cy=.5+b.v/100,w=s*ar*(1-b.ch/100),h=s*(1-b.cv/100),fs=b.k=='i4'?Math.max(1,s*b.z/100):s*b.z/100;return {k:b.k,w:[cx-w/2,cy-h/2,w,h],f:[cx-fs/2+fs*b.vh/100,cy-fs/2+fs*b.vv/100,fs,fs]}}
function wdraw(g,x,y,w,h,S,L,al=1){for(const q of L){if(q.w[2]<=0||q.w[3]<=0)continue;g.save();g.globalAlpha=al*(q.al??1);g.beginPath();g.rect(x+q.w[0]*w,y+q.w[1]*h,q.w[2]*w,q.w[3]*h);g.clip();g.fillStyle='#000';g.fillRect(x+q.w[0]*w,y+q.w[1]*h,q.w[2]*w,q.w[3]*h);tile(g,x+q.f[0]*w,y+q.f[1]*h,q.f[2]*w,q.f[3]*h,S,q.k);g.restore()}}
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function pgm(g,x,y,w,h,S){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='#000';g.fillRect(x,y,w,h);const A=wins(S,S.P),t=S.t;
 if(!S.Q)wdraw(g,x,y,w,h,S,A);else{const B=wins(S,S.Q);if(S.tt=='black'){wdraw(g,x,y,w,h,S,t<.5?A:B,t<.5?1-2*t:2*t-1)}
  else if(S.tt=='motion'){const used=new Set,L=[];for(const a of A){const b=B.find(q=>q.k==a.k&&!used.has(q));if(b){used.add(b);L.push({k:a.k,w:mix(a.w,b.w,t),f:mix(a.f,b.f,t)})}else L.push({...a,al:1-t})}for(const b of B)if(!used.has(b))L.push({...b,al:t});L.sort((p,q)=>q.w[2]*q.w[3]-p.w[2]*p.w[3]);wdraw(g,x,y,w,h,S,L)}
  else{wdraw(g,x,y,w,h,S,A);wdraw(g,x,y,w,h,S,B,t)}}
 if(S.key){g.font=`700 ${h*.075}px Barlow,Arial`;g.textAlign='center';g.textBaseline='middle';const s='KEY: '+nm[S.ks],m=g.measureText(s).width+h*.08,Y=y+h*.86;g.fillStyle='#fff';g.fillRect(x+w/2-m/2,Y-h*.06,m,h*.12);g.fillStyle='#111';g.fillText(s,x+w/2,Y+h*.005)}
 if(S.fd){g.globalAlpha=S.fd;g.fillStyle=S.fc;g.fillRect(x,y,w,h)}g.restore()}

/* text on a fixed grid, as on the unit */
const put=(g,s,x,y,sz,f,a='left',cw=sz*.6)=>{g.fillStyle=f;g.textBaseline='middle';g.textAlign='center';g.font=`400 ${sz}px ${MF}`;const c=[...String(s)];if(a=='right')x-=c.length*cw;if(a=='center')x-=c.length*cw/2;c.forEach((q,i)=>{if(q==' ')return;const m=g.measureText(q).width;g.save();g.translate(x+(i+.5)*cw,y);if(m>cw*1.02)g.scale(cw/m,1);g.fillText(q,0,0);g.restore()})};
const X=[0,264.5,529,794],CW=264.5,BAR={red:['#ff5340','#7a1f19'],blue:['#2a8cf0','#0d3f74'],yellow:['#ffff1e','#73730f'],green:['#3cc43c','#207a26']},BL='#6f8dbb';
const bar=(g,x,y,w,q,c,o={})=>{const [a,b]=BAR[c];g.strokeStyle=BL;g.lineWidth=2.5;g.strokeRect(x,y,w,18);g.fillStyle='#1b1b1b';g.fillRect(x+w*.12,y-3,w*.76,5);g.fillRect(x+w*.12,y+16,w*.76,5);g.fillStyle=BL;g.fillRect(x+6,y+1,w-12,1.6);g.fillRect(x+6,y+15.4,w-12,1.6);
 const x0=x+5,W=w-10;g.fillStyle=b;g.fillRect(x0,y+4,W,10);g.fillStyle=a;if(o.q2!=null)g.fillRect(x0+W*q,y+4,W*(o.q2-q),10);else g.fillRect(x0,y+4,W*q,10);if(o.z!=null){g.fillStyle=BL;g.fillRect(x0+W*o.z-1.2,y+4,2.4,10)}
 if(!o.nm){g.fillStyle=a;const m=x0+W*q;g.beginPath();g.moveTo(m-6,y-9);g.lineTo(m+6,y-9);g.lineTo(m,y-1);g.fill()}};
const big=(g,v,u,x,y)=>{const uw=u?u.length*13:0;if(u)put(g,u,x,y+4,21,'#d9fbf6','right',13);put(g,v,x-uw-1,y,33,'#d9fbf6','right',19.6)};
const BTN={blue:['#2f4f6e','#6f8fae','#2e90ea','#0d1116'],red:['#54404a','#77788a','#e03328','#ffffff'],green:['#3f5c4f','#6f9b91','#22b062','#08130c'],rec:['#5a454e','#8b8089','#e03328','#ffffff']};
const btn=(g,x,y,w,h,s,c,on,col)=>{const [a,b,A,B]=BTN[c];g.fillStyle=on?A:a;g.fillRect(x,y,w,h);put(g,s,x+w/2,y+h/2+1,30,col||(on?B:b),'center',Math.min(18,(w-6)/s.length))};
function cell(g,i,c){const x=X[i];if(!c)return;if(c.l)put(g,c.l,x+15,498,24,'#d5f7f1','left',14.4);
 if(c.k=='bar'){bar(g,x+37,529,188,c.q,c.c,{z:c.z,q2:c.q2});big(g,c.v,c.u,x+211,568)}
 else if(c.k=='dial'){const X0=x+68,Y0=554,[a,b]=BAR[c.c],A0=-Math.PI/2,A=A0+(c.q-.5)*4.7;g.lineWidth=6;g.strokeStyle=b;g.beginPath();g.arc(X0,Y0,30,0,7);g.stroke();if(Math.abs(A-A0)>.01){g.strokeStyle=a;g.beginPath();g.arc(X0,Y0,30,Math.min(A,A0),Math.max(A,A0));g.stroke()}g.strokeStyle=BL;g.lineWidth=3;g.beginPath();g.arc(X0,Y0,23,0,7);g.stroke();g.save();g.translate(X0,Y0);g.rotate(A+Math.PI/2);g.fillStyle='#fff';g.beginPath();g.moveTo(0,-19);g.lineTo(6,-6);g.lineTo(-6,-6);g.fill();g.restore();put(g,'dB',x+206,538,22,'#d9fbf6','right',13);put(g,c.v,x+206,567,33,'#d9fbf6','right',19.6)}
 else if(c.k=='btn')btn(g,x+22,527,220,55,c.t,c.c,c.on,c.col);
 else if(c.k=='txt')put(g,c.v,x+132,555,28,'#d9fbf6','center',Math.min(17,250/c.v.length));
 else if(c.k=='s')rectog(g,x+20,533,54,42,'S',c.on);
 else if(c.k=='svc')c.r.forEach((s,j)=>put(g,s,x+6,503+j*35,21,'#f1f1f1','left',12.6));
 else if(c.k=='stop'){g.fillStyle=c.dim?'#7b4a4c':'#dc5a53';g.beginPath();for(let j=0;j<8;j++){const a=(j+.5)*Math.PI/4;g.lineTo(x+132+53*Math.cos(a),540+53*Math.sin(a))}g.fill();put(g,'STOP',x+132,541,32,'#fff','center',18.4)}
 else if(c.k=='air')btn(g,x+22,509,220,66,c.t,c.c,c.on,c.on?'#fff':'#0a0c0b')}
/* A, V, S1, S2: white frame while stopped, red broken frame while running */
function rectog(g,x,y,w,h,s,on){g.save();g.strokeStyle=on?'#ff8078':'#d2d2d2';g.lineWidth=5;g.beginPath();g.roundRect(x+2.5,y+2.5,w-5,h-5,8);g.stroke();if(on){g.fillStyle='#1b1b1b';for(const q of [.33,.62]){g.fillRect(x+w*q-3,y-1,6,8);g.fillRect(x+w*q-3,y+h-7,6,8)}for(const q of [.36,.62]){g.fillRect(x-1,y+h*q-2,8,4);g.fillRect(x+w-7,y+h*q-2,8,4)}}put(g,s,x+w/2,y+h/2+1,s.length>1?32:34,on?'#ff8078':'#d2d2d2','center',s.length>1?18:20);g.restore()}
const G='#1c1c1c',LN='#55585a';
function base(g,S){g.fillStyle=G;g.fillRect(0,298,1059,298);g.fillStyle=LN;for(const y of [298,331,447,480,514])g.fillRect(0,y,1059,1.4);for(const x of X.slice(1))g.fillRect(x-.7,298,1.4,298);
 ['SD Card','Bitrate','Elapsed Time','Network'].forEach((t,i)=>put(g,t,X[i]+2,316,25,'#f4f4f4','left',14.6));const s=(t,x,y)=>put(g,t,x,y,20,'#f4f4f4','left',12);
 if(S.sd){s('Target:SDXC 64GB',5,358);s('Remain:23.21GB',5,386);bar(g,37,414,188,.63,'blue',{nm:1})}
 s('Target:',270,358);put(g,S.vb,506,358,20,'#f4f4f4','right',12);s('Encoding:',270,386);put(g,'---',455,386,20,'#f4f4f4','right',12);bar(g,302,414,188,0,'red',{nm:1});{const m=307+178*S.vq;g.fillStyle='#ff5340';g.beginPath();g.moveTo(m-6,405);g.lineTo(m+6,405);g.lineTo(m,413);g.fill()}
 const t=S.run?[3600,60,1].map((k,i)=>String(Math.floor(S.el/k)%(i?60:100)).padStart(2,'0')).join(':'):'--:--:--';put(g,t,661,364,43,'#fff','center',26.2);
 const ic=S.rec.srt?['A','V','S']:['A','V','S1','S2'];ic.forEach((q,i)=>rectog(g,536+i*64.6,403,56,40,q,!!(S.run&&S.rec[q])));
 g.fillStyle='#fff';g.fillRect(806,349,38,32);g.fillStyle=G;g.beginPath();for(const [a,b] of [[811,376],[811,361],[817,361],[817,355],[833,355],[833,361],[839,361],[839,376]])g.lineTo(a,b);g.fill();s('LAN:---',850,366);g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.roundRect(817,400,15,29,4);g.stroke();s('Tethering:'+(S.te?'Up':'---'),850,416);
 const p=S.pa;if(p){put(g,p.t,2,465,25,'#f4f4f4','left',14.6);if(p.pg)put(g,`(${p.pg})`,260,465,25,'#f4f4f4','right',14.6)}
 g.fillStyle='#0d120d';g.fillRect(806,454,232,9);g.fillRect(806,466,232,9);if(p?.c)p.c.forEach((c,i)=>cell(g,i,c));if(p?.none){g.fillStyle=G;g.fillRect(1,482,1057,113);put(g,'The manual does not picture this screen.',529,527,24,'#bfc4c5','center',14.4);put(g,'See the list beside it.',529,560,24,'#bfc4c5','center',14.4)}}
/* the menu window: 63 characters wide, a title and seven lines. Light on black, the chosen line or value inverted. M = {title, page, top, rows:[{t, v, cur, ed, wd}], none, web, foot} */
const MX=25,MY=311,MW=1011,RH=33,FG='#cfcfcc';
function menu(g,M){g.fillStyle='#000';g.fillRect(MX,MY,MW,RH*8);g.strokeStyle='#e4e4e4';g.lineWidth=2;g.strokeRect(MX,MY,MW,RH*8);const cw=15.87,T=(s,x,y,f,a)=>put(g,s,x,y+1,25.5,f,a,cw),R=MX+MW-5;
 T(M.title,MX+6,MY+RH/2,FG);if(M.page)T(`${M.top?M.top+' ':''}(${M.page})`,R,MY+RH/2,FG,'right');g.fillStyle='#e4e4e4';g.fillRect(MX,MY+RH-1,MW,1.6);
 M.rows.forEach((r,i)=>{const y=MY+RH*(i+1),v=r.v??'';if(r.cur&&!r.ed){g.fillStyle=FG;g.fillRect(MX+3,y+1,MW-6,RH-2)}if(r.cur&&r.ed){const n=Math.max(r.wd||0,[...v].length)+.3;g.fillStyle=FG;g.fillRect(R-n*cw,y+1,n*cw+2,RH-2)}const f=r.cur&&!r.ed?'#4a4a4a':FG;T(r.t,MX+22,y+RH/2,f);if(r.s){put(g,r.s,R-14,y+RH/2+2,20,f,'right',12.4)}else T(v,R,y+RH/2,r.cur?'#4a4a4a':FG,'right')});
 if(M.foot){const y=MY+RH*7;g.fillStyle=G;if(M.foot.cur){g.fillStyle=FG;g.fillRect(R-5.4*cw,y+2,4.9*cw,RH-4)}T('Cancel',R-8.6*cw,y+RH/2,FG,'right');T('Save',R-cw,y+RH/2,M.foot.cur?'#4a4a4a':FG,'right')}
 if(M.none){put(g,'The manual does not picture this page.',529,MY+126,25,'#a9aeb0','center',15);put(g,'See the list beside it.',529,MY+162,25,'#a9aeb0','center',15)}}
/* a question: D = {r: lines, o: choices, i: chosen, right: 1 when the last choice stands at the right, web: 1} */
function dlg(g,D){if(D.web){g.fillStyle='#000';g.fillRect(MX+8,MY+4,MW-16,RH*8-8);g.strokeStyle='#cfcfcf';g.lineWidth=2;g.strokeRect(MX+16,MY+12,MW-32,RH*8-24);put(g,'Please access the following URL.',529,MY+36,24,FG,'center',14.5);put(g,'https://',MX+116,MY+136,36,FG,'left',23);g.strokeStyle='#777';g.setLineDash([6,6]);g.strokeRect(MX+306,MY+114,430,44);g.strokeRect(MX+834,MY+64,144,144);g.setLineDash([]);put(g,'address',MX+521,MY+136,22,'#8d9294','center',13);put(g,'QR code',MX+906,MY+136,22,'#8d9294','center',13);g.fillStyle=FG;g.fillRect(473,MY+230,112,26);put(g,'Cancel',529,MY+244,24,'#4a4a4a','center',14.6);return}
 const H=D.r.length>1?182:122,W=911,x=529-W/2,y=443-H/2;g.fillStyle='#000';g.fillRect(x,y,W,H);g.strokeStyle='#e4e4e4';g.lineWidth=2;g.strokeRect(x,y,W,H);const cw=18.6,T=(s,X,Y,f,a)=>put(g,s,X,Y,30,f,a,cw);D.r.forEach((t,i)=>T(t,529,y+30+i*38,FG,'center'));const Y=y+H-24,sel=(s,X)=>{g.fillStyle=FG;g.fillRect(X-4,Y-18,s.length*cw+8,36)};
 const o=D.o,main=D.right?o.slice(0,-1):o,w=main.join(' ').length*cw;let X=529-w/2;main.forEach((s,i)=>{if(D.i==i)sel(s,X);T(s,X,Y,D.i==i?'#4a4a4a':FG);X+=(s.length+1)*cw});if(D.right){const s=o.at(-1),X=x+W-34-s.length*cw,on=D.i==o.length-1;if(on)sel(s,X);T(s,X,Y,on?'#4a4a4a':FG)}}
function draw(g,w,h,S){if(!S||!S.sc)S=start();g.save();g.scale(w/1059,h/596);g.fillStyle='#000';g.fillRect(0,0,1059,596);if(S.pw){const v=S.pd?S.pv:S.V;wdraw(g,0,0,529,298,S,wins(S,v));pgm(g,530,0,529,298,S);base(g,S);if(S.mn)menu(g,S.mn);if(S.dlg)dlg(g,S.dlg)}g.restore()}
/* colour of every button and light. A second colour means it blinks between the two. */
const valid=(S,k)=>k=='i3'?!!S.s1:k=='i4'?!!S.s2:true;
function lights(S){if(!S||!S.sc)S={...start(),...S};const L={},on=(k,v,c)=>L[k]=!S.pw?C.dark:v?c:C.off,CH=['AUDIO IN 1','AUDIO IN 2','AUDIO IN 3','AUDIO IN 4','HDMI IN 1','HDMI IN 2'];
 for(const k of ['i1','i2','i3','i4'])L[k]=!S.pw?C.dark:S.P==k&&!S.Q?C.Red:S.Q==k?[C.Red,C.off]:S.pd==0&&S.V==k&&S.P!=k?C.Green:valid(S,k)?C.white:C.off;
 for(const k of 'ABCDE'){const f=S.sf[k]||{};on('s'+k,f.on||S.P==k&&!S.Q||0,f.on?C[f.c]:C.Red);if(S.pw&&S.Q==k)L['s'+k]=[C.Red,C.off];if(S.pw&&f.on&&f.bl)L['s'+k]=[C[f.c],C.off]}
 for(let i=1;i<6;i++){const f=S.af[i]||{};on('f'+i,f.on,C[f.c]||C.Red);if(S.pw&&f.on&&f.bl)L['f'+i]=[C[f.c],C.off]}
 CH.forEach((n,i)=>{on('st'+i,S.show==n,C.Green);on('mu'+i,S.mu[i],C.Red)});on('setup',['LINE IN','USB AUDIO','PLAYER/SRT In','HEADSET Mic','MAIN Bus','Monitor Bus'].includes(S.show),C.Green);
 on('menu',S.mn&&1,C.Green);on('exit',0,C.off);for(const [k,n,q] of [['arec','AUDIO REC','A'],['vrec','VIDEO REC','V'],['strm','STREAM','S1']]){const r=S.run&&(S.rec[q]||q=='S1'&&(S.rec.S2||S.rec.S));on(k,r||S.show==n,r?C.Red:C.Green)}on('air',S.show=='REC/ON AIR',C.Green);
 on('key',S.key,C.Red);on('auto',S.pd&&S.as,C.white);L.al=S.pw&&S.al?C.Green:C.led;return L}
window.SR20={start,draw,lights,C,valid,nm};
}
