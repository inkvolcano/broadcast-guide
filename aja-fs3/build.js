// AJA FS3, 3D model. Case 444.5 x 44.45 mm, 406.5 mm deep with knobs and connectors (manual p. 92), 482.6 mm wide with the rack ears.
// Positions are measured in the photos in the manual: front on p. 12 (0.1544 mm per pixel at 450 dpi), back on p. 18 (0.1409), right side on p. 7. s = scene units per millimetre.
function F3_LOGO(q,x,y,w){const h=w*.205,z=pts=>{q.beginPath();pts.forEach(p=>q.lineTo(x-w/2+p[0]*w,y-h/2+p[1]*h));q.closePath();q.fill()};z([[0,1],[.2,0],[.27,0],[.42,1],[.31,1],[.27,.72],[.17,.72],[.2,.5],[.245,.5],[.225,.3],[.11,1]]);z([[.47,0],[.565,0],[.565,.86],[.53,1.08],[.43,1.08],[.43,.84],[.47,.8]]);z([[.58,1],[.78,0],[.85,0],[1,1],[.89,1],[.85,.72],[.75,.72],[.78,.5],[.825,.5],[.805,.3],[.69,1]])}
const build=k=>{
 const s=.0245,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI}=P,T=k.T,u=P.u,TX=(t,{h,...o})=>P.text(t,h,o),W=444.5,H=44.4,D=377,part=(id,g,q={})=>k.part(id,g,{zoom:4.6,...q});
 const M=(c,r,m=.1)=>k.mat(c,{roughness:r,metalness:m,envMapIntensity:.5}),grey=M('#1c212b',.7),back=M('#1c202a',.72),top=P.paint('#222833',.75),INK='#f0f2f4';
 const root=k.group(null,0,0,0);root.add(k.put(new T.Group,new T.Group));
 // photo pixels to millimetres, front (fx, fy) and back (rx, ry)
 const fx=X=>(X-1644.5)*.1544,fy=Y=>(234.5-Y)*.1555,rx=X=>(X-1694.5)*.1409,ry=Y=>(134.5-Y)*.1409;
 // ---- case. The right side is a plate with four staggered rows of slots, 18.8 mm apart; AJA's photos do not show the left side
 const EX=218.4,RS=W/2,zf=D/2;put(root,rb(W-2.4,H,D-6,.8,top,.3),-1.2,0,-D/2);put(root,bx(1.4,H-5,D-14,HOLE),RS-1.9,-1,0);
 {const len=D-8,g=k.group(root,u(RS-1.2),0,0);g.rotation.y=Math.PI/2;const sl=[];for(let r=0;r<4;r++)for(let i=0;i<14;i++){const z=zf-31-(i-(r%2?.5:0))*18.8;sl.push(P.rr(14.6,4.7,1.5,-z,10.6-r*7))}put(g,P.holed(P.rr(len,H-.6,.6),sl,1.2,grey,.1),0,0,0);
  const S=(z,y)=>put(g,P.screw(3,1.6,'#b4bac0'),-z,y,1.2);S(zf-14,9.5);S(zf-14,-7);S(-zf+38,9);put(g,cy(.8,.1,HOLE),zf-28,-1,1.25);
  const lb=k.group(g,u(-zf+66+0),u(4),u(1.25));lb.position.x=u(zf-66);lb.add(P.flat(bx(27,18,.12,P.ink('#15171b'))));for(const [y,h] of [[4.5,5],[-5.5,5]]){put(lb,P.flat(bx(26,h,.16,P.ink('#e9ecee'))),0,y,0);for(let i=0;i<22;i++)put(lb,P.flat(bx([.5,.9,.4,.7][i*7%4],h-1.2,.2,P.ink('#15171b'))),-11.5+i*1.08,y,0)}
  part('vents',g,{zoom:8,n:[1,0,0]})}
 const ear=q=>{const x0=-241.3,x1=-EX,w=x1-x0,cx=(x0+x1)/2,hx=fx(q<0?139:3150),g=P.holed(P.rr(w,H-.3,3),[P.rr(9.9,6.3,3.1,q*hx*-1-cx,fy(130)),P.rr(9.9,6.3,3.1,q*hx*-1-cx,fy(336))],3,grey,.35),h=k.group(root,0,0,u(zf-3));if(q>0)h.scale.x=-1;put(h,g,cx,0,0);put(h,bx(1.8,H-2,q>0?22:22,grey),-RS-.9,0,-20);part('ears',h,{zoom:6,at:[-u(241.3-w/2),0,u(3)]})};ear(-1);ear(1);
 put(root,rb(EX*2-.5,H-.2,5.5,.7,grey,.45),0,0,zf-5.5);put(root,bx(EX*2+3,H-3,2.6,HOLE),0,0,zf-4.8);
 for(const X of [-172,-84,4,92,176])put(root,(()=>{const g=k.group(null,0,0,0);g.rotation.x=-Math.PI/2;g.add(P.screw(3,.5,'#c9ced2'));return g})(),X,H/2,zf-14);
 const F=k.face(root,'left',0,0,u(zf)),R=k.face(root,'right',0,0,u(-zf-1)),fp=(id,g,X,Y,z=0,q)=>part(id,put(F,g,fx(X),fy(Y),z),q),con=(id,g,X,Y,q)=>part(id,put(R,g,rx(X),ry(Y),0),q);
 const lab=(t,X,Y,h=1.9,q={})=>put(F,TX(t,{h,color:INK,w:600,...q}),fx(X),fy(Y),.12),tag=(t,X,Y,h=2,q={})=>put(R,TX(t,{h,color:INK,...q}),rx(X),ry(Y),.14);
 const logo=(par,x,y,w,col)=>{const c=document.createElement('canvas');c.width=960;c.height=230;const h=c.getContext('2d');h.fillStyle=col;F3_LOGO(h,480,101,950);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;put(par,new T.Mesh(new T.PlaneGeometry(u(w),u(w*230/960)),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false})),x,y,.12)};
 // ---- front: name, remote light, buttons
 logo(F,fx(381),fy(182),33.5,'#2f9be0');lab('FS3',461,245,4.7,{color:'#2f9be0',w:600});
 const COL={b:'#5cb4ff',r:'#ff2a2a',g:'#35e05a',a:'#ffb020'},led=(id,n,X,Y)=>{const g=new T.Group;g.add(rg(2.6,2.05,.5,P.dk('#1d1f22',.5)));const m=k.mat('#5c6270',{roughness:.12,metalness:0}).clone(),q=k.mesh(new T.SphereGeometry(u(2),24,12,0,Math.PI*2,0,Math.PI/2),m);q.rotation.x=Math.PI/2;q.scale.y=.6;put(g,q,0,0,.4);const f=P.flat(cy(1.5,.1,P.ink('#ffffff'),{top:1.5}));f.material.transparent=true;f.material.opacity=.85;put(g,f,0,0,1.55);fp(id,g,X,Y,0,{zoom:3.4});P.lit.push(L=>{const v=COL[L.led?.[n]];m.color.set(v||'#4d5260').convertSRGBToLinear();f.visible=!!v;if(v)f.material.color.set(v).convertSRGBToLinear()})};
 led('lrem','REMOTE',380,292);lab('Remote',379,327,1.9);
 const key=(id,sim,t,X,Y)=>{const g=new T.Group,off='#dcdcda';g.add(rb(11.5,11.5,.25,2.2,HOLE));const cap=rb(10.7,10.7,3.4,1.9,k.mat('#e9e9e7',{roughness:.42,metalness:0}).clone(),.6);g.add(cap);const f=P.flat(rb(9.3,9.3,3.45,1.5,P.ink(off)));g.add(f);const gl=P.flat(rb(13.6,13.6,.12,3.4,P.ink('#dbe9f2')));gl.material.transparent=true;gl.material.opacity=.5;g.add(gl);const w=t.split(' ');put(g,TX(w[0],{h:1.7,color:'#1b1d20',w:600}),0,w[1]?1.1:0,3.55);if(w[1])put(g,TX(w[1],{h:1.7,color:'#1b1d20',w:600}),0,-1.5,3.55);P.lit.push(L=>{const on=L.btn?.[sim];f.material.color.set(!L.on?'#96999c':on?'#ffffff':off).convertSRGBToLinear();gl.visible=!!on});fp(id,g,X,Y,0,{press:1,zoom:3.8})};
 FS_BTNS.forEach((q,i)=>q&&key('b'+q.k.toLowerCase(),q.k,q.t,[564.5,666,770.5,873][i%4],i<4?188:291));
 // ---- display
 {const x0=fx(1198),x1=fx(1722),y0=fy(335),y1=fy(140);put(F,rb(x1-x0,y1-y0,.9,1.4,P.dk('#05070f',.3),.25),(x0+x1)/2,(y0+y1)/2,0);const S0=new Fs3Sim,lcd=k.screen(u(69.4),u(21.7),1280,(g,w,h,st)=>{Object.assign(S0,st);S0.draw(g);P.setLights(S0.lights())}),g=k.group(F,u(fx(1458)),u(fy(245)),u(1.05));g.add(lcd);part('lcd',g,{zoom:4.6,az:0,el:0})}
 // ---- knobs: ribbed skirt and dished cap
 const knob=(id,t,X,L)=>{const g=new T.Group,m=P.dk('#17181a',.6),e=P.dk('#25272a',.5);g.add(cy(7.4,.8,P.dk('#0c0d10',.7)));put(g,cy(6,12.5,m,{top:5.7}),0,0,.8);for(let i=0;i<9;i++){const q=(i+.2)*Math.PI*2/9,p=[];for(let j=0;j<=6;j++){const z=q-.27+j*.09;p.push([Math.cos(z)*6.9,Math.sin(z)*6.9])}for(let j=6;j>=0;j--){const z=q-.27+j*.09;p.push([Math.cos(z)*5.6,Math.sin(z)*5.6])}put(g,pl(p,10.6,e,.3),0,0,1)}put(g,rg(5.7,4.9,.7,m),0,0,13.3);put(g,cy(4.9,.3,P.dk('#0b0c0e',.6)),0,0,13.3);fp(id,g,X,236,0,{turn:1,press:1,zoom:4});lab(t,L,162,1.95)};
 knob('sel','SELECT',1906,1904);knob('adj','ADJUST',2187,2183);
 // ---- lights
 [['VIN','vin','VID IN','UFC','ufc','UFC','PROC','proc','PROC AMP','FMT','fmt','FMT ERR'],['REF','lref','REF','2SI','l2si','2SI','LAN','llan','LAN','EXT','lext','EXT'],['PWR1','ps','PWR 1','PWR2','ps','PWR 2','ID','lid','ID','ALARM','alarm','ALARM']].forEach((r,x)=>{for(let i=0;i<4;i++){const Y=[160,210,260,309][i];led(r[i*3+1],r[i*3],[2583,2727,2871][x],Y);lab(r[i*3+2],[2609,2753,2898][x],Y+1,1.95,{align:'left'})}});
 // ---- back
 put(R,rb(W-.6,H-.6,1.5,.8,back,.3),0,0,-1.5);
 const word=(t,X,Y,h=2)=>{put(R,bx(t.length*1.32+2,1,.03,back),rx(X),ry(Y),.11);put(R,TX(t,{h,color:INK}),rx(X),ry(Y),.16)},box=(x0,x1,t,tx)=>{const l0=rx(x0),l1=rx(x1),h0=ry(270),h1=ry(125);put(R,P.outline(l1-l0,h1-h0,2.6,(l0+l1)/2,(h0+h1)/2,.35),0,0,.1);word(t,tx,124)};
 box(996,1150,'Fiber In',1073);box(1152,1402,'SDI In',1275);box(1426,1721,'Fiber Out',1576);box(1723,2220,'SDI Out',1972);box(2222,2717,'SDI Out',2468);box(2738,3000,'Ref Loop',2868);
 // mains inlets, both with the cut corners on the right
 const iec=q=>{const g=new T.Group,B=P.dk('#141518',.55),o=[[-7.4,12.4],[4.4,12.4],[9,7.8],[9,-7.8],[4.4,-12.4],[-7.4,-12.4]].map(p=>[p[0]*q,p[1]]);if(q>0)o.reverse();g.add(P.holed(P.rr(24.2,31,2),[o],5,B,.7));g.add(pl(o,.2,HOLE,0));for(const [x,y] of [[-1.6,7.6],[2.9,0],[-1.6,-7.6]])put(g,bx(4,1.6,4.6,NI),x*q,y,.1);return g};
 con('ac',iec(1),288,153);con('ac',iec(1),3105,155);tag('P/S 1',228,11,2.5);tag('P/S 2',3045,12,2.5);for(const X of [315,3133])tag('100-240V~\n50/60Hz 0.5A',X,11,1.9);
 for(const X of [165,3229])for(const Q of [57,205])put(R,cy(1.35,.1,HOLE),rx(X),ry(Q),.05),put(R,rg(2.5,1.35,.12,back),rx(X),ry(Q),0);
 const tri=(X,Q,m)=>{const g=new T.Group,q=P.ink(INK),sh=k.shape([[-4,-3.2],[4,-3.2],[0,3.8]].map(p=>p.map(u)));sh.holes.push(new T.Path([[0,2.5],[2.9,-2.6],[-2.9,-2.6]].map(p=>new T.Vector2(...p.map(u)))));const o=k.mesh(new T.ShapeGeometry(sh),q);P.flat(o);g.add(o);const z=p=>{const n=k.mesh(new T.ShapeGeometry(k.shape(p.map(v=>v.map(u)))),q);P.flat(n);n.material.side=T.DoubleSide;g.add(n)};if(m){z([[-.35,1.1],[.35,1.1],[.2,-1],[-.2,-1]]);z([[-.3,-1.4],[.3,-1.4],[.3,-2],[-.3,-2]])}else{z([[.4,1.4],[-.7,-.5],[0,-.4]]);z([[-.1,-.1],[.7,0],[-.4,-2.1]])}put(R,g,rx(X),ry(Q),.12)};
 tri(166,111,1);tri(166,158,0);tri(3230,111,1);tri(3230,158,0);
 {const g=new T.Group;g.add(rg(1.95,1.5,.4,HOLE));g.add(P.flat(cy(1.5,.45,P.ink('#10151b'))));con('idr',g,442,217,{zoom:3.4});tag('ID',441,184)}
 logo(R,rx(607),ry(40),28.5,'#ffffff');tag('www.aja.com',607,79,2);
 con('gpi',P.dsub(15,17.2,12.7,0,1),609,196);tag('GPI',607,139);con('lan',P.rj45(17.3,14.3,'#2e6b4c','#2e6b4c'),831,188);tag('10/100/1000 LAN',826,116);
 con('hole',(()=>{const g=new T.Group;g.add(cy(1.1,.1,HOLE));return g})(),953,211,{zoom:3.4});
 con('sfpin',P.sfp(15.2,10.4),1077,205);con('sfpout',P.sfp(15.2,10.4),1501,205);con('sfpout',P.sfp(15.2,10.4),1648,205);for(const [t,X] of [['2',1045],['1',1100],['1',1470],['2',1525],['3',1617],['4',1673]])tag(t,X,147);
 [[1216,1187],[1343,1309]].forEach(([X,N],i)=>{con('sdiin',P.bnc(15.5,'#0c0d0e'),X,210);tag(''+(i+1),N,147)});
 [[1786,1762],[1917,1885],[2041,2007],[2164,2130],[2283,2252],[2415,2376],[2531,2498],[2651,2620]].forEach(([X,N],i)=>{con('sdiout',P.bnc(15.5,'#0c0d0e'),X,210);tag(''+(i+1),N,147)});
 for(const X of [2818,2948])con('ref',P.bnc(15.5,'#4a4843'),X,207);
 P.backlight(root)};
