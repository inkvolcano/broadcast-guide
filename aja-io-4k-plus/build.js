// AJA Io 4K Plus, 3D model. Sizes in mm. x and y from the upper left corner of the front or rear, measured in the photos of the manual (p. 1, 9 and 13).
const IO4KP_BUILD=k=>{const s=.055,P=AJAParts(k,s),Q=IOP(k,P),T=k.T,G=()=>new T.Group,{put,rb,cy,bx,rg,pl,HOLE,NI,NI2}=P,u=P.u,W=222,D=193,H=40.2,root=k.group(null,0,0,0),part=(i,g,q={})=>k.part(i,g,{zoom:4,...q}),X=x=>x-W/2,Y=y=>H/2-y;
 const alu=k.mat('#6a6c6e',{metalness:.5,roughness:.45}),gls=k.mat('#030304',{metalness:0,roughness:.35}),pan=k.mat('#050506',{metalness:0,roughness:.42}),tex=P.paint('#101112',.85),blk=P.dk('#0c0d0e',.6);
 // outline with a radius for every corner; corners [x, y from the top, radius], clockwise as you look at it
 const out=(V,n=8)=>{const o=[];V.forEach(([x,y,r],i)=>{const a=V[(i+V.length-1)%V.length],b=V[(i+1)%V.length],d=(p)=>{const X=p[0]-x,Y=p[1]-y,l=Math.hypot(X,Y);return [X/l,Y/l]},p=d(a),q=d(b),c=p[0]*q[0]+p[1]*q[1],t=r/Math.tan(Math.acos(c)/2),A=[x+p[0]*t,y+p[1]*t],B=[x+q[0]*t,y+q[1]*t];for(let j=0;j<=n;j++){const f=j/n;o.push([(1-f)**2*A[0]+2*f*(1-f)*x+f*f*B[0],(1-f)**2*A[1]+2*f*(1-f)*y+f*f*B[1]])}});return o.map(([x,y])=>[X(x),Y(y)]).reverse()};
 const BODY=[[0,0,4],[W,0,4],[W,31.2,8],[181,40.2,8],[41,40.2,8],[0,31.2,8]],OPEN=[[5.6,1.8,3],[216.4,1.8,3],[216.4,30.6,5],[181,38.2,7],[41,38.2,7],[5.6,30.6,5]],FP=[[14.8,2.6,3],[207.2,2.6,3],[207.2,29.4,5],[180,34.9,8],[42,34.9,8],[14.8,29.4,5]];
 const F=k.face(root,'left',0,0,u(D/2-8)),R=k.face(root,'right',0,0,u(-D/2+2)),cs=G();root.add(cs);
 // aluminium tube with a black front in a deep frame, and the rear plate
 put(cs,P.holed(out(BODY),[out(OPEN)],D,alu,.5),0,0,-D/2);
 {const a=out(OPEN),b=out(FP),v=[],n=a.length;for(let i=0;i<n;i++){const j=(i+1)%n,p=(q,z)=>[u(q[0]),u(q[1]),u(z)];v.push(...p(a[i],0),...p(a[j],0),...p(b[i],-8),...p(a[j],0),...p(b[j],-8),...p(b[i],-8))}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=k.mesh(g,gls);m.material.side=T.DoubleSide;put(cs,m,0,0,D/2-.6);put(cs,pl(out(FP),1,pan),0,0,D/2-9.6)}
 {const r=k.face(cs,'right',0,0,u(-D/2+2)),mir=out(OPEN);put(r,pl(mir,1.2,tex),0,0,-1.2)}
 part('case',cs,{zoom:9});
 const lights=[],push=c=>(m,i)=>lights.push([m,'v',c,i]),fx=x=>111+(x-111)*1.013;
 // ---- front
 put(F,AJA_LOGO(k,P,18.3),X(fx(33.7)),Y(10.9),.06);Q.name(F,X(fx(181.6)),Y(9.9),3.3,'4K Plus',[3.4,3.7],[8.1,13.9]);
 const kn=G();{kn.add(cy(5.4,5.2,P.dk('#0d0e0f',.45),{top:5.25}));for(let i=0;i<30;i++){const a=i*Math.PI/15,b=bx(.45,.3,4.4,P.dk('#050506',.8));b.rotation.z=a+Math.PI/2;put(kn,b,5.36*Math.cos(a),5.36*Math.sin(a),2.4)}put(kn,cy(4.1,.5,P.dk('#141517',.35)),0,0,5.2);put(kn,P.flat(rb(1.1,3.7,.05,.1,P.ink('#ffffff'),0)),0,2.2,5.72)}
 {const g=G();g.add(rg(6,5.45,.4,P.dk('#1a1b1d',.4)));g.add(kn);put(F,g,X(fx(37.4)),Y(22.8));part('knob',g,{zoom:3.4,press:0})}
 part('phones',put(F,Q.jack(3.8),X(fx(53.6)),Y(22.8)),{zoom:3});put(F,Q.ear(3.4),X(fx(53.7)),Y(30),.05);
 {const g=G(),cx=fx(110);put(F,g,X(cx),Y(18.5));[76.3,84.5,97,105.2,117.2,125.3,137.6,145.5].forEach((x,c)=>Q.col(g,fx(x)-cx,[10.2,13,15.8,18.6,21.4,24.2,27].map(y=>18.5-y),1.9,1.9,.05,push(c)));part('meter',g,{zoom:4.2})}
 {const m=P.ink('#0b0c0d'),g=G();g.add(P.flat(rb(1.9,1.9,.04,.2,m,0)));lights.push([m,'pwr']);put(F,g,X(fx(154.6)),Y(23.9),.05);part('pled',g,{zoom:2.6})}
 // ---- rear, seen from behind
 const rt=(t,x,y,h,o)=>Q.tx(R,t,X(x),Y(y),h,o);
 for(const [x,y] of [[11.2,10.2],[11.3,25.9],[211.9,10.2],[211.9,25.8]])put(R,P.screw(2.3,1.1,'#1c1d1f'),X(x),Y(y));
 const bnc=(id,x,y)=>part(id,put(R,P.bnc(15.4),X(x),Y(y)),{zoom:3.2});
 bnc('ltcin',30.5,12.1);bnc('sdi1',47.9,12.1);bnc('sdi2',64.5,12.1);bnc('mon',81.4,12.1);bnc('ltcout',30.8,27.1);bnc('sdi3',48,27.1);bnc('sdi4',64.5,27.1);
 rt('LTC IN',22.2,13.8,1.9,{a:1,w:7.4});rt('REF IN',22.2,16.2,1.9,{a:1,w:7.4});rt('LTC OUT',22.2,21.6,1.9,{a:1,w:9.4});rt('1',54.4,17.2,1.8);rt('2',57.9,17.2,1.8);rt('SDI',56.5,20,1.8);rt('3',54.4,33.7,1.8);rt('4',58.2,33.7,1.8);rt('SDI MONITOR',81.7,20.1,1.9,{w:15.6});
 part('hdmiout',put(R,P.hdmi(),X(105.2),Y(11.1)),{zoom:3});part('hdmiin',put(R,P.hdmi(),X(130.7),Y(11.1)),{zoom:3});rt('HDMI OUT',105.3,16.2,1.9,{w:12});rt('HDMI IN',131,16.2,1.9,{w:9.5});
 part('tb1',put(R,Q.tb(),X(152),Y(9)),{zoom:2.8});part('tb2',put(R,Q.tb(),X(177),Y(9)),{zoom:2.8});put(R,AJA_BOLT(P,5),X(160),Y(8.9),.05);put(R,AJA_BOLT(P,5),X(185),Y(8.9),.05);
 put(R,AJA_LOGO(k,P,17.8,{c:'#eceef0'}),X(163.9),Y(17.9),.06);rt('AUDIO IN/OUT',120.2,22.2,1.9,{w:16.8});rt('RS-422',165,35.5,1.9,{w:8});rt('POWER 12V',197.3,3.7,1.9,{w:14.2});
 part('audio',put(R,P.dsub(25,38.6,23.4),X(120.3),Y(29)),{zoom:4});part('rs422',put(R,P.dsub(9,16.8,12.5),X(164.8),Y(29.2)),{zoom:3});
 part('power',put(R,Q.xlr([[-4.7,0],[3.8,1.5],[-2.1,-3.5],[2.1,-2.4]],11.4,{key:[-2,5.2],t:3}),X(197),Y(18)),{zoom:3.4});
 const C={green:'#37e02f',yellow:'#ffc21f'},VC=['#35dd1e','#35dd1e','#35dd1e','#35dd1e','#ffc21f','#ffc21f','#ff3b2a'],OFF=['#0a1208','#0a1208','#0a1208','#0a1208','#141006','#141006','#160806'];
 root.add(k.screen(.001,.001,8,(g,w,h,st)=>{const L=st.L||{pwr:'green'},v=st.vu||[0,0,0,0,0,0,0,0];for(const [m,q,c,i] of lights)m.color.set(q=='v'?i<v[c]?VC[i]:OFF[i]:C[L.pwr]||'#0b0c0d').convertSRGBToLinear();if(st.kn!=null)kn.rotation.z=-(st.kn*4.7-2.35);kn.position.z=u(st.ext?0:-4.2)}));
 P.backlight(root);return root};
