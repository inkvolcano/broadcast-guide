/* Matrix Plus 3 intercom stations, 3D models. 1 unit = 25 mm; sizes below are in mm from the middle of the front.
   Fronts taken from the line drawings on pages 34, 35, 61, 70, 83 and 107 of the operation manual.
   Rears of the ICS-1802 and ICS-102, and all colours, from photos of the Matrix Plus II versions. */
const P16=16.927,MPD={
 ics2002:{H:88.9,mic:[-186.4,17.5],hs:[-186.4,-17.1],ab:[-147.8,-31.3],x0:-130.9,n:12,sp:P16,sy:-31.3,ly:-19.7,lcd:[-42,12.4,231.2,37.2],pad:[[128,147.1,166.2,185.3],[28.6,9.5,-9.6,-28.8],156.6],kn:[[96.9,20.7,8.15],[96.9,-6.6,8.15],[96.9,-31.3,5.85]],name:'ICS-2002',rear:2},
 ics1802:{H:88.9,mic:[-186.4,17.5],hs:[-186.4,-17.1],ab:[-147.8,-31.3],x0:-130.9,n:12,sp:P16,sy:-31.3,ly:-19.7,lcd:[-42,12.4,231.2,37.2],pad:[[127.8],[28.6,9.5,-9.6,-28.7],127.8],kn:[[96.9,20.7,8.15],[96.9,-6.6,8.15],[96.9,-31.3,5.85]],name:'ICS-1802',spk:[143.2,6.35,9,[30.8,10.3,-10.3,-30.9],16.5],rear:2},
 ics2003:{H:88.9,mic:[-185.8,17.9],hs:[-185.8,-17],ab:[-156.6,-31],x0:-130.4,n:12,sp:P16,sy:-31,ly:-19.6,lcd:[-38.2,12.35,202.4,37.5],pad:[[128,147.5,166.6,185.7],[28.6,9.5,-9.7,-28.7],156.6],kn:[[97.4,20.9,8.1],[97.4,-6.1,8.1]],pl:[111.3,[29.1,9.6,-9.1,-28.6]],name:'ICS-2003'},
 ics2110:{H:88.9,mic:[-186.4,17.6],hs:[-186.4,-20.4],ab:[-135.3,-5.1],x0:-116.2,n:9,sp:19.05,sy:-5.1,ly:22,bar:[-49.5,11.2,192.3,6.8,50],pad:[[127.3,146.8,166,185.4],[28.8,9.5,-9.7,-29],156.5],kn:[[85.8,24.1,8.4],[85.8,-2.9,6.65]],pl:[109.7,[28.9,9.7,-9.6,-28.9]],name:'ICS-2110'},
 ics102:{H:44.45,mic:[-195.7,0],hs:[-171.6,0],ab:[-88,-9.3],x0:-62.6,n:10,sp:P16,sy:-9.3,ly:2.4,kn:[[-108.2,0,6.65]],name:'ICS-102',spk:[118.3,6.35,12,[8.3,-8.3],12.7],rear:1},
 ics92:{H:44.45,mic:[-195.6,.4],hs:[-171.4,.4],ab:[-134.9,-7.9],x0:-118,n:9,sp:P16,sy:-8,ly:16.5,bar:[-59,9.3,169.7,5.4,50],fb:[45.4,9.2],kn:[[99.9,9.2,6.65]],name:'ICS-92',spk:[137.2,6.35,9,[8.6,-8.2],12.7]},
 ics52:{H:44.45,mic:[-195.6,.3],hs:[-171.4,.3],ab:[-93.5,-9],x0:-76.5,n:5,sp:P16,sy:-9.2,ly:15.6,bar:[-51.4,8.15,102.3,5.7,30],fb:[45.2,8.7],kn:[[99.9,8.5,6.65]],name:'ICS-52',spk:[137.2,6.35,9,[8.2,-8.1],12.7]}};
function buildMP(k,id){
 const S=.04,L=TL(k,S),{T,m,mat,steel,blk,flat,nk,at,turn,shp,rr,circ,ink,line}=L,D=MPD[id],A=k.scene,H=D.H,one=H<50,WH='#eceeee';
 const IT=new T.Matrix4().set(1,.2,0,0,0,1,0,0,0,0,1,0,0,0,0,1);
 /* printed text; the print on these fronts leans to the right */
 const tx=(g,t,x,y,h=2.6,o={})=>{const q=k.text(t,{h:m(h*1.27),color:WH,w:600,...o});if(!o.up)q.geometry.applyMatrix4(IT);if(o.sx)q.scale.x=o.sx;return at(g,q,x,y,o.z??.08)};
 const part=(i,o,z=6,n=[0,0,1],x={})=>k.part(i,o,{n,zoom:z,...x}),box=(w,h,d,mt)=>k.box(m(w),m(h),m(d),mt);
 const lamp=(g,x,y,c,off,f,r=1.6)=>{const o=turn([[r,0],[r,.5],[r*.72,1.2],[0,1.5]],mat(off,{roughness:.35}),20);at(g,o,x,y,0);const q=s=>L.glow(o.material,f(s)?c:null,off,.6);q({});k.screens.push(q);return o};
 const RED=['#ff2a2a','#4a1518'],GRN=['#35e06a','#153c2a'],has=(a,i)=>(a||[]).includes(i);
 /* ---- front panel with its real openings ---- */
 const slots=[-1,1].flatMap(s=>[-1,1].map(t=>rr(s*233.4,t*(one?15.9:38.1),9.6,6.35,3.17))),sl=[];if(D.spk){const [x,p,n,ys,h]=D.spk;ys.forEach((y,j)=>sl.push(rr(x+p*(n-1)/2+j*.03,y,p*(n-1)+3.2,h,.15)))}
 const FP='#4b5156',fr=at(A,k.ext(shp(rr(0,0,482.6,H,.8),[...slots,...sl]),m(3),mat(FP,{roughness:.8,envMapIntensity:.1}),one?0:m(.5)),0,0,-3);if(D.spk){const [x,p,n,ys,h]=D.spk;/* bars between the slits */for(const y of ys)for(let i=0;i<n-1;i++)at(A,box(p-3.2,h+.4,2.9,mat(FP,{roughness:.8,envMapIntensity:.1})),x+(i+.5)*p,y,-1.5)}part('panel',fr,30);
 for(const s of [-1,1])line(A,-240.6,s*(H/2-1.25),240.6,s*(H/2-1.25),.18,'#3a4045',.02);
 /* case behind it */
 const CW=433,CH=one?42.4:84.6,DP=171.5,CS=(o={})=>mat('#8d7a52',{metalness:.3,roughness:.8,envMapIntensity:.2,...o}),c=k.group(A,0,0,0);
 for(const s of [-1,1]){at(c,box(CW,1.3,DP-3,mat('#8d7a52',{roughness:1,envMapIntensity:.1})),0,s*(CH/2-.65),-3-(DP-3)/2);at(c,box(1.3,CH-2.6,DP-3,CS()),s*(CW/2-.65),0,-3-(DP-3)/2)}
 
 if(D.spk){const [x,p,n,ys,h]=D.spk,cx=x+p*(n-1)/2,hh=ys[0]*2+h+4;const g=k.group(A,0,0,0);at(g,box(p*n+6,hh,.4,mat('#0b0c0d',{roughness:1,envMapIntensity:.02})),cx,(ys[0]+ys[ys.length-1])/2,-3.4);const r=Math.min(hh/2-1,p*n/2-1);at(g,turn([[r,.3],[r*.9,.7],[r*.3,.2],[0,.6]],mat('#17191a',{roughness:.9}),40),cx,0,-3.3);part('spk',g,12)}
 /* ---- name ---- */
 {const nx=-228.6,ny=one?.4:-21.8;tx(A,D.name,nx,ny+(one?7.9:8),3.7);line(A,nx-10.1,ny+6.1,nx+10.1,ny+6.1,.3);line(A,nx-10.1,ny-6.1,nx+10.1,ny-6.1,.3);line(A,nx-10.1,ny-6.1,nx-10.1,ny+6.1,.3);line(A,nx+10.1,ny-6.1,nx+10.1,ny+6.1,.3);line(A,nx-10.1,ny,nx+10.1,ny,.25);tx(A,'Matrix',nx,ny+3,4);tx(A,'Plus',nx,ny-3.1,4);
  if(one){tx(A,'M A S T E R',nx,ny-8,1.8);tx(A,'S T A T I O N',nx,ny-10.9,1.8)}else tx(A,id=='ics2003'?'DISPLAY STATION':'MASTER STATION',nx,ny-8.4,1.9,{sx:id=='ics2003'?1.1:1.2})}
 /* ---- microphone and headset ---- */
 {const [x,y]=D.mic,g=k.group(A,0,0,0);at(g,turn([[11.9,0],[11.9,1.4],[11.2,2.2],[9.6,2.4],[9.3,2],[7.9,2],[7.6,2.5],[4.5,2.5],[4.25,2.1],[4.2,.2],[0,.2]],nk(),64),x,y);at(g,k.cyl(m(4.2),m(.1),flat('#050606')),x,y,.25);part('mic',g,5);
  const [a,b]=D.hs,h=k.group(A,0,0,0);at(h,turn([[11.9,0],[11.9,1.8],[11.4,2.4],[9.9,2.4],[9.6,1.8],[9.5,.3],[0,.3]],blk({roughness:.5}),64),a,b);at(h,k.cyl(m(8.1),m(.1),flat('#060707')),a,b,.32);at(h,box(5.6,1.6,1.4,blk()),a,b+9.6,1.2);
  for(const [p,q] of [[-4.2,0],[4.1,1],[-2,-3.7],[2.1,-2.8]])at(h,turn([[1.1,0],[1.1,1.6],[.7,2.1],[0,2.1]],steel('#d8d2c4'),16),a+p,b+q,.4);part('hs',h,5);
  if(id=='ics2002'||id=='ics1802')tx(A,'Headset',a-2.5,b-15.9,2.6);else if(id=='ics2003'){tx(A,'Microphone',x,33.3,2.7);tx(A,'Headset',a,.5,2.7)}else if(id=='ics2110'){tx(A,'Microphone',x,33.1,2.7);tx(A,'Headset',a,-5,2.7)}else if(id=='ics102'){tx(A,'Microphone',-196.7,15.6);tx(A,'Headset',a,15.6)}else{tx(A,'Mic',-196.5,-14.2,2.7);tx(A,'Headset',-172.6,-14.2,2.7)}}
 /* ---- lever switches ---- */
 const lever=()=>{const g=new T.Group,B=o=>blk({roughness:.45,...o});g.add(k.ext(shp(rr(0,0,14,14,.4),[rr(0,0,11.4,11.4,.2)]),m(2),B(),m(.2)));at(g,box(11.4,11.4,.1,flat('#060707')),0,0,.05);const f=k.ext(shp([[-5,.3],[5,.3],[5,1.2],[2.2,1.9],[1,3.2],[.8,7.2],[-.8,7.2],[-1,3.2],[-2.2,1.9],[-5,1.2]]),m(10),B({roughness:.38}),m(.15));/* cross section: up in the drawing points at you */f.applyMatrix4(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));f.position.x=m(-5);g.add(f);return g};
 const icon=(g,x,y,up)=>{ink(g,(up?[[-1.6,-1.9],[.6,-1.9],[.6,.4],[2.4,1.9],[-.6,1.9],[-1.6,.6]]:[[-1.6,1.9],[.6,1.9],[.6,-.4],[2.4,-1.9],[-.6,-1.9],[-1.6,-.6]]).map(([a,b])=>[x+a,y+b]))};
 const [ax,ay]=D.ab,G=k.group(A,0,0,0),LG=k.group(A,0,0,0);at(G,lever(),ax,ay,0);part('ab',G,6);
 const SG=k.group(A,0,0,0);for(let i=0;i<D.n;i++){const x=D.x0+i*D.sp;at(SG,lever(),x,D.sy);lamp(LG,x-3.17,D.ly,...RED,s=>has(s.t,i));lamp(LG,x+3.17,D.ly,...GRN,s=>has(s.l,i))}part('sel',SG,9);
 for(let i=0;i<D.n;i++){const x=D.x0+(i-.5)*D.sp,bt=id=='ics2110'?-14:D.sy-6.9;
  if(D.lcd)line(A,x,-7,x,-40.6,.35);else if(D.bar){const [,by,,bh]=D.bar;line(A,x,by+bh/2+.6,x,one?19.4-(id=='ics52'?0:0):24,.35);line(A,x,by-bh/2-.6,x,bt,.35)}else line(A,x,6,x,-18.6,.35);
  ink(A,rr(x,D.lcd?-41.2:D.bar?bt:-19,1.2,1.2,.1),WH)}
 const AL=k.group(A,0,0,0);
 if(id=='ics2003'){lamp(AL,ax,D.ly,...RED,s=>s.ab);line(A,-157,-15.6,-157,24.6,.35);line(A,-157,24.6,-145,24.6,.35);ink(A,rr(-144,24.6,1.5,1.5,.1),WH)}
 else if(id=='ics2110'||D.fb){lamp(AL,ax-3.17,D.ly,...RED,s=>s.ab);lamp(AL,ax+3.17,D.ly,...GRN,s=>s.abt)}
 else if(id=='ics102'){lamp(AL,ax,13.2,...RED,s=>s.ab,1.75);lamp(AL,ax,2.4,...GRN,s=>s.abt,1.75)}
 if(AL.children.length)part('abl',AL,5);
 if(id=='ics2002'||id=='ics1802'){tx(A,'Answer',-150.1,-18.6,2.5);tx(A,'Back',-149.3,-22,2.5);const g=k.group(A,0,0,0);lamp(g,-164.9,-19.7,...GRN,s=>s.mic!==0);part('micl',g,4);ink(A,circ(-164.9,-31.3,1.15,24),'#0a0b0c',.03);tx(A,'Mic On',-188.3,-1.5,2.5);line(A,-178,-1.4,-168.4,-1.4,.3);line(A,-168.4,-1.4,-165.9,-2.2,.3);line(A,-165.9,-2.2,-164.9,-4.4,.3);line(A,-164.9,-4.4,-164.9,-16.6,.3)}
 const LT=(ix,iy,x,y,h=1.7)=>{icon(A,ix,iy,1);icon(A,ix,iy-4.7,0);tx(A,'Listen',x,y+.9,h);tx(A,'(Green)',x,y-1,h*.75);tx(A,'Talk',x,y-3.9,h);tx(A,'(Red)',x,y-5.8,h*.75)};
 if(D.lcd)LT(id=='ics2003'?66.6:66,-28.9,id=='ics2003'?75:72.6,-28.8);
 if(id=='ics102'){LT(100.4,-6.8,107,-6.8);tx(A,'Panel Mic',-148.7,15.6);tx(A,'Speaker On',-149.2,-16.9);tx(A,'Mic On',-128.4,15.6);tx(A,'Listen Level',-127.3,-16.9);tx(A,'Call Waiting',-88.6,17.2);tx(A,'Cancel',-88.6,6.3);tx(A,'Answer Back',-88.4,-19.2);icon(A,-77,-6.8,1);icon(A,-77,-11.5,0);line(A,-81.6,6.6,-77.8,6.6,.3);line(A,-77.8,6.6,-76.4,5.2,.3);line(A,-76.4,5.2,-76.4,-3,.3);line(A,-79.4,-19,-77.6,-19,.3);line(A,-77.6,-19,-76.4,-17.6,.3);line(A,-76.4,-17.6,-76.4,-14.6,.3);
  for(const [x,u,v,a,b] of [[-148.7,'pm','sp',s=>s.pm!==0,s=>s.spk!==0],[-128.5,'mo','ll',s=>s.mic!==0,s=>s.msg=='Listen Level Adjust Mode'||s.msg=='Call Signal']]){const g=k.group(A,0,0,0);at(g,lever(),x,0);lamp(g,x,11.6,...GRN,a,1.75);lamp(g,x,-11.6,...GRN,b,1.75);part(u=='pm'?'sw1':'sw2',g,5)}
  /* strip with paper labels */
  const g=k.group(A,0,0,0);at(g,k.ext(shp(rr(13.5,13.8,169.2,14.6,.3)),m(1.2),blk({roughness:.5}),m(.2)),0,0,0);for(let i=0;i<10;i++)for(const y of [16.8,10.8])ink(g,rr(D.x0+i*P16,y,16.4,5.7,.1),'#e9e7de',1.24);part('strip',g,9);ink(A,circ(-108.2,-15.4,1.2,24),'#0a0b0c',.03)}
 if(id=='ics2110'){tx(A,'Cancel',-134.8,4,2.2);{const g=k.group(A,0,0,0);ink(g,rr(-138.9,-16.1,21.2,5.1,.1),WH,.05);tx(g,'Answer Back',-138.8,-16.1,2.3,{color:'#23282c',z:.09})}icon(A,-147.8,.5,1);icon(A,-147.8,-6.6,0);line(A,-147.8,3.6,-147.8,4.2,.3);line(A,-147.8,4.2,-140.8,4.2,.3);line(A,-147.8,-9.4,-147.8,-13.4,.3);tx(A,'Listen',36.3,4.1,2.2);tx(A,'Talk',36.3,-14.6,2.2);icon(A,47.5,.5,1);icon(A,47.5,-6.6,0);tx(A,'(Green)',55.4,-1.6,2.2);tx(A,'(Red)',54,-8.6,2.2);line(A,41.6,4.1,48.4,4.1,.3);line(A,48.4,4.1,48.4,3,.3);line(A,41.6,-14.6,48.4,-14.6,.3);line(A,48.4,-14.6,48.4,-9.4,.3);
  const g=k.group(A,0,0,0);lamp(g,54.7,11.2,...GRN,s=>s.ll);part('lll',g,4);tx(A,'Listen',54.7,15.4,2.2);tx(A,'Label',54.9,6.6,2.2);line(A,48.6,11.2,51.6,11.2,.35);ink(A,rr(48.3,11.2,1.2,1.2,.1),WH)}
 if(D.fb){const o=id=='ics52'?.75:0,e=D.x0+(D.n-1)*D.sp;tx(A,'Call Waiting',ax-26.6,17.6-o,2.2);tx(A,'Answer Back',ax-27,13.9-o,2.1);line(A,ax-18.6,16.5-o,ax-5.6,16.5-o,.3);line(A,ax-18.6,13.4-o,ax+3.2,13.4-o,.3);line(A,ax+3.2,13.4-o,ax+3.2,14.6-o,.3);tx(A,'Cancel',ax-2.2,2-o,2.3);tx(A,'Answer Back',ax-2.8,-17.3-o*.5,2.3);icon(A,ax-13.6,-6-o,1);icon(A,ax-13.6,-10.9-o,0);line(A,ax-13.4,-3.2-o,ax-13.4,2-o,.3);line(A,ax-13.4,2-o,ax-7.4,2-o,.3);line(A,ax-13.4,-13.8-o,ax-13.4,-17-o*.5,.3);line(A,ax-13.4,-17-o*.5,ax-11.8,-17-o*.5,.3);
  tx(A,'Listen',e-.7,2-o,2.3);tx(A,'Talk',e-.7,-17.3-o*.5,2.3);icon(A,e+10.6,-6-o,1);icon(A,e+10.6,-10.9-o,0);tx(A,'(Green)',e+19.2,-5.8-o,2.3);tx(A,'(Red)',e+18,-11.2-o,2.3);line(A,e+4.6,2-o,e+11.4,2-o,.3);line(A,e+11.4,2-o,e+11.4,-3.2-o,.3);line(A,e+4.6,-17.3-o*.5,e+11.4,-17.3-o*.5,.3);line(A,e+11.4,-17.3-o*.5,e+11.4,-13.8-o,.3);
  const [bx,by]=D.fb,g=k.group(A,0,0,0);at(g,turn([[4.25,0],[4.25,.8],[3.7,1],[3.55,.8],[3.5,4.4],[3.1,4.8],[0,4.8]],blk({roughness:.5}),36),bx,by);lamp(g,bx,by+8.4,...GRN,s=>s.ll,1.7);part('lbl',g,4);line(A,bx,by+4.6,bx,by+6.4,.3);{const [cx,,bw]=D.bar;line(A,cx+bw/2+1.6,D.bar[1],bx-4.8,D.bar[1],.3)}tx(A,'Listen',bx,2.9-o,2.4);tx(A,'Labels',bx,-1-o,2.4);ink(A,circ(bx,-10-o*1.2,2.45,32),'#23272a',.03,[circ(bx,-10-o*1.2,1.7,32)]);ink(A,circ(bx,-10-o*1.2,1.7,32),'#0a0b0c',.035);
  const q=k.group(A,0,0,0),kc='#33383c';at(q,k.ext(shp(rr(72.8,1.2-o,32.6,32.5,.4)),m(1),blk(),m(.15)),0,0,0);[['PANEL\nMIC',65.3,9,s=>s.pm!==0],['SPEAKER\nON',81,9,s=>s.spk!==0],['MIC\nON',65.3,-6.9,s=>s.mic!==0],['LISTEN\nLEVEL',81,-6.9,()=>0]].forEach(([t,x,y])=>{at(q,k.ext(shp(rr(x,y-o,14.9,15,.6)),m(3),mat(kc,{roughness:.6}),m(.5)),0,0,.9);t.split('\n').forEach((w,i)=>tx(q,w,x,y-o+1.9-i*3.8,2.3,{up:1,z:3.98}))});part('fn',q,6)}
 /* ---- displays ---- */
 if(D.lcd){const [x,y,w,h]=D.lcd,g=k.group(A,0,0,0);at(g,k.ext(shp(rr(x,y,w,h,2.6),[rr(x,y,w-6,h-6,1)]),m(1.6),blk({roughness:.55}),m(.4)),0,0,0);
  if(D.rear){const s=k.screen(m(MPS.w),m(MPS.h),2048,(c,a,b,t)=>MPS.draw(c,a,b,t));at(g,s,x,y,.5);at(g,box(w-5.6,h-5.6,.2,flat('#1c1590')),x,y,.2)}
  else{at(g,box(w-5.6,h-5.6,.2,flat('#0b0c0d')),x,y,.2);/* only the areas that figure S5-2 shows, without colour or text */const u=k.screen(m(194.1),m(30),2048,(c,a,b)=>{const q=a/194.1;c.fillStyle='#101213';c.fillRect(0,0,a,b);c.strokeStyle='#8d9496';c.fillStyle='#a9b0b2';c.lineWidth=q*.25;const l=(p,r,s,t)=>{c.beginPath();c.moveTo(p*q,r*q);c.lineTo(s*q,t*q);c.stroke()};c.strokeRect(1,1,a-2,b-2);l(0,5.7,194.1,5.7);l(0,11.4,194.1,11.4);l(47.1,0,47.1,5.7);for(let i=1;i<12;i++)l(-130.4+(i-.5)*P16+135.6,5.7,-130.4+(i-.5)*P16+135.6,30);for(const z of [187.4,183.1-.4])c.strokeRect(z*q,.7*q,4*q,4.3*q);c.font=`600 ${3.4*q}px "Barlow Semi Condensed",sans-serif`;c.textBaseline='middle';for(const [t,p,r] of [['Answer-back window',4,3],['Message window',90,3],['Listen window',90,8.7],['Talk window',90,20]]){const n=c.measureText(t).width;c.fillStyle='#101213';if(r>6)c.fillRect(p*q-4,r*q-2*q,n+8,4*q);c.fillStyle='#a9b0b2';c.fillText(t,p*q,r*q)}});at(g,u,-38.6,12.4,.5)}
  part('disp',g,14)}
 if(D.bar){const [x,y,w,h,n]=D.bar,g=k.group(A,0,0,0);at(g,k.ext(shp(rr(x,y,w,h,.3)),m(1.2),mat('#0c0d0e',{roughness:.35}),m(.2)),0,0,0);for(let i=0;i<n;i++){const v=x-w/2+w/n*(i+.5);ink(g,rr(v,y,2.1,h*.56,.05),'#5a6063',1.24,[rr(v,y,1.7,h*.56-.4,.03)])}part('disp',g,12)}
 /* ---- knobs ---- */
 const knob=(r)=>{const g=new T.Group;g.add(turn([[r,0],[r,2],[r*.93,3.2],[r*.8,11],[r*.78,11.4],[0,11.4]],blk({roughness:.5}),48));for(let i=0;i<24;i++){const a=i/24*6.283,o=box(.5,.7,7,blk({roughness:.55}));o.rotation.z=a;at(g,o,r*.875*Math.cos(a),r*.875*Math.sin(a),6.4)}g.add(at(g,turn([[r*.72,0],[r*.72,.5],[r*.68,.8],[0,.8]],mat('#e8e9e6',{roughness:.5}),44),0,0,11.4));line(g,0,0,-r*.34,-r*.55,.8,'#101212',12.3);return g};
 D.kn.forEach(([x,y,r],i)=>{const n=['Intercom','Program','Display'][i],g=k.group(A,0,0,0);at(g,knob(r),x,y);part(['vol','pgm','con'][i],g,4);const ly=D.rear==2?[31.3,4.1,-22.7][i]:id=='ics2003'?[9.6,-17.3][i]:id=='ics2110'?[12.3,-13][i]:id=='ics102'?8.7:-.9;tx(A,n,D.rear==2?94.4:x,ly,2.7)});
 if(id=='ics2003'){const o=turn([[1.6,0],[1.5,.6],[0,.7]],mat('#2a2e31'),20);at(A,o,97.4,-30.8)}if(id=='ics2110')ink(A,circ(85.8,-25.3,1.2,24),'#0a0b0c',.03);
 /* ---- keypad ---- */
 if(D.pad){const [xs,ys,cx]=D.pad,w=xs.length>1?78.2:20.9,NM=[['Assign','1','Home'],['Select','2','u'],['Menu','3','Pg Up'],['','4','l'],['','5','Enter'],['Clear','6','r'],['','7','End'],['','8','d'],['Swap','9','Pg Dn'],['Dial','*','Insert'],['UPIC','0','Exit'],['SA','#','Delete']],F=[['Mic','On/Off'],['Speaker','On/Off'],id=='ics2110'?['Panel','Mic']:['Mic','Select'],['Listen','Level']],bz=k.group(A,0,0,0);at(bz,k.ext(shp(rr(cx,0,w,78.2,.4)),m(1.2),blk({roughness:.6}),m(.2)),0,0,0);
  const cap=(g,x,y)=>at(g,k.ext(shp(rr(x,y,18.2,18.2,.8)),m(3.4),mat('#2f3337',{roughness:.65}),m(.5)),0,0,1);
  F.forEach((t,j)=>{const g=k.group(A,0,0,0);cap(g,xs[0],ys[j]);t.forEach((v,i)=>tx(g,v,xs[0],ys[j]+1.9-i*3.8,2.7,{z:4.48}));part(['mo','so','ms','ll'][j],g,4,[0,0,1],{press:.03})});
  if(xs.length>1)NM.forEach(([t,n,u],i)=>{const x=xs[1+i%3],y=ys[i/3|0],g=k.group(A,0,0,0);cap(g,x,y);if(t){ink(g,rr(x,y+6.7,17.2,4.2,.3),'#8b9296',4.43);tx(g,t,x,y+6.7,3,{color:'#15181a',z:4.48})}tx(g,n,x-6,y-6.2,4.6,{up:1,z:4.48});
   const V={u:[[-2.1,-2.4],[2.1,-2.4],[0,2.4]],d:[[-2.1,2.4],[2.1,2.4],[0,-2.4]],l:[[2.4,2.1],[2.4,-2.1],[-2.4,0]],r:[[-2.4,2.1],[-2.4,-2.1],[2.4,0]]}[u];V?ink(g,V.map(([a,b])=>[x+3.4+a,y-5.4+b]),WH,4.44):tx(g,u,x+3.4,y-6.8,2.3,{z:4.48});part('k'+(n=='*'?'s':n=='#'?'h':n),g,4,[0,0,1],{press:.03})});
  }
 if(D.pl){const g=k.group(A,0,0,0);D.pl[1].forEach((y,i)=>{lamp(g,D.pl[0],y,...GRN,[s=>s.mic!==0,s=>s.spk!==0,s=>s.pm!==0,s=>s.msg=='Listen Level Adjust Mode'||s.msg=='Call Signal'][i]);line(A,D.pl[0]+2.6,y,D.pl[0]+6,y,.35);ink(A,rr(D.pl[0]+6,y,1.2,1.2,.1),WH)});part('fl',g,6)}
 /* ---- rear ---- */
 const B=k.group(A,0,0,-m(DP));B.rotation.y=Math.PI;const rp=at(B,k.ext(shp(rr(0,0,CW-2.8,CH-2.8,.3)),m(1.3),CS({roughness:.55}),m(.1)),0,0,-1.6);
 if(!D.rear)return;
 const q=.3545,mid=one?652:648,r=(x,y)=>[(x-634.5)*q,(mid-y)*q],DK='#17191a',R=(t,x,y,h=2.2,o={})=>tx(B,t,...r(x,y),h,{color:DK,up:1,z:.1,...o}),rl=(a,b,c,d,w=.3)=>line(B,...r(a,b),...r(c,d),w,DK,.1),bx=(x0,y0,x1,y1)=>{rl(x0,y0,x1,y0);rl(x0,y1,x1,y1);rl(x0,y0,x0,y1);rl(x1,y0,x1,y1)},add=(i,o,x,y,z=4)=>{const g=k.group(B,0,0,0);at(g,o,...r(x,y),0);k.part(i,g,{n:[0,0,1],zoom:z});return g};
 const type=(x0,x1,y0)=>{bx(x0,y0,x1,y0+49);rl(x0,y0+22,x1,y0+22);rl(x0,y0+35.5,x1,y0+35.5);R('COMMUNICATION TYPE',(x0+x1)/2,y0+11,2.5);R('4 PAIR RS-422',(x0+x1)/2-10,y0+29,2.3);R('1 PAIR DIGITAL',(x0+x1)/2-10,y0+42.5,2.3);bx(x1-19,y0+23.5,x1-9,y0+34);bx(x1-19,y0+37,x1-9,y0+47.5)};
 const plate=(x,y)=>{const g=new T.Group;for(const s of [-1,1])at(g,k.cyl(m(1.8),m(.1),flat('#0a0b0b'),{seg:20}),s*11.2,-s*13.2*(1),0);g.add(turn([[15.1,0],[15.1,.5],[0,.8]],mat('#b59a4c',{metalness:.7,roughness:.35}),56));const h=add('plate',g,x,y,4);h.children[0].scale.x=-1};
 const open=(x,y,screws)=>{const g=new T.Group,s=[[-13.2,4.6],[-12,5.6],[12,5.6],[13.2,4.6],[11.6,-4.8],[10.6,-5.6],[-10.6,-5.6],[-11.6,-4.8]];const o=k.mesh(new T.ShapeGeometry(shp(s)),screws?CS({roughness:.7}):flat('#07080a'));at(g,o,0,0,.06);if(screws)for(const e of [-1,1])L.cs(g,e*17.2,0,0,2.4,mat('#2a2c2c',{metalness:.5}));else for(const e of [-1,1])at(g,k.cyl(m(1.7),m(.1),flat('#0b0c0d'),{seg:20}),e*17,0,0);add('aio',g,x,y,4)};
 if(D.rear==2){
  add('acc',L.dsub(16.9,9,0),97.7,716,4);R('ACCESSORY',97,688,2.9);R('SWITCH PANELS',97,743,2.9);
  {const [a,b]=r(94,646);ink(B,rr(a,b,33,17,2),'#e6e7e6',.07);tx(B,'Serial number',a,b,2.6,{color:'#444',up:1,z:.12})}
  for(const [y,v,t] of [[563,'115','.5A  250V'],[608,'230','.25A  250V']]){const [a,b]=r(192,y);[[[-7.6,-6.4],[7.6,-6.4]],[[7.6,-6.4],[0,6.4]],[[0,6.4],[-7.6,-6.4]]].forEach(([p,u])=>line(B,a+p[0],b+p[1],a+u[0],b+u[1],.25,DK,.1));R(v,168,y-14,2.3);R('VAC',168,y-5,2.3);R(t,192,y+10,1.6);ink(B,rr(a-.4,b-1.4,4.6,1.9,.2),DK,.1)}
  ['RISK OF','FIRE'].forEach((t,i)=>R(t,239,554+i*10,2.3));['REPLACE','WITH','FUSE AS','MARKED'].forEach((t,i)=>R(t,238,586+i*10.3,2.3));
  {const g=new T.Group;g.add(k.ext(shp(rr(0,0,71.2,30,1.4)),m(3.2),blk({roughness:.5}),m(.5)));const i=L.iec(0);i.scale.setScalar(.92);at(g,i,15.8,-1.6,.2);at(g,box(6.4,23,1.4,blk({roughness:.35})),-3.4,0,3.6);at(g,box(1.2,19,.4,flat('#050606')),-3.4,0,4.4);add('ac',g,369.7,586.5,6)}
  R('AC INPUT:',203,648,4);R('115/230VAC',279,642.5,2.7);R('60/50Hz',279,652.5,2.7);R('25 WATTS',339,647,2.8);R('AC VOLTAGE SELECTION',435,638,2.4);R('115V',400,650.5,2.3);bx(417,645,428,656);R('230V',444,650.5,2.3);bx(462,645,473,656);
  bx(182.6,663,474,757);R('WARNING:',220,673,3.3);['TO REDUCE THE RISK OF FIRE OR ELECTRIC SHOCK','DO NOT EXPOSE THIS EQUIPMENT TO RAIN OR MOISTURE.'].forEach((t,i)=>R(t,306+i*13,685.5+i*12.5,2.2));R('CAUTION:',218,713.5,3.3);['TO REDUCE THE RISK OF ELECTRIC SHOCK DO NOT REMOVE','COVER.  NO USER SERVICEABLE PARTS INSIDE.  REFER','SERVICING TO QUALIFIED SERVICE PERSONNEL.'].forEach((t,i)=>R(t,[324,312,291][i],725.5+i*12.5,2.2));
  R('AUDIO I/O',586.5,591,2.9);open(586.5,620,1);['Clear-Com Intercom Systems','Berkeley, CA.','Made in U.S.A.'].forEach((t,i)=>R(t,582,724.5+i*13.3,2.9));
  R('TO',837,578,2.8);R('MATRIX',837,590.5,2.8);add('mtx',L.dsub(25,15,1),837.8,618,4);type(783,889,681);plate(1149,600);R('MISCELLANEOUS',1127,682,3);add('misc',L.dsub(25,15,0),1129,711,4)
 }else{
  ['AC','POWER INPUT','12-15VAC','60/50 Hz'].forEach((t,i)=>R(t,[75,76,78,80][i],603+i*12,2.7));{const g=new T.Group;g.add(turn([[6.2,0],[6.2,.2],[5.8,.3],[5.7,.1],[0,.1]],blk(),36));at(g,k.cyl(m(5.7),m(.05),flat('#060707')),0,0,.12);add('dc',g,82,672,3)}R('15 WATTS',86,698.5,2.7);
  {const g=new T.Group;g.add(L.hex(2,1));at(g,k.cyl(m(1.2),m(.1),flat('#0a0b0b')),0,0,1);add('strain',g,137,672,3)}['SECURE','TRANSFORMER','CABLE UNDER','STRAIN RELIEF'].forEach((t,i)=>R(t,[191,210,210,212][i],647.5+i*12,2.6));
  ['Clear-Com Intercom Systems','Berkeley, CA.','Made in U.S.A.'].forEach((t,i)=>R(t,341,610+i*13.6,2.8));{const [a,b]=r(344,674);ink(B,rr(a,b,32.6,16.4,1.6),'#b9bcbc',.07);tx(B,'Serial number',a,b,2.6,{color:'#333',up:1,z:.12})}
  R('ACCESSORY',481,645,2.9);add('acc',L.dsub(16.9,9,0),481.5,674,4);R('SWITCH PANELS',482,698.5,2.8);R('AUDIO I/O',620,603.5,2.9);open(620,632,0);
  R('TO MATRIX',846,603,2.9);add('mtx',L.dsub(25,15,1),846.6,632,4);type(792,896,653);R('MISCELLANEOUS',1084,640,2.9);add('misc',L.dsub(25,15,0),1085,671,4);plate(1179,649)}
}
