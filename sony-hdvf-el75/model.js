/* 3D models of the Sony HDVF-EL75, HDVF-L770 and HDVF-L750. Scale: 1 unit = 24 mm.
   Measured in millimetres from Sony's size drawings: HDVF-EL75 manual page 51, HDVF-L770/L750 manual page 29. Rear sides from the angled drawings on pages 35 and 39 (EL75) and 5 and 9 (L770/L750).
   x to the right for the operator, from the middle; y up from the wedge; s from the rear end (0) to the operator (minus), as in the side drawings. */
const U=1/24;
function buildVf(k,id){
 const T=k.T,PI=Math.PI,EL=id=='el75',L5=id=='l750',Z0=62,root=k.group(null,0,-124*U,0),M=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.55,...o});
 const body=M('#24262a',.62),plate=M('#1c1e22',.6),dark=M('#0d0e11',.75),blk=M('#050506',.8),key=M('#141619',.5),arm=M('#2c2f34',.5),met=k.mat('#b9bfc0',{metalness:.85,roughness:.3}),scr=k.mat('#4a4e52',{metalness:.6,roughness:.45}),gold=k.mat('#d9b45a',{metalness:.7,roughness:.35}),ink='#e4e7e6';
 const G=()=>new T.Group,add=(g,o,x,y,s)=>{o.position.set(x*U,y*U,(-s-Z0)*U);g.add(o);return o},put=(g,o,x,y,z)=>k.put(g,o,x*U,y*U,(z||0)*U),face=(o,d)=>{const g=G();g.add(o);g.rotation.y=d=='R'?PI/2:d=='L'?-PI/2:d=='B'?PI:0;if(d=='T')g.rotation.x=-PI/2;if(d=='D')g.rotation.x=PI/2;return g};
 const cyl=(r,h,m,n)=>k.cyl(r*U,h*U,m,{seg:n||36}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),rb=(w,h,d,r,m,b)=>k.rbox(w*U,h*U,d*U,r*U,m,(b??.3)*U),box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m),txt=(s,h,o={})=>k.text(s,{h:h*U,color:ink,...o});
 const rp=(L,S=new T.Shape)=>{const n=L.length;L.forEach(([x,y,r=0],i)=>{const [ax,ay]=L[(i+n-1)%n],[bx,by]=L[(i+1)%n],da=Math.hypot(ax-x,ay-y)||1,db=Math.hypot(bx-x,by-y)||1,q=Math.min(r,da/2,db/2),p=[(x+(ax-x)/da*q)*U,(y+(ay-y)/da*q)*U],e=[(x+(bx-x)/db*q)*U,(y+(by-y)/db*q)*U];i?S.lineTo(...p):S.moveTo(...p);if(q)S.quadraticCurveTo(x*U,y*U,...e)});S.closePath();return S};
 const rr=(x1,y1,x2,y2,r)=>[[x1,y1,r],[x1,y2,r],[x2,y2,r],[x2,y1,r]],hole=(L)=>rp(L,new T.Path),sh=(L,...H)=>{const s=rp(L);for(const h of H)s.holes.push(hole(h));return s};
 /* front outline from s1 (rear) to s2 (operator side); side profile [s,y] from x1 to x2; top outline [x,s] from y1 to y2 */
 const slab=(g,s,a,b,m,v=.4)=>add(g,k.ext(s,(a-b)*U,m,v*U),0,0,a);
 const prof=(g,L,x1,x2,m,v=.4)=>{const o=k.ext(rp(L),(x2-x1)*U,m,v*U);o.rotation.y=PI/2;o.position.set(x1*U,0,-Z0*U);g.add(o);return o};
 const top=(g,s,y1,y2,m,v=.4)=>{const o=k.ext(s,(y2-y1)*U,m,v*U);o.rotation.x=-PI/2;o.position.set(0,y1*U,-Z0*U);g.add(o);return o};/* outline in [x,-(-s)] */
 const tp=L=>L.map(([x,s,r])=>[x,s,r]);
 /* body through rectangles [y,x1,x2,s1,s2] */
 const bar=(g,R,m)=>{const V=[],q=(a,b,c,d)=>{for(const p of [a,b,c,a,c,d])V.push(p[0]*U,p[1]*U,(-p[2]-Z0)*U)},P=R.map(([y,a,b,c,d])=>[[a,y,c],[b,y,c],[b,y,d],[a,y,d]]);for(let i=0;i<P.length-1;i++)for(let j=0;j<4;j++)q(P[i][j],P[i][(j+1)%4],P[i+1][(j+1)%4],P[i+1][j]);q(...P[0]);q(...P[P.length-1]);const e=new T.BufferGeometry;e.setAttribute('position',new T.Float32BufferAttribute(V,3));e.computeVertexNormals();const w=m.clone();w.side=T.DoubleSide;const o=new T.Mesh(e,w);o.castShadow=o.receiveShadow=true;g.add(o);return o};
 const cross=(r)=>{const g=G();g.add(ring(r,r*.72,.8,scr));put(g,cyl(r*.72,.5,scr),0,0,0);for(const [w,h] of [[r,r*.26],[r*.26,r]])put(g,box(w,h,.15,blk),0,0,.55);return g},hex=(r,m=scr)=>{const g=G();g.add(cyl(r,.6,m));put(g,cyl(r*.5,.15,blk,6),0,0,.55);return g};
 const P=(i,o,q)=>k.part(i,o,q),lamp=(w,h,f)=>k.screen(w*U,h*U,32,(c,a,b,s)=>{c.fillStyle=f(s.l||{},s);c.fillRect(0,0,a,b)});
 const mix=(on,c,d=.7,off='#2a2d30')=>{if(!on)return off;const n=parseInt(c.slice(1),16),t=.35+.65*Math.min(1,d);return `rgb(${(n>>16)*t|0},${((n>>8)&255)*t|0},${(n&255)*t|0})`};

 /* ===== screen unit ===== */
 const B=k.group(root,0,L5?-40*U:0,L5?40*U:0),cs=G();B.add(cs);
 const OUT=[[-108,101.5,13],[-119.8,113,14],[-119.8,246,14],[119.8,246,14],[119.8,113,14],[108,101.5,13]];
 const back=EL?-60:-58;slab(cs,rp(OUT),back,-90.5,body,1.6);slab(cs,rp(OUT.map(([x,y,r])=>[x*1.0015,174+(y-174)*1.0015,r])),-77.8,-78.5,blk,0);
 {/* frame around the screen, sloping sides, panel */
  const f=sh(rr(-91.9,109,91.9,243,3),rr(-87.8,116,87.8,236.5,2.5));slab(cs,f,-90,EL?-95:-95.5,plate,.5);
  const y1=EL?129.5:125,y2=EL?223:227,x2=EL?83.2:85.5;
  const V=[],q=(a,b,c,d)=>{for(const p of [a,b,c,a,c,d])V.push(p[0]*U,p[1]*U,(-p[2]-Z0)*U)},o=[[-87.8,116,-94],[87.8,116,-94],[87.8,236.5,-94],[-87.8,236.5,-94]],i=[[-x2,EL?127.5:124,-89.6],[x2,EL?127.5:124,-89.6],[x2,EL?225:228,-89.6],[-x2,EL?225:228,-89.6]];for(let j=0;j<4;j++)q(o[j],o[(j+1)%4],i[(j+1)%4],i[j]);
  const e=new T.BufferGeometry;e.setAttribute('position',new T.Float32BufferAttribute(V,3));e.computeVertexNormals();const w=dark.clone();w.side=T.DoubleSide;cs.add(new T.Mesh(e,w));
  const g=G();B.add(g);const W=EL?164:155.5,H=EL?92.2:87.5;slab(g,rp(rr(-x2,y1,x2,y2,.6)),-88,-90.8,blk,.1);add(g,k.screen(W*U,H*U,1280,(c,a,b,s)=>drawScreen(c,a,b,s.v||{off:true})),0,(y1+y2)/2,-90.95);P('screen',g,{zoom:9});
  if(!EL)for(const x of [-80.5,80.5])for(const y of [130,222])add(cs,ring(2.4,1.7,.2,scr),x,y,-90.9);
  for(const x of [-79.7,79.7]){const h=rb(19,7,1.2,.4,dark,.1);add(cs,h,x,EL?105:104.6,-90.6)}
  if(EL)for(const x of [-44.7,44.7]){const h=face(ring(3.4,2,.6,scr),'D');add(cs,h,x,101.6,-86)}
 }
 /* lamps above and below the screen */
 {const Yt=EL?230:232.2,Yb=EL?122.5:120,LX=[-43.7,-18.8,0,18.6,43.6],bars=(y)=>{slab(cs,rp(rr(-77.4,y-4.4,77.4,y+4.4,1.4)),-90,-93.2,key,.3)};bars(Yt);bars(Yb);
  const one=(g,x,y,f)=>{const o=G();o.add(rb(9.6,3.2,.3,.6,M('#33373b',.5),0));put(o,lamp(8.6,2.4,f),0,0,.34);add(g,o,x,y,-93.2)},dot=(g,y,f)=>{const o=G();o.add(ring(1.5,.9,.3,scr));put(o,k.screen(1.6*U,1.6*U,16,(c,a,b,s)=>{c.fillStyle=f(s.l||{});c.fillRect(0,0,a,b)}),0,0,.15);add(g,o,-66,y,-93.2)};
  const RED='#ff2a1c',GRN='#2fe06a',YEL='#ffd52a',AMB='#ffab1f',BLU='#3d8bff',g=()=>{const q=G();B.add(q);return q};
  let q=g();dot(q,Yt,l=>mix(l.pp,BLU,l.d));P('lpp',q,{zoom:4});q=g();one(q,LX[0],Yt,l=>mix(l.mag,AMB,l.d));P('lmag',q,{zoom:4});
  if(EL){q=g();for(const x of [LX[1],LX[3]]){one(q,x,Yt,l=>mix(l.ru,RED,l.d));one(q,x,Yb,l=>mix(l.rl,RED,l.d))}P('rtally',q,{zoom:9,at:[LX[1]*U,Yt*U,31*U]});q=g();one(q,0,Yt,l=>mix(l.gu,GRN,l.d));one(q,0,Yb,l=>mix(l.gl,GRN,l.d));P('gtally',q,{zoom:9,at:[0,Yt*U,31*U]});q=g();one(q,LX[4],Yb,l=>mix(l.yl||l.yu,YEL,l.d));P('ytally',q,{zoom:4})}
  else{for(const [i,n,c,a,b] of [[1,'gtally',GRN,'gu','gl'],[2,'rtally',RED,'ru','rl'],[3,'ytally',YEL,'yu','yl']]){q=g();one(q,LX[i],Yt,l=>mix(l[a],c,l.d));one(q,LX[i],Yb,l=>mix(l[b],c,l.d));P(n,q,{zoom:9,at:[LX[i]*U,Yt*U,31*U]})}q=g();one(q,LX[4],Yb,()=>'#2a2d30');P('aux',q,{zoom:4})}
  q=g();one(q,LX[4],Yt,l=>mix(l.batt,RED,l.d));P('batt',q,{zoom:4});q=g();one(q,LX[0],Yb,l=>mix(l.att,AMB,l.d));P('att',q,{zoom:4});q=g();dot(q,Yb,l=>mix(l.stat,AMB,l.d));P('status',q,{zoom:4})}
 /* control panels */
 {const R=[[95.2,122.5,4],[95.2,226.5,4],[119.6,224.5,2],[119.6,130,8],[112,122.5,4]];slab(cs,rp(R),-89,-97.6,plate,.5);for(const y of [205,176,147])add(cs,ring(11.2,9.9,.4,dark),108.9,y,-97.6);
  if(EL)slab(cs,rp([[-119.6,124,4],[-119.6,224,4],[-94.4,224,3],[-94.4,124,3]]),-89,-94.6,plate,.5);else slab(cs,rp([[-119.4,123,6],[-119.4,223.5,2],[-95.6,223.5,2],[-95.6,123,2]]),-89,-97.6,plate,.5)}
 const FS=EL?-94.6:-97.6,knob=(mark)=>{const g=G();g.add(cyl(8.9,3.6,key,44));for(let i=0;i<30;i++){const t=i/30*PI*2,o=box(.7,.9,3.4,key);o.rotation.z=t;put(g,o,Math.cos(t)*9,Math.sin(t)*9,1.8)}const c=k.cyl(6*U,7.2*U,key,{top:5.4*U,seg:32});put(g,c,0,0,3.5);for(let i=0;i<18;i++){const t=i/18*PI*2,o=box(.55,.8,5.6,M('#1d2024',.5));o.rotation.z=t;put(g,o,Math.cos(t)*5.65,Math.sin(t)*5.65,6.6)}if(mark){const o=box(.7,4.4,.15,M('#e6e9e8',.6));o.rotation.z=-.5;put(g,o,-2.3,-3.9,10.75)}return g};
 for(const [i,l,y] of [['bright','BRIGHT',205],['contrast','CONTRAST',176],['peaking','PEAKING',147]]){const g=knob(1);add(B,g,108.9,y,-97.6);P(i,g,{zoom:3.4})}
 {const g=G();g.add(ring(9.6,8.6,.8,dark));put(g,knob(0),0,0,0);add(B,g,-107,205,FS);P('menu',g,{zoom:3.6});
  const b=(i,y,r)=>{const o=G();o.add(ring(r,r-1.5,.7,dark));put(o,cyl(r-1.6,1.6,key),0,0,0);add(B,o,-107,y,FS);P(i,o,{zoom:3,press:.5*U})};b('menusw',EL?185:186,4.9);if(!EL){const g=G();B.add(g);for(const y of [170,154]){const o=G();o.add(ring(4.9,3.4,.7,dark));put(o,cyl(3.3,1.6,key),0,0,0);add(g,o,-107,y,FS)}P('asg12',g,{zoom:3.4})}
  const p=G();p.add(rb(4.8,8.6,.4,2.3,blk,.1));const n=cyl(1.5,5.4,met,20);n.rotation.x=-.32;put(p,n,0,1.6,.2);for(const x of [-8.2,8.7])put(p,rb(3.8,13.6,3,1.8,plate,.4),x,.4,0);add(B,p,-107,135.6,FS);P('power',p,{zoom:3.6,n:[.75,.1,1]})}
 /* rear */
 const ut=(w,h,y,s,r)=>{const g=G();B.add(g);const o=G();o.add(rb(w,h,1.2,r,M('#3a1414',.4),.2));const q=k.screen((w-2)*U,(h-2)*U,64,(c,a,b,z)=>{c.fillStyle=mix((z.l||{}).ut,'#ff2a1c',(z.l||{}).ud,'#7c2220');c.fillRect(0,0,a,b)});put(o,q,0,0,1.25);for(const x of [-w/2-.7,w/2+.7])put(o,box(1.4,6,.5,blk),x,0,.6);const f=face(o,'B');add(g,f,0,y,s);const t=lamp(w-6,3,(l)=>mix(l.ut,'#ff2a1c',l.ud,'#7c2220'));return g};
 if(EL){slab(cs,rp([[-108,106,8],[-114,112,8],[-114,235,8],[114,235,8],[114,112,8],[108,106,8]]),-44,-61,dark,.4);
  slab(cs,rp([[-111,104,5],[-111,122],[111,122],[111,104,5]]),-40,-60,body,.6);
  const T1=[[-112,121,6],[-112,242.6,8],[112,242.6,8],[112,121,6]],tr=a=>[[a*102,234,5],[a*90,234,5],[a*60,214,6],[a*60,149,6],[a*92,126,5],[a*102,126,5]];
  slab(cs,sh(T1,tr(1),tr(-1)),-23,-41,body,.7);slab(cs,rp([[-108,124],[-108,239],[108,239],[108,124]]),-29,-42,plate,.2);
  for(const x of [-95,95])for(const y of [231,130]){const o=G();o.add(ring(6,3.4,.8,plate));put(o,hex(3.3),0,0,0);add(cs,face(o,'B'),x,y,-28.4)}for(const x of [-31,31]){const o=G();o.add(ring(4.6,2.8,.8,plate));put(o,hex(2.7),0,0,0);add(cs,face(o,'B'),x,112,-40)}
  slab(cs,rp([[-55,117.5],[-49,126.5,3],[49,126.5,3],[55,117.5]]),-18.5,-30,body,.5);
  prof(cs,[[-44,243],[-33,243],[-27,249,2],[-18.8,249,5],[-18.8,196.5],[-23,192.5],[-44,192.5]],-31,31,body,.5);
  const g=ut(52,41,219.5,-18.7,4);const u=face(rb(50,6,.6,1.5,M('#7c2220',.4),.1),'T');add(g,u,0,249,-23.5);P('utally',g,{zoom:5,n:[0,.7,1]})}
 else{const L=[[-116,103,6],[-119.4,120,6],[-119.4,241,8],[119.4,241,8],[119.4,160,3],[-62,160,12],[-74,148,8],[-74,103,3]];slab(cs,rp(L),-40.5,-59,body,1.6);
  prof(cs,[[-60,246.2],[-51,245.5,4],[-41,240,4],[-41,236],[-60,236]],-112,112,body,.2);
  for(const [x,y] of [[108,229],[-58,229],[-58,120],[76,115]])add(cs,face(hex(3.6),'B'),x,y,x==76?-58:-40.4);
  slab(cs,rp(rr(-34,183,34,246,4)),-37.5,-42,body,.5);prof(cs,[[-48,246],[-42,252.5,2],[-37,252.5,4],[-33.5,247,3],[-33.5,187,2],[-40,187]],-29.6,29.6,body,.4);
  const g=ut(42,38,213,-33.4,3);const u=face(rb(50,5,.6,1.5,M('#7c2220',.4),.1),'T');add(g,u,0,252.5,-39.5);add(g,face(rb(4,12,1.2,1,body,.3),'B'),-24.5,222,-33.4);P('utally',g,{zoom:5,n:[0,.7,1]});
  /* INPUT switch */
  {const g=G();g.add(rb(31,25,.4,3,plate,.1));put(g,rb(4.6,9,.4,2.2,blk,.1),-3,0,.4);const n=cyl(1.5,5,met,18);n.rotation.x=-.3;put(g,n,-3,1.4,.6);add(B,face(g,'B'),86.5,195,-40.4);P('input',g,{zoom:3.6})}
  /* connector housing on the operator's right, its sockets face the middle */
  prof(cs,[[-60,168,2],[-36,171,4],[-19,167,8],[-8.5,156,8],[-8.5,137,8],[-15,126,6],[-24,121.5,4],[-60,105,3]],88.5,119.6,body,1);prof(cs,[[-59,160,3],[-33,160,4],[-12,152,6],[-12,139,6],[-24,127,4],[-59,111,3]],87.6,89,plate,.2);
  const S=(o,s,y)=>add(B,face(o,'L'),87.7,y,s);
  {const g=G();g.add(ring(11.5,9.6,1.6,scr));put(g,ring(9.6,8.4,6,met),0,0,0);put(g,cyl(8.4,1.5,blk),0,0,0);let n=0;for(const [r,c] of [[0,1],[2.6,6],[5.6,13]])for(let i=0;i<c;i++){const t=i/c*PI*2;put(g,cyl(.45,3,gold,10),Math.cos(t)*r,Math.sin(t)*r,1);n++}put(g,box(2,1.6,4,met),0,7.4,1);for(const x of [-1,1])put(g,hex(1.9),x*9.8,-x*8,1);S(g,-45,143);P('cam20',g,{zoom:3.4})}
  {const g=G(),b=k.bnc();b.scale.setScalar(.92);g.add(b);S(g,-23,146);P('sdi',g,{zoom:3})}
  {const g=G();g.add(ring(6.6,5.2,7,met));put(g,cyl(5.2,2,blk),0,0,0);for(let i=0;i<4;i++){const t=(i+.5)*PI/2;put(g,cyl(.7,4,met,10),Math.cos(t)*2.5,Math.sin(t)*2.5,1.5)}S(g,-41,122);P('dc',g,{zoom:3})}
  {const g=G();g.add(rb(9.5,37,.6,2.5,blk,.1));put(g,rb(6.4,31,2.6,1.6,scr,.2),0,0,.2);put(g,rb(4.8,28,.4,1.2,blk,.1),0,0,2.8);for(let i=0;i<26;i++)put(g,box(.5,.9,.3,gold),i%2?1.1:-1.1,-12+(i>>1)*2,3.1);const f=face(g,'B');add(B,f,62,139.5,-57.9);P('cam26',g,{zoom:3.4})}
  {const g=G();g.add(ring(4.4,2.4,.8,scr));put(g,cyl(2.4,.2,blk),0,0,0);add(cs,face(g,'B'),76,136,-57.9)}}
 function clip(){const g=G();g.add(box(13,8,1.6,key));for(const y of [-3.4,3.4])put(g,rb(13,1.6,8,.4,key,.2),0,y,1.4);for(const y of [-2.4,2.4])put(g,rb(13,1,1.8,.4,key,.2),0,y,8);put(g,cyl(2.3,.1,blk),0,0,1.6);return g}

 /* ===== handles (EL75 and L770) ===== */
 if(!L5)for(const a of [-1,1]){const g=G();B.add(g);const m=M('#1f2125',.55);
  const O=[[97,-91.5,3],[119.9,-91.5,1],[121.5,-112,8],[133.5,-138,10],[135.4,-160,5],[130,-167.2,5],[124.5,-165,4],[119.5,-140,14],[97,-113,10]].map(([x,s,r])=>[a*x,s,r]),I=O.map(([x,s,r])=>[x*.997,s*.997,r]);
  top(g,rp(O),231,242,m,1.2);top(g,rp([[122,-122,3],[122.5,-96,1],[125.5,-96,1],[131.5,-124,4],[134.6,-158,5],[130,-164,5],[125,-162,4],[120.5,-140,8]].map(([x,s,r])=>[a*x,s,r])),223.6,231.4,m,1);
  prof(g,[[-122,230.4],[-120,235.4],[-84,235.4,2],[-82.8,234,1],[-82.8,230.4,1]],a>0?119.6:-122.6,a>0?122.6:-119.6,m,.5);
  const c=[[127.6,226,-159],[127.6,200,-159],[127.6,165,-159],[127.4,146,-159],[125,137,-158],[118,131,-155.5],[110,126,-151],[105.5,121.5,-141],[103.8,118,-125],[103.6,114.6,-106],[103.6,114,-90]].map(([x,y,s])=>[a*x*U,y*U,(-s-Z0)*U]);g.add(k.cable(c,5.15*U,m));add(g,cyl(7.4,2.2,plate),a*103.6,114,-91);add(g,face(hex(3,scr),'T'),a*129.5,242,-159);
  P(a<0?'handleL':'handleR',g,{zoom:8,at:[a*127.6*U,170*U,97*U],n:[0,0,1]});
  const w=G();B.add(w);for(const s of [-144,-130.5]){const o=G();o.add(ring(4.9,3.3,.8,dark));put(o,cyl(3.3,1.3,key),0,0,0);put(o,cyl(1.6,1.5,M('#202327',.5)),0,0,.4);const f=face(o,a>0?'R':'L');f.rotation.y+=a*(s<-140?.12:.42);add(w,f,a*(s<-140?134.2:131.7),232.6,s)}P(a<0?'asgL':'asgR',w,{zoom:4,n:[a,.15,.35]})}

 const baseG=L5?null:G();
 /* ===== arm ===== */
 if(!L5){const F=y=>-79.5+(138-y)*.2635,Rr=y=>Math.min(-40+(181-y)*.272,-9.6-(84-y)*.36+(y>84?99:0)),YS=[186,140,86,79,72,66,45],XX=y=>y>=79?[123.6,131.8]:y>=72?[118,126]:y>=66?[113.6,120.6]:[113.2,119];
  for(const a of [-1,1]){const g=G();root.add(g);const st=(f,r,o=0)=>YS.map(y=>{const [p,q]=XX(y),A=a>0?[p+o,q+o]:[-q-o,-p-o];return [y,...A,f(y),r(y)]});
   if(EL){bar(g,st(F,y=>F(y)+10.5),arm);bar(g,st(y=>Rr(y)-12,Rr),arm);bar(g,st(y=>F(y)+12.5,y=>Rr(y)-14,.4).slice(0,3).map(q=>q),body);bar(g,st(y=>F(y)+17,y=>F(y)+19,1.1).slice(0,3),arm);bar(g,st(y=>Rr(y)-20,y=>Rr(y)-18,1.1).slice(0,3),arm)}
   else{bar(g,st(F,Rr),arm);for(const f of [.18,.3,.42,.55,.68,.82])bar(g,st(y=>F(y)+(Rr(y)-F(y))*f,y=>F(y)+(Rr(y)-F(y))*f+1.1,.35).slice(0,3),dark)}
   P('arm',g,{zoom:8,at:[a*128*U,120*U,-14*U],n:[a,0,.2]});
   /* bracket on the screen unit, pivot, knobs */
   const b=(L,x1,x2,m,v)=>prof(cs,L,a>0?x1:-x2,a>0?x2:-x1,m,v);
   if(EL)b([[-81,150,3],[-81,223,4],[-74,222,2],[-49,210,4],[-45,150]],119,123,body,.4);else b([[-83,150,3],[-83,225.5,7],[-74,225.5,4],[-41,208,4],[-41,150]],119,123,body,.4);
   const oy=EL?0:1.3;b([[-89,166+oy,14],[-89.6,151+oy,13],[-74,151+oy,8],[-44,163+oy,14],[-41,190+oy,8],[-41,212+oy,14],[-58,211+oy,10],[-86,198+oy,14]],132.4,137.9,body,.8);{const o=cyl(15,12,body);add(cs,face(o,a>0?'R':'L'),a*121,181+oy,-65.4)}
   for(const [s,y] of [[-51,201.5],[-79.6,161]]){const o=G();o.add(ring(5,3.6,.4,dark));put(o,EL?cross(3.4):hex(3.4),0,0,-.2);add(cs,face(o,a>0?'R':'L'),a*137.9,y+oy,s)}
   base(a)}
  function base(a){prof(baseG,[[-72,42,8],[-54,65,2],[-28,90,8],[-18,95,8],[-8,87,8],[-10,76,4],[-23.5,44,4],[-28,26,10],[-49,13.4,12],[-70,24,10]],a>0?118:-122.6,a>0?122.6:-118,body,.6);const o=G();o.add(ring(4,3,.5,dark));put(o,EL?cross(3):hex(3),0,0,-.2);add(baseG,face(o,a>0?'R':'L'),a*122.6,83,-19);add(baseG,face(cyl(13,22,arm),a>0?'R':'L'),a*100,42,-47.7)}
 }
 function wheelK(len){const g=G();g.add(cyl(18,1.4,dark));if(EL){put(g,k.cyl(24*U,(len-1.4)*U,key,{top:23*U,seg:64}),0,0,1.2);for(let i=0;i<64;i++){const t=i/64*PI*2,o=box(.8,1.1,len-3,key);o.rotation.z=t;put(g,o,Math.cos(t)*23.9,Math.sin(t)*23.9,len/2+.2)}put(g,ring(20.2,19.6,.12,scr),0,0,len-.2)}
  else{put(g,cyl(23.4,len-1.4,key,64),0,0,1.2);for(let i=0;i<72;i++){const t=i/72*PI*2;for(let j=0;j<6;j++){const o=box(.9,1.1,1.25,key);o.rotation.z=t+(j%2?.0436:0);put(g,o,Math.cos(t+(j%2?.0436:0))*23.6,Math.sin(t+(j%2?.0436:0))*23.6,2.4+j*(len-4)/5.4)}}put(g,k.cyl(23.2*U,2*U,key,{top:21*U,seg:64}),0,0,len-.4)}
  const e=EL?len-.2:len+1.4;put(g,ring(12.2,11.6,.2,scr),0,0,e);put(g,ring(7.4,5.4,.7,plate),0,0,e);put(g,cyl(4,.5,scr),0,0,e);const s=box(1,5.4,.2,blk);s.rotation.z=-.6;put(g,s,0,0,e+.5);return g}
 const arrow=(g,z)=>{const c=[];for(let i=0;i<=20;i++){const t=PI*(1.02+.42*i/20);c.push([Math.cos(t)*9.6*U,Math.sin(t)*9.6*U,z*U])}g.add(k.cable(c,.35*U,M(ink,.6)));const h=new T.Mesh(new T.ConeGeometry(1.3*U,3*U,4),M(ink,.6));put(g,h,-9.7,.6,z);h.rotation.z=.05};
 function plusMinus(g,z){put(g,txt('+',4,{w:700}),9.4,0,z);put(g,txt('−',4,{w:700}),-9.4,0,z)}
 if(!L5){root.add(baseG);const oy=EL?0:1.3;
  for(const [i,a,y,s,x,l] of [['tiltlock',1,181+oy,-65.4,137.9,13.6],['liftlock',1,42.3,-47.7,122.6,14.2],['tiltfric',-1,181+oy,-65.4,137.9,EL?18:16],['liftfric',-1,42.3,-47.7,122.6,14.2]]){const g=wheelK(l-(EL?0:2.4)),e=EL?l:l-.7;if(a>0)arrow(g,e);else plusMinus(g,e);const f=face(g,a>0?'R':'L');add(y>100?B:root,f,a*x,y,s);P(i,g,{zoom:5,n:[0,0,1]})}
  /* mount */
  const g=G();root.add(g);const F=[[-109.5,12,3],[-108,27.6,1],[108,27.6,1],[109.5,12,3],[92,12,16],[46,23.6,18],[-46,23.6,18],[-92,12,16]];slab(g,rp(F),-1,-77.5,body,.8);
  for(const a of [-1,1])bar(g,[[27,70,106.3,-75,-3.6],[36,73,105.6,-73.5,-4.2],[45,78,104.6,-72,-5],[55,80,103.6,-65,-6],[75,84.8,101.6,-44,-7.6],[88,88,100.4,-30,-8.6],[93,89.5,99.4,-24,-11],[94.4,91.5,97.5,-21,-14]].map(([y,p,q,c,d])=>a>0?[y,p,q,c,d]:[y,-q,-p,c,d]),body);
  slab(g,rp([[-80,27],[-80,33.6,2],[80,33.6,2],[80,27]]),-62,-73.5,body,.8);{const o=cyl(11,164,body,40);add(g,face(o,'R'),-82,44,-47.7)}
  top(g,rp([[-30,-74,12],[-30,-25,16],[30,-25,16],[30,-74,12]]),27,55,body,.8);top(g,rp([[-30,-74,12],[-30,-25,16],[30,-25,16],[30,-74,12]].map(([x,s,r])=>[x*.96,-49.5+(s+49.5)*.96,r])),54.4,59.4,body,2);
  P('mount',g,{zoom:10,at:[-60*U,40*U,11*U]});P('mount',baseG,{zoom:10});
  /* COUNTER BALANCE */
  {const g=G();g.add(k.cyl(15.4*U,4*U,key,{top:14.6*U}));put(g,k.cyl(14.6*U,7*U,key,{top:7*U}),0,0,3.8);const w=k.ext(rp([[-14,-4.4,4],[-14,4.4,4],[14,4.4,4],[14,-4.4,4]]),16*U,key,1.2*U);w.scale.set(.55,1,1);put(g,w,0,0,4);add(root,face(g,'T'),0,59.8,-49.5);P('cb',g,{zoom:5,n:[0,-1,.16]})}
  /* plates and wedge */
  {const g=G();root.add(g);const pl=[[-30.2,-95.8,11],[-30.2,-20,4],[30.2,-20,4],[30.2,-95.8,11]];top(g,rp(pl),6,11.8,body,.6);top(g,rp([[-30.2,-95.8,11],[-30.2,-40,4],[30.2,-40,4],[30.2,-95.8,11]]),12.2,20.4,body,1.8);P('plates',g,{zoom:6,at:[0,14*U,33*U]});const w=G();root.add(w);wedge(w,0,-86,-44,0);P('wedge',w,{zoom:5,n:[0,-.25,1]})}
  if(EL){{const g=G();g.add(ring(9.6,7.7,2,scr));put(g,cyl(7.7,.6,blk),0,0,0);for(const [r,c] of [[0,1],[2.6,6],[5.2,13]])for(let i=0;i<c;i++){const t=i/c*PI*2;put(g,cyl(.42,2,gold,10),Math.cos(t)*r,Math.sin(t)*r,.5)}put(g,box(1.8,1.4,1.4,met),0,6.9,.6);add(root,face(G().add(cyl(12.4,18,body)),'R'),-88,41,-21);const f=face(g,'R');add(root,f,-69.8,41,-21);P('cam20',g,{zoom:4.4,n:[1.5,.8,1]})}
   {const c=clip();add(root,face(c,'T'),20,27.4,-9);P('clamp',c,{zoom:4.4,n:[0,1,.5]})}}
  else{const g=G();root.add(g);const c=clip();add(g,face(c,'T'),45,27.4,-9);const d=clip();add(g,face(d,'B'),5,129,-57.9);P('clamp',g,{zoom:7,at:[45*U,33*U,-53*U],n:[0,.5,-1]})}}
 function wedge(g,x,a,b,y){slab(g,rp([[x-20.2,y],[x-16.6,y+6.2],[x+16.6,y+6.2],[x+20.2,y]]),b,a,scr,.2);for(const q of [-1,1])slab(g,rp([[x+q*10-4,y-.05],[x+q*10-4,y+3.6],[x+q*10+4,y+3.6],[x+q*10+4,y-.05]]),b+.4,a-.1,blk,0)}

 /* ===== bracket of the HDVF-L750 ===== */
 if(L5){const K=1.016,c=([s,y,r])=>[s*K,y*K,r];
  for(const a of [-1,1]){const S=(g,L,x1,x2,m,v)=>prof(g,L,a>0?x1:-x2,a>0?x2:-x1,m,v);
   const g=G();root.add(g);S(g,[[-123.4,130,8],[-118,135,8],[-81,139,2],[-66,124.4],[-18,80,8],[-12,69,14],[-16,58,12],[-24,56,6],[-66,44.4,6],[-80,45,6],[-111,77,8],[-117,86,8]].map(c),125.4,128.9,body,.4);
   for(const [s,y,r] of [[-63.2,79.5,1.4],[-99.8,112.5,1.6]])add(g,face(cyl(r,.8,scr),a>0?'R':'L'),a*128.9,y*K,s*K);{const o=G();o.add(ring(5.4,3.6,.5,dark));put(o,hex(2.6),0,0,.2);add(g,face(o,a>0?'R':'L'),a*128.9,52.6*K,-70.4*K)}add(g,face(cyl(15,10,body),a>0?'R':'L'),a*117,140.4,-101.6);P('side750',g,{zoom:7,n:[a,0,0]});
   const h=G();h.add(k.cyl(4.6*U,9*U,key));for(let i=0;i<24;i++){const t=i/24*PI*2;put(h,box(.6,.7,8,key),Math.cos(t)*4.6,Math.sin(t)*4.6,4.4)}put(h,box(9.2,1.3,.7,blk),0,0,8.7);add(root,face(h,a>0?'R':'L'),a*128.9,94.4*K,-59.3*K);P('height',h,{zoom:5,n:[0,0,1]})}
  /* tilt lock on the operator's right; the drawing shows a flatter part with a tab on the left */
  {const g=G();g.add(cyl(18.6,2,dark));put(g,k.cyl(19.4*U,20*U,key,{top:17.8*U,seg:48}),0,0,1);const q=[];for(let i=0;i<72;i++){const t=i/72*PI*2,c=Math.cos(4*t),r=15.4-1.7*c;q.push([Math.cos(t)*r,Math.sin(t)*r])}put(g,k.ext(rp(q),1.6*U,key,.6*U),0,0,20.4);put(g,k.ext(rp(q.map(([x,y])=>[x*.82,y*.82])),.6*U,plate,.1*U),0,0,21.6);add(root,face(g,'R'),128.9,136,-101.6);P('tiltlock',g,{zoom:4.6,n:[0,0,1]})}
  {const g=G();g.add(cyl(18.6,2,dark));put(g,k.cyl(19.4*U,16*U,key,{top:16.4*U,seg:48}),0,0,1);const w=k.ext(rp([[-7,-6,3],[-4,-27,3],[4,-27,3],[7,-6,3]]),7*U,key,1.5*U);put(g,w,0,0,1);add(root,face(g,'L'),-128.9,136,-101.6);P('left750',g,{zoom:4.6,n:[0,0,1]})}
  const g=G();root.add(g);{const w=3.1,mid=[[-124.8,113],[-124.8,49],[-120,44],[-85,17.4],[-80,15.6],[80,15.6],[85,17.4],[120,44],[124.8,49],[124.8,113]],inn=[[121.6,113],[121.6,50.5],[117.6,46.6],[83.5,20.4],[79,18.8],[-79,18.8],[-83.5,20.4],[-117.6,46.6],[-121.6,50.5],[-121.6,113]];
   const low=[...mid.slice(1,9),...inn.slice(1,9)];slab(g,rp(low),-32,-80.4,body,.3);
   for(const a of [-1,1]){prof(g,[[-80.4,49],[-80.4,70,3],[-74,100,6],[-66,113,5],[-52,113,5],[-41,60,3],[-40.6,49]],a>0?121.6:-124.8,a>0?124.8:-121.6,body,.3)}
   top(g,rp([[-68,-88,6],[-76,-36,4],[-60,-18,8],[60,-18,8],[76,-36,4],[68,-88,6]]),14.2,16.8,body,.3)}
  P('bracket750',g,{zoom:9,at:[-100*U,30*U,-6*U]});
  {const g=G();g.add(k.cyl(22.8*U,5.4*U,body,{top:21.4*U,seg:56}));put(g,ring(6.6,4,.6,dark),0,0,5.2);put(g,cyl(3.4,1.4,scr,6),0,0,5);add(root,face(g,'T'),0,16.8,-56);P('pan750',g,{zoom:6,n:[0,-1,.24]})}
  {const g=G();root.add(g);top(g,rp([[-27.2,-85,10],[-27.2,0,4],[27.2,0,4],[27.2,-85,10]]),6.6,13,body,.6);P('plates',g,{zoom:6,at:[0,9*U,22*U]});const w=G();root.add(w);wedge(w,0,-49,-8,0);P('wedge',w,{zoom:5,n:[0,-.25,1]})}
  {const g=G();root.add(g);const c=clip();add(g,face(c,'T'),62,16.8,-34);const d=clip();const e=face(d,'B');add(g,e,5,89,-97.9);P('clamp',g,{zoom:7,at:[62*U,22*U,-28*U],n:[0,.5,-1]})}}

 /* ===== hoods ===== */
 {const g=G();B.add(g);const H=M('#17191c',.85);H.side=T.DoubleSide;const pan=(L,m=H)=>{const V=[];for(let i=1;i<L.length-1;i++)for(const p of [L[0],L[i],L[i+1]])V.push(p[0]*U,p[1]*U,(-p[2]-Z0)*U);const e=new T.BufferGeometry;e.setAttribute('position',new T.Float32BufferAttribute(V,3));e.computeVertexNormals();const o=new T.Mesh(e,m);o.castShadow=true;return o},edge=(g,L,r=1.1)=>{for(let i=0;i<L.length-1;i++)g.add(k.cable([L[i],[0,1,2].map(j=>(L[i][j]+L[i+1][j])/2),L[i+1]].map(([x,y,s])=>[x*U,y*U,(-s-Z0)*U]),r*U,H))};
  const s0=-95.5,s1=-172,X=92.5,Y1=108.5,Y2=243.5;g.add(pan([[-X,Y2,s0],[X,Y2,s0],[X-4,Y2+1,s1],[4-X,Y2+1,s1]]));
  if(!L5){for(const a of [-1,1])g.add(pan([[a*X,Y1,s0],[a*X,Y2,s0],[a*(X-4),Y2+1,s1],[a*(X-4),205,s1],[a*(X-1),130,-128],[a*X,Y1,-118]]));g.add(pan([[-X,Y1,s0],[X,Y1,s0],[X,Y1,-118],[-X,Y1,-118]]));edge(g,[[-X,Y1,-118],[1-X,130,-128],[4-X,205,s1],[4-X,Y2+1,s1],[X-4,Y2+1,s1],[X-4,205,s1],[X-1,130,-128],[X,Y1,-118],[-X,Y1,-118]])}
  else{for(const a of [-1,1])g.add(pan([[a*X,Y1,s0],[a*X,Y2,s0],[a*(X-4),Y2+1,s1],[a*(X-4),Y1+2,s1]]));g.add(pan([[-X,Y1,s0],[X,Y1,s0],[X-2,Y1+1,-125],[2-X,Y1+1,-125]]));edge(g,[[2-X,Y1+1,-125],[4-X,Y1+2,s1],[4-X,Y2+1,s1],[X-4,Y2+1,s1],[X-4,Y1+2,s1],[X-2,Y1+1,-125],[2-X,Y1+1,-125]])}
  slab(g,sh(rr(-94,107,94,245,3),rr(-91.9,109,91.9,243,2)),-91,-96,H,.3);for(const x of [-52,52]){const o=G();o.add(cyl(2,7,met));put(o,cyl(3.8,6,key,24),0,0,7);add(g,face(o,'D'),x,107.6,-100)}
  k.extra('indoor',g);P('indoor',g,{zoom:12,at:[0,Y2*U,75*U]});
  const h=G();B.add(h);const t=-342-(L5?-40:0),d=EL?0:.5,E1=[-X,105,-92],bx=74,yb=131,yt=218;const A=[[-X,105],[X,105],[X,246],[-X,246]],C=[[-bx,yb],[bx,yb],[bx,yt],[-bx,yt]];
  for(const q of [[-111,A],[t,C]])q;const c0=A.map(([x,y])=>[x,y,-94]),c1=A.map(([x,y])=>[x,y,-111]),c2=C.map(([x,y])=>[x,y,t]);for(let i=0;i<4;i++){const j=(i+1)%4;h.add(pan([c0[i],c0[j],c1[j],c1[i]]));h.add(pan([c1[i],c1[j],c2[j],c2[i]]))}edge(h,[...c2,c2[0]],1.6);edge(h,[...c1,c1[0]],.5);for(const a of [-1,1]){const o=G();o.add(cyl(11.6,5,key,40));put(o,box(2.2,14,.4,blk),0,0,4.9);const f=face(o,a>0?'R':'L');add(h,f,a*91.6,175,-124)}
  k.extra('outdoor',h);P('outdoor',h,{zoom:20,at:[0,235*U,150*U]})}
 return root;
}
