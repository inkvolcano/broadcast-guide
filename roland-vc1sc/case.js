/* The case and the connectors that the small Roland VC-1 converters share. All numbers are millimetres, scale 1/20 unit per mm. Case 142 x 129 x 30 mm.
   Positions were measured in Roland's dimension drawings (manual page 29) and in Roland's straight product photos; printing and colours from the photos.
   The model stands as in the photos: x = from the middle (closed side at -64.5), y = up from the middle, z = towards the front (+71). */
function VC1Case(k){
 const s=1/20,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,0,0),on=[];let cur={};
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),SHELL=k.mat('#79797a',{metalness:.22,roughness:.52}),BOX=dk('#17181b',.78,.08),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),GLOSS=dk('#0a0a0b',.32,.2),MAT=dk('#111214',.6,.12),SCR=dk('#1a1b1d',.42,.2),CHR=P.CHR,NI=P.NI,NI2=k.mat('#9d9c98',{metalness:.9,roughness:.36}),INK='#e3e7e9',FONT='Arial,Helvetica,sans-serif';
 k.screens.push(S=>{cur=S;on.forEach(f=>f(S))});
 const F=k.face(root,'left',0,0,u(62)),B=k.face(root,'right',0,0,u(-61.8)),R=k.face(root,'rear',u(58.5),0,0);
 const turned=(side,y,a)=>{const g=new T.Group;g.rotation.z=a;k.face(root,side,0,u(y),0).add(g);return g},TP=turned('top',15,Math.PI/2),BT=turned('bottom',-15,Math.PI);
 const arc=(cx,cyy,r,a0,a1,n=14)=>Array.from({length:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return [cx+r*Math.cos(a),cyy+r*Math.sin(a)]});
 /* corners of an outline made round */
 const soft=(pts,r)=>pts.flatMap((p,i)=>{const q=p[2]??r;if(!q)return [p];const a=pts[(i-1+pts.length)%pts.length],b=pts[(i+1)%pts.length],d=(m)=>{const l=Math.hypot(m[0]-p[0],m[1]-p[1]),t=Math.min(q,l*.45);return [p[0]+(m[0]-p[0])*t/l,p[1]+(m[1]-p[1])*t/l]},A=d(a),C=d(b);return Array.from({length:7},(_,j)=>{const t=j/6;return [0,1].map(n=>(1-t)**2*A[n]+2*t*(1-t)*p[n]+t*t*C[n])})});
 const cross=(r,m=SCR,h=.9)=>{const g=new T.Group;g.add(cy(r,h,m,{top:r*.85}));for(const w of [[r*1.05,r*.3],[r*.3,r*1.05]])put(g,bx(w[0],w[1],.08,HOLE),0,0,h);g.rotation.z=.12;return g};

 /* ---------- case: a bent metal plate around a black box ---------- */
 put(root,k.ext(P.shape([...arc(-49.5,0,15,90,270,40),...arc(-49.5,0,12.9,270,90,40)]),u(142),SHELL,0),0,0,-71);
 const notch=[[-36.5,-64.5],[-23.5,-59.5],[23.5,-59.5],[36.5,-64.5]],slot=x=>P.rr(3.6,2.1,1.05,x,-60.4).reverse(),out=[[71,49.5,0],[-71,49.5,0],[-71,-64.5,13],...notch.map(p=>[...p,4]),[71,-64.5,13]];
 put(TP,P.holed(P.shape(soft(out,0)),[slot(-56.5),slot(56.5)],2.1,SHELL,.15),0,0,-2.1);
 put(BT,P.holed(P.shape(soft(out.map(([a,b,r])=>[b,a,r]).reverse(),0)),[-56.5,56.5].map(y=>P.rr(2.1,3.6,1.05,-60.4,y).reverse()),2.1,SHELL,.15),0,0,-2.1);
 put(root,k.ext(P.shape([[58.5,-12.8],[58.5,12.8],...arc(-49.5,0,12.8,90,270,30)]),u(123.8),BOX,0),0,0,-61.8);
 /* screws. Top photo: 1166 px = 142 mm */
 const screws=(tp,bt)=>{for(const [x,y] of tp)put(TP,cross(3.15,NI,.5),(x-585)/8.21,-(y-525)/8.14,0);for(const [x,y] of bt)put(BT,cross(3.15,NI,.5),(x-461)/7.12,-(y-536)/7.21,0)};

 /* ---------- printing on a canvas, in photo pixels ---------- */
 const sheet=(f,w,h,sx,sy,ox,oy,draw)=>{const q=13,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,0,0,.03);
  g.scale(q,q);g.translate(w/2,h/2);g.scale(1/sx,1/sy);g.translate(-ox,-oy);g.fillStyle=g.strokeStyle=INK;draw(g);t.needsUpdate=true};
 /* h = height of the capital letters, w = width of the text in the photo */
 const tx=(g,s0,x,y,h,w,o={})=>{g.save();g.font=`${o.b||600} ${h/.716}px ${FONT}`;g.textAlign=o.a||'center';if(o.c)g.fillStyle=o.c;g.translate(x,y);if(o.r)g.rotate(o.r);g.translate(0,h/2);if(w)g.scale(w/g.measureText(s0).width,1);g.fillText(s0,0,0);g.restore()},
  box=(g,x0,y0,x1,y1,r,fill,lw=3)=>{g.beginPath();g.roundRect(x0,y0,x1-x0,y1-y0,r);g.lineWidth=lw;fill?g.fill():g.stroke()},
  path=(g,pts,lw=3.2)=>{g.lineWidth=lw;g.beginPath();pts.forEach((p,i)=>i?p.length>2?g.arcTo(...p):g.lineTo(...p):g.moveTo(...p));g.stroke()},
  arrow=(g,x,y,dx,dy,l=17,w=8)=>{g.beginPath();g.moveTo(x,y);g.lineTo(x-dx*l-dy*w,y-dy*l-dx*w);g.lineTo(x-dx*l+dy*w,y-dy*l+dx*w);g.fill()};

 /* ---------- parts ---------- */
 const led=(f,x,y,key,id)=>{const g=new T.Group,o=P.flat(cy(.8,.35,ink('#26292a'),{seg:24}));g.add(rg(1.05,.82,.1,dk('#0b0c0c',.6,.1)));g.add(o);put(f,g,x,y,0);k.part(id,g);on.push(S=>o.material.color.copy(col((S.led||{})[key]||'#26292a')))};
 const BM=k.mat('#96948e',{metalness:.7,roughness:.33}),BM2=k.mat('#83817b',{metalness:.7,roughness:.4}),CREAM=dk('#8d8671',.55,.15);
 const bnc=()=>{const g=new T.Group,nut=P.shape(P.rr(11.6,11.6,5.7).map(([x,y])=>[x*1.02,Math.max(-5.1,Math.min(5.1,y))]));g.add(k.ext(nut,u(1.2),BM2,u(.15)));put(g,rg(5.4,3.75,.8,BM),0,0,1.2);put(g,rg(4.85,3.75,11,BM),0,0,2);put(g,rg(5,3.75,.4,BM),0,0,12.8);put(g,cy(3.8,.3,BM2),0,0,2);put(g,cy(3.75,7.4,CREAM),0,0,2.2);put(g,rg(1.1,.5,1.5,P.GOLD),0,0,9.4);put(g,cy(.5,.2,HOLE),0,0,9.8);for(const q of [-1,1]){const h=new T.Group,p=cy(.95,1.6,NI,{seg:16});p.rotation.y=q*Math.PI/2;h.add(p);put(g,h,q*4.7,0,8.7)}return g};
 const rca=c=>{const g=new T.Group;g.add(rg(5.4,4.2,.5,GLOSS));g.add(rg(4.15,3.55,7.9,BM));g.add(cy(3.5,7.2,dk(c,.45,.15)));put(g,rg(2.5,1.85,.2,dk(c,.45,.15)),0,0,7.2);put(g,cy(1.75,.06,HOLE),0,0,7.2);return g};
 const vga=()=>{const sh=(w,h,t,r)=>soft([[-w/2,h/2],[w/2,h/2],[w/2-t,-h/2],[-w/2+t,-h/2]].reverse(),r),g=new T.Group;g.add(P.holed(P.shape(sh(19.4,10.7,1.6,3.6)),[sh(16.1,7.3,1.3,2.4).reverse()],6,BM,.4));g.add(pl(sh(16.4,7.6,1.3,2.4),5.3,dk('#141518',.5,.12)));
  for(let r=0;r<3;r++)for(let i=0;i<5;i++)put(g,cy(.62,.05,HOLE),-4.75+i*2.32+(r==1?1.15:0),1.9-r*1.95,5.3);for(const [t,x,y] of [['5',-6,1.9],['1',5.6,1.9],['10',-5.4,-.05],['6',6.7,.5],['15',-6,-2],['11',6.2,-2]])put(g,P.text(t,.85,{color:'#8f9497'}),x,y,5.36);
  for(const q of [-1,1]){const h=cy(2.9,5,BM,{seg:6});h.rotation.z=.52;put(g,h,q*12.5,0,0);put(g,rg(1.8,1.35,.6,NI2),q*12.5,0,5);put(g,cy(1.35,.05,HOLE),q*12.5,0,5)}return g};
 const usbb=()=>{const g=new T.Group,o=[[-4.95,-4.65],[4.95,-4.65],[4.95,2.4],[2.9,4.65],[-2.9,4.65],[-4.95,2.4]],i=o.map(([x,y])=>[x*.88,y*.88]);g.add(P.holed(P.shape(o),[i.slice().reverse()],.7,BM,.08));g.add(pl(i,.1,HOLE));put(g,rb(5.4,3.1,.6,.2,k.mat('#3b3d40',{roughness:.5})),0,-.1,.1);for(const x of [-1.2,1.2])put(g,bx(.9,1.1,.1,k.mat('#77797a',{metalness:.7,roughness:.4})),x,-2.2,.15);return g};
 const dcin=()=>{const g=new T.Group;g.add(P.holed(P.shape(P.rr(9.4,11.3,.4)),[Array.from({length:32},(_,i)=>{const a=-i/16*Math.PI;return [Math.cos(a)*3.15,Math.sin(a)*3.15+.9]})],1,GLOSS,.12));put(g,cy(3.2,.1,HOLE),0,.9,0);put(g,cy(.9,.85,k.mat('#a99c86',{metalness:.8,roughness:.3})),0,.9,.1);return g};
 const ground=()=>{const g=new T.Group;g.add(rg(3.1,2.75,.3,HOLE));g.add(cy(2.75,1.9,CHR,{top:2.1}));for(const w of [[2.9,.65],[.65,2.9]])put(g,bx(w[0],w[1],.1,HOLE),0,0,1.9);return g};
 /* the hook: base with a screw, a flat front and a lip that turns back at the top. The cord goes behind it */
 const hook=()=>{const g=new T.Group,o=[[-4.25,8],[4.25,8],[4.25,-4.4],...arc(0,-4.4,4.6,0,-180,18),[-4.25,-4.4]];g.add(P.holed(P.shape(o.reverse()),[],2.2,MAT,.25));g.children.at(-1).position.z=u(3.8);put(g,rb(8.5,1.4,3.6,.3,MAT),0,7.3,.4);put(g,cy(4.55,3.9,MAT),0,-4.4,0);put(g,rb(8.5,4,3.9,.3,MAT),0,-2.4,0);put(g,rg(3.4,2.9,.1,HOLE),0,-4.4,6);const c=cross(2.7,k.mat('#4a4c4e',{metalness:.7,roughness:.4}),.3);put(g,c,0,-4.4,6);put(g,rb(3,2.6,.08,1.2,HOLE),-6,-4.2,0);return g};
 /* ten small levers. up = OFF, down = ON. c = colour of the levers in the photo */
 const dip=(n,c,key='dip')=>{const g=new T.Group;g.add(rb(26.9,10.6,.08,.5,HOLE));put(g,rb(26,5.6,1.5,.3,GLOSS,.2),0,-2.2,0);const m=dk(c,.5,.12);for(let i=0;i<n;i++){const x=-11.35+i*2.52,l=rb(1.35,3.1,1.6,.25,m,.12);put(g,l,x,3,.1);on.push(S=>{l.position.y=u((S[key]||[])[i]?.7:3)});const t=P.text(''+(i+1),1.25,{color:'#a7abad'});put(g,t,x,-2.4,1.56)}put(g,P.text('ON↓',1.15,{color:'#a7abad'}),9.6,-4.2,1.56);return g};
 return {s,T,P,u,root,on,ink,flat,dk,SHELL,BOX,HOLE,GLOSS,MAT,SCR,CHR,NI,NI2,INK,F,B,R,TP,BT,cross,screws,sheet,tx,box,path,arrow,led,bnc,rca,vga,usbb,dcin,ground,hook,dip,put,rb,cy,bx,rg,pl,arc,
  finish(){/* small openings at the edges of the front and rear panel */for(const f of [F,B])for(const y of [-1,1])put(f,rb(2,3,.07,1,HOLE),(f==F?-1:1)*49.2,y*11.3,0);P.backlight(root);P.finish(root)}};
}
