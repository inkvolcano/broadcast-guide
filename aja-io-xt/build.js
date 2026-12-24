// AJA Io XT, 3D model. Sizes in mm. x and y from the upper left corner of the front or rear, measured in the photos of the manual (p. 1, 11 and 16).
const IOXT_BUILD=k=>{const s=.055,P=AJAParts(k,s),Q=IOP(k,P),T=k.T,G=()=>new T.Group,{put,rb,cy,bx,rg,pl,HOLE}=P,u=P.u,W=222,D=165,H=42,root=k.group(null,0,0,0),part=(i,g,q={})=>k.part(i,g,{zoom:4,...q}),X=x=>x-W/2,Y=y=>H/2-y;
 const F=k.face(root,'left',0,0,u(D/2-1.8)),R=k.face(root,'right',0,0,u(-D/2+1.8)),win=k.mat('#07080a',{metalness:0,roughness:.35});part('case',Q.box(root,[200.4,30.8,110.6,21],[209,35,111.1,20.6],['#23252c','#1c1e26','#1b1c20','#0c0d10']),{zoom:9});
 const lights=[];
 // ---- front
 {const h=[];for(const x0 of [13.2,198])for(let i=0;i<4;i++)for(let j=0;j<8;j++)h.push([X(x0+i*3.62),Y(8.7+j*3.52)]);put(F,P.holes(h,1.22),0,0,.04)}
 put(F,AJA_LOGO(k,P,29.3),X(45),Y(13.9),.06);Q.badge(F,'XT',X(176.4),Y(12.2),23.4,5.7,12.6);
 const kn=G();{kn.add(cy(5.1,5.2,P.dk('#0c0d0e',.5),{top:4.9}));put(kn,cy(4.5,.4,P.dk('#141518',.45)),0,0,5.2);put(kn,cy(1.05,.04,P.ink('#ffffff')),0,3.2,5.62)}
 {const g=G();g.add(rg(5.6,5.15,.4,P.dk('#07080a',.5)));g.add(kn);put(F,g,X(34),Y(27.9));part('knob',g,{zoom:3.4,press:0});for(const q of [-4.4,4.3])put(F,cy(.8,.03,P.ink('#ffffff')),X(34+q),Y(34),.04)}
 put(F,Q.ear(4),X(45.7),Y(27.4),.05);part('phones',put(F,Q.jack(3.9),X(54),Y(27.5)),{zoom:3});
 {const g=G(),cx=111;put(F,g,X(cx),Y(21));g.add(rb(90.4,26.6,.35,1.6,P.dk('#0a0b0d',.8),0));put(g,rb(89.6,25.8,.2,1.4,win,0),0,0,.3);[74.1,83,96.1,105,117.7,126.7,139.4,148.4].forEach((x,c)=>Q.col(g,x-cx,[12.6,15.5,18.4,21.2,24.1,27,29.9].map(y=>21-y),4.6,1.9,.55,(m,i)=>lights.push([m,'v',c,i])));part('meter',g,{zoom:4.6})}
 {const g=G(),m=P.ink('#e4f58c'),d=P.ink('#33382a'),b=G();g.add(rg(5.8,4.75,.7,P.dk('#07080a',.5)));b.add(cy(4.6,1.2,m));lights.push([m,'b']);{const r=k.mesh(new T.RingGeometry(u(1.65),u(2.2),30,1,Math.PI/2+.75,2*Math.PI-1.5),d);put(b,P.flat(r),0,-.15,1.26)}put(b,P.flat(bx(.6,2.3,.02,d)),0,1.25,1.26);g.add(b);put(F,g,X(185.1),Y(27.6));part('pbtn',g,{zoom:3,press:.5})}
 // ---- rear, seen from behind
 const rt=(t,x,y,h,o)=>Q.tx(R,t,X(x),Y(y),h,o),bnc=(id,x,y,c)=>part(id,put(R,P.bnc(15.4,c),X(x),Y(y)),{zoom:3.2}),CL='#6f675a',BK='#161618';
 {const h=[],col=(x,ys)=>ys.forEach(y=>h.push([X(x),Y(y)]));col(33.8,[4.9,8.3,11.6]);for(const x of [72,133.6])col(x,[5,8.4,11.8,15.2]);for(const x of [74.3,93.1,112.2,131.1])col(x,[22.2,25.6,29.1,32.6]);for(let i=0;i<8;i++)h.push([X(41.9+i*3.6),Y(32.9)]);for(const y of [19.6,35.8])for(let i=0;i<4;i++)h.push([X(140.7+i*3.6),Y(y)]);for(const x of [157.5,176.5,195.3])col(x,[11.6,15,18.5,27.9,31.3,34.7]);for(const x of [163.3,166.9,170.5,182.2,185.8,189.4])h.push([X(x),Y(4.9)]);h.push([X(210.5),Y(19.4)]);put(R,P.holes(h,1.15),0,0,.04)}
 for(const [x,y] of [[10.6,10.6],[31.5,30.9]])put(R,P.screw(2.5,1.1,'#15161a'),X(x),Y(y));
 rt('Power 12V',22.6,5.3,2.2,{w:14.4});part('power',put(R,Q.xlr([[-3.6,.3],[4.9,.9],[-1.5,-3.1],[2.8,-2.6]],11.7,{t:3}),X(20.5),Y(20.9)),{zoom:3.4});
 rt('RS-422',53.4,4.9,1.9,{w:7.6});part('rs422',put(R,P.dsub(9,17.2,13.1,0,1),X(52),Y(11.2)),{zoom:3});rt('Audio Output',102.5,4.8,1.9,{w:13.1});part('audio',put(R,P.dsub(25,38.6,24.2,0,1),X(102.5),Y(11.4)),{zoom:4});
 put(R,AJA_LOGO(k,P,18,{c:'#f4f5f6'}),X(46.6),Y(20.2),.06);Q.badge(R,'XT',X(64.4),Y(19.9),11.9,2.9,6.4);
 [['tb1',45.9,39.2],['tb2',62.8,55.9]].forEach(([i,x,b])=>{part(i,put(R,Q.mdp(),X(x),Y(27.5)),{zoom:2.8});put(R,AJA_BOLT(P,6),X(b),Y(27.6),.05)});
 [['cy',83.7,'Y/G/CVBS',84.7,13.7],['cpb',102.9,'Pb/B/Y',103.3,8.9],['cpr',121.8,'Pr/R/C',122.2,8.8]].forEach(([i,x,t,tx,w])=>{bnc(i,x,27.5,CL);rt(t,tx,18.2,2.2,{w})});rt('Component Video Output',102.9,36.4,1.9,{w:25.8});for(const x of [83.4,122.6])put(R,P.flat(bx(10.6,.3,.02,P.ink('#eceef0'))),X(x),Y(36.4),.05);
 rt('HDMI In',146,8.2,2.2,{w:10.7});part('hdmiin',put(R,P.hdmi(),X(145.9),Y(13.8)),{zoom:3});rt('HDMI Out',145.8,24.7,2.2,{w:12.9});part('hdmiout',put(R,P.hdmi(),X(145.8),Y(30.1)),{zoom:3});
 bnc('in1',167,13.1,BK);bnc('in2',186,13.1,BK);bnc('ltcin',205,11.3,CL);bnc('out1',167.4,29.5,BK);bnc('out2',186.4,29.5,BK);bnc('ltcout',205.4,27.5,CL);
 [[157.8,[['SDI',4.9],['In 1',7]]],[176.6,[['SDI',4.9],['In 2',7]]],[194.9,[['LTC/',4.8],['Ref',6.9],['In',9]]],[157.7,[['SDI',21.8],['Out 1',23.9]]],[176.6,[['SDI',21.8],['Out 2',23.9]]],[195.6,[['LTC',21.8],['Out',23.9]]]].forEach(([x,L])=>L.forEach(([t,y])=>rt(t,x,y,1.6)));
 Q.run(root,lights,kn);P.backlight(root);return root};
