// AJA Io IP, 3D model. Sizes in mm. x and y from the upper left corner of the front or rear, measured in the photos of the manual (p. 1, 12 and 13).
const IOIP_BUILD=k=>{const s=.055,P=AJAParts(k,s),Q=IOP(k,P),T=k.T,G=()=>new T.Group,{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,u=P.u,W=222,D=193,H=40.2,root=k.group(null,0,0,0),part=(i,g,q={})=>k.part(i,g,{zoom:4,...q}),X=x=>x-W/2,Y=y=>H/2-y;
 const cs=Q.tube(root,D,[[14.8,2.6,3],[207.2,2.6,3],[207.2,29.4,5],[180,34.9,8],[42,34.9,8],[14.8,29.4,5]]),F=k.face(root,'left',0,0,u(D/2-8)),R=k.face(root,'right',0,0,u(-D/2+2));part('case',cs,{zoom:9});
 const lights=[],push=c=>(m,i)=>lights.push([m,'v',c,i]),fx=x=>111+(x-111)*1.013;
 // ---- front
 put(F,AJA_LOGO(k,P,18.3),X(fx(33.7)),Y(10.9),.06);Q.name(F,X(fx(181.6)),Y(9.9),3.3,'IP',[3,3.7],[3.1,3.4]);
 const kn=G();{kn.add(cy(5.4,5.2,P.dk('#0d0e0f',.45),{top:5.25}));for(let i=0;i<30;i++){const a=i*Math.PI/15,b=bx(.45,.3,4.4,P.dk('#050506',.8));b.rotation.z=a+Math.PI/2;put(kn,b,5.36*Math.cos(a),5.36*Math.sin(a),2.4)}put(kn,cy(4.1,.5,P.dk('#141517',.35)),0,0,5.2);put(kn,P.flat(rb(1.1,3.7,.05,.1,P.ink('#ffffff'),0)),0,2.2,5.72)}
 {const g=G();g.add(rg(6,5.45,.4,P.dk('#1a1b1d',.4)));g.add(kn);put(F,g,X(fx(37.4)),Y(22.8));part('knob',g,{zoom:3.4,press:0})}
 part('phones',put(F,Q.jack(3.8),X(fx(53.6)),Y(22.8)),{zoom:3});put(F,Q.ear(3.4),X(fx(53.7)),Y(30),.05);
 {const g=G(),cx=fx(110);put(F,g,X(cx),Y(18.5));[76.3,84.5,97,105.2,117.2,125.3,137.6,145.5].forEach((x,c)=>Q.col(g,fx(x)-cx,[10.2,13,15.8,18.6,21.4,24.2,27].map(y=>18.5-y),1.9,1.9,.05,push(c)));part('meter',g,{zoom:4.2})}
 {const m=P.ink('#0b0c0d'),g=G();g.add(P.flat(rb(1.9,1.9,.04,.2,m,0)));lights.push([m,'pwr']);put(F,g,X(fx(154.6)),Y(23.9),.05);part('pled',g,{zoom:2.6})}
 // ---- rear, seen from behind
 const rt=(t,x,y,h,o)=>Q.tx(R,t,X(x),Y(y),h,o);
 for(const [x,y] of [[10.6,10.2],[10.8,25.8],[211.7,10.2],[211.6,25.8],[166.6,11.9]])put(R,P.screw(2.3,1.1,'#1c1d1f'),X(x),Y(y));put(R,cy(1.4,.1,HOLE),X(19.1),Y(10.5));
 const bnc=(id,x,y)=>part(id,put(R,P.bnc(15.4),X(x),Y(y)),{zoom:3.2});bnc('ltcin',30,12);bnc('mon',81.4,12);
 rt('LTC IN',23,15.4,1.9,{a:1,w:7.6});rt('REF IN',23,17.6,1.9,{a:1,w:7.8});rt('SDI',66.8,10.5,1.9,{w:3.9});rt('MONITOR',66.8,12.8,1.9,{w:11});
 // SFP cage: sheet metal box with springs around the opening, empty as it comes
 const cage=()=>{const g=G(),dk=P.dk('#141517',.7),sh=P.dk('#a9acb0',.35);g.add(P.holed(P.rr(15.2,10.4,.4),[P.rr(13.9,8.9,.25)],1.6,NI,.1));put(g,bx(13.9,8.9,.1,HOLE),0,0,.05);for(const q of [-1,1]){put(g,bx(.25,8.7,1.1,sh),q*6.8,0,.1);for(const y of [-2.6,2.6])put(g,rb(.35,1.8,1.1,.15,NI2,.05),q*7.75,y,.2);for(const x of [-4.2,0,4.2])put(g,rb(2,.35,1.1,.15,NI2,.05),x,q*5.35,.2)}put(g,bx(9.6,2.2,.6,dk),0,-1.3,.1);for(let i=0;i<10;i++)put(g,bx(.38,1.5,.12,GOLD),-3.6+i*.8,-1.3,.7);put(g,bx(3,.5,1,sh),0,-4.2,.2);return g};
 for(const [i,x] of [[1,52],[2,76.7]]){part('sfp'+i,put(R,cage(),X(x),Y(28)),{zoom:3});rt(String(i),x-.4,21,1.9);for(const y of [25.7,30.5]){put(R,cy(1.75,.12,P.dk('#050506',.3)),X(x+11.4),Y(y));put(R,cy(1.35,.35,P.dk('#1d1f21',.25)),X(x+11.4),Y(y))}}
 part('hdmiout',put(R,P.hdmi(),X(105.2),Y(11.2)),{zoom:3});rt('HDMI OUT',105.1,16.5,1.9,{w:12});
 part('tb1',put(R,Q.tb(),X(152),Y(8.8)),{zoom:2.8});part('tb2',put(R,Q.tb(),X(177),Y(8.8)),{zoom:2.8});put(R,AJA_BOLT(P,5),X(159.7),Y(8.8),.05);put(R,AJA_BOLT(P,5),X(184.8),Y(8.8),.05);
 put(R,AJA_LOGO(k,P,17.8,{c:'#eceef0'}),X(166),Y(17.7),.06);rt('AUDIO IN/OUT',119.5,22.3,1.9,{w:16.8});rt('POWER 12V',197.3,3.6,1.9,{w:14.2});
 part('audio',put(R,P.dsub(25,38.6,23.4),X(119.6),Y(29.3)),{zoom:4});
 part('power',put(R,Q.xlr([[-4.7,0],[3.8,1.5],[-2.1,-3.5],[2.1,-2.4]],11.4,{key:[-2,5.2],t:3}),X(197),Y(18.1)),{zoom:3.4});
 const C={green:'#37e02f',yellow:'#ffc21f'},VC=['#35dd1e','#35dd1e','#35dd1e','#35dd1e','#ffc21f','#ffc21f','#ff3b2a'],OFF=['#0a1208','#0a1208','#0a1208','#0a1208','#141006','#141006','#160806'];
 root.add(k.screen(.001,.001,8,(g,w,h,st)=>{const L=st.L||{pwr:'green'},v=st.vu||[0,0,0,0,0,0,0,0];for(const [m,q,c,i] of lights)m.color.set(q=='v'?i<v[c]?VC[i]:OFF[i]:C[L.pwr]||'#0b0c0d').convertSRGBToLinear();if(st.kn!=null)kn.rotation.z=-(st.kn*4.7-2.35);kn.position.z=u(st.ext?0:-4.2)}));
 P.backlight(root);return root};
