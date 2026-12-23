/* XS-42H: the lights of the buttons, and the two screens on the outputs. Used by the 3D model and the practice panel. Everything in S is plain data.
   Menu: place, size and letters from the picture on Reference Manual page 20 and the enlarged ones on pages 6 to 19. Questions: pages 7, 13 and 14. Button colours: pages 3, 6, 8, 9 and 24, and Roland's photos. */
{
const C={off:'#9a9d9e',red:'#ff2f22',green:'#12bd3c',yellow:'#ffd42a',led:'#4a4d4f'};
/* v = what each output shows: {c: button 1 to 5, k: picture, i: input scaling, o: output scaling}. fr = what it came from, t = progress, md = 'mix' or 'black' */
const G0=()=>({ty:'Full',z:100,fh:0,fv:0,ph:0,pv:0}),start=()=>({pw:1,A:[1,2],v:[{c:1,k:'h1',i:G0(),o:G0()},{c:2,k:'h2',i:G0(),o:G0()}],fr:[null,null],t:[0,0],md:['mix','mix'],sig:[1,1,1,1],lit:[1,1,1,1],st:[0,0,0],sm:0,n:1,lk:0,mo:0,dim:8,pat:'',menu:null,dlg:null,kn:{}});
function lights(S){const L={li:C.led,ma:C.led};if(!S.pw){for(const r of 'ab')for(let i=1;i<6;i++)L[r+i]=C.off;L.lock=L.scene=C.off;return L}
 for(const [q,r] of [[0,'a'],[1,'b']])for(let i=1;i<6;i++)L[r+i]=S.sm?q*5+i==S.n?C.yellow:C.off:S.A[q]==i?C.red:i==5||S.lit[i-1]?C.green:C.off;
 L.lock=S.lk?C.red:C.off;L.scene=S.mo?C.red:S.sm?C.green:C.off;
 if(S.dim<8){const f=.3+.7*(S.dim-1)/7;for(const k in L)if(L[k]!=C.off&&L[k]!=C.led)L[k]='#'+[1,3,5].map(j=>Math.round(parseInt(L[k].slice(j,j+2),16)*f+20*(1-f)).toString(16).padStart(2,'0')).join('')}return L}
/* a plain tile with the name of the source stands in for every picture */
const HUE={h1:8,h2:205,h3:140,h4:282,s0:42,s1:320,s2:172},nm=k=>k[0]=='h'?'HDMI '+k[1]:'STILL IMAGE'+(+k[1]?+k[1]+1:'');
function tile(g,x,y,w,h,k){const c=HUE[k];g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=`hsl(${c} 34% 36%)`;g.fillRect(x,y,w,h);g.fillStyle=`hsl(${c} 34% 46%)`;g.beginPath();g.moveTo(x,y+h);g.lineTo(x+w*.38,y+h*.36);g.lineTo(x+w*.62,y+h*.7);g.lineTo(x+w*.78,y+h*.5);g.lineTo(x+w,y+h);g.fill();
 g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${h*.12}px Barlow,Arial,sans-serif`;g.fillText(nm(k),x+w*.72,y+h*.22);g.restore()}
/* scaling: sizes and positions in dots of a 1920 x 1080 picture, counted from the middle */
const box=(b,q)=>{const z=q.z/100,w=b[2]*z+q.fh/1920,h=b[3]*z+q.fv/1080,cx=(b[0]+b[2]/2-.5)*z+.5+q.ph/1920,cy=(b[1]+b[3]/2-.5)*z+.5+q.pv/1080;return [cx-w/2,cy-h/2,w,h]};
function view(g,x,y,w,h,v,S,al){if(!v||al<=0||!v.k||v.k[0]=='h'&&!S.sig[v.k[1]-1]||v.k[0]=='s'&&!S.st[v.k[1]])return;const b=box(box([0,0,1,1],v.i),v.o);if(b[2]<=0||b[3]<=0)return;g.globalAlpha=al;tile(g,x+b[0]*w,y+b[1]*h,b[2]*w,b[3]*h,v.k);g.globalAlpha=1}
const FT='"Noto Sans Mono","DejaVu Sans Mono",Menlo,Consolas,monospace';
const put=(g,s,x,y,sz,cw,f)=>{g.fillStyle=f;g.textBaseline='middle';g.textAlign='center';g.font=`600 ${sz}px ${FT}`;[...s].forEach((q,i)=>{if(q==' ')return;const m=g.measureText(q).width;g.save();g.translate(x+(i+.5)*cw,y);if(m>cw*1.04)g.scale(cw*1.04/m,1);g.fillText(q,0,0);g.restore()})};
/* text on a fixed grid of 26 letters: {r: line, c: column, s: text, h: chosen} */
function menu(g,x,y,w,h,m){const u=w/484,X=x+12*u,Y=y+9*u,cw=9.12*u,rh=19.6*u,sz=16.2*u;g.fillStyle='rgba(48,48,118,.76)';g.fillRect(X,Y,251*u,252*u);for(const q of m){const a=X+q.c*cw,b=Y+q.r*rh;if(q.h){g.fillStyle='#fff';g.fillRect(a-1*u,b+1*u,q.s.length*cw+2*u,rh-1*u)}put(g,q.s,a,b+rh/2+.6*u,sz,cw,q.h?'#2a2a3a':'#fff')}}
/* the question in a white frame. Where it stands on the screen is not pictured */
function ask(g,x,y,w,h,d){const u=w/484,cw=9.12*u,rh=19.6*u,sz=16.2*u,X=x+16*u,Y=y+206*u,W=235*u,H=47*u;g.fillStyle='#50525b';g.fillRect(X,Y,W,H);g.strokeStyle='#fff';g.lineWidth=2*u;g.strokeRect(X+2*u,Y+2*u,W-4*u,H-4*u);
 const T=(s,c,r,on)=>{const a=X+c*cw,b=Y+4*u+r*rh;if(on){g.fillStyle='#fff';g.fillRect(a-u,b+u,s.length*cw+2*u,rh-u)}put(g,s,a,b+rh/2+.6*u,sz,cw,on?'#2a2a3a':'#fff')};T(d.l,.7,0);if(d.v)T(d.v,24.6-d.v.length,0,d.i==0);T('Cancel',9.8,1,d.i==1);T('Execute',17.6,1,d.i==2)}
function draw(g,x,y,w,h,S,n){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='#000';g.fillRect(x,y,w,h);if(S.pw){const t=S.t[n];
 if(S.pat){g.fillStyle='#2b2f31';g.fillRect(x,y,w,h);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${h*.075}px Barlow,Arial`;g.fillText('Test pattern: '+S.pat,x+w*.5,y+h*.9,w*.94)}
 else if(!S.fr[n])view(g,x,y,w,h,S.v[n],S,1);else if(S.md[n]=='black')t<.5?view(g,x,y,w,h,S.fr[n],S,1-2*t):view(g,x,y,w,h,S.v[n],S,2*t-1);else{view(g,x,y,w,h,S.fr[n],S,S.v[n].k?1:1-t);view(g,x,y,w,h,S.v[n],S,t)}
 if(n==1&&S.menu)menu(g,x,y,w,h,S.menu);if(n==1&&S.dlg)ask(g,x,y,w,h,S.dlg)}g.restore()}
window.X42={start,lights,draw,C,G0,nm};
}
