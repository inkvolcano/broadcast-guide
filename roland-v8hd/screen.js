/* V-8HD: what the built-in monitor shows and which buttons are lit, from one state object. Used by the 3D model and the practice panel. */
{
const C={off:'#8d9091',white:'#f2f4f4',red:'#ff4040',green:'#00c22c',yellow:'#ffd52b',magenta:'#e24fe0',blue:'#2f63ff',light:'#86d6ff',orange:'#ff9420',dark:'#6d7072'};
const start=()=>({pw:1,A:1,B:2,t:0,f:0,op:'A/B',mode:0,aux:1,tt:'MIX',wt:'HORIZONTAL',dir:0,fade:0,frz:0,as:0,cap:0,busy:0,split:[0,0],vk:[0,0],vt:['SPLIT V','SPLIT H'],
 p:[{src:1,on:0,pvw:0,h:-40,v:-40,s:35,z:100,sh:'RECTANGLE',bc:'WHITE',bw:3},{src:1,on:0,pvw:0,h:-40,v:-40,s:35,z:100,sh:'RECTANGLE',bc:'WHITE',bw:3}],d:{src:9,on:0,pvw:0},
 lab:1,tal:1,ind:1,met:1,lay:'PVW.PGM',pos:'UPPER LEFT',stills:[1,0,0,0,0,0,0,0],asn:[1,2,3,4,5,6,7,8],mem:0,T:0,menu:null,msg:''});
/* a plain numbered tile stands in for every picture. 1 to 8 inputs, 9 and up stored stills */
const HUE=[0,8,205,40,285,165,335,120,225];
function scene(g,x,y,w,h,n){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const st=n>8;g.fillStyle=st?'#59616a':`hsl(${HUE[n]} 38% 38%)`;g.fillRect(x,y,w,h);g.fillStyle='rgba(255,255,255,.9)';g.font=`700 ${h*(st?.24:.5)}px Barlow,Arial`;g.textAlign='center';g.textBaseline='middle';g.fillText(st?'STILL '+(n-8):n,x+w/2,y+h*.46);g.restore()}
const wipe=(g,x,y,w,h,p,k)=>{g.beginPath();const a=p*w,b=p*h;if(k=='VERTICAL')g.rect(x,y,w,b);else if(k=='UPPER LEFT')g.rect(x,y,a,b);else if(k=='UPPER RIGHT')g.rect(x+w-a,y,a,b);else if(k=='LOWER LEFT')g.rect(x,y+h-b,a,b);else if(k=='LOWER RIGHT')g.rect(x+w-a,y+h-b,a,b);else if(k=='H-CENTER')g.rect(x+(w-a)/2,y,a,h);else if(k=='V-CENTER')g.rect(x,y+(h-b)/2,w,b);else g.rect(x,y,a,h)};
const col=c=>({WHITE:'#fff',YELLOW:'#ffe03a',CYAN:'#3fe6f2',GREEN:'#25d04a',MAGENTA:'#f04cf0',RED:'#ff3b35',BLUE:'#3a62ff',BLACK:'#000'}[c]||'#fff');
const src=(S,n)=>n>8?n:S.asn[n-1];
function pinp(g,x,y,w,h,S,p,T,al){if(!al)return;const W=w*p.s/100,H=h*p.s/100,cx=x+Math.max(W/2,Math.min(w-W/2,w/2+w*p.h/100)),cy=y+Math.max(H/2,Math.min(h-H/2,h/2-h*p.v/100));g.save();g.globalAlpha=al;
 const path=()=>{g.beginPath();if(p.sh=='CIRCLE')g.arc(cx,cy,Math.min(W,H)/2,0,7);else if(p.sh=='DIAMOND'){g.moveTo(cx,cy-H/2);g.lineTo(cx+W/2,cy);g.lineTo(cx,cy+H/2);g.lineTo(cx-W/2,cy);g.closePath()}else g.rect(cx-W/2,cy-H/2,W,H)};
 g.save();path();g.clip();const z=p.z/100;scene(g,cx-W/2*z,cy-H/2*z,W*z,H*z,src(S,p.src),T);g.restore();if(p.bw){path();g.lineWidth=Math.max(1,p.bw*w/480);g.strokeStyle=col(p.bc);g.stroke()}g.restore()}
/* the keyed layer: a frame with the name of its source */
function dsk(g,x,y,w,h,al,S){if(!al)return;g.save();g.globalAlpha=al;const t='DSK: '+(S.dsrc||'STILL 1');g.font=`700 ${h*.1}px Barlow,Arial`;g.textAlign='center';g.textBaseline='middle';const q=g.measureText(t).width+h*.1;g.fillStyle='#fff';g.fillRect(x+w/2-q/2,y+h*.7,q,h*.15);g.fillStyle='#111';g.fillText(t,x+w/2,y+h*.78);g.restore()}
/* one bus: source with its effect */
const bus=(g,x,y,w,h,S,k,T)=>{const n=src(S,k?S.B:S.A),sp=[0,1].find(i=>S.split[i]&&/SPLIT/.test(S.vt[i]));
 if(sp!=null){const v=S.vt[sp]=='SPLIT V',a=src(S,S.A),b=src(S,S.B);g.save();g.beginPath();v?g.rect(x,y,w/2,h):g.rect(x,y,w,h/2);g.clip();scene(g,v?x-w/4:x,v?y:y-h/4,w,h,a,T);g.restore();g.save();g.beginPath();v?g.rect(x+w/2,y,w/2,h):g.rect(x,y+h/2,w,h/2);g.clip();scene(g,v?x+w/4:x,v?y:y+h/4,w,h,b,T);g.restore();g.fillStyle='#fff';v?g.fillRect(x+w/2-1,y,2,h):g.fillRect(x,y+h/2-1,w,2);return}
 scene(g,x,y,w,h,n,T);if(S.split[k]){g.save();g.fillStyle='#fff';g.font=`600 ${h*.08}px Barlow,Arial`;g.textAlign='center';g.textBaseline='middle';g.fillText('Effect: '+S.vt[k],x+w/2,y+h*.12);g.restore()}};
function program(g,x,y,w,h,S,T){const t=S.t,air=t>=1?1:0;if(S.stillout){scene(g,x,y,w,h,8+S.stillout,T);return}
 if(t>0&&t<1){const from=S.dir?1:0,p=S.dir?1-t:t;bus(g,x,y,w,h,S,from,T);g.save();if(S.tt=='MIX')g.globalAlpha=p;else{wipe(g,x,y,w,h,p,S.wt);g.clip()}
   if(S.tt=='MIX'){const o=document.createElement('canvas');o.width=Math.ceil(w);o.height=Math.ceil(h);bus(o.getContext('2d'),0,0,o.width,o.height,S,1-from,T);g.drawImage(o,x,y,w,h)}else bus(g,x,y,w,h,S,1-from,T);g.restore()}else bus(g,x,y,w,h,S,air,T);
 S.p.forEach(p=>pinp(g,x,y,w,h,S,p,T,p.on));dsk(g,x,y,w,h,S.d.on,S);
 if(S.fade){g.fillStyle=S.fade<0?`rgba(0,0,0,${-S.fade})`:`rgba(255,255,255,${S.fade})`;g.fillRect(x,y,w,h)}}
const live=S=>S.t>=1?1:0;
function draw(g,w,h,S){if(!S||S.A==null)S={...start(),...S};const k=w/480,T=S.frz?S.fT||0:S.T;g.save();g.fillStyle='#000';g.fillRect(0,0,w,h);if(!S.pw){g.restore();return}g.scale(k,h/272);
 const lab=(s,x,y,z)=>{if(!S.lab||S.menu)return;g.font=`600 ${z}px "Barlow Semi Condensed",Arial`;g.textAlign='center';g.textBaseline='alphabetic';g.lineWidth=3;g.lineJoin='round';g.strokeStyle='#000';g.strokeText(s,x,y);g.fillStyle='#fff';g.fillText(s,x,y)};
 const met=(x,y,a)=>{if(!S.met||!a)return;g.fillStyle='#1c2326';g.strokeStyle='#5d676b';g.lineWidth=.6;for(const i of [0,1]){g.fillRect(x+i*3,y,2.4,13);g.strokeRect(x+i*3,y,2.4,13)}};
 const next=1-live(S),L=S.lay.split('.');
 L.forEach((q,i)=>{const x=i*240;if(q=='PGM')program(g,x,0,240,136,S,T);else if(q=='PVW'){bus(g,x,0,240,136,S,next,T);S.p.forEach(p=>pinp(g,x,0,240,136,S,p,T,p.pvw));dsk(g,x,0,240,136,S.d.pvw,S)}if(q!='BLACK'){lab(q,x+120,129,15);met(x+2,61,1)}});
 for(let n=1;n<9;n++){const x=(n-1)%4*120,y=136+(n>4?68:0),st=S.cap==1;st?(S.stills[n-1]?scene(g,x,y,120,68,8+n,T):(g.fillStyle='#101416',g.fillRect(x,y,120,68))):scene(g,x,y,120,68,src(S,n),T);
  lab(st?'STILL '+n:S.asn[n-1]>8?'STILL '+(S.asn[n-1]-8):'HDMI '+n,x+60,y+62,12.5);met(x+2,y+27,!st);
  if(S.tal){const a=S.op=='A/B'?(live(S)?S.B:S.A):S.A,b=S.op=='A/B'?(live(S)?S.A:S.B):S.B,mid=S.t>0&&S.t<1,c=n==a||(mid&&n==b)?'#ff2a22':n==b?'#1fdc45':0;if(c){g.strokeStyle=c;g.lineWidth=2;g.strokeRect(x+1,y+1,118,66)}}
  if(S.ind){const m=S.mode,v=m==0?S.aux:m==1?S.p[0].src:m==2?S.p[1].src:0;if(v==n&&m<3){g.fillStyle=[C.green,C.yellow,C.magenta][m];g.fillRect(x+108,y+4,8,8)}}}
 g.strokeStyle='#0a0c0d';g.lineWidth=1.4;g.beginPath();g.moveTo(240,0);g.lineTo(240,136);g.moveTo(0,136);g.lineTo(480,136);g.moveTo(0,204);g.lineTo(480,204);for(const x of [120,240,360]){g.moveTo(x,136);g.lineTo(x,272)}g.stroke();
 /* menu: size and place as pictured on page 69. 32 characters wide, lines 16 high */
 const M=S.menu,W=256,F=n=>`600 ${n}px "DejaVu Sans Mono","Roboto Mono",Menlo,Consolas,monospace`;
 const mono=(t,X,Y,right)=>{const c=W/32.5;g.textAlign='center';[...(t+'')].forEach((ch,i,a)=>{if(ch!=' ')g.fillText(ch,X+(right?-(a.length-i-.5):i+.5)*c,Y+.8)})};
 const at=H=>[/RIGHT/.test(S.pos)?480-16-W:16,/LOWER/.test(S.pos)?272-5-H:5];
 g.textBaseline='middle';
 if(M){const H=16*(M.lines.length>10?M.lines.length+1:11),[x,y]=at(H);g.font=F(13);g.fillStyle='rgba(72,69,70,.86)';g.fillRect(x,y,W,H);g.fillStyle='#fff';mono(M.title,x,y+8);mono(`(${M.pg}/${M.pgs})`,x+W,y+8,1);g.fillRect(x,y+15.4,W,.8);
  M.lines.forEach(([l,r,s],i)=>{const Y=y+24+i*16;if(s==1){g.fillStyle='#fff';g.fillRect(x,Y-8,W,16)}g.fillStyle=s==1?'#4c494a':'#fff';mono(l,x,Y);if(r){if(s==2){g.fillStyle='#fff';const q=String(r).length*W/32.5;g.fillRect(x+W-q,Y-7.5,q,15);g.fillStyle='#4c494a'}mono(r,x+W,Y,1)}});
  if(M.dlg){const D=M.dlg,n=D.t.length+(D.q?1:0)+1,h=n*17+10,X=x+W/2-90,Y=y+H/2-h/2;g.fillStyle='#5a5a5b';g.fillRect(X,Y,180,h);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(X+2,Y+2,176,h-4);g.fillStyle='#fff';D.t.forEach((t,i)=>mono(t,i?X+172:X+7,Y+13+i*17,i));if(D.q){g.fillRect(X+6,Y+21,168,.9);mono(D.q,X+7,Y+30)}
   const by=Y+h-12,c=W/32.5,b=X+172-D.b[1].length*c;const o=(t,X2,on)=>{const q=t.length*c;if(on){g.fillStyle='#fff';g.fillRect(X2-q-1,by-7.5,q+2,15)}g.fillStyle=on?'#4c494a':'#fff';mono(t,X2,by,1)};o(D.b[1],X+172,D.y);o(D.b[0],b-c,!D.y)}}
 if(S.cap==1){const [x,y]=at(96);g.font=F(13);g.fillStyle='rgba(72,69,70,.9)';g.fillRect(x,y,200,96);g.fillStyle='#fff';mono(' CAPTURE IMAGE',x,y+9);g.fillRect(x+6,y+16.5,188,.8);[' SELECT TARGET STORAGE','','  [A1]-[A8] : STILL 1-8','','  [EXIT]    : CANCEL'].forEach((t,i)=>mono(t,x,y+24+i*15))}
 g.restore()}
/* colour of every button and light. A second colour means it blinks between the two. */
function lights(S){if(!S||S.A==null)S={...start(),...S};const L={},P=S.pw;const z=(k,v)=>L[k]=P?v:C.dark;const lv=live(S),mid=S.t>0&&S.t<1,ab=S.op=='A/B';
 for(let n=1;n<9;n++){const v=C.white;let a=v,b=v;if(S.A==n)a=ab?(mid||!lv?C.red:C.green):C.red;if(S.B==n)b=ab?(mid||lv?C.red:C.green):mid?C.red:C.green;if(S.cap==1)a=[C.yellow,C.off];if(S.cap==2)a=[C.red,C.off];z('a'+n,a);z('b'+n,b);
  const m=S.mode;z('x'+n,m==0?(S.aux==n?C.green:v):m==1?(S.p[0].src==n?C.yellow:v):m==2?(S.p[1].src==n?C.magenta:v):m==3?(S.mem==n?C.light:C.blue):C.off)}
 z('mode',[C.green,C.yellow,C.magenta,C.blue,C.orange][S.mode]);z('cut',S.cap==2?[C.red,C.off]:C.off);z('auto',S.busy?[C.white,C.off]:C.off);z('trans',C.off);z('menu',S.mo?C.green:C.off);z('exit',C.off);z('cap',S.cap?C.red:C.off);
 z('user1',C.off);z('user2',S.as&&S.at?({'INPUT SCAN':C.green,'PRESET MEMORY SCAN':C.blue,'BPM SYNC':C.red}[S.at]):C.off);[0,1].forEach(i=>{const p=S.p[i];z(`p${i+1}pvw`,p.pvw?C.green:C.off);z(`p${i+1}on`,p.on>0&&p.on<1?[C.red,C.off]:p.on?C.red:C.off);z('sp'+'ab'[i],S.split[i]?C.red:C.off)});
 z('dskpvw',S.d.pvw?C.green:C.off);z('dskon',S.d.on>0&&S.d.on<1?[C.red,C.off]:S.d.on?C.red:C.off);
 const D='#8b9499',l=(k,v)=>L[k]=P&&v?C.green:P?D:'#5b6165';['aux','p1','p2','mem'].forEach((k,i)=>l('l_'+k,S.mode==i));l('l_mix',S.tt=='MIX');l('l_wipe',S.tt=='WIPE');l('l_a',ab?S.t<=0:S.f<=.02);l('l_b',ab?S.t>=1:S.f>=.98);L.l_blk=L.l_wht=P?D:'#5b6165';  /* the manual does not give the colour of the fade lights */return L}
window.V8={start,draw,lights,C};
}
