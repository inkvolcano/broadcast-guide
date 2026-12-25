/* Roland V-4: the final picture, the preview picture with its text, and the lights. Used by the 3D model and by the practice panel.
   Text layout: the pictures on pages 21 to 67 of the Owner's Manual (columns of 22 and rows of 36 in a picture of 720 x 480).
   Shapes of the transitions: Roland's list of transition effects on the V-4 product page. */
{
const M=V4MENU,RED='#ff3a28',GRN='#5fe04a',OFF='#6f787e',W=720,H=480;
const start=()=>({pw:1,A:1,B:2,f:0,o:0,from:'A',sq:0,tr:1,ea:[0,0,0,0],eb:[0,0,0,0],la:-1,lb:-1,ca:.5,cb:.5,mem:1,bpm:120,sync:0,fd:0,pv:1,ui:null,pm:0,vl:0,T:[1,4,148],fa:[12,20,29,73],fb:[88,58,54,89],tf:2,of:2,mode:2,spd:3,pip:[],wl:255,bl:0,bar:0,pal:0,boot:0,dm:1,ao:0,ap:1,tm:2,tw:null,fa_:null,bk:0,menu:0});
/* ---------- wipes 1 to 72: f(x,y) from 0 to 1. The new picture is where f < progress ---------- */
const c=v=>Math.abs(2*v-1),e=v=>1-c(v),mn=Math.min,Q=Math.SQRT2,D=(a,b)=>1-Math.hypot(a,b)/Q,fr=v=>v-Math.floor(v),P=[null];
const tl=(n,m,f)=>(x,y)=>f(n?fr((x-.5)*n*.9375+n/2):x,m?fr((y-.5)*m*.925+m/2):y);
P.push((x,y)=>y,(x,y)=>1-y,x=>x,x=>1-x,x=>e(x),x=>c(x),(x,y)=>e(y),(x,y)=>c(y),...[2,3,4,8].map(n=>tl(n,0,x=>e(x))),...[2,3,4,8].map(n=>tl(0,n,(x,y)=>e(y))));
const box=(x,y)=>mn(e(x),e(y)),dia=(x,y)=>(e(x)+e(y))/2,cir=(x,y)=>D(c(x),c(y));
P.push((x,y)=>mn(x,y),(x,y)=>mn(1-x,y),(x,y)=>mn(x,1-y),(x,y)=>mn(1-x,1-y),(x,y)=>mn(e(x),y),(x,y)=>mn(e(x),1-y),(x,y)=>mn(x,e(y)),(x,y)=>mn(1-x,e(y)),box,(x,y)=>mn(c(x),e(y)),(x,y)=>mn(e(x),c(y)),(x,y)=>mn(c(x),c(y)),...[2,3,4,8].map(n=>tl(n,n,box)));
P.push((x,y)=>(x+y)/2,(x,y)=>(1-x+y)/2,(x,y)=>(x+1-y)/2,(x,y)=>(2-x-y)/2,(x,y)=>(e(x)+y)/2,(x,y)=>(c(x)+y)/2,(x,y)=>(e(x)+1-y)/2,(x,y)=>(c(x)+1-y)/2,(x,y)=>(e(y)+x)/2,(x,y)=>(e(y)+1-x)/2,(x,y)=>(c(y)+x)/2,(x,y)=>(c(y)+1-x)/2,dia,(x,y)=>(c(x)+e(y))/2,(x,y)=>(e(x)+c(y))/2,(x,y)=>(c(x)+c(y))/2,...[2,3,4,8].map(n=>tl(n,n,dia)));
P.push((x,y)=>D(1-x,1-y),(x,y)=>D(x,1-y),(x,y)=>D(1-x,y),(x,y)=>D(x,y),(x,y)=>D(c(x),1-y),(x,y)=>D(e(x),1-y),(x,y)=>D(c(x),y),(x,y)=>D(e(x),y),(x,y)=>D(1-x,c(y)),(x,y)=>D(x,c(y)),(x,y)=>D(1-x,e(y)),(x,y)=>D(x,e(y)),cir,(x,y)=>D(e(x),c(y)),(x,y)=>D(c(x),e(y)),(x,y)=>D(e(x),e(y)),...[2,3,4,8].map(n=>tl(n,n,cir)));
if(P.length!=73)throw Error('wipes '+P.length);
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},cache={};
/* n = transition number 2 to 217. 0 hard, 1 soft edge, 2 multi border: bands that fade out one after another */
function mask(n,p,black){const kind=Math.floor((n-2)/72),f=P[(n-2)%72+1],k=[n,p.toFixed(3),black].join(),w=black?200:180,h=black?150:135;if(cache[k])return cache[k];const c=cv(w,h),g=c.getContext('2d'),d=g.createImageData(w,h),s=kind==2?.5:.22,q=kind?p*(1+s):p;for(let y=0,j=0;y<h;y++)for(let x=0;x<w;x++,j+=4){const v=q-f((x+.5)/w,(y+.5)/h);let a=v>0?1:0;if(kind==1)a=Math.max(0,Math.min(1,v/s));if(kind==2&&v>0&&v<s)a=fr(v/s*5);if(black){d.data[j]=d.data[j+1]=d.data[j+2]=255*(1-a);d.data[j+3]=255}else d.data[j+3]=255*a}g.putImageData(d,0,0);const ks=Object.keys(cache);if(ks.length>50)delete cache[ks[0]];return cache[k]=c}
/* slides 1 to 24: [way of the old picture, way of the new picture]. 25 to 27 change with every move */
const UP=[0,-1],DN=[0,1],LF=[-1,0],RT=[1,0],UR=[1,-1],DR=[1,1],DL=[-1,1],UL=[-1,-1],O=null,SL=[null,...[UP,UR,RT,DR,DN,DL,LF,UL].map(a=>[a,O]),...[DN,DL,LF,UL,UP,UR,RT,DR].map(a=>[O,a]),...[DN,DL,LF,UL,UP,UR,RT,DR].map(a=>[a,a])];
const SEQ={25:[[LF,LF],[LF,LF]],26:[[O,DN],[O,RT],[O,UP],[O,LF]],27:[[DN,DN],[LF,LF],[UP,UP],[RT,RT]]};

/* ---------- pictures. A plain tile stands in for every source ---------- */
const HUE=[0,8,205,130,285],base=n=>M.FX[n].replace(/[\d*]+$/,'').replace(/^(MULTI|MIRROR)-.*/,'$1').replace(/^PinP.*/,'PinP'),KEYS=['W-LUMIKEY','B-LUMIKEY','CHROMAKEY'],isC=b=>KEYS.includes(b)||b=='PinP';
const on=S=>[...S.fa.filter((_,i)=>S.ea[i]),...S.fb.filter((_,i)=>S.eb[i])];
/* the effect that lays one picture over the other: its number, or 0 */
const comp=S=>S.pm?[0,0,89,90,91,92,54,56,58][S.mem]:on(S).filter(n=>isC(base(n))).at(-1)||0;
function tile(g,x,y,w,h,n){const c=HUE[n];g.fillStyle=`hsl(${c} 36% 34%)`;g.fillRect(x,y,w,h);g.fillStyle=`hsl(${c} 36% 45%)`;g.beginPath();g.moveTo(x,y+h);g.lineTo(x+w*.38,y+h*.36);g.lineTo(x+w*.62,y+h*.7);g.lineTo(x+w*.78,y+h*.5);g.lineTo(x+w,y+h);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${h*.15}px Barlow,Arial,sans-serif`;g.fillText('Input '+n,x+w/2,y+h*.27)}
const strip=(g,x,y,w,h,t,v)=>{g.save();g.font=`700 ${h*.07}px Barlow,Arial`;g.textAlign='center';g.textBaseline='middle';const m=mn(w*.96,g.measureText(t).width+h*.06),Y=y+h*v;g.fillStyle='#fff';g.fillRect(x+w/2-m/2,Y-h*.055,m,h*.11);g.fillStyle='#111';g.fillText(t,x+w/2,Y+h*.005,m-4);g.restore()};
function bus(g,x,y,w,h,S,b,ch){const a=b=='A',L=S.pm?[]:(a?S.fa:S.fb).filter((_,i)=>(a?S.ea:S.eb)[i]&&!isC(base((a?S.fa:S.fb)[i])));g.save();g.beginPath();g.rect(x,y,w,h);g.clip();tile(g,x,y,w,h,ch||(a?S.A:S.B));if(L.some(n=>base(n)=='NEGATIVE')){g.globalCompositeOperation='difference';g.fillStyle='#fff';g.fillRect(x,y,w,h);g.globalCompositeOperation='source-over'}if(L.length)strip(g,x,y,w,h,L.map(n=>M.FX[n]).join(' + '),a?.92:.8);g.restore()}
/* one picture changes into another: q from 0 to 1, step of a sequence st */
function change(g,x,y,w,h,n,q,old,nw,st){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();if(q<=0||q>=1){(q<=0?old:nw)(g,x,y);g.restore();return}
 if(n>221){const i=n-221,d=SL[i]||SEQ[i][st%SEQ[i].length],[a,b]=d;g.fillStyle='#000';g.fillRect(x,y,w,h);if(a&&!b){nw(g,x,y);old(g,x+a[0]*w*q,y+a[1]*h*q)}else{old(g,x+(a?a[0]*w*q:0),y+(a?a[1]*h*q:0));nw(g,x-b[0]*w*(1-q),y-b[1]*h*(1-q))}}
 else{old(g,x,y);const c=cv(Math.ceil(w),Math.ceil(h)),k=c.getContext('2d');nw(k,0,0);if(n>1&&n<218){k.globalCompositeOperation='destination-in';k.drawImage(mask(n,q),0,0,c.width,c.height);g.drawImage(c,x,y,w,h)}else{g.globalAlpha=q;g.drawImage(c,x,y,w,h);g.globalAlpha=1;if(n>1)strip(g,x,y,w,h,M.TR[n]+' (here drawn as a mix)',.12)}}g.restore()}
const ready=S=>S.pw&&!S.boot;
function pgm(g,x,y,w,h,S){g.fillStyle='#000';g.fillRect(x,y,w,h);if(!ready(S))return;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const n=S.T[S.tr-1],A=(g,X,Y)=>bus(g,X,Y,w,h,S,'A'),B=(g,X,Y)=>bus(g,X,Y,w,h,S,'B'),C=comp(S),o=S.o;
 if(S.bar)['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(x+w*i/7,y,w/7+1,h)});
 else if(C||S.pm){if(S.pm&&S.ap<1)change(g,x,y,w,h,n,S.ap,(g,X,Y)=>tile(g,X,Y,w,h,S.ao),A,S.sq);else A(g,x,y);
  if(o>0){g.save();g.globalAlpha=o;if(!C)B(g,x,y);else if(base(C)=='PinP'){const v=S.pip[C-89]||{},pw=(v.w??.4)*w,ph=(v.h??.4)*h,X=x+(w-pw)*(v.x??.85),Y=y+(h-ph)*(v.y??.85);if(pw>1&&ph>1){const c=cv(Math.ceil(pw),Math.ceil(ph));bus(c.getContext('2d'),0,0,pw,ph,S,'B');g.drawImage(c,X,Y,pw,ph)}}else strip(g,x,y,w,h,`${M.FX[C]}: input ${S.B}`,.5);g.restore()}}
 else if(S.from=='A')change(g,x,y,w,h,n,o,A,B,2*S.sq);else change(g,x,y,w,h,n,1-o,B,A,2*S.sq+1);
 if(S.tw){g.globalAlpha=S.tw[1];g.fillStyle=S.tw[0]?'#fff':'#000';g.fillRect(x,y,w,h)}
 const a=S.of==1?0:Math.abs(S.fa_??S.fd);if(a>0){g.globalAlpha=a;const v=(S.fa_??S.fd)<0?S.bl:S.wl;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,w,h)}g.restore()}

/* ---------- text on the preview ---------- */
const F='"M PLUS 1 Code",ui-monospace,Menlo,Consolas,monospace',CW=22,RH=36,X0=92,Y0=40;
function text(g,s,col,row,inv,edge){const x=X0+col*CW,y=Y0+row*RH;if(inv){g.fillStyle='#f2f2f2';g.fillRect(x,y-18,s.length*CW,RH)}g.font=`500 34px ${F}`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';for(let i=0;i<s.length;i++){const a=x+(i+.5)*CW;if(s[i]==' ')continue;if(s[i]=='█'){g.fillStyle='#f2f2f2';g.fillRect(x+i*CW,y-18,CW,RH);continue}g.save();g.translate(a,y+1);g.scale(1.08,1);if(edge&&!inv){g.lineWidth=7;g.strokeStyle='#0a0a0a';g.strokeText(s[i],0,0)}g.fillStyle=inv?'#0a0a0a':'#f2f2f2';g.fillText(s[i],0,0);g.restore()}}
const KN={STROBE:'STROB',NEGATIVE:'NEGA',COLRIZE:'COLRI','MULTI-HV':'MLTHV','MULTI-H':'MLTH','MULTI-V':'MLTV','MIRROR-HV':'MIRHV','MIRROR-H':'MIRH','MIRROR-V':'MIRV',CHROMAKEY:'C-KEY','W-LUMIKEY':'WLKEY','B-LUMIKEY':'BLKEY','PinP-':'PinP'};
const sfx=n=>{const m=/^(.*?)([\d*]*)$/.exec(M.FX[n]);return (KN[m[1]]||m[1].slice(0,5))+m[2]},str=n=>M.TR[n].replace(/^(M|S)Wipe/,'$1Wip'),stf=(n,b)=>{const q=M.TF[n];if(n==2)return 'Trans';if(n>32)return q.split('-')[b];if(n==1)return 'none';const m=/^(.*?\d) ?- ?(\d.*)$/.exec(q);return m[b+1]};
function status(g,S){const t=(s,c,r,i)=>text(g,s,c,r,i,1);if(!S.dm)return;if(S.vl)t('V-LINK',0,0,1);t(S.pv==5?'Output':'Input'+S.pv,9,0,1);
 if(!S.pm){t('BPM='+M.pad(S.bpm,3),0,1);t(['','BPMx1/4','BPMx1/2','BPMx1','BPMx2'][S.spd],9,1);t(`[${M.pad(S.bpm,3)}]`,9,2)}
 t(['','','B/W','Auto'][S.of],19,0);const p=Math.round((S.fd+1)*2);t('['+[0,1,2,3,4].map(i=>i==p?'C':'-').join('')+']',17,1);
 S.fa.forEach((n,i)=>t(sfx(n),0,4+i,S.ea[i]&&!S.pm));S.fb.forEach((n,i)=>t(sfx(n),18,4+i,S.eb[i]&&!S.pm));if(!S.pm){t('[---]',6,8);t('[---]',13,8)}
 S.T.forEach((n,i)=>t(i?str(n):str(n).padEnd(6),[2,9,16][i],9,S.tr==i+1));t(stf(S.tf,0),1,10);t('Memory='+S.mem,8,10);t(stf(S.tf,1),18,10);
 t(` ${S.A} `,2,11,1);const q=Math.round(S.f*9);t('['+Array.from({length:10},(_,i)=>i==q?'█':'-').join('')+']',6,11);t(` ${S.B} `,19,11,1)}
/* the preview: g is scaled to 720 x 480 */
function osd(g,w,h,S){g.save();g.scale(w/W,h/H);g.fillStyle='#000';g.fillRect(0,0,W,H);if(S.pw&&S.boot)text(g,S.pal?'PAL':'NTSC',11,5);else if(ready(S)){const u=S.ui;if(u&&u.np)strip(g,0,0,W,H,'This page is not pictured in the manual: see the list',.5);else if(u){text(g,u.title,0,0);if(u.note)text(g,u.note,12,1);if(u.up)text(g,'↑',u.ac,1);if(u.dn)text(g,'↓',u.ac,11);u.rows.forEach((r,i)=>r&&(r.b&&S.bk?0:text(g,r.t,r.c,2+i)));u.lab&&text(g,u.lab,1,2)}
 else{if(S.pv==5)pgm(g,0,0,W,H,S);else tile(g,0,0,W,H,S.pv);status(g,S)}}g.restore()}

/* ---------- lights: a colour, or two colours to blink between ---------- */
function lights(S){const L={},P=ready(S),b=c=>[c,OFF];for(let i=1;i<5;i++){L['a'+i]=P&&S.A==i?RED:OFF;L['b'+i]=P&&S.B==i?RED:OFF;for(const [k,E,X,l] of [['ea',S.ea,S.fa,S.la],['eb',S.eb,S.fb,S.lb]])L[k+i]=P&&!S.pm&&E[i-1]?/\*/.test(M.FX[X[i-1]])&&l==i-1?b(GRN):GRN:OFF}
 for(let i=1;i<4;i++)L['t'+i]=P&&S.tr==i?GRN:OFF;for(let i=1;i<6;i++)L['p'+i]=P&&S.pv==i?RED:OFF;L.sync=P&&S.sync?RED:OFF;L.menu=P&&S.menu?RED:OFF;L.fade=P?S.fd?b(RED):GRN:OFF;return L}
/* what the BPM display shows */
const disp=S=>!ready(S)?'':S.pm?S.tm.toFixed(1):String(S.bpm);
window.V4={start,pgm,osd,lights,disp,comp,on,base,mask,ready,OFF,RED,GRN};
}
