// AJA Dante AV 4K-T and 4K-R, 3D models. Front measured in AJA's photos on the cover of the manual (11.8 pixels per mm), back in the photos on p. 12 and 13 (5.85 pixels per mm). Case size from p. 68.
const DAV_BUILD=(k,id)=>{
 const s=.05,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2}=P,T=k.T,u=P.u,W=222,D=180.09,H=41.91,PW=218.3,PH=39.3,root=k.group(null,0,0,0),G=()=>new T.Group,isT=id=='t',INK='#eceeef',lum=[],DG=Math.PI/180;
 const coat=P.paint('#262728',.62),pan=P.dk('#131415',.7),part=(i,g,q={})=>k.part(i,g,{zoom:3.6,...q}),wid=o=>{const b=new T.Box3().setFromObject(o);return (b.max.x-b.min.x)/s};
 const txt=(t,h,w,q={})=>{const o=P.text(t,h,{color:INK,w:600,...q}),g=G();if(w)o.scale.x*=w/wid(o);g.add(o);return P.flat(g)},tx=(f,t,x,y,h,w,q)=>put(f,txt(t,h,w,q),x,y,.05);
 // ---- case: folded cover, bottom pan a little narrower
 const cs=G(),b=H/2,r=2.2,A=[];root.add(cs);for(const [sx,f] of [[1,0],[-1,90]])for(let n=0;n<=5;n++){const w=(f+n*18)*DG;A.push([sx*(W/2-r)+r*Math.cos(w),b-r+r*Math.sin(w)])}A.push([-W/2,-b+1.6],[-W/2+2.8,-b+1.6],[-W/2+2.8,-b],[W/2-2.8,-b],[W/2-2.8,-b+1.6],[W/2,-b+1.6]);
 const o=k.face(cs,'left',0,0,u(-D/2));o.add(P.holed(A,[P.rr(W-2.4,H-2.6,1.4,0,.05)],D,coat,.3));put(cs,bx(W-3,H-3.4,D-3,pan),0,0,0);
 const F=k.face(root,'left',0,0,u(D/2-.5)),R=k.face(root,'right',0,0,u(-D/2+.6)),U=k.face(cs,'top',0,u(b),0);
 for(const z of [19,121.5,163.5]){const g=G();g.add(rg(2.15,1.9,.03,P.paint('#1b1c1d',.7)));g.add(cy(1.9,.02,P.paint('#262728',.6)));put(U,g,0,-(D/2-z),.01)}
 // ---- front plate with its print; the 4K-R has the same picture the other way round
 const X=x=>isT?(x-997)/7.78:(x*1.0009-943.3)/7.36,Y=y=>(217-y)/7.78,cv=document.createElement('canvas');cv.width=1700;cv.height=308;{const c=cv.getContext('2d');if(!isT){c.translate(1700,0);c.scale(-1,1)}
  const poly=(L,q)=>{c.beginPath();L.forEach(p=>c.lineTo(...p));c.closePath();c.fillStyle=q;c.fill()},gr=(x0,y0,x1,y1,...S)=>{const g=c.createLinearGradient(x0,y0,x1,y1);S.forEach((v,i)=>g.addColorStop(i/(S.length-1),v));return g};
  poly([[0,0],[1700,0],[1700,308],[0,308]],gr(300,0,480,308,'#2474a8','#2787be','#2e9fdc'));poly([[0,0],[560,0],[650,95],[330,130],[0,58]],gr(0,60,500,0,'#247fb4','#276da2'));
  poly([[430,0],[1700,0],[1700,208],[1500,195],[890,178],[650,95],[500,50]],gr(500,60,1250,120,'#286ea3','#2f6297','#2c5a8f'));poly([[890,0],[1700,0],[1700,208],[1500,195],[1360,112],[1120,62]],gr(890,0,1400,120,'#2d5c92','#2a558a'));
  poly([[890,178],[1020,152],[1500,195],[1700,208],[1700,218],[1230,248]],gr(890,180,1650,215,'#288dc6','#2585c0','#2ea6e0'));poly([[1160,308],[1230,280],[1700,212],[1700,308]],gr(1160,300,1690,230,'#2ea0dc','#30abe2','#2fa6e2'));poly([[1160,308],[1290,284],[1500,244],[1700,282],[1700,308]],gr(1170,308,1650,280,'#5cc2ad','#2bbccb','#2fb6da'))}
 const tex=new T.CanvasTexture(cv);tex.encoding=T.sRGBEncoding;tex.anisotropy=8;tex.repeat.set(1/u(PW),1/u(PH));tex.offset.set(.5,.5);const fm=new T.MeshBasicMaterial({map:tex,toneMapped:false});
 const x0=isT?[242,271.4,300.7,330]:[228.7,256.6,284.6,312.4],x1=isT?[1660.4,1690,1719.3,1748.6]:[1570.8,1598.6,1626.4,1654.2],yy=[117.7,146,174.6,203,231.5,259.7,288.2,316.4],vents=[...x0,...x1].flatMap(x=>yy.map(y=>[X(x),Y(y)]));
 {const g=G();g.add(P.flat(P.holed(P.rr(PW,PH,1.6),vents.map(([x,y])=>P.rr(2.56,2.56,1.28,x,y,3)),.8,fm,0)));put(g,bx(PW-3,PH-3,.1,HOLE),0,0,.02);
  const m=isT?[539.5,331,732.5,835.5,161]:[511.5,312,693,796.5,164];tx(g,'Dante AV',X(m[0]),Y(145),6.75,m[1]/(isT?7.78:7.36),{w:700,color:'#ffffff'}).position.z=u(.86);put(g,P.flat(rb(.33,12.4,.03,.05,P.ink(INK))),X(m[2]),Y(147),.83);tx(g,'4K-'+(isT?'T':'R'),X(m[3]),Y(145),6.75,m[4]/(isT?7.78:7.36),{w:300,color:'#ffffff'}).position.z=u(.86);
  part('front',put(F,g,0,0,-.2),{zoom:9})}
 [['pwr','POWER',7.5],['cod','CODEC',7.5],['sys','SYSTEM',8.6],['sta','STATUS',8.2],['syn','SYNC',5.9],['hdc','HDCP',5.9]].forEach(([q,t,w],i)=>{const g=G(),m=P.ink('#3c4416'),x=isT?1191+i*57.2:1127.5+i*54,c=Math.SQRT1_2;lum.push([m,q,'#39420f']);g.add(cy(2.55,.25,P.dk('#0d1f2c',.6),{top:2.4}));const d=k.mesh(new T.SphereGeometry(u(2.45),32,14,0,Math.PI*2,0,Math.PI/2),m);d.rotation.x=Math.PI/2;d.scale.y=.62;g.add(P.flat(d));
  const h=G();h.rotation.z=Math.PI/4;h.add(txt(t,1.6,w,{w:700,color:'#ffffff'}));put(g,h,4.95+w/2*c,3.95+w/2*c,.08);const l=P.flat(bx(2.75,.28,.03,P.ink(INK)));l.rotation.z=Math.PI/4;put(g,l,3.6,2.3,.06);part(q,put(F,g,X(x),Y(307),.62),{zoom:3})});
 // ---- back plate. L and M turn places in the left and the right half of the photo into mm
 const L=x=>(60+.35*x-744)/5.85,M=x=>(700+.35*x-744)/5.85,V=y=>(146-.35*y)/5.85,col=(f,x,...ys)=>ys.map(y=>[f(x),V(y)]),hs=[...[683,1162,1643].flatMap(x=>col(L,x,318,387,457,525)),...[472,780,1090].flatMap(x=>col(M,x,234,338)),...col(M,1560,165,234,302,490,559,628),...col(M,1821,165,234,302,411,482,550,619),...[561,1293].flatMap(x=>col(M,x,490,559,628)),...(isT?[972,1040.5,1109].map(x=>[M(x),V(494)]):col(M,961.5,490,559,628))];
 put(R,P.holed(P.rr(217.6,38.9,1),[...hs.map(([x,y])=>P.rr(2.4,2.4,1.2,x,y,3)),...(isT?[P.rr(1.8,1.8,.9,M(1172),V(574),3)]:[])],1.2,P.paint('#232425',.72),.1),0,0,-1.2);put(R,bx(218,39,.2,HOLE),0,0,-1.9);
 const lb=(f,t,x,y,w,h=1.62)=>tx(R,t,f(x),V(y),h,w/16.7);
 lb(L,'POWER 12V',460,653,220);lb(L,'ETH 1',933,647,102);lb(L,'POE+',935,683,102);lb(L,'ETH 2',1414,647,105);tx(R,'Dante',L(1124),V(672),2.55,146/16.7,{w:700});tx(R,'AV™',L(1258),V(672),2.55,108/16.7,{w:400});
 lb(M,'RS-422 / VISCA',173,132,275);lb(M,'DANTE-AV-4K-'+(isT?'T':'R'),780,140,498,2.95);lb(M,'USB 1',631,208,107);lb(M,'USB 2',938,208,109);lb(M,'USB',1201,216,78);lb(M,'HOST',1201,253,105);lb(M,'IR OUT',1446,133,125);lb(M,'IR IN',1677,133,84);lb(M,'L',1442,387,16);lb(M,'R',1677,387,24);lb(M,'AUDIO',1559,387,118);lb(M,'OUT',1560,423,80);
 lb(L,isT?'SDI IN':'SDI OUT',1845,387,isT?112:155);lb(M,isT?'REF OUT':'REF IN',393,387,isT?165:122);lb(M,isT?'HDMI IN':'HDMI OUT',isT?766:765,501,isT?145:187);
 if(isT){const g=G();g.add(tx(g,'SDI',-.15,1.1,1.62,62/16.7));g.add(tx(g,'LOCK',0,-1,1.62,102/16.7));part('sdil',put(R,g,M(211),V(574),0),{zoom:3});lb(M,'HDMI',981,556,98);lb(M,'LOCK',981,592,105);
  const h=G(),m=P.ink('#0c0d0e');lum.push([m,'hdl','#0c0d0e']);h.add(rg(1.05,.8,.06,HOLE));h.add(P.flat(cy(.85,.1,m)));part('hdmil',put(R,h,M(984),V(637),.05),{zoom:3})}
 // Torx screws of the round connectors
 for(const [x,y] of [[275,238],[635,590],[753,236],[1111,590],[1220,236],[1579,590]]){const g=G(),q=[];g.add(cy(2.4,1.1,P.dk('#35352f',.4),{top:1.9}));for(let i=0;i<12;i++){const w=i*Math.PI/6,r=i%2?.68:1.08;q.push([r*Math.cos(w),r*Math.sin(w)])}put(g,pl(q,.04,HOLE),0,0,1.1);put(R,g,L(x),V(y),0)}
 part('dc',put(R,P.xlrm([[-4.4,.9],[-2.1,-2.8],[2.1,-2.8],[4.4,.9]],[5.4,5.8],[]),L(456),V(410),0),{zoom:3});
 // etherCON: bright ring, PUSH tab, black inside with the RJ45 opening
 const RM=k.mat('#a2a5a7',{metalness:.55,roughness:.32}),arc=(r1,r0,a,b)=>{const L=[],n=28;for(let i=0;i<=n;i++){const w=a+(b-a)*i/n;L.push([r1*Math.cos(w),r1*Math.sin(w)])}for(let i=n;i>=0;i--){const w=a+(b-a)*i/n;L.push([r0*Math.cos(w),r0*Math.sin(w)])}return L};
 const eth=(id,cx)=>{const g=G(),J=P.dk('#1b1c1e',.55);g.add(cy(10.8,.4,P.dk('#0d0e0f',.6)));g.add(rg(10.5,9.1,3.2,P.dk('#121314',.5)));put(g,pl(arc(11.6,10.3,122*DG,418*DG),3,RM,.3),0,0,1);put(g,pl(arc(11.6,10.3,60*DG,120*DG),3,RM,.3),0,0,1);
  const op=[[-6.2,3.3],[-6.2,-4],[-3.4,-4],[-3.4,-5.6],[-1.9,-5.6],[-1.9,-7],[1.9,-7],[1.9,-5.6],[3.4,-5.6],[3.4,-4],[6.2,-4],[6.2,3.3]],disc=[];for(let i=0;i<48;i++){const w=i*7.5*DG;disc.push([8.1*Math.cos(w),8.1*Math.sin(w)])}
  put(g,P.holed(disc,[op],1.6,J,.12),0,0,.4);put(g,bx(13,11,.1,HOLE),0,-1.9,.42);for(let i=0;i<8;i++)put(g,bx(.45,3,.3,P.dk('#5a4326',.5)),-3.57+i*1.02,-3.1,.5);
  put(g,bx(3.1,1.7,2.6,P.dk('#0b0c0c',.6)),0,8.4,.3);for(const e of [-1,1]){put(g,bx(1.1,3.5,.3,NI),e*7.1,.1,1.9);put(g,bx(.5,.45,.1,HOLE),e*6.85,.1,2.15);put(g,cy(.5,.4,J),e*5.1,6.6,2)}
  put(g,rb(10.5,5.8,1.1,2.4,RM,.3),0,14.4,2.6);put(g,bx(5.6,2.8,1,RM),0,11.3,2.5);const t=P.text('PUSH',1.9,{color:'#8b8f92',w:400});put(g,P.flat(t),0,13.5,3.78);put(g,rg(1.1,.92,.08,P.dk('#9a9da0',.5)),0,15.9,3.7);part(id,put(R,g,L(cx),V(412),0),{zoom:3.2})};
 eth('eth1',932.5);eth('eth2',1407);
 for(const [q,x] of [['a1',799],['s1',1047],['a2',1273],['s2',1522]]){const g=G(),m=P.ink('#17191b');lum.push([m,q,'#17191b']);g.add(rg(1.3,1.05,.08,HOLE));g.add(P.flat(cy(1.07,.3,m,{top:.75})));part(q,put(R,g,L(x),V(168),0),{zoom:3})}
 part('ser',put(R,P.dsub(9,19.2,13.2,0,1),M(179),V(239),0),{zoom:3});part(isT?'sin':'sout',put(R,P.bnc(14.5,'#5b5547'),L(1846.5),V(540),0),{zoom:3});part(isT?'rout':'rin',put(R,P.bnc(14.5,'#5b5547'),M(396),V(540),0),{zoom:3});
 part('usb1',put(R,P.usba(1,'#3b4149'),M(632.5),V(282),0),{zoom:3});part('usb2',put(R,P.usba(1,'#3b4149'),M(941.5),V(282),0),{zoom:3});
 {const g=G(),q=(a,b,c,d,e)=>[[-a,b],[-a,c],[-d,-c-.2],[-d,-b],[d,-b],[d,-c-.2],[a,c],[a,b]].map(p=>p.map(v=>v*e));g.add(P.holed(q(4.3,2.2,.5,3.3,1),[q(4.3,2.2,.5,3.3,.84)],1,k.mat('#b9b3a4',{metalness:.7,roughness:.4}),.1));g.add(pl(q(4.3,2.2,.5,3.3,.86),.1,HOLE));put(g,bx(4.4,1.5,.9,P.dk('#3b3a37',.6)),0,.1,.1);for(let i=0;i<5;i++)put(g,bx(.35,.8,.06,P.GOLD),-1.6+i*.8,.1,1);part('usbh',put(R,g,M(1199),V(320),0),{zoom:3})}
 const jack=(q,x)=>{const g=G();g.add(rg(3.85,1.75,1.3,P.dk('#1a1b1d',.45)));put(g,rg(2.9,2.6,.1,P.dk('#050506',.8)),0,0,1.28);g.add(cy(1.8,.08,HOLE));part(q,put(R,g,M(x),V(243),0),{zoom:3})};jack('iro',1440);jack('iri',1676);
 {const g=G();for(const [c,x] of [['#b3202c',1445],['#d9d6cc',1683]])put(g,P.rca(c),M(x)-M(1564),0,0);part('rca',put(R,g,M(1564),V(497),0),{zoom:3})}
 part(isT?'hin':'hout',put(R,P.hdmi(),M(778),V(577),0),{zoom:3});
 root.add(k.screen(.001,.001,5,(g,w,h,st)=>{for(const [m,q,off] of lum)m.color.set(st.L?.[q]||off).convertSRGBToLinear()}));
 part('case',cs,{zoom:9,at:[0,u(b),0]});P.backlight(root);const l=new T.PointLight('#ffffff',.5,0,0);l.position.set(3,-16,2);root.add(l)};
