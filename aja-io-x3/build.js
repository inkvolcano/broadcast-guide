// AJA Io X3, 3D model. Sizes in mm. x and y from the upper left corner of the front or rear: the rear is measured in AJA's straight photo, the front in the photo of the manual (p. 1) after it was straightened, and checked with the drawing on p. 13.
const IOX3_BUILD=k=>{const s=.058,P=AJAParts(k,s),Q=IOP(k,P),T=k.T,G=()=>new T.Group,{put,rb,cy,bx,rg,pl,HOLE,NI,NI2}=P,u=P.u,W=209.6,D=146,H=40.2,root=k.group(null,0,0,0),part=(i,g,q={})=>k.part(i,g,{zoom:4,...q}),X=x=>x-W/2,Y=y=>H/2-y,px=x=>x/8;
 const coat=P.paint('#212223',.78),dark=P.dk('#08090c',.3),blk=P.dk('#0c0d0e',.6),cs=G();root.add(cs);const F=k.face(root,'left',0,0,u(D/2)),R=k.face(root,'right',0,0,u(-D/2)),U=k.face(root,'top',0,u(H/2),0),RS=k.face(root,'rear',u(W/2),0,0);
 // vent holes, positions in 1/8 mm
 const seq=(a,n,d=27.35)=>Array.from({length:n},(_,i)=>a+i*d),grid=(xs,ys)=>xs.flatMap(x=>ys.map(y=>[X(px(x)),Y(px(y))])),FY=seq(69,8,27.25),fh=[...grid(seq(103.5,4,27.8),FY),...grid(seq(1488.5,4),FY.slice(0,3)),...grid(seq(1242.5,13),FY.slice(3))];
 const RY=seq(58,9,26.9),rh=[...grid([251,279,306,333],RY.slice(0,2)),...grid([279,306,333],RY.slice(2,8)),...grid(seq(279,14,27.25),[273.5]),...grid([442.5,469.7,497],RY.slice(4,8)),...grid([606],RY.slice(0,8)),...grid([633],RY.slice(4,8)),...grid([815,843],[218,245,272]),...grid(seq(1051,6,27),RY.slice(0,5)),...grid([1023],[164,191,218,245,272]),...grid([1051],[191,218,245,272]),...grid([1325,1459,1606],[53]),...grid([1341,1477],[144]),...grid([1202,1338,1475],[215,270]),...grid([1604],[270]),...grid([1598],[171]),...grid([73],[58]),...grid([76],[246,274]),...grid([103],[274])];
 const hole=pts=>pts.map(([x,y])=>P.rr(2.1,2.1,1.05,x,y,3));
 {const c=k.face(cs,'left',0,0,0);put(c,P.holed(P.rr(W,H,1.4),[P.rr(W-2.4,H-2.4,.6)],D-3,coat,0),0,0,-D/2+1.5);put(c,P.holed(P.rr(W,H,1.4),[P.rr(px(669),px(198),1.2,X(px(837.5)),Y(px(165))),...hole(fh)],1.5,coat,.3),0,0,D/2-1.5);put(c,bx(W-3,H-3,.3,HOLE),0,0,D/2-4);const r=k.face(cs,'right',0,0,0);put(r,P.holed(P.rr(W,H,1.4),hole(rh),1.5,coat,.3),0,0,D/2-1.5);put(r,bx(W-3,H-3,.3,HOLE),0,0,D/2-4)}
 for(const x of [22,107.5,190])for(const z of [18,110]){const g=P.screw(2.1,.35,'#17181a');put(U,g,X(x),z-D/2+0,-.12);g.position.y=u(D/2-z);cs.attach?.(g)}
 for(const f of [RS,k.face(root,'front',u(-W/2),0,0)])for(const z of [35,111]){const g=P.screw(1.7,.35,'#17181a');put(f,g,(f==RS?1:-1)*(z-D/2),Y(32.5),-.1);cs.attach?.(g)}
 part('case',cs,{zoom:8.5});
 const lights=[],push=c=>(m,i)=>lights.push([m,'v',c,i]),f=(o,x,y,z)=>put(F,o,X(px(x)),Y(px(y)),z);
 // ---- front
 f(AJA_LOGO(k,P,28,{c:'#6cb7dc'}),341,84,.06);Q.name(F,X(px(1364)),Y(px(84)),5.3,'X3',[5.2,5.8],[5.9,8.4]);
 {const g=G();put(g,pl(P.rr(px(669),px(198),1.2),.5,dark),0,0,-.7);f(g,837.5,165,0);[560,626,724,790,885,952,1048,1114].forEach((x,c)=>Q.col(g,px(x-837.5),[98,121,143,164,187,211,234].map(y=>px(165-y)),4.3,1.6,-.15,push(c)));part('meter',g,{zoom:4.4})}
 const kn=G();kn.add(cy(5.2,5.4,P.dk('#0e0f10',.5),{top:5.05}));put(kn,P.flat(cy(.95,.05,P.ink('#ffffff'))),0,3.5,5.42);for(let i=0;i<36;i++){const a=i*Math.PI/18,b=bx(.4,.25,4.6,P.dk('#060607',.8));b.rotation.z=a+Math.PI/2;put(kn,b,5.16*Math.cos(a),5.16*Math.sin(a),2.5)}{const g=G();g.add(rg(5.6,5.25,.3,HOLE));g.add(kn);f(g,258,214,0);part('knob',g,{zoom:3.4,press:0})}for(const x of [228,293])f(P.flat(cy(.95,.03,P.ink('#eceef0'))),x,260.5,.03);
 part('phones',f(Q.jack(3.9),410,213,0),{zoom:3});f(Q.ear(4.6),348,207,.05);
 {const m=P.ink('#0b0c0d'),g=G();g.add(P.flat(cy(1.45,.35,m,{top:1.1})));lights.push([m,'pwr']);f(g,1245,100,0);part('sled',g,{zoom:2.6})}
 // ---- rear, seen from behind
 const r=(o,x,y,z=0)=>put(R,o,X(px(x)),Y(px(y)),z),t=(q,x,y,h,o)=>Q.tx(R,q,X(px(x)),Y(px(y)),h,o);
 const bnc=(id,x,y)=>part(id,r(P.bnc(13.4),x,y),{zoom:3.2});
 bnc('ref',1273,113);bnc('ltcin',1411,113);bnc('ltcout',1548,113);bnc('sdi1',1135,238);bnc('sdi2',1271,238);bnc('sdi3',1407,238);bnc('sdi4',1548,238);
 for(const [a,b,x] of [['Ref','In',1218],['LTC','in',1357],['LTC','Out',1490]]){t(a,x,48,1.9);t(b,x,64,1.9)}['1','2','3','4'].forEach((n,i)=>{const x=[1080,1215,1351,1487][i];t('SDI',x,183,1.9);t(n,x,199,1.9)});
 part('power',r(Q.xlr([[-3,1],[5.1,1.5],[-1,-2.5],[3.2,-2]],11),167,172),{zoom:3.4});for(const [x,y] of [[85,92],[247,251]])r(P.screw(1.9,.8,'#1a1b1d'),x,y);t('Power 12V',166,62,2.4,{w:13.8});
 part('rs422',r(P.dsub(9,17.4,12.5),466,99),{zoom:3});t('RS-422',469,43,1.9,{w:7.4});part('audio',r(P.dsub(25,38.8,23.4),828,98),{zoom:4});t('Analog Audio I/O',829,42,1.9,{w:16.2});
 part('hdmiin',r(P.hdmi(),729,240),{zoom:3});part('hdmiout',r(P.hdmi(),927,240),{zoom:3});t('HDMI In',730,283,1.9,{w:7.9});t('HDMI Out',928,283,1.9,{w:9.6});
 part('tb1',r(Q.tb(),392,239),{zoom:2.8});part('tb2',r(Q.tb(),549,239),{zoom:2.8});r(Q.lap(6),377,196,.05);r(AJA_BOLT(P,4.6),420,193,.05);r(AJA_BOLT(P,4.6),548,193,.05);
 r(AJA_LOGO(k,P,20.4,{c:'#eceef0'}),756,176,.06);Q.name(R,X(px(922)),Y(px(177)),3.9,'X3',[3.9,4.7],[4.6,6.6]);
 const C={green:'#7be04a',amber:'#ff9d1f'},VC=['#6fdc1e','#6fdc1e','#6fdc1e','#6fdc1e','#ffb91f','#ffb91f','#ff3b2a'],OFF=['#12240c','#12240c','#12240c','#12240c','#2c240c','#2c240c','#2c0d0a'];
 root.add(k.screen(.001,.001,8,(g,w,h,st)=>{const L=st.L||{pwr:'green'},v=st.vu||[0,0,0,0,0,0,0,0];for(const [m,q,c,i] of lights)m.color.set(q=='v'?i<v[c]?VC[i]:OFF[i]:C[L.pwr]||'#1a1b1c').convertSRGBToLinear();if(st.kn!=null)kn.rotation.z=-(st.kn*4.7-2.35);kn.position.z=u(st.ext?0:-4)}));
 P.backlight(root);return root};
