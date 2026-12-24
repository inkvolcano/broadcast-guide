/* V-160HD: what the built-in monitor shows and which buttons are lit, from one state object. Used by the 3D model and the practice panel. */
{
const C={off:'#8d9091',white:'#f2f4f4',red:'#ff4040',green:'#00c94a',yellow:'#ffd52b',magenta:'#e24fe0',blue:'#2f63ff',light:'#86d6ff',orange:'#ff9420',dark:'#6d7072'};
const HD=n=>'HDMI '+n,pp=()=>({src:'HDMI 1',on:0,pvw:0,h:-40,v:-40,s:35,z:100,sh:'RECTANGLE',bc:'WHITE',bw:3});
const start=()=>({pw:1,A:1,B:2,t:0,f:0,op:'PGM/PST',mode:0,row:'',aux:['HDMI 1','HDMI 1','HDMI 1'],hold:0,tt:'MIX',wt:'HORIZONTAL',dir:0,fade:0,frz:0,as:0,cap:0,slot:0,busy:0,split:[0,0],vt:['SPLIT V','SPLIT H'],
 p:[pp(),pp(),pp(),pp()],d:[{src:'HDMI 7',on:0,pvw:0},{src:'HDMI 7',on:0,pvw:0}],mon:1,stills:Array(16).fill(0),asn:[1,2,3,4,5,6,7,8].map(HD).concat('STILL 1','STILL 2',...[1,2,3,4,5,6,7,8].map(i=>'SDI '+i),'STILL 1','STILL 2'),mem:0,mac:0,am:0,cam:0,sq:0,sqa:0,sqn:0,saved:{},bt:0,
 lab:1,tal:1,ind:1,lay:['PREVIEW','PROGRAM'],view:'MULTI-VIEW',fc:'BLACK',menu:null});
/* a plain tile with the name of the source stands in for every picture */
const HUE=[0,8,205,40,285,165,335,120,225];
const short=n=>n;
function scene(g,x,y,w,h,n){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const [k,i]=String(n).split(' ');g.fillStyle=k=='STILL'?'#59616a':k=='SDI'?`hsl(${HUE[+String(n).split(' ').at(-1)]} 22% 28%)`:k=='HDMI'?`hsl(${HUE[+i]} 38% 38%)`:'#2a2f31';g.fillRect(x,y,w,h);g.fillStyle='rgba(255,255,255,.92)';g.font=`700 ${h*.2}px Barlow,Arial`;g.textAlign='center';g.textBaseline='middle';g.fillText(n,x+w/2,y+h*.44);g.restore()}
const wipe=(g,x,y,w,h,p,k)=>{g.beginPath();const a=p*w,b=p*h;if(k=='VERTICAL')g.rect(x,y,w,b);else if(k=='UPPER LEFT')g.rect(x,y,a,b);else if(k=='UPPER RIGHT')g.rect(x+w-a,y,a,b);else if(k=='LOWER LEFT')g.rect(x,y+h-b,a,b);else if(k=='LOWER RIGHT')g.rect(x+w-a,y+h-b,a,b);else if(k=='H-CENTER')g.rect(x+(w-a)/2,y,a,h);else if(k=='V-CENTER')g.rect(x,y+(h-b)/2,w,b);else g.rect(x,y,a,h)};
const col=c=>({WHITE:'#fff',YELLOW:'#ffe03a',CYAN:'#3fe6f2',GREEN:'#25d04a',MAGENTA:'#f04cf0',RED:'#ff3b35',BLUE:'#3a62ff',BLACK:'#000'}[c]||'#fff');
function pinp(g,x,y,w,h,p,al){if(!al)return;const F=w*p.s/100,Q=h*p.s/100,W=F*(p.ch??100)/100,H=Q*(p.cv??100)/100,cx=x+Math.max(W/2,Math.min(w-W/2,w/2+w*p.h/100)),cy=y+Math.max(H/2,Math.min(h-H/2,h/2+h*p.v/100));g.save();g.globalAlpha=al;
 const path=()=>{g.beginPath();if(p.sh=='CIRCLE')g.arc(cx,cy,Math.min(W,H)/2,0,7);else if(p.sh=='DIAMOND'){g.moveTo(cx,cy-H/2);g.lineTo(cx+W/2,cy);g.lineTo(cx,cy+H/2);g.lineTo(cx-W/2,cy);g.closePath()}else g.rect(cx-W/2,cy-H/2,W,H)};
 g.save();path();g.clip();const z=p.z/100;scene(g,cx-F/2*z,cy-Q/2*z,F*z,Q*z,p.src);g.restore();if(p.bw){path();g.lineWidth=Math.max(1,p.bw*w/480);g.strokeStyle=col(p.bc);g.stroke()}g.restore()}
/* a keyed title: a strip with the name of its source */
function dsk(g,x,y,w,h,al,i,S){if(!al)return;g.save();g.globalAlpha=al;const t=`DSK ${i+1}: ${S.d[i].src}`;g.font=`700 ${h*.09}px Barlow,Arial`;g.textAlign='center';g.textBaseline='middle';const q=g.measureText(t).width+h*.1,Y=y+h*(i?.12:.7);g.fillStyle='#fff';g.fillRect(x+w/2-q/2,Y,q,h*.13);g.fillStyle='#111';g.fillText(t,x+w/2,Y+h*.07);g.restore()}
const bus=(g,x,y,w,h,S,k)=>{const n=S.asn[(k?S.B:S.A)-1],sp=[0,1].find(i=>S.split[i]);
 if(sp!=null){const v=S.vt[sp]=='SPLIT V',c=S.sc?S.sc[sp]:[0,0,0],m=.5+c[0]/100;for(const i of [0,1]){g.save();g.beginPath();const a=i?m:0,q=i?1-m:m,o=a+q/2-.5+c[i+1]/100;v?g.rect(x+a*w,y,q*w,h):g.rect(x,y+a*h,w,q*h);g.clip();scene(g,v?x+o*w:x,v?y:y+o*h,w,h,S.asn[(i?S.B:S.A)-1]);g.restore()}g.fillStyle='#fff';v?g.fillRect(x+w*m-1,y,2,h):g.fillRect(x,y+h*m-1,w,2);return}
 scene(g,x,y,w,h,n)};
const live=S=>S.t>=1?1:0;
function program(g,x,y,w,h,S){const t=S.t;
 if(t>0&&t<1){const from=S.dir?1:0,p=S.dir?1-t:t;bus(g,x,y,w,h,S,from);g.save();
   if(S.tt=='MIX'){g.globalAlpha=p;const o=document.createElement('canvas');o.width=Math.ceil(w);o.height=Math.ceil(h);bus(o.getContext('2d'),0,0,o.width,o.height,S,1-from);g.drawImage(o,x,y,w,h)}else{wipe(g,x,y,w,h,p,S.wt);g.clip();bus(g,x,y,w,h,S,1-from)}g.restore()}else bus(g,x,y,w,h,S,live(S));
 S.p.forEach(p=>pinp(g,x,y,w,h,p,p.on));S.d.forEach((d,i)=>dsk(g,x,y,w,h,d.on,i,S));
 if(S.fade&&S.fc!='N/A'){g.save();g.globalAlpha=S.fade;if(/AUX/.test(S.fc))scene(g,x,y,w,h,S.aux[S.fc.slice(4)-1]);else{g.fillStyle=S.fc=='WHITE'?'#fff':'#000';g.fillRect(x,y,w,h)}g.restore()}}
const PIN='#ffd52b';
function draw(g,w,h,S){if(!S||S.A==null)S={...start(),...S};const k=w/480;g.save();g.fillStyle='#000';g.fillRect(0,0,w,h);if(!S.pw){g.restore();return}g.scale(k,h/272);
 const lab=(s,x,y,z)=>{if(!S.lab||S.menu)return;g.font=`600 ${z}px "Barlow Semi Condensed",Arial`;g.textAlign='center';g.textBaseline='alphabetic';g.lineWidth=3;g.lineJoin='round';g.strokeStyle='#000';g.strokeText(s,x,y);g.fillStyle='#fff';g.fillText(s,x,y)};
 const preview=(x,y,a,b)=>{bus(g,x,y,a,b,S,1-live(S));S.p.forEach(p=>pinp(g,x,y,a,b,p,p.pvw));S.d.forEach((d,j)=>dsk(g,x,y,a,b,d.pvw,j,S))};
 const mv={'MULTI-VIEW':1,'16 INPUT-VIEW':2,'16 STILL-VIEW':3,PROGRAM:4,'SUB PROGRAM':4,PREVIEW:5,'N/A':0}[S.view]??6,ab=S.op=='A/B',onair=ab&&live(S)?S.B:S.A,next=ab&&live(S)?S.A:S.B,mid=S.t>0&&S.t<1;
 const frame=(x,y,a,b,c)=>{g.strokeStyle=c;g.lineWidth=2;g.strokeRect(x+1,y+1,a-2,b-2)};
 if(mv==1){S.lay.forEach((q,i)=>{const x=i*240,t={PREVIEW:'PVW',PROGRAM:'PGM','SUB PROGRAM':'SUB PGM'}[q]||q;if(/PROGRAM/.test(q))program(g,x,0,240,136,S);else if(q=='PREVIEW')preview(x,0,240,136);else if(/^AUX/.test(q))scene(g,x,0,240,136,S.aux[q[4]-1]);else if(/^DSK/.test(q))scene(g,x,0,240,136,S.d[q[4]-1].src);if(q!='BLACK')lab(t,x+120,129,15)});
  for(let n=1;n<9;n++){const x=(n-1)%4*120,y=136+(n>4?68:0),q=S.asn[n-1];scene(g,x,y,120,68,q);if(S.tal){const c=n==onair||(mid&&n==next)?'#ff2a22':n==next?'#1fdc45':0;if(c)frame(x,y,120,68,c)}
   if(S.ind&&!S.menu){let i=0;for(const [v,c] of [[S.p.some(p=>p.src==q&&(p.on||p.pvw)),C.yellow],[S.d.some(p=>p.src==q&&(p.on||p.pvw)),C.magenta],[S.aux[0]==q,C.green]])if(v){g.fillStyle=c;g.fillRect(x+108,y+4+10*i++,8,8)}}}
  g.strokeStyle='#0a0c0d';g.lineWidth=1.4;g.beginPath();g.moveTo(240,0);g.lineTo(240,136);g.moveTo(0,136);g.lineTo(480,136);g.moveTo(0,204);g.lineTo(480,204);for(const x of [120,240,360]){g.moveTo(x,136);g.lineTo(x,272)}g.stroke()}
 else if(mv==4)program(g,0,0,480,272,S);else if(mv==5)preview(0,0,480,272);else if(mv==6)scene(g,0,0,480,272,S.aux[S.view.slice(4)-1]);else if(mv==0);
 else for(let n=1;n<17;n++){const x=(n-1)%4*120,y=((n-1)>>2)*68,q=mv==3?'STILL '+n:n<9?'HDMI '+n:'SDI '+(n-8);if(mv==3&&!S.stills[n-1]){g.fillStyle='#101416';g.fillRect(x,y,120,68);g.fillStyle='#8d9699';g.font='600 11px Barlow,Arial';g.textAlign='center';g.fillText(q+': empty',x+60,y+38)}else scene(g,x,y,120,68,q);g.strokeStyle='#0a0c0d';g.lineWidth=1.4;g.strokeRect(x,y,120,68)}
 /* menu: 32 characters wide, lines 16 high, as in the manual's screen pictures */
 const M=S.menu,W=256,F=n=>`600 ${n}px "DejaVu Sans Mono","Roboto Mono",Menlo,Consolas,monospace`,x=16,y=5;
 const mono=(t,X,Y,right)=>{const c=W/32.5;g.textAlign='center';[...(t+'')].forEach((ch,i,a)=>{if(ch!=' ')g.fillText(ch,X+(right?-(a.length-i-.5):i+.5)*c,Y+.8)})};
 g.textBaseline='middle';
 if(M){const H=16*Math.max(13,M.lines.length+1);g.font=F(12.5);g.fillStyle='rgba(72,69,70,.9)';g.fillRect(x,y,W,H);g.fillStyle='#fff';mono(M.title,x,y+8);mono(`(${M.pg}/${M.pgs})`,x+W,y+8,1);g.fillRect(x,y+15.4,W,.8);
  M.lines.forEach(([l,r,s,e],i)=>{const Y=y+24+i*16;if(s==1){g.fillStyle='#fff';g.fillRect(x,Y-8,W,16)}g.fillStyle=s==1?'#4c494a':'#fff';mono(l,x,Y);if(r){if(s==2){g.fillStyle='#fff';const q=String(r).length*W/32.5;g.fillRect(x+W-q,Y-7.5,q,15);g.fillStyle='#4c494a'}mono(r,x+W,Y,1)}
   /* name screens: a highlighted word or character, or the line under the cursor */
   if(e){const c=W/32.5;g.fillStyle='#fff';if(e.h){const [a,n]=e.h;g.fillRect(x+a*c,Y-7.5,n*c,15);g.fillStyle='#4c494a';mono(l.slice(a,a+n),x+a*c,Y)}else g.fillRect(x+e.u*c,Y+6.8,c,1.2)}});
  if(M.dlg){const D=M.dlg,n=D.t.length+(D.q?1:0)+1,h=n*17+10,B=Math.max(180,...D.t.map(t=>(t.length+2)*W/32.5)),X=x+W/2-B/2,Y=y+H/2-h/2;g.fillStyle='#5a5a5b';g.fillRect(X,Y,B,h);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(X+2,Y+2,B-4,h-4);g.fillStyle='#fff';D.t.forEach((t,i)=>mono(t,i?X+B-8:X+7,Y+13+i*17,i));if(D.q){g.fillRect(X+6,Y+4+17*D.t.length,B-12,.9);mono(D.q,X+7,Y+13+17*D.t.length)}
   const by=Y+h-12,c=W/32.5,R=X+B-8,b=R-D.b[1].length*c;const o=(t,X2,on)=>{const q=t.length*c;if(on){g.fillStyle='#fff';g.fillRect(X2-q-1,by-7.5,q+2,15)}g.fillStyle=on?'#4c494a':'#fff';mono(t,X2,by,1)};o(D.b[1],R,D.y);o(D.b[0],b-c,!D.y)}}
 if(S.cap){const T=S.cap==1?['   SELECT TARGET STORAGE','','[PGM/A 1-8] : STILL 1-8','[PST/B 1-8] : STILL 9-16']:['   SELECT CAPTURE SOURCE','','[PGM/A 1-8] : SDI IN 1-8','[PST/B 1-8] : HDMI IN 1-8','[CUT]       : PROGRAM','[AUTO]      : PREVIEW','[PGM/A 10]  : SUB PROGRAM','[EXIT]      : CANCEL'];const H=T.length*16+22;g.font=F(12.5);g.fillStyle='rgba(72,69,70,.92)';g.fillRect(x,y,W-26,H);g.fillStyle='#fff';mono('CAPTURE IMAGE',x+4,y+9);g.fillRect(x,y+16.6,W-26,.8);T.forEach((t,i)=>mono(t,x+4,y+27+i*16))}
 g.restore()}
/* colour of every button and light. A second colour means it blinks between the two. */
function lights(S){if(!S||S.A==null)S={...start(),...S};const L={},P=S.pw,z=(k,v)=>L[k]=P?v:C.dark,o=C.off,lv=live(S),mid=S.t>0&&S.t<1,ab=S.op=='A/B';
 for(let n=1;n<11;n++){const v=C.white;let a=v,b=v;if(S.A==n)a=ab?(mid||!lv?C.red:C.green):C.red;if(S.B==n)b=ab?(mid||lv?C.red:C.green):mid?C.red:C.green;if(S.op=='DISSOLVE'||S.op=='PGM/PST(20)'){const D=S.op=='DISSOLVE';a=S.A==n?C.red:S.B==n&&(mid||!D)?(D?[C.red,v]:C.green):v;b=S.A==n+10?C.red:S.B==n+10&&(mid||!D)?(D?[C.red,v]:C.green):v}
  if(S.hold){a=S.aux[1]==S.asn[n-1]?C.green:v;b=S.aux[2]==S.asn[n-1]?C.green:v}if(S.cap){a=b=n<9?[S.cap==1?C.yellow:C.red,v]:v;if(S.cap==2&&n==10)a=[C.red,v]}z('a'+n,a);z('b'+n,b);
  const q=S.asn[n-1],r=S.row;let x;if(r=='cam')x=S.preset==n?C.magenta:v;else if(r[0]=='p')x=S.p[r[1]-1].src==q?C.yellow:v;else if(r[0]=='d')x=S.d[r[1]-1].src==q?C.magenta:v;else x=S.mode==0?(S.aux[0]==q?C.green:v):S.mode==1?(S.mem==n?C.light:S.saved[n]?C.blue:o):S.mr==n?[C.orange,o]:(S.mh?S.mh[n]:n==1)?C.orange:o;z('x'+n,x)}
 z('mode',S.row=='cam'?o:S.row?S.row[0]=='p'?C.yellow:C.magenta:S.hold?[C.green,o]:[C.green,C.blue,C.orange][S.mode]);z('cut',S.cap==2?[C.red,o]:o);z('auto',S.cap==2?[C.red,o]:S.busy?[C.white,o]:o);z('trans',o);z('inas',S.ia?C.green:o);z('menu',S.mo?C.green:o);z('exit',o);z('cap',S.cap?C.red:o);
 z('user1',o);z('user2',o);z('user3',S.rec?C.red:o);z('user4',S.cam?C.magenta:o);z('automix',S.am?C.green:o);for(let i=1;i<5;i++)z('mon'+i,S.mon==i&&!S.cap?C.green:o);z('split1',S.split[0]?C.red:o);z('split2',S.split[1]?C.red:o);
 const ly=(n,l)=>{z(n+'pvw',l.pvw?C.green:o);z(n+'pgm',l.on>0&&l.on<1?[C.red,o]:l.on?C.red:o);z(n+'src',S.row==n?(n[0]=='p'?C.yellow:C.magenta):o)};S.p.forEach((p,i)=>ly('p'+(i+1),p));S.d.forEach((p,i)=>ly('d'+(i+1),p));
 z('fade',S.fade>=1?C.white:S.fade>0?[C.white,o]:o);z('sqon',S.sq?C.green:o);z('sqauto',S.sqa?S.sqp?[C.red,o]:C.red:o);z('sqprev',o);z('sqnext',S.sqb?[C.red,o]:S.sqn?C.red:o);
 const D='#808486',X='#565a5c',l=(k,v,c)=>L[k]=P&&v?c||C.green:P?D:X;l('l_aux',!S.row&&S.mode==0);l('l_mem',!S.row&&S.mode==1);l('l_mac',!S.row&&S.mode==2);l('l_mix',S.tt=='MIX');l('l_wipe',S.tt=='WIPE');l('l_bt',S.bt,'#1f9bff');for(let i=0;i<5;i++)l('sig'+i,0);
 for(let i=0;i<9;i++)L['t'+i]=P&&Math.round(S.f*8)==i?C.green:'#2d3a33';return L}
window.V160={start,draw,lights,C};
}
