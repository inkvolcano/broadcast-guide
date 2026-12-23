/* V-1-4K: what the external multi-view monitor shows, how a menu page looks, and which buttons are lit. Used by the 3D model and the practice panel.
   Multi-view: Reference Manual pages 8 and 22. Menu pages: the pictures on pages 9 to 47. Button colours: pages 4, 5, 9, 15, 16, 20 and 23 to 26 (text and drawings). */
{
const C={off:'#a9acaf',white:'#f4f5f5',red:'#ff4040',green:'#00c94a',yellow:'#ffd52b',cyan:'#35e0f0',dark:'#7d8083'};
/* A, B = buttons chosen on PGM/A and PST/B. ab = A/B mode, side = bus on the output in that mode. t = progress of a transition. pa = inset on the output, ta = its progress */
const start=()=>({pw:1,A:1,B:2,ab:0,side:0,t:0,f:0,busy:0,cutl:0,pat:'MIX',wp:{k:'HORIZONTAL',r:0},fade:0,fb:0,src:['HDMI IN 1','HDMI IN 2','HDMI IN 3','HDMI IN 4','HDMI IN 5','STILL 1','STILL 2','BLACK'],still:[0,0],
 roi:0,rois:[1,2,3,4].map(()=>({z:100,h:0,v:0})),pip:0,pa:0,w:{h:-40,v:-40,s:35,ch:100,cv:100,vh:0,vv:0,z:100,b:3,c:'WHITE',key:0},split:0,sp:{k:'SPLIT V',a:0,b:0,c:0,w:3,col:'WHITE'},fk:0,dv:0,dp:0,da:0,dm:255,dsrc:'STILL 1',cap:0,bank:'A',mo:0,lab:1,tf:1,big:0,lay:'PVW/PGM',lk:0,menu:null});
const HUE=[8,205,40,285,165],COL={WHITE:'#fff',YELLOW:'#ff0',CYAN:'#0ff',GREEN:'#0f0',MAGENTA:'#f0f',RED:'#f00',BLUE:'#00f',BLACK:'#000',CUSTOM:'#888'};
const short=n=>n.replace('HDMI IN','HDMI');
/* a plain tile with the name of the source stands in for every picture */
function tile(g,x,y,w,h,S,n){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle='#000';g.fillRect(x,y,w,h);const q=/^HDMI IN (\d)/.exec(n),st=/^STILL (\d)/.exec(n),r=/^ROI (\d)/.exec(n);
 if(r){const o=S.rois[r[1]-1],k=o.z/100,W=w*k,H=h*k;tile(g,x+(w-W)/2-o.h*w/1920*k,y+(h-H)/2-o.v*h/1080*k,W,H,S,'HDMI IN 1');g.restore();return}
 if(q||st&&S.still[st[1]-1]){const c=q?HUE[q[1]-1]:HUE[S.still[st[1]-1]-1];g.fillStyle=`hsl(${c} 34% 36%)`;g.fillRect(x,y,w,h);g.fillStyle=`hsl(${c} 34% 46%)`;g.beginPath();g.moveTo(x,y+h);g.lineTo(x+w*.38,y+h*.36);g.lineTo(x+w*.62,y+h*.7);g.lineTo(x+w*.78,y+h*.5);g.lineTo(x+w,y+h);g.fill();
  g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${h*.16}px Barlow,Arial,sans-serif`;g.fillText(q?'Input '+q[1]:'Still '+st[1],x+w/2,y+h*.28)}g.restore()}
const scene=(g,x,y,w,h,S,n)=>tile(g,x,y,w,h,S,S.src[n-1]||'');
const wipe=(g,x,y,w,h,p,k,r)=>{const a=p*w,b=p*h;g.beginPath();const R=(X,Y,W,H)=>g.rect(X,Y,W,H);if(k=='VERTICAL')R(x,r?y+h-b:y,w,b);else if(k=='H-CENTER')R(x+(w-a)/2,y,a,h);else if(k=='V-CENTER')R(x,y+(h-b)/2,w,b);else if(k=='UPPER LEFT')R(x,y,a,b);else if(k=='UPPER RIGHT')R(x+w-a,y,a,b);else if(k=='LOWER LEFT')R(x,y+h-b,a,b);else if(k=='LOWER RIGHT')R(x+w-a,y+h-b,a,b);else if(k=='BOX')R(x+(w-a)/2,y+(h-b)/2,a,b);else R(r?x+w-a:x,y,a,h)};
/* inset: positions count from the middle of the picture, 50 % is the edge */
function inset(g,x,y,w,h,S,n){const q=S.w,W=w*q.s/100*q.ch/100,H=h*q.s/100*q.cv/100,cx=x+w/2+w*q.h/100,cy=y+h/2+h*q.v/100;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.save();g.beginPath();g.rect(cx-W/2,cy-H/2,W,H);g.clip();const fw=w*q.s/100*q.z/100,fh=h*q.s/100*q.z/100;scene(g,cx-fw/2+fw*q.vh/100,cy-fh/2+fh*q.vv/100,fw,fh,S,n);g.restore();
 if(q.b&&!q.key){g.lineWidth=Math.max(1,q.b*w/900);g.strokeStyle=COL[q.c];g.strokeRect(cx-W/2,cy-H/2,W,H)}g.restore()}
function splitp(g,x,y,w,h,S){const p=S.sp,V=p.k=='SPLIT V',c=.5+p.c/100,L=V?w:h,m=L*c,half=(n,off,a,b)=>{g.save();g.beginPath();V?g.rect(x+a,y,b-a,h):g.rect(x,y+a,w,b-a);g.clip();const d=(a+b)/2-L/2+off/100*L;scene(g,V?x+d:x,V?y:y+d,w,h,S,n);g.restore()};half(S.A,p.a,0,m);half(S.B,p.b,m,L);if(p.w){const t=Math.max(1,p.w*w/900);g.fillStyle=COL[p.col];V?g.fillRect(x+m-t/2,y,t,h):g.fillRect(x,y+m-t/2,w,t)}}
function dsk(g,x,y,w,h,S,al){g.save();g.globalAlpha*=al*(S.dm/255);const t='DSK: '+(S.fk?'HDMI 5':S.dsrc);g.font=`700 ${h*.09}px Barlow,Arial`;g.textAlign='center';g.textBaseline='middle';const m=g.measureText(t).width+h*.1,Y=y+h*.72;g.fillStyle='#fff';g.fillRect(x+w/2-m/2,Y-h*.07,m,h*.14);g.fillStyle='#111';g.fillText(t,x+w/2,Y+h*.005);g.restore()}
const final=S=>S.ab&&S.side?S.B:S.A,next=S=>S.ab&&S.side?S.A:S.B;
function pgm(g,x,y,w,h,S){if(S.split)splitp(g,x,y,w,h,S);else if(S.pip){scene(g,x,y,w,h,S,S.A);const a=S.t>0?(S.pa?1-S.t:S.t):S.pa;if(a>0){g.save();g.globalAlpha=a;inset(g,x,y,w,h,S,S.B);g.restore()}}
 else{scene(g,x,y,w,h,S,final(S));if(S.t>0){const o=document.createElement('canvas');o.width=Math.ceil(w);o.height=Math.ceil(h);scene(o.getContext('2d'),0,0,o.width,o.height,S,next(S));g.save();if(S.pat=='MIX')g.globalAlpha=S.t;else{wipe(g,x,y,w,h,S.t,S.wp.k,S.wp.r);g.clip()}g.drawImage(o,x,y,w,h);g.restore()}}
 if(S.da>0)dsk(g,x,y,w,h,S,S.da);if(S.fade){g.save();g.globalAlpha=S.fade;g.fillStyle='#000';g.fillRect(x,y,w,h);g.restore()}}
function pvw(g,x,y,w,h,S){if(S.pip&&!S.split){scene(g,x,y,w,h,S,S.A);if(!S.pa)inset(g,x,y,w,h,S,S.B)}else scene(g,x,y,w,h,S,next(S));if(S.dv)dsk(g,x,y,w,h,S,1)}
const MF='"M PLUS 1 Code","DejaVu Sans Mono",Menlo,Consolas,monospace';
function draw(g,w,h,S){g.save();g.fillStyle='#000';g.fillRect(0,0,w,h);if(!S.pw){g.restore();return}g.scale(w/960,h/540);
 const lab=(n,x,y,a,b)=>{if(!S.lab)return;g.font=`600 24px ${MF}`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='#000';g.lineJoin='round';g.strokeText(n,x+a/2,y+b-15);g.fillStyle='#fff';g.fillText(n,x+a/2,y+b-15)};
 const R=S.lay!='PVW/PGM',px=R?480:0,gx=R?0:480;pvw(g,px,0,480,270,S);pgm(g,gx,0,480,270,S);if(!S.roi){lab('PVW',px,0,480,270);lab('PGM',gx,0,480,270)}
 const red=n=>S.pw&&(n==final(S)||S.split&&(n==S.A||n==S.B)||S.pip&&S.pa&&n==S.B),grn=n=>n==next(S)&&!red(n),fr=(x,y,a,b,c,t=4)=>{g.strokeStyle=c;g.lineWidth=t;g.strokeRect(x+t/2,y+t/2,a-t,b-t)};
 if(S.roi){tile(g,0,270,480,270,S,'HDMI IN 1');for(let i=0;i<4;i++){const o=S.rois[i],k=100/o.z,W=480*k,H=270*k,X=240+o.h/4-W/2,Y=405+o.v/4-H/2,n=i+1;g.save();g.beginPath();g.rect(0,270,480,270);g.clip();fr(X,Y,W,H,S.tf&&red(n)?'#ff2a22':S.tf&&grn(n)?'#1fdc45':'#9a9a9a',4);g.restore()}
  for(let i=0;i<4;i++){const x=480+i%2*240,y=i>1?405:270;scene(g,x,y,240,135,S,5+i);lab(short(S.src[4+i]),x,y,240,135);if(S.tf&&(red(5+i)||grn(5+i)))fr(x,y,240,135,red(5+i)?'#ff2a22':'#1fdc45')}}
 else for(let n=1;n<9;n++){const x=(n-1)%4*240,y=n>4?405:270;scene(g,x,y,240,135,S,n);lab(short(S.src[n-1]),x,y,240,135);fr(x,y,240,135,'#3a3d3e',1);if(S.tf&&(red(n)||grn(n)))fr(x,y,240,135,red(n)?'#ff2a22':'#1fdc45')}
 g.strokeStyle='#3a3d3e';g.lineWidth=2;g.beginPath();g.moveTo(480,0);g.lineTo(480,270);g.moveTo(0,270);g.lineTo(960,270);g.stroke();g.restore()}
/* one menu page: 32 characters wide, a title and 13 lines, white on grey, the chosen line or value inverted. M = {title, page, rows:[{t, v, cur, ed}], ask} */
function menu(g,M){const BG='#666768',FG='#f1f2f2',cw=32,rh=64;g.fillStyle=BG;g.fillRect(0,0,1024,896);g.textBaseline='middle';
 const put=(s,c,y,f)=>{g.fillStyle=f;g.textAlign='center';g.font=`600 58px ${MF}`;[...String(s)].forEach((q,i)=>{if(q==' ')return;if(q=='0')q='O';const m=g.measureText(q).width;g.save();g.translate((c+i)*cw+cw/2,y);if(m>cw)g.scale(cw/m,1);g.fillText(q,0,3);g.restore()})},right=(s,y,f)=>put(s,32-String(s).length,y,f);
 if(M.title){put(M.title,0,31,FG);if(M.page)right(`( ${M.page})`,31,FG);g.fillStyle=FG;g.fillRect(0,61,1024,4)}
 M.rows.forEach((r,i)=>{const y=rh*(i+1)+33,v=r.v??'';if(r.cur&&!r.ed){g.fillStyle=FG;g.fillRect(0,y-31,1024,62);put(r.t,0,y,BG);right(v,y,BG)}else{put(r.t,0,y,FG);if(r.ed&&v){g.fillStyle=FG;g.fillRect((32-v.length)*cw,y-31,v.length*cw,62);right(v,y,BG)}else if(r.sel){const c=r.sel[0];g.fillStyle=FG;g.fillRect(c*cw,y-31,r.sel[1]*cw,62);put(r.t.slice(c,c+r.sel[1]),c,y,BG)}else right(v,y,FG)}});
 if(M.ask){const a=M.ask;g.fillStyle=BG;g.fillRect(128,240,768,352);g.strokeStyle=FG;g.lineWidth=7;g.strokeRect(144,256,736,320);put(a.t,5,310,FG);g.fillStyle=FG;g.fillRect(160,344,704,4);if(a.done)put('COMPLETED',5,400,FG);else{put('ARE YOU SURE?',5,400,FG);const c=a.y?23:20;g.fillStyle=FG;g.fillRect(c*cw,485,(a.y?3:2)*cw,62);put('NO',20,516,a.y?FG:BG);put('YES',23,516,a.y?BG:FG)}}}
/* colour of every button and light. A second colour means it blinks between the two. */
function lights(S){if(!S||S.A==null)S={...start(),...S};const L={},P=S.pw,z=(k,v)=>L[k]=P?v:C.dark,o=C.off,led='#6f7173';
 for(let n=1;n<9;n++){const f=S.ab&&S.side;z('a'+n,S.cap==1&&n<3?[C.yellow,o]:S.cap==2&&n<6?[C.red,o]:S.A==n?(f?C.green:C.red):C.white);z('b'+n,S.B==n?(f?C.red:C.green):C.white);z('p'+n,o)}
 z('cut',S.cutl?C.red:o);z('auto',S.busy?[C.red,o]:o);z('fade',o);z('cap',S.cap?C.red:o);z('dpvw',S.dv?C.green:o);z('dpgm',S.dp?C.red:o);z('menu',S.lb?[C.green,o]:S.mo?C.green:o);z('pip',S.pip?C.red:o);z('split',S.split?C.red:o);for(const k of ['trans','sel'])z(k,o);
 for(const b of 'ABCD')L['b'+b]=P&&S.bank==b?'#4be06a':led;L.mix=P&&S.pat=='MIX'?'#4be06a':led;L.wipe=P&&S.pat=='WIPE'?'#4be06a':led;L.sig=led;L.strip=P?C.cyan:'#22282b';return L}
window.V14={start,draw,menu,lights,C,final,next};
}
