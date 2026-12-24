// AJA Io Express, 3D model. Sizes in mm. x and y from the upper left corner of the front or rear. Front measured in the photo of AJA's product page, rear in the line drawing (p. 8) and the photo (p. 12) of the manual, top in the photo on p. 5.
const IOEX_BUILD=k=>{const s=.055,P=AJAParts(k,s),Q=IOP(k,P),T=k.T,G=()=>new T.Group,{put,rb,cy,bx,rg,pl,HOLE,NI}=P,u=P.u,W=222,D=165,H=42,root=k.group(null,0,0,0),part=(i,g,q={})=>k.part(i,g,{zoom:4,...q}),X=x=>x-W/2,Y=y=>H/2-y;
 const F=k.face(root,'left',0,0,u(D/2-1.8)),R=k.face(root,'right',0,0,u(-D/2+1.8)),dot='#ffffff';part('case',Q.box(root,[200.4,30.8,110.6,21],[209,35,111.1,20.6],['#1f2022','#191a1b','#17181a','#0b0b0c']),{zoom:9});
 const lights=[];
 // ---- front
 put(F,AJA_LOGO(k,P,30.2),X(33.7),Y(15.2),.06);Q.badge(F,'EXPRESS',X(178.2),Y(14.9),46,5.1);
 const kn=G();{kn.add(cy(5.1,6.5,P.dk('#0c0d0e',.5),{top:4.9}));put(kn,cy(4.5,.4,P.dk('#141518',.45)),0,0,6.5);put(kn,cy(1.05,.04,P.ink(dot)),0,3.1,6.92)}
 {const g=G();g.add(rg(5.6,5.15,.4,P.dk('#07080a',.5)));g.add(kn);put(F,g,X(33.7),Y(28.3));part('knob',g,{zoom:3.4,press:0});for(const x of [29.2,38.2])put(F,cy(.8,.03,P.ink(dot)),X(x),Y(35.3),.04)}
 put(F,Q.ear(4.3),X(57.2),Y(21.6),.05);part('phones',put(F,Q.jack(3.9),X(57.2),Y(28.3)),{zoom:3});
 Q.tx(F,'Phones',X(46.3),Y(34.7),2.2,{w:8.2});{const m=P.ink(dot);put(F,P.flat(bx(5.2,.25,.02,m)),X(54.6),Y(34.7),.05);put(F,P.flat(bx(.25,1.7,.02,m)),X(57.1),Y(33.9),.05)}
 {const g=G(),m=P.ink('#e4f58c'),d=P.ink('#33382a'),b=G();g.add(rg(5.8,4.75,.7,P.dk('#07080a',.5)));b.add(cy(4.6,1.2,m));lights.push([m,'b','#d9dbd8']);{const r=k.mesh(new T.RingGeometry(u(1.65),u(2.2),30,1,Math.PI/2+.75,2*Math.PI-1.5),d);put(b,P.flat(r),0,-.15,1.26)}put(b,P.flat(bx(.6,2.3,.02,d)),0,1.25,1.26);g.add(b);put(F,g,X(187),Y(28.3));part('pbtn',g,{zoom:3,press:.5})}
 put(F,cy(1.3,.04,HOLE),X(200.5),Y(30),.03);
 // ---- rear, seen from behind
 const rt=(t,x,y,h,o)=>Q.tx(R,t,X(x),Y(y),h,o),bnc=(id,x,y)=>part(id,put(R,P.bnc(15.4,'#6f675a'),X(x),Y(y)),{zoom:3.2}),ln=(a,b,y)=>put(R,P.flat(bx(b-a,.3,.02,P.ink('#eceef0'))),X((a+b)/2),Y(y),.05);
 for(const [x,y] of [[7.4,14],[25.8,35.3],[47.9,23.2],[108.8,22.7]])put(R,P.screw(2.4,1.1,'#121314'),X(x),Y(y));
 rt('Power 12V',16.2,11.7,2.2,{w:14.5});part('power',put(R,Q.xlr([[-4.4,1.8],[3.4,1.8],[-2.7,-3.2],[1.5,-3.2]],11,{t:3}),X(15.8),Y(24.9)),{zoom:3.4});
 rt('Audio Monitor',39.3,11.7,2,{w:17});part('rcal',put(R,P.rca('#a51f24'),X(37.8),Y(18.3)),{zoom:2.8});part('rcar',put(R,P.rca('#e4e4e0'),X(37.8),Y(29.5)),{zoom:2.8});
 put(R,AJA_LOGO(k,P,25.7,{c:'#f4f5f6'}),X(64.6),Y(7.7),.06);Q.badge(R,'EXPRESS',X(97.6),Y(8.7),34,3.8);
 rt('Component Video Output',81,16.6,2.2,{w:38});ln(55.7,60.9,16.6);ln(101.4,106.6,16.6);
 [['cy',63,'Y/G/CVBS',62.6,14],['cpb',82.2,'Pb/B/Y',81.7,9.9],['cpr',100.4,'Pr/R/C',100.5,9.2]].forEach(([i,x,t,tx,w])=>{bnc(i,x,31);rt(t,tx,20.6,2.2,{w})});
 rt('HDMI In',120.4,12.3,2.2,{w:11.8});part('hdmiin',put(R,P.hdmi(),X(121),Y(17.3)),{zoom:3});rt('HDMI Out',121.2,27.4,2.2,{w:14.4});part('hdmiout',put(R,P.hdmi(),X(121),Y(32.5)),{zoom:3});
 bnc('in1',141.6,14);bnc('out1',141.6,30.4);bnc('ltcin',159.8,14);bnc('ltcout',159.8,30.4);
 [[131.6,[['SDI',4.4],['In',6.6]]],[149.8,[['LTC/',4.4],['Ref',6.5],['In',8.6]]]].forEach(([x,L])=>L.forEach(([t,y])=>rt(t,x,y,1.7)));
 rt('RS-422',194.6,8.6,2,{w:10.2});part('rs422',put(R,P.dsub(9,17.2,11.9,0,1),X(194.8),Y(15.9)),{zoom:3});
 rt('PCIe',194.6,24.5,2,{w:6.6});{const g=G();g.add(P.holed(P.rr(26,6.9,1.6),[P.rr(24.4,5.3,1.1)],3.2,NI,.15));put(g,rb(24.3,5.2,1.6,.9,P.dk('#111214',.7),0),0,0,0);const h=[];for(const y of [-1.25,1.25])for(let i=0;i<9;i++)h.push([-9.6+i*2.4,y]);put(g,P.holes(h,.55),0,0,1.66);for(const q of [-1,1]){const n=cy(2.5,4.2,NI,{seg:6});put(g,n,q*16.2,0,0);put(g,cy(1.15,.05,HOLE),q*16.2,0,4.22)}put(R,g,X(194.6),Y(30.6));part('pcie',g,{zoom:3})}
 Q.run(root,lights,kn);P.backlight(root);return root};
