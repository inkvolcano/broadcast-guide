/* Roland V-8: the final picture, the preview picture with its text, and the lights. Used by the 3D model and by the practice panel.
   Text layout: the pictures on pages 24 to 78 of the Owner's Manual (columns of 22 and rows of 36 in a picture of 720 x 480).
   Shapes of the transitions: the list on pages 99 to 104 of the same manual. */
{
const M=V8MENU,ORG='#ff5a28',YEL='#ffc414',PNK='#ff4a5a',RED='#ff3a30',OFF='#6f787e',W=720,HT=480,mn=Math.min;
/* ca, cb = where the CONTROL faders stand (1 = up); va, vb = value stored for each effect; xa, xb = FADE on; ba, bb = level of the bus; la, lb = what CONTROL works on: effect 0 to 3, 4 = FADE, -1 = nothing */
const start=()=>({pw:1,A:1,B:2,pc:1,f:0,o:0,from:'A',sq:0,tr:1,ea:[0,0,0,0],eb:[0,0,0,0],la:-1,lb:-1,ca:1,cb:1,va:[1,1,1,1],vb:[1,1,1,1],xa:0,xb:0,ba:1,bb:1,mem:1,bpm:120,sync:0,xp:50,fd:1,wb:0,pv:9,ui:null,vl:0,T:[1,8,192],fa:[22,33,42,126],fb:[102,98,96,150],TA:2,TB:2,of:2,mode:2,spd:3,pip:[],us:[],uw:[0,0,0,0],ut:0,wl:200,bl:0,bar:0,pal:0,boot:0,dm:2,ox:0,oy:0,tw:null,fa_:null,bk:0,menu:0,local:1});
/* ---------- wipes: f(x,y) from 0 to 1. The new picture is where f < progress ---------- */
const a1=v=>Math.abs(2*v-1),Q=Math.SQRT2,H=(a,b)=>1-Math.hypot(a,b)/Q,fr=v=>v-Math.floor(v),P=[null];
const tl=(n,m,f)=>(x,y)=>f(fr(x*n),fr(y*m));
P.push((x,y)=>y,(x,y)=>1-y,x=>x,x=>1-x,x=>1-a1(x),x=>a1(x),(x,y)=>1-a1(y),(x,y)=>a1(y));
const eg=x=>1-a1(x),mid=x=>a1(x),egy=(x,y)=>1-a1(y);
P.push(...[2,3,4,5].map(n=>tl(n,1,eg)),tl(7,1,mid),tl(15,1,eg),tl(30,1,eg),tl(38,1,eg),...[2,3,4,5].map(n=>tl(1,n,egy)),tl(1,7,(x,y)=>a1(y)),tl(1,15,egy),tl(1,23,egy),tl(1,34,egy));
const m=Math.min,box=(x,y)=>m(1-a1(x),1-a1(y));
P.push((x,y)=>m(x,y),(x,y)=>m(1-x,y),(x,y)=>m(x,1-y),(x,y)=>m(1-x,1-y),(x,y)=>m(1-a1(x),y),(x,y)=>m(1-a1(x),1-y),(x,y)=>m(x,1-a1(y)),(x,y)=>m(1-x,1-a1(y)),box,(x,y)=>m(a1(x),1-a1(y)),(x,y)=>m(1-a1(x),a1(y)),(x,y)=>m(a1(x),a1(y)),
 tl(2,2,box),tl(3,3,box),tl(4,4,box),tl(8,8,box),tl(12,12,box),tl(14,14,box),tl(16,16,box),tl(19,18,box));
const dia=(x,y)=>1-(a1(x)+a1(y))/2;
P.push((x,y)=>(x+y)/2,(x,y)=>(1-x+y)/2,(x,y)=>(x+1-y)/2,(x,y)=>(2-x-y)/2,(x,y)=>(1-a1(x)+y)/2,(x,y)=>(a1(x)+1-y)/2,(x,y)=>(a1(x)+y)/2,(x,y)=>(2-a1(x)-y)/2,(x,y)=>(1-a1(y)+x)/2,(x,y)=>(a1(y)+1-x)/2,(x,y)=>(2-a1(y)-x)/2,(x,y)=>(a1(y)+x)/2,dia,(x,y)=>(1-a1(y)+a1(x))/2,(x,y)=>(1-a1(x)+a1(y))/2,(x,y)=>(a1(x)+a1(y))/2,
 tl(2,2,dia),tl(3,3,dia),tl(4,4,dia),tl(7,7,dia),tl(9,9,dia),tl(12,12,dia),tl(16,14,dia),tl(20,18,dia));
const c4=(x,y)=>H(x,y),el=(x,y)=>H(a1(x),a1(y)),c8=(x,y)=>H(x,1-a1(y));
P.push((x,y)=>H(1-x,1-y),(x,y)=>H(x,1-y),(x,y)=>H(1-x,y),c4,tl(10,10,c4),tl(14,13,c4),tl(18,17,c4),tl(22,20,c4),(x,y)=>H(a1(x),1-y),(x,y)=>H(1-a1(x),1-y),(x,y)=>H(a1(x),y),(x,y)=>H(1-a1(x),y),(x,y)=>H(1-x,a1(y)),(x,y)=>H(x,a1(y)),(x,y)=>H(1-x,1-a1(y)),c8,tl(14,8,c8),tl(18,12,c8),tl(24,17,c8),
 el,(x,y)=>H(1-a1(x),a1(y)),(x,y)=>H(a1(x),1-a1(y)),(x,y)=>H(1-a1(x),1-a1(y)),tl(2,2,el),tl(3,3,el),tl(4,4,el),tl(9,8,el),tl(11,10,el),tl(13,12,el),tl(16,14,el),tl(19,18,el));
if(P.length!=100)throw Error('wipes '+P.length);
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},cache={};
/* n = transition 6 to 104 (hard edge) or 105 to 203 (soft edge), p = how far. black: drawn like the pictures in the manual */
function mask(n,p,black){const soft=n>104,f=P[n-(soft?104:5)],k=[n,p.toFixed(3),black].join(),w=black?200:180,h=black?150:135;if(cache[k])return cache[k];const c=cv(w,h),g=c.getContext('2d'),d=g.createImageData(w,h),s=.3,q=p*(1+s);for(let y=0,j=0;y<h;y++)for(let x=0;x<w;x++,j+=4){const v=f((x+.5)/w,(y+.5)/h),a=soft?Math.max(0,mn(1,(q-v)/s)):v<p?1:0;if(black){d.data[j]=d.data[j+1]=d.data[j+2]=255*(1-a);d.data[j+3]=255}else d.data[j+3]=255*a}g.putImageData(d,0,0);const ks=Object.keys(cache);if(ks.length>50)delete cache[ks[0]];return cache[k]=c}
/* slides 1 to 20: [way of the old picture, way of the new picture]. 21 to 26 change with every move */
const UP=[0,-1],DN=[0,1],LF=[-1,0],RT=[1,0],UR=[1,-1],DR=[1,1],DL=[-1,1],UL=[-1,-1],O=null,W8=[RT,DR,DN,DL,LF,UL,UP,UR],SL=[null,...W8.map(a=>[O,a]),...W8.map(a=>[a,O]),...[RT,LF,DN,UP].map(a=>[a,a])];
const SEQ={21:[[O,RT],[O,LF]],22:[[RT,O],[LF,O]],23:[[O,UP],[O,DN]],24:[[UP,O],[DN,O]],25:[[O,UL],[O,UR],[O,DR],[O,DL]],26:[[LF,LF],[UP,UP],[RT,RT],[DN,DN]]};
/* stretches 1 to 26: place of the old and the new picture as [x, y, w, h] in parts of the screen, and which one is on top */
const grow=([a,b],q)=>[a<0?1-q:0,b<0?1-q:0,a?q:1,b?q:1],shrink=([a,b],q)=>{const r=1-q;return [a>0?q:0,b>0?q:0,a?r:1,b?r:1]},ALL=[0,0,1,1],S2=[LF,UL,UP,UR,RT,DR,DN,DL];
function stretch(i,q){if(i<9)return [ALL,grow(W8[i-1],q),1];if(i<17)return [shrink(S2[i-9],q),ALL,0];if(i<21){const d=[RT,LF,DN,UP][i-17];return [shrink(d,q),grow(d,q),1]}if(i==26)return [[q/2,q/2,1-q,1-q],ALL,0];const c=(1-q)/2;return [ALL,[[0,c],[c,0],[1-q,c],[c,1-q],[c,c]][i-21].concat(q,q),1]}

/* ---------- pictures. A plain tile stands in for every source ---------- */
const HUE=[0,8,205,130,285,45,170,325,235],KEYS=['W-LUMIKEY','B-LUMIKEY','CHROMAKEY'],base=n=>M.FX[n].replace(/[\d*]+$/,'').replace(/^(MULTI|MIRROR|FLIP)-.*/,'$1'),isC=b=>KEYS.includes(b)||b=='PinP';
const list=(S,a)=>(a?S.fa:S.fb).map((n,i)=>({n,i,b:base(n),v:(a?S.va:S.vb)[i]})).filter(e=>(a?S.ea:S.eb)[e.i]),step=(v,n)=>mn(n-1,Math.floor(v*n));
/* the effects that lay one bus over the other: {bus, pip, key}, or null */
function comp(S){for(const a of [0,1]){const l=list(S,a).filter(e=>isC(e.b));if(l.length)return {bus:a?'A':'B',pip:l.find(e=>e.b=='PinP'),key:l.find(e=>e.b!='PinP')}}return null}
const chN=n=>n==8?'PC/8':String(n);
function tile(g,x,y,w,h,n,S){const c=HUE[n];g.fillStyle=`hsl(${c} 36% 34%)`;g.fillRect(x,y,w,h);g.fillStyle=`hsl(${c} 36% 45%)`;g.beginPath();g.moveTo(x,y+h);g.lineTo(x+w*.38,y+h*.36);g.lineTo(x+w*.62,y+h*.7);g.lineTo(x+w*.78,y+h*.5);g.lineTo(x+w,y+h);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${h*.15}px Barlow,Arial,sans-serif`;g.fillText(n==8?'PC'+(S?S.pc:1)+' / 8':'Input '+n,x+w/2,y+h*.27)}
const strip=(g,x,y,w,h,t,v)=>{g.save();g.font=`700 ${h*.07}px Barlow,Arial`;g.textAlign='center';g.textBaseline='middle';const m=mn(w*.96,g.measureText(t).width+h*.06),Y=y+h*v;g.fillStyle='#fff';g.fillRect(x+w/2-m/2,Y-h*.055,m,h*.11);g.fillStyle='#111';g.fillText(t,x+w/2,Y+h*.005,m-4);g.restore()};
/* flip and full negative are worked out, the other effects are shown by name */
const flipOf=(n,v)=>n==99?1:n==100?2:n==101?3:n==102?[3,2,1][step(v,3)]:0,negOf=(n,v)=>n==33?[3,2,1][step(v,3)]:0;
function bus(g,x,y,w,h,S,b){const a=b=='A';let fl=0,ng=0;const nm=[];for(const e of list(S,a)){if(isC(e.b))continue;fl^=flipOf(e.n,e.v);const q=negOf(e.n,e.v);if(q==3)ng=1;nm.push(M.FX[e.n]+(q?['',': brightness',': colour',': both'][q]:''))}
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.save();g.translate(x+w/2,y+h/2);g.scale(fl&1?-1:1,fl&2?-1:1);g.translate(-x-w/2,-y-h/2);tile(g,x,y,w,h,a?S.A:S.B,S);g.restore();if(ng){g.globalCompositeOperation='difference';g.fillStyle='#fff';g.fillRect(x,y,w,h);g.globalCompositeOperation='source-over'}if(nm.length)strip(g,x,y,w,h,nm.join(' + '),a?.92:.8);const C=comp(S),l=(a?S.xa:S.xb)&&!(C&&C.bus!=b)?(a?S.ba:S.bb):1;if(l<1){g.globalAlpha=1-l;g.fillStyle='#000';g.fillRect(x,y,w,h)}g.restore()}
/* one picture changes into another: q from 0 to 1, step of a sequence st */
function change(g,x,y,w,h,n,q,old,nw,st){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();if(q<=0||q>=1){(q<=0?old:nw)(g,x,y);g.restore();return}const pic=f=>{const c=cv(Math.ceil(w),Math.ceil(h));f(c.getContext('2d'),0,0);return c};
 if(n>233&&n<260){const [a,b,top]=stretch(n-233,q),L=[[old,a],[nw,b]];if(!top)L.reverse();for(const [f,r] of L)if(r[2]>0&&r[3]>0)g.drawImage(pic(f),x+r[0]*w,y+r[1]*h,r[2]*w,r[3]*h)}
 else if(n>207&&n<234){const i=n-207,[a,b]=SL[i]||SEQ[i][st%SEQ[i].length];if(a&&!b){nw(g,x,y);old(g,x+a[0]*w*q,y+a[1]*h*q)}else{old(g,x+(a?a[0]*w*q:0),y+(a?a[1]*h*q:0));nw(g,x-b[0]*w*(1-q),y-b[1]*h*(1-q))}}
 else{old(g,x,y);const c=pic(nw),k=c.getContext('2d');if(n>5&&n<204){k.globalCompositeOperation='destination-in';k.drawImage(mask(n,q),0,0,c.width,c.height);g.drawImage(c,x,y,w,h)}else{g.globalAlpha=q;g.drawImage(c,x,y,w,h);g.globalAlpha=1;if(n>1)strip(g,x,y,w,h,M.TR[n]+' (here drawn as a mix)',.12)}}g.restore()}
/* the transition that works now. With picture in picture on it is always the mix (pages 43 and 107). A user transition has eight parts. Its short list has other numbers (page 82) */
const UTN=n=>n<3?n:n==3?4:n<202?n+2:n+6;
function trans(S){if(comp(S)?.pip)return 1;const n=S.T[S.tr-1];if(n<260)return n;const u=S.us[n-260]||[1,1,1,1,1,1,1,1];return UTN(u[S.uw[n-260]?S.ut%8:mn(7,Math.floor(S.o*8))])}
const ready=S=>S.pw&&!S.boot,ftb=S=>S.of==1?0:S.fa_??1-S.fd;
function pgm(g,x,y,w,h,S){g.fillStyle='#000';g.fillRect(x,y,w,h);if(!ready(S))return;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const n=trans(S),A=(g,X,Y)=>bus(g,X,Y,w,h,S,'A'),B=(g,X,Y)=>bus(g,X,Y,w,h,S,'B'),C=comp(S);
 if(S.bar)['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(x+w*i/7,y,w/7+1,h)});
 else if(C){const t=C.bus,o=t=='B'?S.o:1-S.o;(t=='B'?A:B)(g,x,y);const nm=C.key&&`${M.FX[C.key.n]}: ${chN(S[t])}`;if(o>0){g.save();g.globalAlpha=o;if(C.pip){const i=C.pip.n==150?step(C.pip.v,8):C.pip.n-142,v=S.pip[i]||{h:450,v:187,w:40,t:40,b:3},pw=w*(.25+.75*v.w/220),ph=h*(.25+.75*v.t/220),X=x+(w-pw)*v.h/600,Y=y+(h-ph)*v.v/207,c=cv(Math.ceil(pw),Math.ceil(ph)),k=c.getContext('2d');bus(k,0,0,pw,ph,S,t);if(nm)strip(k,0,0,pw,ph,nm,.55);g.drawImage(c,X,Y,pw,ph);if(v.b&&!C.key){g.lineWidth=v.b*w/500;g.strokeStyle='#fff';g.strokeRect(X,Y,pw,ph)}}else strip(g,x,y,w,h,nm,.55);g.restore()}}
 else if(S.from=='A')change(g,x,y,w,h,n,S.o,A,B,2*S.sq);else change(g,x,y,w,h,n,1-S.o,B,A,2*S.sq+1);
 if(S.tw!=null){g.fillStyle=S.tw?'#fff':'#000';g.fillRect(x,y,w,h)}
 const a=ftb(S);if(a>0){g.globalAlpha=a;const v=S.wb?S.wl:S.bl;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,w,h)}g.restore()}

/* ---------- text on the preview ---------- */
const F='"M PLUS 1 Code",ui-monospace,Menlo,Consolas,monospace',CW=22,RH=36,X0=92,Y0=40;
function text(g,s,col,row,inv,edge){const x=X0+col*CW,y=Y0+row*RH;if(inv){g.fillStyle='#f2f2f2';g.fillRect(x,y-18,s.length*CW,RH)}g.font=`500 34px ${F}`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';for(let i=0;i<s.length;i++){const a=x+(i+.5)*CW,c=s[i];if(c==' ')continue;g.fillStyle=inv?'#0a0a0a':'#f2f2f2';if(c=='█'){g.fillRect(x+i*CW,y-18,CW,RH);continue}if(c=='●'){g.beginPath();g.arc(a-3,y,8,0,7);g.fill();continue}if(c=='◄'||c=='►'){const d=c=='◄'?1:-1;g.beginPath();g.moveTo(a-7*d,y);g.lineTo(a+3*d,y-11);g.lineTo(a+3*d,y+11);g.fill();continue}g.save();g.translate(a,y+1);g.scale(1.08,1);if(edge&&!inv){g.lineWidth=7;g.strokeStyle='#0a0a0a';g.strokeText(c,0,0);g.fillStyle='#f2f2f2'}g.fillText(c,0,0);g.restore()}}
const KN={FEEDBACK:'FDBAK',NEGATIVE:'NEGA',COLORIZE:'COLRI','MULTI-HV':'MLTHV','MULTI-H':'MLTH','MULTI-V':'MLTV','MIRROR-HV':'MIRHV','MIRROR-H':'MIRH','MIRROR-V':'MIRV',CHROMAKEY:'C-KEY','W-LUMIKEY':'WLKEY','B-LUMIKEY':'BLKEY'};
const sfx=n=>{const m=/^(.*?)([\d*]*)$/.exec(M.FX[n]);return (KN[m[1]]||m[1].slice(0,6-m[2].length))+m[2]},str=n=>{const m=/^(.*?)([\d*]+)$/.exec(M.TR[n]);return m[1].slice(0,6-m[2].length)+m[2]};
function status(g,S){const m=S.dm,t=(s,c,r,i)=>text(g,s,c,r,i,1),bar=(c,r,n,v,l,rt)=>{g.fillStyle='#f2f2f2';g.fillRect(X0+c*CW,Y0+r*RH-18,CW,n*RH);const R=r+(1-v)*(n-1);if(rt)text(g,'◄',c+1,R);if(l)text(g,'►',c-1,R)};if(!m)return;
 if(S.vl)t('V-LINK',0,0,1);t('Output',7,0);t('PC'+S.pc,14,0,1);t(S.wb?'WHITE':'BLACK',18,0);bar(20,1,3,S.fd,1,1);
 if(m>1){for(const [l,c,b,e,f,x,k] of [[S.la,5,7,S.ea,S.fa,0,S.xa],[S.lb,15,16,S.eb,S.fb,18,S.xb]]){const a=c==5;t('FADE',c,2,k);if(l==4)t('●',c+4,2);bar(b,3,5,l==4?(a?S.ba:S.bb):l<0?1:(a?S.va:S.vb)[l],0,l>=0);f.forEach((n,i)=>{t(blocked(S,a,i)?'------':sfx(n),x,4+i,e[i]);if(l==i&&/\*/.test(M.FX[n]))t('●',a?6:17,4+i)});if(m>2)t(l<0?'[---]':`[${M.pad(Math.round((l==4?(a?S.ba:S.bb):(a?S.va:S.vb)[l])*255),3)}]`,a?6:13,8)}t(M.TF.A[S.TA],1,10);t(M.TF.B[S.TB],18,10)}
 if(m>2){t('BPM='+M.pad(S.bpm,3),0,1);t(['','BPMx1/4','BPMx1/2','BPMx1','BPMx2'][S.spd],9,1)}
 const P=comp(S)?.pip;S.T.forEach((n,i)=>t(str(P?1:n).padEnd(i?0:6),[2,9,16][i],9,S.tr==i+1));t('Memory='+S.mem,8,10);
 t(` ${S.A} `,2,11,1);t(` ${S.B} `,19,11,1);t('['+'-'.repeat(10)+']',6,11);const q=Math.round(S.o*9),p=Math.round(S.f*9);if(S.sync)t(S.o<.5?'A':'B',7+q,11,1);else if(q!=p){t('I',7+p,11);t('I',7+q,11,1)}else t('█',7+q,11)}
/* the preview: g is scaled to 720 x 480 */
function osd(g,w,h,S){g.save();g.scale(w/W,h/HT);g.fillStyle='#000';g.fillRect(0,0,W,HT);
 if(S.pw&&S.boot){text(g,'EDIROL',10,2);text(g,' V-8 ',10,4,1);text(g,'8-CHANNEL VIDEO MIXER',2,6);text(g,S.pal?'PAL':'NTSC',3,10);text(g,'Ver1.0',16,10)}
 else if(ready(S)){const u=S.hide?null:S.ui;if(u&&u.np)strip(g,0,0,W,HT,'This page is not pictured in the manual: see the list',.5);
 else{if(!u)S.pv==9?pgm(g,0,0,W,HT,S):tile(g,0,0,W,HT,S.pv,S);g.translate(S.ox*4,S.oy*4);if(u){text(g,u.title,0,0);if(u.note)text(g,u.note,12,1);if(u.up)text(g,'↑',u.ac,1,1);if(u.dn)text(g,'↓',u.ac,11,1);u.rows.forEach((r,i)=>{if(!r)return;if(r.b&&!S.bk){text(g,r.t,r.c,2+i);text(g,r.t.slice(r.i,r.j).padEnd(r.w||0),r.c+r.i,2+i,1)}else text(g,r.t,r.c,2+i)});if(u.lab)text(g,u.lab,1,2)}
 else if(!S.hide)S.pv==9?status(g,S):text(g,chN(S.pv),7,0,0,1)}}g.restore()}

/* ---------- effects that exclude each other on one bus, page 107. The one that was switched on first counts. STILL and STROBE may join FLIP, MULTI, MIRROR and PinP, until CONTROL is moved (notes 3 to 6) ---------- */
const X={STILL:'STILL STROBE AFTERIMAGE FEEDBACK NOSYNC FINDEDGE EMBOSS MULTI PinP',STROBE:'STILL STROBE NOSYNC FINDEDGE EMBOSS MULTI PinP',AFTERIMAGE:'AFTERIMAGE FEEDBACK SILHOUETTE W-LUMIKEY B-LUMIKEY CHROMAKEY PinP',FEEDBACK:'AFTERIMAGE FEEDBACK SILHOUETTE W-LUMIKEY B-LUMIKEY CHROMAKEY PinP',SHAKE:'SHAKE FLIP MULTI MIRROR PinP',NOSYNC:'NOSYNC',SILHOUETTE:'AFTERIMAGE FEEDBACK NEGATIVE COLORIZE FINDEDGE SILHOUETTE MONOCOLOR EMBOSS POSTERIZE COLORPASS W-LUMIKEY B-LUMIKEY CHROMAKEY PinP',
 FLIP:'SHAKE FLIP MULTI MIRROR PinP',MULTI:'SHAKE FLIP MULTI MIRROR PinP',MIRROR:'SHAKE FLIP MULTI MIRROR PinP',PinP:'AFTERIMAGE FEEDBACK SHAKE SILHOUETTE FLIP MULTI MIRROR PinP'};
for(const k of ['NEGATIVE','COLORIZE','FINDEDGE','MONOCOLOR','EMBOSS','POSTERIZE','COLORPASS'])X[k]='NEGATIVE COLORIZE FINDEDGE SILHOUETTE MONOCOLOR EMBOSS POSTERIZE COLORPASS';for(const k of KEYS)X[k]='AFTERIMAGE FEEDBACK SILHOUETTE W-LUMIKEY B-LUMIKEY CHROMAKEY';for(const k in X)X[k]=X[k].split(' ');
const TX={Key:['SILHOUETTE',...KEYS],Slide:['SILHOUETTE','SHAKE',...KEYS,'FLIP','MULTI','MIRROR'],Stretch:['STILL','STROBE',...KEYS,'FLIP','MULTI','MIRROR','PinP']};
/* reason why effect button i of bus A (a) or B cannot come on now, or '' */
function blocked(S,a,i){if((a?S.ea:S.eb)[i])return '';const b=base((a?S.fa:S.fb)[i]),t=M.TR[S.T[S.tr-1]];for(const e of list(S,a))if(X[e.b]?.includes(b))return M.FX[e.n];if(TX[t.replace(/\d+$/,'')]?.includes(b))return t;return ''}

/* ---------- lights: a colour, or two colours to blink between ---------- */
function lights(S){const L={},P=ready(S),b=c=>[c,OFF],m=S.local;for(let i=1;i<9;i++){L['a'+i]=P&&S.A==i?ORG:OFF;L['b'+i]=P&&S.B==i?ORG:OFF;L['p'+i]=P&&S.pv==i?ORG:OFF}L.p9=P&&S.pv==9?ORG:OFF;
 for(const [k,E,X,l,x] of [['ea',S.ea,S.fa,S.la,S.xa],['eb',S.eb,S.fb,S.lb,S.xb]]){for(let i=0;i<4;i++)L[k+(i+1)]=P&&E[i]?/\*/.test(M.FX[X[i]])&&l==i?b(YEL):YEL:OFF;L[k=='ea'?'xa':'xb']=P&&x?l==4?b(PNK):PNK:OFF}
 for(let i=1;i<4;i++)L['t'+i]=P&&S.tr==i?YEL:OFF;L.sync=P&&S.sync?RED:OFF;L.menu=P&&S.menu?RED:OFF;L.fade=P?ftb(S)>0?b(RED):RED:OFF;return L}
/* what the BPM display shows: the format at the start, the cross point (blinking) for Fam* and Nam*, else the BPM */
const star=S=>/^[FN]am\*$/.test(M.TR[S.T[S.tr-1]]),disp=S=>!S.pw?'':S.boot?S.pal?'PAL':'ntSC':star(S)?S.bk?'':String(S.xp):String(S.bpm);
window.V8={start,pgm,osd,lights,disp,star,comp,trans,blocked,list,base,mask,ready,OFF,step,UTN};
}
