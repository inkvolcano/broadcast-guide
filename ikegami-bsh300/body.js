/* BSH-300 in millimetres from the external view drawings (manual, PDF pages 16 to 19): 213.3 x 38.6 x 400, 217.5 wide over the screws at the sides.
   Scale: 1 unit = 20 mm. Front face at z = 0. x from the left edge as you look at that side, y downward from the top edge. m = type a, b or c. */
window.BSH_BODY=(k,m)=>{
 const T=k.T,q=1/20,R=RackParts(k,q),{G,NI,GOLD}=R,W=213.3,H=38.6,DP=400,bx=R.bx,rb=R.rb,cy=R.cy,ring=R.ring;
 const BK=k.mat('#101112',{roughness:.86,metalness:0}),PN=k.mat('#0c0d0e',{roughness:.8,metalness:0}),RUB=k.mat('#090a0b',{roughness:.7,metalness:0}),IV='#e9ecec',BLU='#3aa0dc';
 const at=(f,o,x,y,z=0)=>k.put(f,o,(x-W/2)*q,(H/2-y)*q,z*q),tx=(f,s,x,y,h=2.2,c=IV,z=.12)=>at(f,k.text(s,{h:h*q,w:600,color:c}),x,y,z);
 const F=k.face(null,'left'),B=k.face(null,'right',0,0,-(DP-1.2)*q);
 /* case: front plate, body, and the cover that wraps over the rear edge */
 at(F,rb(W,H,3,.3,PN,.008),W/2,H/2,-3);at(F,rb(W-1.2,H-1.2,DP-5,.3,BK,.008),W/2,H/2,-(DP-2));at(F,rb(W,H-.6,DP-4.2,.3,BK,.008),W/2,H/2-.2,-DP+1.2);
 {const o=k.ext((()=>{const s=new T.Shape,P=[[0,0],[W,0],[W,H],[210.4,H],[208.4,36.4],[208.4,6],[190.3,6],[188.4,4],[188.4,.8],[146.9,.8],[146.9,4.2],[145,6],[137.8,6],[135.9,4.2],[135.9,.8],[68.1,.8],[68.1,3.9],[65.6,6],[5,6],[5,36.4],[3,H],[0,H]];P.forEach(([x,y],i)=>s[i?'lineTo':'moveTo']((x-W/2)*q,(H/2-y)*q));s.closePath();return s})(),1.2*q,BK,.004);o.position.z=.02*q;B.add(o);
  for(const p of [[[0,0],[5,6]],[[W,0],[208.4,6]]]){const [a,b]=p,l=bx(Math.hypot(b[0]-a[0],b[1]-a[1]),.25,.08,'#33383a');l.rotation.z=Math.atan2(a[1]-b[1],b[0]-a[0]);at(B,l,(a[0]+b[0])/2,(a[1]+b[1])/2,1.24)}
  for(const x of [64.6,142.8])at(B,bx(.35,H-6.5,.06,'#363b3d'),x,(H+6)/2,.02)}
 const phil=(r,h,c)=>{const g=G();g.add(cy(r,h,c||'#26292b',{top:r*.8}));for(const a of [45,-45]){const b=bx(r*1.25,r*.28,.12,'#050606');b.rotation.z=a*Math.PI/180;R.at(g,b,0,0,h)}return g};
 /* screws at both sides, holes for M3 in the bottom */
 for(const [s,sx] of [['front',-1],['right',1]]){const f=k.face(null,sx<0?'front':'right',sx*W/2*q,0,0);f.rotation.set(0,sx*Math.PI/2,0);for(const [z,y] of [[50.8,32.6],[221.6,32.6],[392,18.5]])k.put(f,phil(3.1,2.1),sx*z*q,(H/2-y)*q,0)}
 {const f=k.face(null,'bottom',0,-H/2*q,0);f.rotation.set(Math.PI/2,0,0);for(const x of [11.9,145.9])for(const z of [20.8,351]){const g=G();g.add(ring(2.2,1.5,.12,'#4a5053'));g.add(cy(1.5,.1,'#020303'));k.put(f,g,(x-W/2)*q,-z*q,0);k.part('mount',g,{zoom:7,n:[0,0,1]})}}
 /* front */
 tx(F,'Ikegami',18.6,6.7,4.2);tx(F,'BSH-300',39.9,6.9,3.6,BLU);
 {const g=G();g.add(k.frame(52*q,16*q,.7*q,2*q,.4*q,k.mat('#8f9599',{roughness:.6,metalness:.1})));g.add(bx(48.2,12.2,.2,'#15181a'));R.at(g,k.screen(47.1*q,11.7*q,752,BSH_LCD),0,0,.24);at(F,g,52.9,19.4);k.part('lcd',g,{zoom:6})}
 tx(F,'RESET',8.5,30.5,2.4);{const g=G();g.add(ring(1.35,.95,.15,'#34393b'));g.add(cy(.95,.1,'#000000'));at(F,g,15.9,30.4);k.part('reset',g,{zoom:4})}
 tx(F,'CONTROL PANEL STATUS',115.6,4.6,2.65);
 [1,2,3,4,5,6].forEach((n,i)=>{const x=90.9+i*8,g=G();tx(F,String(n),x,8.5,2.3);g.add(ring(1.75,1.3,.4,'#54595b'));g.add(cy(1.3,1,'#7d766b',{top:.9}));at(F,g,x,12.6);k.part('rx',g,{zoom:5,at:[0,0,.05]})});
 [['ether','ETHER',138.9],['alarm','ALARM',147]].forEach(([id,s,x],i)=>{const g=G();tx(F,s,x+(i?1.6:-.4),8.5,2.1);g.add(ring(1.75,1.3,.4,'#54595b'));g.add(cy(1.3,1,'#7d766b',{top:.9}));at(F,g,x,12.6);k.part(id,g,{zoom:4})});
 tx(F,'MENU',98.1,18.4,2.5);{const g=G(),c=G();c.add(cy(6.2,.9,RUB));R.at(c,cy(5.6,6.9,RUB,{top:5.2}),0,0,.9);for(let i=0;i<24;i++){const a=i/24*Math.PI*2;const b=bx(.55,.5,6.2,'#1b1e20');b.position.set(Math.sin(a)*5.45*q,Math.cos(a)*5.45*q,4*q);b.rotation.z=-a;c.add(b)}R.at(c,cy(4.4,.15,'#17191b'),0,0,7.8);g.add(c);at(F,g,97.4,27.4);k.part('menu',g,{press:1,turn:1,zoom:5})}
 tx(F,'CANCEL',117.5,21.6,2.5);{const g=G();g.add(ring(2.2,1.75,.3,'#2b2f31'));g.add(cy(1.7,1.4,'#050606',{top:1.55}));at(F,g,117,27.4);k.part('cancel',g,{press:.03,zoom:4})}
 for(const x of [127.8,157.9])at(F,phil(3.1,1.3,'#1c1f20'),x,27.4);
 tx(F,'USB',143.2,21.6,2.5);{const g=G();g.add(k.frame(14.1*q,6.4*q,.9*q,.7*q,.3*q,NI));g.add(bx(12.6,5,.1,'#050607'));R.at(g,bx(11.4,1.9,.7,'#e6e9e8'),0,1.1,.05);for(let i=0;i<4;i++)R.at(g,bx(1.1,.12,.6,GOLD),-3.6+i*2.4,.1,.1);at(F,g,143,27.3);k.part('usb',g,{zoom:4})}
 tx(F,'FUSE',176.3,8.3,2.6);{const g=G();g.add(cy(7.5,1.2,RUB,{top:7.2}));R.at(g,ring(6,5.6,.2,'#2b2f31'),0,0,1.2);R.at(g,cy(4.3,.5,'#131517'),0,0,1.2);R.at(g,bx(1.8,6.6,.15,'#000000'),0,0,1.7);at(F,g,177,19.4);k.part('fuse',g,{zoom:5})}
 tx(F,'AC200-240V:AC250V T1.6A',174.9,31.2,1.45);tx(F,'AC100-117V:AC250V T3.15A',174.9,33.6,1.45);
 tx(F,'I',199.1,4.7,2.6);tx(F,'O',199.1,33.9,2.6);{const g=G();g.add(k.frame(20.4*q,23.9*q,1.6*q,2.2*q,.4*q,RUB));g.add(bx(16,19.4,.4,'#050606'));for(const s of [-1,1]){const w=rb(12.6,8.8,3.2,.3,'#16181a',.01);w.rotation.x=s*.16;R.at(g,w,0,s*4.4,.6)}at(F,g,199,19.4);k.part('power',g,{zoom:5,press:.05})}
 /* rear: mains inlet with its cable clamp */
 tx(B,'AC100-240V 0.85-0.425A 50-60Hz',31.6,8.1,2.25);{const g=G(),X=x=>x-30.9,Y=y=>22.7-y;
  g.add(R.pl([[5.8,22.7],[14.2,10.3],[46.8,10.3],[55.2,22.7],[46.8,35.1],[14.2,35.1]].map(([x,y])=>[X(x),Y(y)]),2,RUB));
  {const s=new T.Shape,P=[[18.5,30.9],[42.5,30.9],[42.5,19],[38.8,14.9],[22.2,14.9],[18.5,19]],o=(e)=>P.map(([x,y])=>[X(x)+(X(x)<0?-e:e),Y(y)+(Y(y)<0?-e:e)]);o(1.3).forEach(([x,y],i)=>s[i?'lineTo':'moveTo'](x*q,y*q));s.closePath();const h=new T.Path;o(0).reverse().forEach(([x,y],i)=>h[i?'lineTo':'moveTo'](x*q,y*q));h.closePath();s.holes.push(h);R.at(g,k.ext(s,3.2*q,RUB,.01),0,0,2);R.at(g,R.pl(o(0),.2,'#020303'),0,0,2)}
  for(const [x,y] of [[30.7,20.7],[23.7,24.9],[37.6,24.9]])R.at(g,bx(1.9,4,3.4,NI),X(x),Y(y),2);
  for(const x of [10.5,50.5]){R.at(g,cy(3.5,3,NI,{seg:6}),X(x),.1,2);R.at(g,phil(2.3,1.2,NI),X(x),.1,5)}
  const w=[[13.8,22.6,4],[13.8,22.6,34],[22.6,22.6,34],[22.6,9.3,32],[24,8,31.8],[37.4,8,31.8],[38.8,9.3,32],[38.8,22.6,34],[47.6,22.6,34],[47.6,22.6,4]].map(([x,y,z])=>new T.Vector3(X(x)*q,Y(y)*q,z*q));for(let i=1;i<w.length;i++){const a=w[i-1],b=w[i],d=b.clone().sub(a),c=k.mesh(new T.CylinderGeometry(.8*q,.8*q,d.length(),12),NI),s=k.mesh(new T.SphereGeometry(.8*q,12,8),NI);c.position.copy(a).add(b).multiplyScalar(.5);c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());s.position.copy(b);g.add(c,s)}
  at(B,g,30.9,22.7);k.part('ac',g,{zoom:7,at:[0,-.3,.2]})}
 at(B,cy(2.5,.12,'#c4532f'),54.5,13.4,.02);
 for(const x of [60.6,146.6])at(B,phil(3.1,1.3,'#3a3e40'),x,9.6);
 /* round 8-pin connectors: female on types A and C, male on type B */
 const CP=(id,x,y,male)=>{const g=G();g.add(cy(8,1,NI));R.at(g,k.tube(7*q,7*q,5.9*q,7.3*q,NI),0,0,1);R.at(g,cy(5.9,.4,'#0c0e0f'),0,0,1);if(!male)R.at(g,cy(5,5.9,'#ece9e0'),0,0,1.2);R.at(g,bx(1.5,.8,5,NI),0,5.5,2);
  for(const [a,b] of [[0,3],[-2.35,1.85],[2.35,1.85],[-3,-.6],[3,-.6],[-1.3,-2.75],[1.3,-2.75],[0,0]])if(male)R.at(g,cy(.5,5,GOLD,{seg:12}),a,b,1.4);else{R.at(g,ring(.75,.5,.12,GOLD),a,b,7.1);R.at(g,cy(.5,.08,'#0b0c0d'),a,b,7.1)}
  at(B,g,x,y);k.part(id,g,{zoom:5})};
 const wire=(p,x0,y0,x1,y1)=>at(B,bx(Math.max(.3,Math.abs(x1-x0)),Math.max(.3,Math.abs(y1-y0)),.06,IV),(x0+x1)/2,(y0+y1)/2,.05);
 if(m!='c'){const id=m=='a'?'cp':'bs';[81.8,103.8,125.6].forEach((x,i)=>[9.6,28.6].forEach((y,j)=>{CP(id,x,y,m=='b');tx(B,String(i+1+j*3),x-8.9,j?35.4:2.9,2.5)}));tx(B,m=='a'?'OCP/CCP':'BS/CCU',71.6,19.1,2.1);wire(0,70.2,9.6,72,9.6);wire(0,70.2,9.6,70.2,17);wire(0,70.2,21.2,70.2,28.6);wire(0,70.2,28.6,72,28.6)}
 else{[9.4,28.4].forEach((y,j)=>{CP('cp',125.5,y,0);tx(B,String(j+1),116.5,j?35.1:2.6,2.5)});tx(B,'OCP/CCP',135.9,18.9,2.1);wire(0,135,9.4,137,9.4);wire(0,137,9.4,137,17);wire(0,137,21,137,28.4);wire(0,135,28.4,137,28.4);
  const g=G(),BL=k.mat('#12289c',{roughness:.55,metalness:0});g.add(rb(32.9,15.7,1.2,.4,NI,.01));R.at(g,rb(37,13,4.6,1.2,BL,.02),0,0,.4);R.at(g,rb(23.6,10.8,2.2,.6,BL,.02),0,0,5);for(const s of [-1,1]){R.at(g,cy(3,.2,'#0d1d70'),s*15.4,0,5);R.at(g,phil(1.9,.8,NI),s*15.4,0,5.1)}
  const pin=(x,y)=>{R.at(g,bx(1.35,1.5,.1,'#05070c'),x-90.4,18.9-y,7.2);R.at(g,bx(.5,1,.12,GOLD),x-90.4,18.9-y,7.25)};for(let i=0;i<9;i++){pin(80.3+i*2.51,15.6);pin(80.3+i*2.51,22.1);if(i<6)pin(84+(i==5?6:i)*2.5,18.8)}
  at(B,g,90.4,18.9);k.part('mcp',g,{zoom:6});tx(B,'MCP',90.8,30.1,2.6)}
 /* upright D-subs; the long side is on the right as you look at the rear */
 const DS=(id,x,cols,face,lab,lx)=>{const g=G(),o=(e,h1,h2,w)=>[[-w/2-e,h1/2+e],[w/2+e,h2/2+e],[w/2+e,-h2/2-e],[-w/2-e,-h1/2-e]];g.add(R.pl(o(0,16.4,19.8,12.2),1,NI,.02));R.at(g,R.pl(o(0,13.6,15.9,8.4),4.2,NI,.02),0,0,.6);R.at(g,R.pl(o(-.6,13.4,15.7,8.2),.2,face),0,0,4.8);
  for(const [cx,ys] of cols)for(const y of ys){R.at(g,ring(.7,.45,.1,GOLD),cx,y,5);R.at(g,cy(.45,.08,'#0a0b0c'),cx,y,5)}for(const s of [-1,1]){R.at(g,cy(2.9,4.2,NI,{seg:6}),0,s*12.5);R.at(g,cy(1.5,.1,'#0b0c0d'),0,s*12.5,4.2)}at(B,g,x,19.1);k.part(id,g,{zoom:5});tx(B,lab,lx,35.5,2.2)};
 const five=(d,o)=>[2,1,0,-1,-2].map(i=>i*d+o);
 DS('system',159.1,[[1.5,five(2.3,0)],[0,five(2.3,-1.1)],[-1.5,five(2.3,0)]],'#e9ebe8','SYSTEM',151.5);DS('preview',177.3,[[1.4,five(2.75,0)],[-1.4,[1.5,.5,-.5,-1.5].map(i=>i*2.75)]],'#111315','PREVIEW',170);
 {const g=G();g.add(k.frame(17.3*q,14.5*q,3.5*q,1.6*q,.4*q,NI));g.add(bx(14.4,11.6,.2,'#040505'));for(let i=0;i<8;i++)R.at(g,bx(.45,3,.4,GOLD),-3.6+i*1.03,3.9,.2);R.at(g,bx(14.2,1.9,.5,'#1a1d1f'),0,-4.8,.2);R.at(g,bx(4.2,3.4,.7,'#060707'),0,-4.3,.2);for(const [s,c] of [[-1,'#6f9a5c'],[1,'#c2963c']])R.at(g,bx(3,1.9,.8,c),s*5.4,-4.8,.2);at(B,g,197.1,20.7);k.part('lan',g,{zoom:5})}
 for(const [x,y] of [[197,8],[194.6,10.9],[199.4,10.9]])at(B,k.frame(2.2*q,1.8*q,.06*q,.35*q,.1*q,IV),x,y,.05);wire(0,197,8.9,197,9.5);wire(0,194.6,9.5,199.4,9.5);wire(0,194.6,9.5,194.6,10);wire(0,199.4,9.5,199.4,10);
 at(B,bx(25,6,.1,'#e8eae7'),195.5,33.6,1.22);tx(B,'BSH-300',189.5,32.2,1.7,'#1a1d1f',1.36);tx(B,'SERNo.',188.7,35,1.4,'#1a1d1f',1.36);at(B,bx(5.2,18,.1,'#e8eae7'),147,23,.03);
};
