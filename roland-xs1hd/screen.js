/* XS-1HD: the lights of the panel, and the pictures on the four outputs in the three screen modes. Used by the 3D model and the practice panel. Everything in S is plain data.
   Menu: place, size and letters from the pictures on Reference Manual page 2 and Owner's Manual pages 10 to 23. Button colours: Owner's Manual pages 6, 7, 14, 15, 17, 20 and 21, and Roland's photos. */
{
const C={off:'#a3aaae',white:'#ffffff',red:'#ff1008',green:'#0be018',magenta:'#ff35d8',cyan:'#35e0ff',yellow:'#ffe02a',led:'#8b989f'};
/* x = chosen input of the four rows (0 to 3). cf = how far each row is faded to the background colour (0 to 1), cd = where it goes. tr = a running change per row {f: from, t: progress, bg: through the background colour} */
const G0=()=>({z:100,fh:0,fv:0,ph:0,pv:0}),start=()=>({pw:1,mode:'Matrix',x:[0,1,2,3],cf:[0,0,0,0],cd:[0,0,0,0],tr:[0,0,0,0],asg:[0,1,2,3],lay:[0,0,1,1],f:0,fd:0,pin:0,cm:'PinP & Key',src:[1,2,3,4].map(i=>'h'+i),ig:[G0(),G0(),G0(),G0()],og:[G0(),G0(),G0(),G0()],win:[],pw2:null,key:0,bg:'#000',bt:0,sig:[1,1,1,1],pat:'',menu:null,mh:0,hdcp:0,q:null,mm:'',has:[],cur:1,st:[],lv:[],mv:0,dim:8,bl:0,kn:{}});
const ST={Mix:C.magenta,Follow:C.cyan,Mute:C.yellow},W=[1,2,3,4],LVL=[[127,'red'],[120,'yellow'],[110,'green'],[100,'red'],[90,'yellow'],[80,'green'],[70,'red'],[60,'yellow'],[50,'green'],[40,'red'],[30,'yellow'],[20,'green']];
/* does a row do something in this mode? */
const used=(S,r)=>S.mode=='Matrix'?S.asg.includes(r):S.mode=='Split'?!!S.lay[r]:r>0;
function lights(S){const L={auto:C.off,mem:C.off,menu:C.off,ent:C.off,vid:C.off,aud:C.off,hdcp:C.led,mSwitcher:C.led,mSplit:C.led,mMatrix:C.led,meter:C.led},X=(r,c,v)=>L['x'+(r+1)+(c+1)]=v;
 for(let r=0;r<4;r++){L['c'+(r+1)]=C.off;for(let c=0;c<4;c++)X(r,c,C.off)}if(!S.pw)return L;
 L['m'+S.mode]=C.green;if(S.hdcp)L.hdcp=C.red;if(S.mo)L.menu=C.green;
 if(S.mm){const on=S.mm=='save'?C.red:C.green;L.mem=on;for(let i=0;i<16;i++)X(i>>2,i%4,i+1==S.cur?on:S.has[i]?C.white:C.off)}
 else if(S.q?.t=='v'){L.vid=C.white;for(const [i,k] of S.q.it.entries())if(k)X(i>>2,i%4,k==S.q.k?C.red:C.white);if(S.q.n)for(let c=0;c<4;c++)X(3,c,c==S.q.c?C.red:C.white)}
 else if(S.q?.t=='a'){L.aud=C.white;for(let c=0;c<4;c++)X(3,c,S.q.c==c&&S.bl?C.off:ST[S.st[c]]);L.auto=S.q.c==4&&S.bl?C.off:ST[S.st[4]];const v=S.lv[S.q.c];for(let r=0;r<4;r++){const q=LVL.slice(r*3,r*3+3).find(q=>v>=q[0]);if(q)L['c'+(r+1)]=C[q[1]]}}
 else{for(let r=0;r<4;r++)if(used(S,r)){for(let c=0;c<4;c++)X(r,c,S.src[c]?C.white:C.off);const sw=S.mode=='Switcher';X(r,S.x[r],sw&&(r==3||r==1&&S.cm!='AUX'&&!S.pin)?C.green:C.red);L['c'+(r+1)]=S.cf[r]!=S.cd[r]?(S.mode=='Split'?C.red:S.bl?C.off:C.red):S.cd[r]?C.red:C.white}
  if(S.mode=='Switcher')L.auto=C.white}
 if(S.dim<8){const f=.3+.7*(S.dim-1)/7;for(const k in L)if(L[k]!=C.off&&L[k]!=C.led)L[k]='#'+[1,3,5].map(j=>Math.round(parseInt(L[k].slice(j,j+2),16)*f+20*(1-f)).toString(16).padStart(2,'0')).join('')}return L}
/* a plain tile with the name of the source stands in for every picture */
const HUE={h1:8,h2:205,h3:140,h4:282,s:42},nm=k=>k[0]=='h'?'HDMI '+k[1]:'STILL IMAGE';
function tile(g,x,y,w,h,k,key){const c=HUE[k];g.save();g.beginPath();g.rect(x,y,w,h);g.clip();if(!key){g.fillStyle=`hsl(${c} 34% 36%)`;g.fillRect(x,y,w,h)}g.fillStyle=`hsl(${c} 34% 46%)`;g.beginPath();g.moveTo(x,y+h);g.lineTo(x+w*.38,y+h*.36);g.lineTo(x+w*.62,y+h*.7);g.lineTo(x+w*.78,y+h*.5);g.lineTo(x+w,y+h);g.fill();
 g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${h*.12}px Barlow,Arial,sans-serif`;g.fillText(nm(k),x+w*.5,y+h*.19);g.restore()}
/* scaling: sizes and positions in dots of a 1920 x 1080 picture, counted from the middle */
const box=(b,q)=>{const z=q.z/100,w=b[2]*z+q.fh/1920,h=b[3]*z+q.fv/1080,cx=(b[0]+b[2]/2-.5)*z+.5+q.ph/1920,cy=(b[1]+b[3]/2-.5)*z+.5+q.pv/1080;return [cx-w/2,cy-h/2,w,h]};
/* input i in rectangle R (view = zoom and shift inside a window) */
function pic(g,R,i,S,v,key){if(!key){g.fillStyle='#000';g.fillRect(...R)}const k=S.src[i];if(!k)return;const z=(v?.[0]??100)/100,b=box([0,0,1,1],S.ig[i]),vx=.5+(v?.[1]||0)/100-z/2,vy=.5+(v?.[2]||0)/100-z/2;if(b[2]>0&&b[3]>0){g.save();g.beginPath();g.rect(...R);g.clip();tile(g,R[0]+(vx+b[0]*z)*R[2],R[1]+(vy+b[1]*z)*R[3],b[2]*z*R[2],b[3]*z*R[3],k,key);g.restore()}}
const wash=(g,R,c,a)=>{if(a<=0)return;g.save();g.globalAlpha*=a;g.fillStyle=c;g.fillRect(...R);g.restore()};
/* the picture of one row, with its running change. bt: the background colour counts as transparent (split mode at 1920 x 1200) */
function row(g,R,r,S,v,key,bt){const q=S.tr[r],D=(i,a)=>{if(a<=0)return;g.save();g.globalAlpha*=a;pic(g,R,i,S,v,key);g.restore()};if(!q)return D(S.x[r],1);if(!q.bg){D(q.f,1);D(S.x[r],q.t);return}const a=q.t<.5?2*q.t:2-2*q.t,i=q.t<.5?q.f:S.x[r];if(bt)return D(i,1-a);D(i,1);wash(g,R,S.bg,a)}
/* w = [width, height, x, y, view zoom, view x, view y], all in percent */
function win(g,R,w,f){const ww=w[0]/100*R[2],hh=w[1]/100*R[3],q=[R[0]+(.5+w[2]/100)*R[2]-ww/2,R[1]+(.5+w[3]/100)*R[3]-hh/2,ww,hh];if(ww<=0||hh<=0)return;f(q,w.slice(4))}
function draw(g,x,y,w,h,S,n){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='#000';g.fillRect(x,y,w,h);if(S.pw){const o=box([0,0,1,1],S.og[S.mode=='Matrix'?n-1:0]),R=[x+o[0]*w,y+o[1]*h,o[2]*w,o[3]*h];
 if(S.pat){g.fillStyle='#2b2f31';g.fillRect(x,y,w,h);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${h*.075}px Barlow,Arial`;g.fillText('Test pattern: '+S.pat,x+w*.5,y+h*.9,w*.94)}
 else if(S.mode=='Matrix'){const r=S.asg[n-1];if(r<0){g.fillStyle='#9aa4a8';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${h*.09}px Barlow,Arial`;g.fillText('no signal',x+w/2,y+h/2)}else{row(g,R,r,S);wash(g,[x,y,w,h],S.bg,S.cf[r])}}
 else if(S.mode=='Split'){for(let r=3;r>=0;r--)if(S.lay[r]&&S.cf[r]<1)win(g,R,S.win[r],(q,v)=>{g.save();g.globalAlpha=1-S.cf[r];row(g,q,r,S,v,r==0&&S.key,S.bt);g.restore()})}
 else if(n==4)for(let i=0;i<4;i++){const q=[x+(i%2)*w/2,y+(i>>1)*h/2,w/2,h/2];pic(g,q,i,S);if(i==S.x[2]&&S.cf[2]<1){g.strokeStyle='#ff2a1c';g.lineWidth=h*.018;g.strokeRect(q[0]+h*.009,q[1]+h*.009,q[2]-h*.018,q[3]-h*.018)}}
 else if(n==3&&S.cm=='AUX')pic(g,R,S.x[1],S);
 else{const T=()=>{pic(g,R,S.x[2],S);if(S.f>0){g.save();g.globalAlpha=S.f;pic(g,R,S.x[3],S);g.restore()}};T();if(S.cm!='AUX'&&(n==2||S.pin))win(g,R,S.pw2,(q,v)=>pic(g,q,S.x[1],S,v,S.key));wash(g,[x,y,w,h],S.bg,S.cf[2])}
 if(n==4&&S.menu)menu(g,x,y,w,h,S.menu)}g.restore()}
const FT='"Noto Sans Mono","DejaVu Sans Mono",Menlo,Consolas,monospace';
const put=(g,s,x,y,sz,cw,f)=>{g.fillStyle=f;g.textBaseline='middle';g.textAlign='center';g.font=`600 ${sz}px ${FT}`;[...s].forEach((q,i)=>{if(q==' ')return;const m=g.measureText(q).width;g.save();g.translate(x+(i+.5)*cw,y);if(m>cw*1.04)g.scale(cw*1.04/m,1);g.fillText(q,0,0);g.restore()})};
/* text on a fixed grid of 26 letters: {r: line, c: column, s: text, h: chosen} */
function menu(g,x,y,w,h,m){const u=w/484,X=x+12*u,Y=y+9.3*u,cw=9.12*u,rh=19.6*u,sz=16.2*u,n=Math.max(...m.map(q=>q.r));g.fillStyle='rgba(96,97,103,.86)';g.fillRect(X,Y,251*u,Math.max(163,(n+1.3)*19.6)*u);for(const q of m){const a=X+q.c*cw,b=Y+q.r*rh;if(q.h){g.fillStyle='#fff';g.fillRect(a-.5*u,b+1*u,q.s.length*cw+1*u,rh-1*u)}put(g,q.s,a,b+rh/2+.6*u,sz,cw,q.h?'#1c1c20':'#fff')}}
window.X1={start,lights,draw,C,G0,nm,used};
}
