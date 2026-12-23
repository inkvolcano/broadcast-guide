/* Panasonic KAIROS main frames AT-KC100, AT-KC1000, AT-KC200 and AT-KC2000, 3D model. Scale: 1 unit = 48 mm, built in millimetres.
   Outside shape and fronts are measured in the maker's drawings (AT-KC100_cad.pdf, AT-KC1000_cad.pdf, AT-KC2000_KC200_cad.pdf), the rears in the rear panel pictures of the manuals.
   Places are written as x from the left ear edge and y from the top, as you look at that side. Colours follow the maker's product photos. */
window.KF_BUILD=(k,model)=>{
 const t=PAN_TOOLS(k,false),{T,mt,DEEP,NI,STEEL,GOLD,rc,plate,rb,rect,G,screw}=t,PI=Math.PI,big=model=='c200'||model=='c2000',one=model=='c100',U=48;
 const dull=(c,o)=>mt(c,{roughness:.85,metalness:0,envMapIntensity:.25,...o}),met=(c,o)=>mt(c,{roughness:.5,metalness:.4,envMapIntensity:.55,...o});
 const W=one||big?482.4:479.2,BW=big?430:438,H=one?43.5:big?176:88,DP=one?620:big?505:620,BODY=met(one?'#42464f':big?'#6b7072':'#3a3f4a'),REAR=met(one?'#5d6066':big?'#646c6f':'#66686a'),FRONT=big?dull('#070809',{roughness:.7}):met('#6f7274'),EAR=one?dull('#0a0b0c'):big?FRONT:met('#777a7e'),LID=met(one?'#4a515f':big?'#70777a':'#6b7074');
 const BLK=dull('#08090a'),EDGE=dull('#15171a'),HOLE=mt('#020203',{roughness:1,envMapIntensity:0}),NIC=met('#6b6962',{metalness:.6}),BLUE=mt('#12449c',{roughness:.5}),WHT=mt('#b9bdbd',{roughness:.7}),CHR=mt('#c3c7c9',{metalness:.9,roughness:.25});
 const M=new T.Group;M.scale.setScalar(1/U);k.scene.add(M);const put=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 const part=(id,o,p={})=>k.part(id,o,p),tx=(s,h,o={})=>k.text(s,{h,color:'#e4e7e7',...o});
 /* two faces, both with x to the right as you look at them */
 const F=new T.Group;F.position.z=DP/2;const R=new T.Group;R.position.z=-DP/2;R.rotation.y=PI;M.add(F,R);
 const on=g=>(o,x,y,z=0)=>put(g,o,x-W/2,H/2-y,z),f=on(F),r=on(R);
 const box=(o,g,x0,y0,x1,y1,d,m,z=0,rd=.4)=>g(rb(x1-x0,y1-y0,d,rd,m,Math.min(.25,d/3)),(x0+x1)/2,(y0+y1)/2,z);
 /* many equal holes, drawn as dark shapes: kind c round, h hexagon, s square */
 const SH={c:s=>new T.CircleGeometry(s/2,16),h:s=>new T.CircleGeometry(s/2,6),s:s=>new T.PlaneGeometry(s,s),v:s=>new T.PlaneGeometry(s,s*3.4)};
 const holes=(g,kind,size,l,z,m=HOLE)=>{if(!l.length)return;const I=new T.InstancedMesh(SH[kind](size),m,l.length),q=new T.Matrix4;l.forEach(([x,y],i)=>{q.makeTranslation(x-W/2,H/2-y,z);I.setMatrixAt(i,q)});g.add(I);return I};
 const grid=(x0,x1,dx,y0,y1,dy,st,keep=()=>1)=>{const l=[];let i=0;for(let x=x0;x<=x1+.01;x+=dx,i++)for(let y=y0+(st&&i%2?dy/2:0);y<=y1+.01;y+=dy)if(keep(x,y))l.push([x,y]);return l};
 const rows=(x0,x1,dx,y0,y1,dy,keep=()=>1)=>{const l=[];let j=0;for(let y=y0;y<=y1+.01;y+=dy,j++)for(let x=x0+(j%2?dx/2:0);x<=x1+.01;x+=dx)if(keep(x,y))l.push([x,y]);return l};

 /* ================= case ================= */
 const cz=big?-14.5:0,cap=big?29:0;
 put(M,k.box(BW,H-(big?2.6:.6),DP-cap-1.5,BODY,.6),0,0,cz-.2);
 if(big){put(M,k.box(427,H,28,FRONT,.8),0,0,DP/2-14.2);put(M,k.box(BW+.6,16,DP-cap-1,LID,.5),0,H/2-8,cz-.3)}
 {/* rack ears and handles */
  const ew=(W-BW)/2,hx=one?13:big?18.6:16,hr=one?2.5:big?5:4,y0=one?3.6:big?12.7:18.5,y1=one?39.3:big?162.8:68.5,hd=one?25:big?39.7:30;
  for(const s of [0,1]){const X=x=>s?W-x:x,a=[],oy=one?[21.3]:big?[36.9,138.6]:[21.4,66],ox=one?7:big?8.9:7,ow=one?9:big?11:9.6,oh=one?7:big?7:7;
   const sh=k.shape(rc([[-ew/2-.8,-H/2+.3,.3],[ew/2+.8,-H/2+.3,big?.3:.3],[ew/2+.8,H/2-.3,.3],[-ew/2-.8,H/2-.3,.3]].map(([x,y,q])=>[x,y,(s?x>0:x<0)?3:q]),5));
   for(const y of oy){const p=new T.Path,c=(s?-1:1)*(ox-ew/2),yy=H/2-y,q=(ow-oh)/2;p.absarc(c+q,yy,oh/2,-PI/2,PI/2,false);p.absarc(c-q,yy,oh/2,PI/2,PI*1.5,false);sh.holes.push(p)}
   f(k.ext(sh,2.4,EAR,.2),X(ew/2),H/2,-2.5);
   const pts=[],n=7,rr=Math.min(8,hd/2.6),A=hd-hr;pts.push([y0,0]);for(let i=0;i<=n;i++){const q=i/n*PI/2;pts.push([y0+rr-rr*Math.cos(q),A-rr+rr*Math.sin(q)])}for(let i=n;i>=0;i--){const q=i/n*PI/2;pts.push([y1-rr+rr*Math.cos(q),A-rr+rr*Math.sin(q)])}pts.push([y1,0]);
   const cu=new T.CurvePath;for(let i=1;i<pts.length;i++)cu.add(new T.LineCurve3(new T.Vector3(0,-pts[i-1][0],pts[i-1][1]),new T.Vector3(0,-pts[i][0],pts[i][1])));
   const hm=k.mesh(new T.TubeGeometry(cu,90,hr,14,false),one?CHR:big?FRONT:met('#a4a8aa',{metalness:.7}));part('handle',f(hm,X(hx),0),{at:[0,-H/2,A]});
   if(!one)for(const y of [y0,y1])f(k.ring(hr+.9,hr-.1,.8,big?FRONT:NI),X(hx),y,-.1);
   /* the back of the ears, with the handle screws */
   for(const y of one?[4.2,39.9]:big?[13.4,162.9]:[19.5,69.3])r(screw(one?2.6:3.6,one?EDGE:NI,1.2),X(one?13.7:big?19:16),y,-DP+2.5);
  }}
 {/* sides, top */
  const side=(s,l,rd,m=NI)=>{for(const [d,y] of l){const c=k.cyl(rd,.8,m);c.rotation.y=s*PI/2;put(M,c,s*(BW/2-.1),H/2-y,-DP/2+d)}};
  const top=(x0,z0,x1,z1,m,h=.3)=>put(M,k.box(x1-x0,h,z1-z0,m,.1),(x0+x1)/2-W/2,H/2+h/2-.35,-DP/2+(z0+z1)/2);
  const ts=(l,rd=2.2)=>{for(const [x,d] of l){const s=screw(rd,STEEL,.5);s.rotation.x=-PI/2;put(M,s,x-W/2,H/2-.35,-DP/2+d)}};
  if(one){for(const s of [-1,1])side(s,[[123,21],[349,21],[563,21]],4,STEEL);top(24,561,163,619,LID,.6);ts([[35,8],[278,8],[422,8],[80,293],[404,409],[29,553],[168,548],[171,613],[307,613],[449,613]]);top(346,508,450,560,WHT)}
  else if(big){for(const s of [-1,1]){for(const y of [36,136]){const e=k.ext(k.shape(rc([[-192,-15,15],[192,-15,15],[192,15,15],[-192,15,15]],8)),.8,met('#5f6567'),.3);e.rotation.y=s*PI/2;put(M,e,s*(BW/2-.2),H/2-y,-DP/2+235)}side(s,[[134,87],[226,87],[318,87],[410,87]],2.4,STEEL)}for(const x of [80.5,187.6,294.6,401.8]){const s=screw(2.6,EDGE,.5);s.rotation.x=-PI/2;put(M,s,x,0,0);s.position.set(x-W/2,H/2+.1,DP/2-22)}top(354,30,426,106,WHT);top(396,440,426,465,WHT);
   const slot=k.box(.6,13,32,HOLE,.1);put(M,slot,BW/2+.1,H/2-88,-DP/2+104)}
  else{for(const s of [-1,1])side(s,[[27.5,22],[130.6,22],[328,22],[468,22],[559.5,22]],4,STEEL);const I=new T.InstancedMesh(SH.h(4),HOLE,480),q=new T.Matrix4,e=new T.Quaternion().setFromEuler(new T.Euler(-PI/2,0,0)),o1=new T.Vector3(1,1,1);let n=0;for(let i=0;i<44;i++)for(let j=0;j<11;j++){if(n>=480)break;q.compose(new T.Vector3(154+4.02*i-W/2,H/2-.12,-DP/2+31+4.2*j+(i%2?2.1:0)),e,o1);I.setMatrixAt(n++,q)}M.add(I);top(49,29,119,104,WHT);top(355,526,435,500-24,WHT);top(361,460,433,526,WHT);for(const x of [55,405])top(x,421,x+20,446,met('#4c515e'),.5);ts([[166,543],[317,543],[45,609],[170,609],[311,609],[436,609]]);
   for(const s of [-1,1]){const I2=new T.InstancedMesh(SH.h(3.6),HOLE,40),e2=new T.Quaternion().setFromEuler(new T.Euler(0,s*PI/2,0));let m=0;for(let i=0;i<8;i++)for(let j=0;j<5;j++){q.compose(new T.Vector3(s*(BW/2+.15),H/2-29-4.2*i,-DP/2+28+4.1*j+(i%2?2:0)),e2,o1);I2.setMatrixAt(m++,q)}M.add(I2)}}}

 /* ================= front ================= */
 const LED={off:dull('#2a2d30'),g:mt('#4fe05a',{emissive:new T.Color('#2bd23a'),emissiveIntensity:.9}),y:mt('#ffd23a',{emissive:new T.Color('#f0b000'),emissiveIntensity:.8})};
 const ico=(kind,h=2.6,c='#cfd4d5')=>k.screen(h*1.25,h*1.25,64,(g,w)=>{g.fillStyle='#08090a';g.fillRect(0,0,w,w);g.strokeStyle=g.fillStyle=c;g.lineWidth=4;g.lineJoin='round';const c2=w/2;g.beginPath();
   if(kind=='power'){g.arc(c2,c2+2,19,-PI/2+.6,PI*1.5-.6);g.moveTo(c2,8);g.lineTo(c2,c2);g.stroke()}else if(kind=='reset'){g.arc(c2,c2,24,0,7);g.stroke();g.beginPath();g.moveTo(16,26);g.lineTo(c2,42);g.lineTo(48,26);g.stroke()}else if(kind=='alert'){g.moveTo(c2,8);g.lineTo(w-6,w-10);g.lineTo(6,w-10);g.closePath();g.stroke();g.fillRect(c2-2.5,24,5,16);g.fillRect(c2-2.500,44,5,5)}else if(kind=='lan'){g.strokeRect(c2-9,8,18,15);g.strokeRect(6,38,18,15);g.strokeRect(w-24,38,18,15);g.moveTo(c2,23);g.lineTo(c2,31);g.moveTo(15,38);g.lineTo(15,31);g.lineTo(w-15,31);g.lineTo(w-15,38);g.stroke()}else if(kind=='disk'){g.ellipse(c2,15,17,7,0,0,7);g.moveTo(c2-17,15);g.lineTo(c2-17,48);g.ellipse(c2,48,17,7,0,PI,0,true);g.lineTo(c2+17,15);g.stroke()}else if(kind=='lamp'){g.arc(c2,30,11,0,7);for(let i=0;i<8;i++){const a=i*PI/4;g.moveTo(c2+17*Math.cos(a),30+17*Math.sin(a));g.lineTo(c2+24*Math.cos(a),30+24*Math.sin(a))}g.moveTo(c2-5,52);g.lineTo(c2+5,52);g.stroke()}else{g.font='700 40px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('ID',c2,c2+3)}});
 const btn=(rd,kind)=>G([k.ring(rd,rd-.7,.8,big?EDGE:STEEL)],[k.cyl(rd-.8,1,BLK),0,0,0],[ico(kind,rd*1.05),0,0,1.1]),led=(m,kind,sq,d)=>G([sq?rect(2.6,2.6,.4,m):k.cyl(1.35,.5,m)],[ico(kind,2.5),0,-d,.05]);
 const fs=(x,y,rd=2.6)=>f(G([k.ring(rd+.6,rd,.3,big?FRONT:STEEL)],[screw(rd,big?EDGE:STEEL,.7)]),x,y,.1);
 if(one){box(0,f,23,.8,163,41.6,1.4,FRONT,-.6);box(0,f,164,.8,457.5,41.6,1.4,FRONT,-.6);
  const Z=.92,A=grid(29.7,157.2,4.713,6.7,34.8,4.683,0,(x,y)=>!(y>14&&y<18&&x<64)&&!(y>23&&x>31&&x<55)),B=grid(177.4,451,4.713,6.7,34.8,4.683,0,(x,y)=>(x<211)||(x>270&&x<362)||y>(x>=362?24:28));
  const I=holes(F,'s',3.6,[...A,...B],Z);
  part('vent',f(rect(90,28,.05,mt('#000',{transparent:true,opacity:0})),315,20,Z-.05));
  /* pull handle and socket of the drive door */
  const cu=new T.CatmullRomCurve3([[28.5,0],[29.5,8],[33,12],[45,13],[57,12],[60.5,8],[61.5,0]].map(([x,z])=>new T.Vector3(x-45,0,z)));part('fdoor',f(k.mesh(new T.TubeGeometry(cu,50,2.2,12,false),CHR),45,15.9,.6),{at:[0,0,12]});
  part('fsock',f(G([rb(14.8,7.6,.8,1.2,EDGE,.1),0,.5],[rect(12.4,2.6,.1,DEEP),0,-1.6,.85]),44.2,30.6,.7));
  const th=G([k.cyl(5.3,5,met('#a6abac',{metalness:.7}),{seg:40})],[rect(8.4,1.7,.06,DEEP),0,0,5],[rect(1.7,8.4,.06,DEEP),0,0,5]);part('fdoor2',f(th,168.9,20,.8));for(const y of [6,32])fs(170,y,2);
  f(G([rb(50.5,17.4,1,.4,BLK,.1)],[tx('KAIROS',4.6,{w:700}),0,0,1.05]),240.7,16.8,.7);
  f(rb(52,13,1,.5,BLK,.1),402.6,12.1,.7);const z=1.75;
  part('rst',f(G([ico('reset',2.7),-2.2,0,0],[k.cyl(1,.15,DEEP),2.2,0,0]),384.1,11.7,z));part('idbtn',f(btn(3.5,'id'),393.9,11.7,z-.2),{press:.5});
  [['idled','id','off'],['alert','alert','off'],['lan1led','lan','off'],['hdd','disk','off'],['pled','lamp','g']].forEach(([id,i,c],j)=>part(id,f(led(LED[c],i,0,3.2),402+5.98*j,12,z)));
  part('pwr',f(btn(3.8,'power'),433.9,11.7,.8),{press:.5});fs(369.4,12.7);fs(450.4,12.7)}
 else{const z=.95,y0=big?147.7:64.6;if(!big)box(0,f,21.8,.6,457,86.8,1.2,FRONT,-.4);
  const P=big?grid(41.6,319,4.073,44.7,165,4.703,1):grid(29.7,449.6,4.075,6.8,80,4.712,1,(x,y)=>!(x>36.5&&x<91.5&&y<26)&&!(x>353.5&&y>57.5));
  const I=holes(F,'h',big?4.45:4.2,P,big?.1:z);part('vent',f(rect(big?270:240,big?110:46,.05,mt('#000',{transparent:true,opacity:0})),big?180:230,big?105:42,big?.05:z-.05));
  if(big){f(tx('KAIROS',4.6,{w:700,color:'#d5dada'}),62,15.2,.1);f(tx('MAIN FRAME',2.6,{color:'#c9cfcf'}),406.5,166.3,.1);f(tx(model=='c200'?'AT-KC200':'AT-KC2000',2.6,{color:'#c9cfcf'}),431.5,166.3,.1);fs(328,47,2.8);fs(328,159.9,2.8);fs(354.6,150.4,2.8);fs(435.6,150.4,2.8)}
  else{f(G([rb(50.6,17.6,1,.4,BLK,.1)],[tx('KAIROS',4.8,{w:700}),0,0,1.05]),64.3,16,.7);fs(361.2,68.4,2.4);fs(442.2,68.4,2.4)}
  const bx=big?[361,423.4,144.2,156.6]:[367.9,420.4,62.1,74.4],q=big?.3:.8;box(0,f,bx[0],bx[2],bx[1],bx[3],.8,BLK,q-.2);const zb=q+.65,yy=big?149.6:67.5;
  part('rst',f(G([btn(big?3.6:3.4,'reset')],[k.cyl(.8,.15,DEEP),5.3,0,.1]),big?365.8:372.3,yy,zb-.1));
  [['alert','alert','off'],['lan2led','lan','off'],['lan1led','lan','y'],['pled','lamp','g']].forEach(([id,i,c],j)=>part(id,f(led(LED[c],i,1,4),(big?393:399.6)+6*j,yy+.2,zb)));
  part('pwr',f(btn(big?3.8:4.4,'power'),big?418.9:425.6,yy,big?zb-.1:.8),{press:.5})}

 /* ================= rear ================= */
 const RZ=.35;
 const dp=()=>{const s=k.shape([[-8.6,2.6],[8.6,2.6],[8.6,-2.6],[-6.2,-2.6],[-8.6,-.6]]);const s2=k.shape([[-7.6,1.8],[7.6,1.8],[7.6,-1.8],[-5.8,-1.8],[-7.6,-.2]]);return G([k.ext(s,2.2,met('#2b2e31'),.3)],[k.ext(s2,.12,DEEP,.02),0,0,2.25],[k.box(12.6,1,.5,EDGE),0,.4,2.4],[rect(12,.25,.1,GOLD),0,-.12,2.6])};
 const uc=()=>G([k.ext(k.shape(rc([[-4.9,-1.8,1.8],[4.9,-1.8,1.8],[4.9,1.8,1.8],[-4.9,1.8,1.8]],6)),1.8,NI,.3)],[k.ext(k.shape(rc([[-4.1,-1.15,1.1],[4.1,-1.15,1.1],[4.1,1.15,1.1],[-4.1,1.15,1.1]],6)),.1,DEEP,.02),0,0,1.82],[k.box(6,.5,.4,EDGE),0,0,1.95]);
 const usb=(blue=1,w=13.6,h=6.2)=>G([k.frame(w,h,1.6,.7,.5,NI)],[rect(w-1.4,h-1.4,.2,DEEP)],[k.box(w-3,1.8,1.2,blue?BLUE:BLK),0,h/6,.5]);
 const rj=(w=16,h=13)=>{const g=G([k.frame(w,h,1.6,1,.4,NI)],[rect(w-2,h-2,.2,DEEP)]);for(let i=0;i<8;i++)put(g,k.box(.45,2.2,.4,GOLD),-3.1+.89*i,h/2-2.4,.3);put(g,k.box(3,2.4,.9,EDGE),-w/2+2.7,h/2-2.4,.3);put(g,k.box(3,2.4,.9,EDGE),w/2-2.7,h/2-2.4,.3);return g};
 const vga=()=>{const tr=(w,h,rd)=>k.shape(rc([[-w/2+2.2,-h/2,rd],[w/2-2.2,-h/2,rd],[w/2,h/2,rd],[-w/2,h/2,rd]],5)),g=G([k.ext(k.shape(rc([[-15.6,-3.4,3.2],[15.6,-3.4,3.2],[15.6,3.4,3.2],[-15.6,3.4,3.2]],5)),.8,NI,.2)],[k.ext(tr(19.6,10.6,2.6),2.6,NI,.4),0,0,.5],[k.ext(tr(17.4,8.4,2),1,BLUE,.2),0,0,2.5]);for(let j=0;j<3;j++)for(let i=0;i<5;i++)put(g,k.cyl(.5,.06,DEEP),-4+2*i+(j==1?.9:0),1.9-1.8*j,3.75);for(const s of [-1,1]){const n=k.cyl(2.5,3.2,NI,{seg:6});put(g,n,s*12.2,0,.6);put(g,k.cyl(1.2,.06,DEEP),s*12.2,0,3.8)}return g};
 const qs=()=>G([k.frame(19,9.8,2.6,.7,.4,NI)],[rect(17.6,8.4,.2,DEEP)],[k.box(15,1.4,1.4,EDGE),0,1,.4],[k.box(5,1.8,1,met('#55595d')),-4,-2.9,.5],[k.box(5,1.8,1,met('#55595d')),4,-2.9,.5]);
 const thumb=(rd=5.4)=>G([k.cyl(rd,5.6,met('#a9adae',{metalness:.75}),{seg:44})],[rect(rd*1.7,1.8,.06,DEEP),0,0,5.6],[rect(1.8,rd*1.7,.06,DEEP),0,0,5.6]);
 const inlet=(w,h)=>{const g=G([rb(w,h,2.4,1.8,BLK,.4)]),a=w/2-3,b=h/2-2.4;put(g,k.ext(k.shape([[-a+4.6,b],[a,b],[a,-b],[-a+4.6,-b],[-a,-b+4.6],[-a,b-4.6]]),.15,DEEP,.02),0,0,2.35);for(const [x,y] of [[2.6,7],[-2.4,0],[2.6,-7]])put(g,k.box(4.2,1.7,3,met('#b3b7b9',{metalness:.9})),x,y,2.2);return g};
 const psu=(x,y,tab,id)=>{/* x,y: top left of the unit, 73 x 40 mm */
  r(rb(73,40,1,.8,met('#4c5154'),.2),x+36.5,y+20,RZ);const c=[x+22,y+20.6];r(k.cyl(17.8,.1,HOLE),...c,RZ+1.02);
  const hub=met('#7d8284'),g=new T.Group;put(g,k.cyl(8.2,.9,hub),0,0,0);for(const q of [11.6,14.9,17.9])put(g,k.ring(q+.6,q-.6,.8,hub),0,0,0);for(let i=0;i<4;i++){const b=k.box(19,2.2,.9,hub);b.rotation.z=PI/4+i*PI/2;put(g,b,9.6*Math.cos(PI/4+i*PI/2),9.6*Math.sin(PI/4+i*PI/2),.45)}r(g,...c,RZ+1.1);
  for(const [a,b] of [[-16,-16],[16,-16],[-16,16],[16,16]])r(screw(2.9,NI,1),c[0]+a,c[1]+b,RZ+1);
  /* pull handle under the fan */
  const h=G([k.box(37,3,3,BLK,.6),0,-17.2,3.6],[k.box(3,12,3,BLK,.6),-17.5,-12.5,3],[k.box(3,12,3,BLK,.6),17.5,-12.5,3]);r(h,...c,RZ+1);
  part('ac',r(inlet(23.6,32),x+53.4,y+17.8,RZ+.9),{n:[0,0,1]});r(k.box(3.6,17.5,5,tab,1),x+66.6,y+21.5,RZ+3);r(rect(4,30,.1,met('#a8adaf')),x+70,y+17,RZ+1.02);
  part('clamp',r(G([k.box(15,5,4.6,BLK,.5)],[k.box(6.4,3.2,2,EDGE,.3),0,0,3]),x+54,y+37.4,RZ+2.6));part('psuled',r(G([k.ring(2.5,1.6,.8,EDGE)],[k.cyl(1.6,.6,LED.g)]),x+67.6,y+37,RZ+1))};
 const bar=(x0,x1,y,m,hx0,dx=4.5)=>{box(0,r,x0,y-3.4,x1,y+3.4,1.2,m,RZ);holes(R,'c',3,grid(hx0,x1-3,dx,y,y,1,0),RZ+1.24)};
 const cover=(x0,x1,y)=>{const g=G([k.ext(k.shape(rc([[-(x1-x0)/2,-5.6,2.4],[(x1-x0)/2,-5.6,2.4],[(x1-x0)/2,5.6,2.4],[-(x1-x0)/2,5.6,2.4]],5)),1,met('#4d575b'),.4)]);part('blank',r(g,(x0+x1)/2,y,RZ+.3));const l=[];for(let i=0;i<18;i++)l.push([x0+5+4.52*i,y+(i%2?-1.6:1.6)]);holes(R,'c',4.1,l,RZ+1.35)};
 const gate=(g,x,y)=>{/* eight module connectors, two rows of four */const o=new T.Group;for(let i=0;i<4;i++)for(const s of [-1,1])put(o,uc(),-19.3+12.87*i,s*(one?3.6:4),0);for(let i=0;i<4;i++)put(o,k.ext(k.shape(rc([[-3.9,-.7,.7],[3.9,-.7,.7],[3.9,.7,.7],[-3.9,.7,.7]],4)),.08,HOLE,.01),-20.300+12.87*i,0,.1);return part('gw',g(o,x,y,RZ+1),{at:[0,0,1]})};
 box(0,r,(W-BW)/2,0,(W+BW)/2,H,1.6,REAR,-1.4);

 if(one){
  /* upper tray edge, card bracket on the left */
  box(0,r,23,1,49.6,42.4,.8,met('#626973'),RZ-.2);holes(R,'c',3,[[28.6,[16.7,20.7,24.6,28.6,32.6,36.6]],[32,[6.6,10.6,14.7,18.7,22.6,26.6,30.7,34.7]],[35.5,[16.7,20.7,24.6,28.5]],[39,[14.7,18.7,22.6,26.6]],[42.4,[16.7,20.7,24.6,28.5]]].flatMap(([x,l])=>l.map(y=>[x,y])),RZ+.65);for(const y of [8.4,34.4])r(screw(3.3,NI,1),39.4,y,RZ+.6);
  box(0,r,50,4.6,151,17.2,.7,met('#50575f'),RZ-.2);holes(R,'c',3,[...rows(53.4,91.5,4,7.6,14.7,3.5),...rows(105.4,148.2,4,7.6,14.7,3.5)],RZ+.55);part('vent2',r(rect(50,12,.05,mt('#000',{transparent:true,opacity:0})),80,11,RZ+.5));r(G([rect(6,1.8,.05,HOLE)],[rect(1.8,6,.05,HOLE)]),99,11,RZ+.55);
  holes(R,'c',3.7,grid(67,145.2,6,20.5,20.5,1,0),RZ+.3);
  box(0,r,53,24,151,37.4,1,NIC,RZ-.2);for(const [id,x] of [['mv',70.3],['mv',93.6],['resv',116.9]])part(id,r(dp(),x,30.6,RZ+.8));part('resv',r(uc(),140,30.4,RZ+.8));
  for(const y of [12.5,32])r(rect(7.4,7.4,.1,HOLE),164,y,RZ+.2);
  box(0,r,170,6.4,188.6,37.8,1.2,NI,RZ-.2);part('ipmi',r(rj(15,12),179.3,12.2,RZ+1));for(const y of [24.6,33.4])part('usb3',r(usb(),179.3,y,RZ+1));
  holes(R,'c',3.2,grid(194.8,233.5,3.465,7.6,19.7,4,1),RZ+.3);
  part('lan',r(rj(17.2,13.4),198.8,31.6,RZ));part('lan',r(rj(17.2,13.4),218.3,31.6,RZ));for(const x of [238.3,255.4])part('usb2',r(usb(0),x,33.4,RZ));part('vga',r(vga(),284.7,33.8,RZ));
  /* tray with the network and gateway boards */
  box(0,r,239,3.6,397,24.4,1,met('#626970'),RZ-.2);box(0,r,244,8.8,300.4,21.6,.8,NIC,RZ+.7);for(const x of [264.2,283.8])part('qsfp',r(qs(),x,15.4,RZ+1.3));{const l=[];for(let j=0;j<4;j++)for(let i=0;i<3;i++)l.push([246.4+3*i,10.4+3*j],[295.500+2*i,10.4+3*j]);holes(R,'c',1.7,l,RZ+1.56)}
  r(k.box(12,11.4,2,met('#767c80'),.4),318.5,15,RZ+1.6);box(0,r,328,8.4,385,21.4,.8,NIC,RZ+.7);r(k.cyl(1.5,.06,HOLE),331.4,14.6,RZ+1.55);gate(r,359.7,14.6);
  holes(R,'c',3.2,[...grid(336.7,394,6.93,29.6,37.7,4,0),...grid(333.2,397,6.93,31.6,36,4,0)],RZ+.3);holes(R,'c',3.2,[[305.3,31.7],[308.8,29.7],[312.3,31.7],[315.8,29.7],[304.3,37.1],[312.3,35.6],[315.8,37.6]],RZ+.3);r(thumb(5.6),326.4,31.7,RZ);
  /* power inlets */
  for(const x of [415,441])part('ac',r(inlet(23.6,30.6),x,23,RZ),{n:[0,0,1]});
 }else if(!big){
  box(0,r,20.6,0,458.6,11.4,.7,LID,-.1);const S=met('#6b7174');
  /* left cards: two graphics boards with black mesh, two blank slots */
  box(0,r,40.5,6.4,141.6,85,.5,S,RZ-.1);for(const [a,b] of [[6.8,20],[27.2,40.4]]){box(0,r,41,a,141.2,b,.5,BLK,RZ+.2);holes(R,'h',4.7,rows(44,a<10?128:128,9,a+2.6,b-1.500,5.4),RZ+.75,mt('#010101',{roughness:1,envMapIntensity:0}));holes(R,'h',4.7,rows(48.5,128,9,a+5.3,b-1.500,5.4),RZ+.75,mt('#010101',{roughness:1,envMapIntensity:0}))}
  for(const y of [23.7,44,64.3])bar(40.8,141.4,y,S,46.4);cover(52,138,54.6);cover(52,138,74.9);
  for(const [id,x] of [['mv',57.2],['mv',79.7],['resv',102.3]])part(id,r(dp(),x,37,RZ+.6));part('resv',r(uc(),125.2,37.4,RZ+.6));part('resv',r(dp(),113.7,16.7,RZ+.6));for(const x of [79.8,102.2,124.6])r(screw(1.6,NI,.7),x,31.2,RZ+.6);
  /* middle: tray with the network board, sockets, power units */
  box(0,r,167,1,316,23.6,.8,met('#7d8283'),RZ-.1);part('blank',r(k.ext(k.shape(rc([[-29.6,-5.9,4],[29.6,-5.9,4],[29.6,5.9,4],[-29.6,5.9,4]],5)),.8,met('#5d6568'),.3),206,13.8,RZ+.6));{const l=[];for(let i=0;i<12;i++)l.push([180.7+4.5*i,i%2?16.1:12.1]);holes(R,'c',4.1,l,RZ+1.45)}
  box(0,r,251,8.6,313,21.2,.8,NIC,RZ+.6);for(const x of [274.2,293.4])part('qsfp',r(qs(),x,14.8,RZ+1.2));{const l=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)l.push([253.4+3.4*i,11+3.7*j],[305.4+3*i,11+3.7*j]);holes(R,'s',2.5,l,RZ+1.45)}
  for(const x of [173,192])part('usb3',r(usb(1,15,7.4),x,34.3,RZ));part('vga',r(vga(),223.700,32.4,RZ));part('ipmi',r(rj(16.4,14),262.8,31.7,RZ));part('lan',r(rj(16.4,14),282.1,31.500,RZ));part('lan',r(rj(16.4,14),300.7,31.4,RZ));part('rpwr',r(G([k.ring(2.9,1.9,.7,NI)],[k.cyl(1.9,1.1,WHT)],[ico('power',1.8,'#333'),0,0,1.150]),314.6,35,RZ),{press:.3});
  holes(R,'c',3,[...grid(168,205,4.5,27,27,1,0),...grid(163.7,320,4.5,41.7,41.7,1,0),...grid(154.7,164,4.5,14.5,50.8,4.53,0,(x,y)=>x<162||y<30),[154.7,10],...grid(321,326,4.5,14.5,50.8,4.53,0),[204.300,32.4],[204.3,37],...grid(244.5,249.5,4.5,28.5,33.2,4.5,0),...grid(242,251.5,4.5,38,38,1,0)],RZ+.3);
  psu(164,45.4,mt('#1493ad',{roughness:.5}));psu(240.4,45.4,mt('#1493ad',{roughness:.5}));
  /* right: gateway board and three blank slots */
  box(0,r,337.6,6,438.8,85,.5,S,RZ-.1);box(0,r,329,8.6,438.4,22.2,.9,NIC,RZ+.3);gate(r,370,15);holes(R,'v',2.7,[[331.9,16.2],...grid(399.6,434.5,4.24,16.2,16.2,1,0)],RZ+1.25);r(k.cyl(1.4,.06,HOLE),337.6,14.8,RZ+1.22);
  for(const y of [25.8,46.1,66.4])bar(337.8,438.6,y,S,342.8);cover(341,427.6,36);cover(341,427.6,56.3);cover(341,427.6,76.6);
  for(const x of [32,146,333,447.4])r(thumb(),x,28.500,RZ);for(const x of [161.5,322])r(screw(2.9,NI,1),x,7.2,RZ+.4);for(const x of [159,320])r(G([k.ring(2.9,1.7,.3,NI)],[k.cyl(1.7,.05,HOLE)]),x,68,RZ);for(const x of [31,448.4])r(k.cyl(2.3,.4,met('#6f8a9c')),x,7.2,RZ+.3);
 }else{
  box(0,r,26.2,0,456.2,16.6,.8,LID,-.1);for(const x of [61.3,241.200,421])r(k.cyl(3.3,1,NI,{seg:6}),x,11,RZ+.3);for(const x of [39,116.8]){r(k.cyl(4.5,.7,LID),x,15,-.1);r(screw(2.4,NI,1),x,14.9,RZ+.3)}
  /* rating label, power units */
  box(0,r,34.5,18.4,121,169,.5,met('#5c6466'),RZ-.2);part('plate',r(G([rect(75,59.6,.2,WHT)],[tx('KAIROS',3.4,{color:'#16181a',w:700}),-28,24,.25],[tx(model=='c200'?'AT-KC200':'AT-KC2000',3,{color:'#16181a',w:600}),-26,14,.25]),77.7,52.9,RZ+.35));
  const gr=mt('#1f8a52',{roughness:.5});psu(41.5,86.3,gr);psu(41.5,127.5,gr);
  /* upper openings */
  r(k.ext(k.shape(rc([[-25.5,-2,2],[-20.5,-2,.6],[-19.5,-5.6,1.5],[19.5,-5.6,1.500],[20.5,-2,.6],[25.5,-2,2],[25.5,2,2],[20.5,2,.6],[19.5,5.6,1.5],[-19.5,5.6,1.5],[-20.5,2,.6],[-25.5,2,2]],4)),.3,met('#5b6365'),.1),190.6,29.4,RZ);r(G([rect(5,1.6,.05,HOLE)],[rect(1.6,5,.05,HOLE)]),190.6,29.4,RZ+.35);
  holes(R,'c',3.3,grid(226.8,443.5,3.003,19,37.3,6.02,1),RZ+.3);
  for(const x of [147.8,287.600,427.300])r(screw(2.6,NI,1),x,46.6,RZ+.2);r(k.cyl(1.7,.06,HOLE),259,46.6,RZ+.2);
  /* sunken panel with fans, sockets and cards */
  r(k.frame(316.5,113.6,1,1.4,3,LID),284.2,110.4,RZ-.1);
  const pins=[149.3,199.3,229.5,279.3],V=rows(131.7,297,4,58,113.9,3.48,(x,y)=>!pins.some(p=>[60.8,110.6].some(q=>Math.hypot(x-p,(y-q))<6.6)));holes(R,'c',3.3,V,RZ+.3);part('vent2',r(rect(70,36,.05,mt('#000',{transparent:true,opacity:0})),214,86,RZ+.25));for(const p of pins)for(const q of [60.8,110.6])r(screw(3.4,NI,1.2),p,q,RZ+.2);
  box(0,r,138.4,119.4,297,162.6,.9,met('#5f5a52',{metalness:.6,roughness:.4}),RZ-.1);const z=RZ+.8,ink={color:'#15171a',w:600};
  part('vga',r(vga(),158.1,155,z));r(tx('VGA',2.8,ink),158.1,147.300,z+.05);for(const x of [184,203.1])for(const y of [146.3,154.8])part('usb3',r(usb(1,13.6,6),x,y,z));r(tx('USB3.2',2.8,ink),184,140.6,z+.05);part('ipmi',r(rj(15,11),203,134.2,z));r(tx('IPMI LAN',2.8,ink),203,126.200,z+.05);part('lan',r(rj(14,10.4),223.6,138.500,z));part('lan',r(rj(14,10.4),223.6,153.2,z));r(tx('LAN',2.6,ink),235,146,z+.05);r(tx('1',2.6,ink),234.500,137,z+.05);r(tx('2',2.6,ink),234.500,155,z+.05);part('idr',r(G([k.ring(2.6,1.7,.7,NI)],[k.cyl(1.7,1,WHT)]),278.3,155,z));r(tx('ID',2.6,ink),278.300,149.2,z+.05);
  /* graphics card, network card and four expansion slots */
  box(0,r,303.2,54.4,316.6,157.5,.7,NIC,RZ);box(0,r,323.4,54.4,336.8,157.5,.7,NIC,RZ);box(0,r,311.2,56,316.4,136.500,.8,BLK,RZ+.4);box(0,r,323.600,56,335,136.500,.8,BLK,RZ+.4);for(let i=0;i<38;i++){r(rect(4.4,1,.3,EDGE),313.8,60+1.93*i,RZ+1.2);r(rect(9,1,.3,EDGE),329.4,60+1.93*i,RZ+1.2)}
  [67.2,86.600,105.900,125.9].forEach((y,i)=>{const d=dp();d.rotation.z=-PI/2;part('mv',r(d,307.4,y,RZ+.7),{n:[0,0,1]})});
  for(const x of [350.7,371,391.3,411.6]){box(0,r,x-6.8,54.4,x+6.8,157.5,.7,met('#5d6568'),RZ);part('pci',r(k.ext(k.shape(rc([[-5.500,-44,2.6],[5.5,-44,2.6],[5.5,44,2.6],[-5.5,44,2.6]],5)),.6,met('#4c5558'),.3),x,106,RZ+.6));const l=[];for(let i=0;i<25;i++)l.push([x-1.5,67.6+3.44*i],[x+1.5,65.9+3.44*i]);holes(R,'c',2.8,l,RZ+1.25)}
  box(0,r,425,54.4,438.4,157.5,.8,NIC,RZ);{const l=[];for(const x of [430,435])for(const y of [59,63.3,68.300,73.300,78.3,83.300,88.300,93.200,139.400,144.300,149.3])l.push([x,y]);holes(R,'s',4,l,RZ+.85)}for(const y of [107.300,127]){const q=qs();q.rotation.z=-PI/2;part('qsfp',r(q,431.6,y,RZ+.7))}
  holes(R,'c',3,grid(446.800,446.800,4,60,161,4.19,0),RZ+.3);
 }
 M.position.y=0;
};
window.KF_VIEWS=m=>{const b=m=='c200'||m=='c2000',o=m=='c100',d=o?21:b?21:21;return {hero:{n:'Overview',az:-26,el:18,d:d+3,t:[0,0,0]},front:{n:'Front',az:0,el:4,d:17,t:[0,0,5]},ind:{n:'Buttons and lights',az:0,el:6,d:5.6,t:o?[3.6,.2,6.4]:b?[3.1,-1.2,5.3]:[3.4,-.4,6.4]},rear:{n:'Rear',az:180,el:6,d:15,t:[0,0,-5.4]},rearl:{n:'Rear, left part',az:180,el:5,d:8.6,t:[2.6,0,-5.4]},rearr:{n:'Rear, right part',az:180,el:5,d:8.6,t:[-2.6,0,-5.4]}}};
