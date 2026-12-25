// Shure QLXD4 receiver, 3D model. Size: guide, p. 47. Front: a dealer's copy of Shure's product photo; back: Shure's product photo.
const build=k=>{
 const s=.05,P=SHParts(k,s),T=k.T,u=P.u,{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,rr=P.rr,INK='#eceff0',G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:4.4,...q});
 const W=197,H=41,D=151,m=.0989,root=k.group(null,0,0,0),lid=P.paint('#1a1b1d',.7),matt=P.paint('#17181a',.85),pan=P.dk('#101113',.45),chr=k.mat('#7f8183',{metalness:.95,roughness:.32}),SI=new QrSim;
 // brushed plate
 const br=document.createElement('canvas');br.width=1024;br.height=256;{const c=br.getContext('2d');c.fillStyle='#111214';c.fillRect(0,0,1024,256);let q=7;const R=()=>(q=q*16807%2147483647)/2147483647;for(let i=0;i<2600;i++){const v=11+R()*18|0;c.fillStyle=`rgba(${v},${v},${v+2},.5)`;c.fillRect(R()*1024-200,R()*256,120+R()*420,.6+R()*.9)}}
 const bt=new T.CanvasTexture(br);bt.encoding=T.sRGBEncoding;const brush=new T.MeshStandardMaterial({map:bt,metalness:.35,roughness:.55,envMapIntensity:.6});
 // case: steel cover over a chassis
 put(root,rb(W-5,H-3,D-12,.8,matt,.3),0,-1,-(D-12)/2);
 {const t=k.face(root,'top',0,u(H/2-1.6),0);put(t,rb(W-3,D-7,1.5,1.2,lid,.5),0,-3,0);for(const q of [1,-1]){const e=k.face(root,q>0?'rear':'front',u(q*(W/2-2.8)),0,0);put(e,rb(D-7,H-2,1.4,.8,lid,.4),q*3*0,-.2,0)}}
 {const b=k.face(root,'bottom',0,u(-H/2+1.2),0);put(b,rb(W-6,D-9,.8,1,matt,.3),0,0,0)}
 // front plate
 const F=k.face(root,'left',0,0,u(D/2-5)),Z=5,X=x=>(x-999.5)*m,Y=y=>(292.5-y)*m,at=(id,g,x,y,q)=>part(id,put(F,g,X(x),Y(y),Z+.62),q),lab=(t,x,y,h,c={})=>put(F,P.text(t,{h,color:INK,w:400,...c}),X(x),Y(y),Z+.68);
 put(F,rb(W,H,4.4,3,P.paint('#1a1b1d',.6),.5),0,0,.4);{const g=new T.ShapeGeometry(k.shape(rr(W-1.2,H-1.2,2.6,0,0).map(p=>p.map(u))),8),a=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<a.count;i++)uv.setXY(i,a.getX(i)/u(W)+.5,a.getY(i)/u(H)+.5);put(F,k.mesh(g,brush),0,0,Z-.17)}
 put(F,P.text('SHURE',{h:4.3,color:'#d5d9da',w:700}),X(192),Y(151),Z);put(F,P.text('QLXD4',{h:3.4,color:'#e4e8e9',w:500}),X(126),Y(211),Z);
 put(F,rb(1002*m,286*m,.9,1.4,HOLE,.1),X(1001),Y(295),Z-.35);put(F,rb(996*m,280*m,1,1.3,pan,.2),X(1001),Y(295),Z-.35);
 {const w=520*m,h=210*m,g=G();g.add(rb(w+1.6,h+1.6,.16,.5,P.dk('#030304',.25)));const S0=new QrSim,q=k.screen(u(w),u(h),1248,(c,CW,CH,st)=>{if(st){const {ev,...r}=st;Object.assign(S0,r)}S0.draw(c,CW,CH);P.setLights(S0.lights())});put(g,q,0,0,.2);at('lcd',g,812,292,{zoom:4})}
 lab('J50 572-636 MHz',810,415,2,{w:500});
 const chev=d=>P.flat(pl([[-2.4,-.9*d],[-2.1,-1.25*d],[0,.75*d],[2.1,-1.25*d],[2.4,-.9*d],[0,1.35*d]],.03,P.ink('#f4f6f7'))),key=(id,t,x,y)=>{const g=G();g.add(rb(8.4,5.9,.14,.7,HOLE));put(g,rb(7.5,5,1.1,.5,P.dk('#1b1c1f',.5),.3),0,0,.1);put(g,typeof t=='string'?P.text(t,{h:2.1,color:'#f4f6f7',w:400}):chev(t),0,0,1.26);at(id,g,x,y,{press:.03,zoom:3.4})};
 key('up',1,1175,221);key('down',-1,1175,370);key('menu','menu',1300,221);key('enter','enter',1300,370);key('sync','sync',1430,370);
 {const w=new T.MeshPhysicalMaterial({color:'#3a1013',roughness:.25,metalness:0,envMapIntensity:.5});w.color.convertSRGBToLinear();at('irwin',rb(75*m,45*m,.16,.3,w,.05),1431,220,{zoom:3.4})}
 for(const [id,x,t] of [['au',1179,'audio'],['rf',1302,'rf'],['ir',1431,'ir']]){const g=G(),mt=P.ink('#3a3d40').clone(),o=P.flat(rb(4,2.1,.14,1,mt,.02));o.traverse(e=>{if(e.isMesh)e.material=mt});g.add(o);P.lit.push(L=>mt.color.copy(P.C(P.LC[L.led?.[id]]||'#3a3d40')));at(id,g,x,296,{zoom:3});lab(t,x-4,322,2.3)}
 {const g=G();g.add(cy(6.7,.3,HOLE));put(g,rg(6.6,5.7,.5,P.dk('#26282a',.4)),0,0,0);put(g,cy(5.5,2,P.dk('#1b1c1e',.45),{top:5.1,seg:56}),0,0,.1);const i=P.ink('#f4f6f6');put(g,P.flat(k.mesh(new T.RingGeometry(u(1.85),u(2.2),40,1,2.15,5.13),i)),0,0,2.14);put(g,P.flat(bx(.36,2.3,.03,i)),0,1.25,2.14);at('power',g,1787,296,{press:.03,zoom:3.4})}
 // back
 const R=k.face(root,'right',0,0,u(-D/2+1.6)),BY=y=>(280-y)*m,z=.8,bk=(id,g,x,y,q)=>part(id,put(R,g,X(x),BY(y),z),{zoom:3.4,...q}),tx=(t,x,y,h,c={})=>put(R,P.text(t,{h,color:INK,w:500,...c}),X(x),BY(y),z+.08),ln=(x0,y0,x1,y1,c=INK)=>put(R,P.flat(bx(Math.max(.22,Math.abs(x1-x0)*m),Math.max(.22,Math.abs(y1-y0)*m),.03,P.ink(c))),X((x0+x1)/2),BY((y0+y1)/2),z+.05);
 put(R,rb(W-9,H-4.6,.8,.4,P.paint('#1b1c1e',.8),.1),0,-1.5,0);put(R,P.flat(bx(W-9.4,5.4,.05,P.ink('#b9bdbf'))),0,BY(458),z);
 put(R,rb(W-3,4.2,1.5,.6,lid,.4),0,H/2-2.2,-.3);for(const q of [-1,1])put(R,rb(3.4,H-4,1.5,.5,lid,.4),q*(W/2-2.7),-1.6,-.3);
 for(const x of [695,1438]){const cx=X(x),r=6.2,top=BY(116),c=BY(160),p=[[cx-r-2.6,top],[cx-r-.4,top-1.6],...Array.from({length:17},(_,i)=>{const a=Math.PI+i/16*Math.PI;return[cx+Math.cos(a)*r,c+Math.sin(a)*(r-.8)]}),[cx+r+.4,top-1.6],[cx+r+2.6,top]];put(R,pl(p,.7,lid,.2),0,0,z);const w=P.screw(3.7,1.3);w.traverse(e=>{if(e.isMesh&&e.material==NI2)e.material=P.dk('#2b2c2e',.4)});put(R,w,cx,c,z+.7)}
 {const g=G(),b=P.dk('#141517',.55);g.add(rb(7.6,16.4,1.2,1.6,b,.3));put(g,rb(6.6,14,5,1.6,b,.6),0,.4,.2);put(g,rb(3.4,15.4,.2,.6,HOLE),1.2,0,5.1);bk('relief',g,93,290)}
 {const g=G();g.add(rb(9.4,11.4,1.2,.4,P.dk('#0c0d0e',.55),.2));put(g,rg(3.7,3.05,.4,P.dk('#26282a',.5)),0,.6,1.1);put(g,cy(3.05,.05,HOLE),0,.6,1.18);put(g,cy(.9,1.3,chr,{seg:20}),0,.6,.9);bk('dcin',g,245,352)}
 tx('12V  0.35A',248,240,1.9,{w:400});for(const [a,b] of [[222,272]]){ln(a,207,b,207);for(const q of [0,1,2])ln(a+q*18,216,a+q*18+13,216)}{put(R,P.flat(k.mesh(new T.RingGeometry(u(.75),u(1.05),24,1,-2.3,4.6),P.ink(INK))),X(243),BY(269),z+.06);put(R,P.flat(cy(.45,.03,P.ink(INK),{seg:16})),X(243),BY(269),z+.05);ln(206,269,216,269);ln(222,269,232,269);ln(262,269,278,269);ln(270,261,270,277)}
 bk('eth',P.rj45(17,14.4,'#c9a21a','#2f9a4a'),412,338);tx('reset',551,326,2.7);{const g=G();g.add(cy(1.1,.06,HOLE,{seg:24}));put(g,rg(1.5,1.05,.12,P.dk('#2a2c2e',.5)),0,0,0);bk('reset',g,551,370,{zoom:3})}
 const antn=(x,ox)=>{const g=G();const n=cy(8,1.8,chr,{seg:6});n.rotation.z=.25;g.add(n);put(g,P.bnc(13.4),0,0,1);bk('antin',g,x,352)};antn(705);antn(1762);
 {const A=G();for(const x of [705,1762]){const g=G(),B=P.dk('#151617',.55);g.add(cy(7,9,P.dk('#1a1b1c',.5),{seg:40}));put(g,rg(7.3,5.6,8,chr),0,0,0);const up=(o,y,zz)=>{const c=G();o.rotation.x=-Math.PI/2;c.add(o);put(g,c,0,y,zz)};up(cy(4.6,9,chr,{seg:28}),1.5,13);put(g,k.mesh(new T.SphereGeometry(u(4.6),24,16),chr),0,1.5,13);up(cy(4,16,B,{top:3.4,seg:24}),10,13);up(cy(3.1,150,B,{top:2.7,seg:24}),25,13);put(g,k.mesh(new T.SphereGeometry(u(2.7),20,14),B),0,175,13);put(A,g,X(x),BY(352),z+6)}R.add(A);part('ant',A,{zoom:16});k.extra('ant',A)}
 {const g=G();g.add(rb(10.4,5.4,.5,.3,P.dk('#2b2d30',.5),.1));put(g,rb(9.4,4.4,.1,.2,HOLE),0,0,.5);const n=G();n.add(rb(5,4.1,2.6,.3,P.dk('#232527',.5),.3));for(let i=0;i<4;i++)put(n,bx(.4,3.8,.4,P.dk('#0d0e0f',.5)),-1.6+i*1.06,0,2.6);put(g,n,2,0,.4);bk('ml',g,1007,351,{zoom:3.2})}
 ln(1060,352,1078,352);ln(1078,251,1078,352);ln(1078,251,1104,251);bk('xlr',P.xlr3([[-9.3,10.2],[9.9,-9.9]],{dark:1,screw:'#c6c9ca',R:11.4,pins:[[-3.8,.6],[4.1,.8],[.2,-3.2]]}),1215,283);
 {const g=G(),n=cy(7.6,1.8,chr,{seg:6});n.rotation.z=.3;g.add(n);put(g,rg(6,3.6,2,chr),0,0,1.7);put(g,cy(3.65,.1,HOLE),0,0,2);bk('trs',g,1450,345)}
 tx('SHURE',285,157,3.6,{w:700,color:'#cfd3d4'});tx('QLXD4',498,159,3.2,{w:500,color:'#cfd3d4'});
 for(const [a,b,q,r] of [[1520,147,1,1],[1845,147,-1,1],[1520,263,1,-1],[1845,263,-1,-1]]){ln(Math.min(a,a+q*34),b,Math.max(a,a+q*34),b);ln(a,Math.min(b,b+r*30),a,Math.max(b,b+r*30))}
 for(const [t,x] of [['power',244],['antenna  B',716],['mic / line',1119],['inst / aux',1457],['antenna  A',1762]])put(R,P.text(t,{h:2.7,color:'#17181a',w:600}),X(x),BY(456),z+.1);put(R,P.net('#17181a',.85),X(411),BY(454),z+.09);
 P.backlight(root);P.setLights(SI.lights())};
