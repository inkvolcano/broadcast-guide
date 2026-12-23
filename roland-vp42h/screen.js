/* VP-42H: the lights of the buttons, and the picture on the outputs with its four layers. Used by the 3D model and the practice panel. Everything in S is plain data.
   Menu: place, size and letters from the picture on Reference Manual page 20 and the enlarged ones on pages 7 to 19 (they show the XS-42H). Questions: pages 7, 13 and 14. Button colours: pages 3, 6, 8, 9 and 24, and Roland's photos. */
{
const C={off:'#9a9d9e',red:'#ff2f22',green:'#12bd3c',yellow:'#ffd42a',led:'#4a4d4f'};
/* L = the four layers, 1 on top: {on, c: channel 1 to 5, k: picture, i: input scaling, w: window [width, height, x, y], v: view [zoom, x, y], key}. o = output scaling. fr = the scene it came from, t = progress, md = 'motion', 'fade' or 'black' */
const G0=()=>({ty:'Full',z:100,fh:0,fv:0,ph:0,pv:0}),layer=(on,c,w,z)=>({on,c,k:'h'+c,i:G0(),w,v:[z,0,0],key:0});
/* The small pictures under buttons 1 to 5 show the kind of layout. The numbers, the order of the layers and scenes 6 to 10 are made for practice: the manual does not print them. */
const F=[100,100,0,0],LAY=n=>({1:[[1,[30,30,28,24],30],[1,F,100],[0,F,100],[0,F,100]],2:[[1,[50,100,-25,0],100],[1,[50,100,25,0],100],[0,F,100],[0,F,100]],3:[[1,[60,100,-20,0],100],[1,[40,33.4,30,-33.3],40],[1,[40,33.4,30,0],40],[1,[40,33.4,30,33.3],40]],4:[[1,[50,50,-25,-25],50],[1,[50,50,25,-25],50],[1,[50,50,-25,25],50],[1,[50,50,25,25],50]],5:[[1,F,100],[1,F,100],[0,F,100],[0,F,100]]}[n]||[[1,F,100],[0,F,100],[0,F,100],[0,F,100]]);
const start=()=>({pw:1,L:LAY(1).map((q,i)=>layer(q[0],i+1,q[1],q[2])),o:G0(),fr:null,t:0,md:'motion',sig:[1,1,1,1],st:[0,0,0],inp:0,ly:1,n:1,lk:0,mo:0,dim:8,pat:'',menu:null,dlg:null,kn:{}});
function lights(S){const L={li:C.led,ma:C.led};for(let i=1;i<11;i++)L['s'+i]=C.off;L.lock=L.inp=C.off;if(!S.pw)return L;
 if(S.inp){for(let i=1;i<5;i++)L['s'+i]=i==S.ly?C.yellow:C.green;for(let i=1;i<6;i++)L['s'+(5+i)]=S.L[S.ly-1].c==i?C.red:C.green}else L['s'+S.n]=C.yellow;
 L.lock=S.lk?C.red:C.off;L.inp=S.mo?C.red:S.inp?C.green:C.off;
 if(S.dim<8){const f=.3+.7*(S.dim-1)/7;for(const k in L)if(L[k]!=C.off&&L[k]!=C.led)L[k]='#'+[1,3,5].map(j=>Math.round(parseInt(L[k].slice(j,j+2),16)*f+20*(1-f)).toString(16).padStart(2,'0')).join('')}return L}
/* a plain tile with the name of the source stands in for every picture */
const HUE={h1:8,h2:205,h3:140,h4:282,s0:42,s1:320,s2:172},nm=k=>k[0]=='h'?'HDMI '+k[1]:'STILL IMAGE'+(+k[1]?+k[1]+1:'');
function tile(g,x,y,w,h,k,key){const c=HUE[k];g.save();g.beginPath();g.rect(x,y,w,h);g.clip();if(!key){g.fillStyle=`hsl(${c} 34% 36%)`;g.fillRect(x,y,w,h)}g.fillStyle=`hsl(${c} 34% 46%)`;g.beginPath();g.moveTo(x,y+h);g.lineTo(x+w*.38,y+h*.36);g.lineTo(x+w*.62,y+h*.7);g.lineTo(x+w*.78,y+h*.5);g.lineTo(x+w,y+h);g.fill();
 g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${h*.12}px Barlow,Arial,sans-serif`;g.fillText(nm(k),x+w*.5,y+h*.19);g.restore()}
/* scaling: sizes and positions in dots of a 1920 x 1080 picture, counted from the middle. box(b, q) works in parts of the screen */
const box=(b,q)=>{const z=q.z/100,w=b[2]*z+q.fh/1920,h=b[3]*z+q.fv/1080,cx=(b[0]+b[2]/2-.5)*z+.5+q.ph/1920,cy=(b[1]+b[3]/2-.5)*z+.5+q.pv/1080;return [cx-w/2,cy-h/2,w,h]};
/* one layer: a window with the picture inside. No signal, or black: a black window */
const has=(L,S)=>L.k&&(L.k[0]=='h'?S.sig[L.k[1]-1]:S.st[L.k[1]]);
function one(g,L,S,al,top,R){if(!L.on||al<=0)return;const X=u=>R[0]+u*R[2],Y=u=>R[1]+u*R[3],[sw,sh,px,py]=L.w.map(q=>q/100),wx=.5+px-sw/2,wy=.5+py-sh/2,key=top&&L.key;g.save();g.globalAlpha=al;g.beginPath();g.rect(X(wx),Y(wy),sw*R[2],sh*R[3]);g.clip();if(!key){g.fillStyle='#000';g.fillRect(X(wx),Y(wy),sw*R[2],sh*R[3])}
 if(has(L,S)){const z=L.v[0]/100,b=box([0,0,1,1],L.i),vx=.5+px+L.v[1]/100-z/2,vy=.5+py+L.v[2]/100-z/2;if(b[2]>0&&b[3]>0)tile(g,X(vx+b[0]*z),Y(vy+b[1]*z),b[2]*z*R[2],b[3]*z*R[3],L.k,key)}g.restore()}
const mixA=(a,b,t)=>a.map((q,i)=>q+(b[i]-q)*t),eq=(a,b)=>JSON.stringify(a)==JSON.stringify(b);
function pic(g,x,y,w,h,S){const at=o=>{const b=box([0,0,1,1],o);return [x+b[0]*w,y+b[1]*h,b[2]*w,b[3]*h]},all=(q,al)=>{const c=at(q.o);for(let i=3;i>=0;i--)one(g,q.L[i],S,1,i==0,c);if(al<1){g.fillStyle=`rgba(0,0,0,${1-al})`;g.fillRect(x,y,w,h)}};
 if(!S.fr)return all(S,1);const t=S.t;if(S.md=='black')return t<.5?all(S.fr,1-2*t):all(S,2*t-1);
 for(let i=3;i>=0;i--){const a=S.fr.L[i],b=S.L[i],ra=at(S.fr.o),rb=at(S.o);if(eq([a,ra],[b,rb]))one(g,b,S,1,i==0,rb);else if(S.md=='motion'&&a.on&&b.on){const m={w:mixA(a.w,b.w,t),v:mixA(a.v,b.v,t)},R=mixA(ra,rb,t);if(a.k!=b.k||a.key!=b.key||!eq(a.i,b.i))one(g,{...a,...m},S,1,i==0,R),one(g,{...b,...m},S,t,i==0,R);else one(g,{...b,...m},S,1,i==0,R)}else{one(g,a,S,1-t,i==0,ra);one(g,b,S,t,i==0,rb)}}}
const FT='"Noto Sans Mono","DejaVu Sans Mono",Menlo,Consolas,monospace';
const put=(g,s,x,y,sz,cw,f)=>{g.fillStyle=f;g.textBaseline='middle';g.textAlign='center';g.font=`600 ${sz}px ${FT}`;[...s].forEach((q,i)=>{if(q==' ')return;const m=g.measureText(q).width;g.save();g.translate(x+(i+.5)*cw,y);if(m>cw*1.04)g.scale(cw*1.04/m,1);g.fillText(q,0,0);g.restore()})};
/* text on a fixed grid of 26 letters: {r: line, c: column, s: text, h: chosen} */
function menu(g,x,y,w,h,m){const u=w/484,X=x+12*u,Y=y+9*u,cw=9.12*u,rh=19.6*u,sz=16.2*u;g.fillStyle='rgba(48,48,118,.76)';g.fillRect(X,Y,251*u,252*u);for(const q of m){const a=X+q.c*cw,b=Y+q.r*rh;if(q.h){g.fillStyle='#fff';g.fillRect(a-1*u,b+1*u,q.s.length*cw+2*u,rh-1*u)}put(g,q.s,a,b+rh/2+.6*u,sz,cw,q.h?'#2a2a3a':'#fff')}}
/* the question in a white frame. Where it stands on the screen is not pictured */
function ask(g,x,y,w,h,d){const u=w/484,cw=9.12*u,rh=19.6*u,sz=16.2*u,X=x+16*u,Y=y+206*u,W=235*u,H=47*u;g.fillStyle='#50525b';g.fillRect(X,Y,W,H);g.strokeStyle='#fff';g.lineWidth=2*u;g.strokeRect(X+2*u,Y+2*u,W-4*u,H-4*u);
 const T=(s,c,r,on)=>{const a=X+c*cw,b=Y+4*u+r*rh;if(on){g.fillStyle='#fff';g.fillRect(a-u,b+u,s.length*cw+2*u,rh-u)}put(g,s,a,b+rh/2+.6*u,sz,cw,on?'#2a2a3a':'#fff')};T(d.l,.7,0);if(d.v)T(d.v,24.6-d.v.length,0,d.i==0);T('Cancel',9.8,1,d.i==1);T('Execute',17.6,1,d.i==2)}
function draw(g,x,y,w,h,S,n){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='#000';g.fillRect(x,y,w,h);if(S.pw){
 if(S.pat){g.fillStyle='#2b2f31';g.fillRect(x,y,w,h);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${h*.075}px Barlow,Arial`;g.fillText('Test pattern: '+S.pat,x+w*.5,y+h*.9,w*.94)}
 else pic(g,x,y,w,h,S);
 if(n==1&&S.menu)menu(g,x,y,w,h,S.menu);if(n==1&&S.dlg)ask(g,x,y,w,h,S.dlg)}g.restore()}
window.V42={start,lights,draw,C,G0,LAY,nm};
}
