// AJA FS1, 3D model. Case 438.1 mm wide, 1 rack unit high, 482.6 mm over the rack ears (manual p. 33, 116).
// Positions are measured in AJA's photo of the front (0.1276 mm per pixel) and the photo of the back in the manual, p. 24 (0.1266 mm per pixel). s = scene units per millimetre.
const build=k=>{
 const s=.0245,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI}=P,T=k.T,u=P.u,TX=(t,{h,...o})=>P.text(t,h,o),W=438.1,H=44,D=304.8,part=(id,g,q={})=>k.part(id,g,{zoom:4.6,...q});
 const M=(c,r,m=.1)=>k.mat(c,{roughness:r,metalness:m,envMapIntensity:.5}),grey=M('#232932',.66,.2),earm=M('#20252e',.66,.2),back=M('#363a3b',.75),top=P.paint('#262c36',.72),INK='#e9ecee',BLUE='#17a3e6';
 const root=k.group(null,0,0,0);root.add(k.put(new T.Group,new T.Group));
 const a=X=>(1080+X/2.714-1781.5)*.3462,b=X=>(1780+X/2.714-1781.5)*.3462,ya=Y=>(207.5-Y)*.1285,yb=Y=>(615-Y)*.1285;
 const L=X=>(X/3.762-505.2)*.4764,Z=X=>(502+X/3.762-505.2)*.4764,yl=Y=>(365-Y)*.1266,yz=Y=>(1124-Y)*.1266;
 // ---- case, front plate and ears
 put(root,rb(W-.4,H-.2,D-4,.8,top,.3),0,0,-D/2);
 put(root,rb(W-.4,H,4,.6,grey,.45),0,0,D/2-4);
 const ear=q=>{const x0=-W/2,x1=-241.3,w=x0-x1,cx=(x0+x1)/2,g=P.holed([[w/2,-H/2],[w/2,H/2],[-w/2+3.4,H/2],[-w/2+1,H/2-1],[-w/2,H/2-3.4],[-w/2,-H/2+3.4],[-w/2+1,-H/2+1],[-w/2+3.4,-H/2]],[P.rr(10,6.8,3.3,a(80)-cx,15.88),P.rr(10,6.8,3.3,a(80)-cx,-15.88)],3,earm,.35),h=k.group(root,0,0,u(D/2-3));if(q>0)h.scale.x=-1;put(h,g,cx,0,0);part('ears',h,{zoom:6,at:[-u(241.3-w/2),0,u(3)]})};ear(-1);ear(1);
 const F=k.face(root,'left',0,0,u(D/2)),R=k.face(root,'right',0,0,u(-D/2)),fp=(id,g,x,y,q)=>part(id,put(F,g,x,y,0),q),con=(id,g,x,y,q)=>part(id,put(R,g,x,y,0),q);
 const lab=(t,x,y,h=1.9,q={})=>put(F,TX(t,{h,color:INK,w:600,...q}),x,y,.12),tag=(t,x,y,h=2,q={})=>put(R,TX(t,{h,color:INK,...q}),x,y,.14);
 const logo=(par,x,y,w,col)=>{const c=document.createElement('canvas');c.width=960;c.height=230;const h=c.getContext('2d');h.fillStyle=col;F1_LOGO(h,480,101,950);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;put(par,new T.Mesh(new T.PlaneGeometry(u(w),u(w*230/960)),new T.MeshBasicMaterial({map:t,transparent:true})),x,y,.12)};
 // ---- front: logo, name, buttons
 logo(F,a(506),ya(133),40,BLUE);lab('FS1',b(1586),yb(532),6.4,{color:BLUE,w:700});
 const C=c=>new T.Color(c).convertSRGBToLinear();
 // white key with clear corners in a dark recess
 const key=(id,sim,x,y,ar)=>{const g=new T.Group,n=12.9;g.add(rb(14.2,14.2,.25,.8,HOLE));const cap=rb(n,n,4,.9,k.mat('#d9dbe0',{roughness:.35,metalness:0}).clone(),.5);g.add(cap);for(const [i,j] of [[-1,-1],[-1,1],[1,-1],[1,1]])put(g,rb(1.5,1.5,4.1,.4,k.mat('#aeb4bd',{roughness:.25,metalness:0}),.3),i*(n/2-1),j*(n/2-1),0);const f=P.flat(rb(n-2.6,n-1.2,4.15,.9,P.ink('#ececf0')));g.add(f);
  if(ar){const t=k.mesh(new T.ShapeGeometry(k.shape((ar>0?[[-2,-1.8],[2,-1.8],[0,1.9]]:[[-2,1.8],[0,-1.9],[2,1.8]]).map(p=>p.map(u)))),P.ink('#25282c'));P.flat(t);t.material.side=T.DoubleSide;put(g,t,0,0,4.25)}
  P.lit.push(L=>{const v=ar?'#ececf0':L[sim];f.material.color.copy(C(L.on&&v?v:'#a7acb4'));cap.material.color.copy(C(L.on&&v?v:'#a7acb4'))});fp(id,g,x,y,{press:1,zoom:3.8})};
 key('remote','remote',a(411),ya(281));key('status','status',a(610),ya(281));lab('Remote',a(411),ya(205),2.35);lab('Status',a(610),ya(205),2.35);
 key('selu','',a(1885),8.7,1);key('seld','',a(1885),-9.8,-1);key('adju','',b(184),8.7,1);key('adjd','',b(184),-9.8,-1);lab('Select',a(1885),0,2.35);lab('Adjust',b(184),0,2.35);
 // ---- display
 {const x0=a(925),x1=a(1566),y0=ya(293),y1=ya(123),w=x1-x0,h=y1-y0,cx=(x0+x1)/2,cy1=(y0+y1)/2;put(F,P.holed(P.rr(w+1.4,h+1.4,.9),[P.rr(w,h,.6)],.35,k.mat('#717a88',{roughness:.4,metalness:.6}),.1),cx,cy1,0);put(F,rb(w,h,.3,.6,P.dk('#010207',.25),.1),cx,cy1);const S0=new Fs1Sim,lcd=k.screen(u(w-.4),u((w-.4)*338/1280),1280,(g,q,z,st)=>{Object.assign(S0,st);S0.draw(g);P.setLights(S0.lights())}),g=k.group(F,u(cx),u(cy1),u(.42));g.add(lcd);part('lcd',g,{zoom:4.2,az:0,el:0})}
 // ---- lights: clear domes, light blue when on
 const led=(id,n,x,y,par=F,r=2.35)=>{const g=new T.Group;g.add(rg(r+.45,r,.4,P.dk('#1a1e25',.4)));const m=k.mat('#48505e',{roughness:.12,metalness:.1}).clone(),q=k.mesh(new T.SphereGeometry(u(r-.05),24,12,0,Math.PI*2,0,Math.PI/2),m);q.rotation.x=Math.PI/2;q.scale.y=.45;g.add(q);const f=P.flat(cy(r*.72,.1,P.ink('#ffffff')));put(g,f,0,0,r*.42);const gl=P.flat(rg(r+1.1,r+.1,.08,P.ink('#2a9df0')));put(g,gl,0,0,.38);part(id,put(par,g,x,y,0),{zoom:3.4});P.lit.push(L=>{const v=!!L.led?.[n];m.color.copy(C(v?'#7fd0ff':'#3c434f'));f.visible=gl.visible=v})};
 [[497,527,[['HDIN','hdin','HD In'],['SDIN','sdin','SD In'],['HDOUT','hdout','HD Out'],['SDOUT','sdout','SD Out']]],[795,826,[['AUX','aux','Aux'],['PROC','proc','Proc Amp'],['LAN','llan','LAN'],['REF','lref','Ref']]],[1292,1322,[['PS1','ps','Power 1'],['PS2','ps','Power 2'],['ID','ident','Identify'],['ALARM','alarm','Alarm']]]].forEach(([X,A,l])=>l.forEach(([n,id,t],i)=>{const y=yb([525,584,643,703][i]);led(id,n,b(X),y);lab(t,b(A),y,2.35,{align:'left'})}));
 // ---- back
 put(R,rb(W-.8,H-.6,1.5,.6,back,.3),0,0,-1.5);
 const word=(t,x,y)=>{put(R,bx(t.length*1.3+1.6,1,.03,back),x,y,.11);tag(t,x,y,2.2)},box=(x0,x1,y0,y1,t,tx)=>{put(R,P.outline(x1-x0,y1-y0,3.4,(x0+x1)/2,(y0+y1)/2,.35),0,0,.1);word(t,tx,y1)};
 box(L(468),L(1048),yl(515),yl(222),'AES/EBU Audio',L(764));box(L(1095),L(1561),yl(515),yl(220),'Analog Audio',L(1328));
 box(Z(306),Z(585),yz(1272),yz(981),'SDI',Z(446));box(Z(587),Z(1004),yz(1272),yz(981),'Component',Z(796));box(Z(1005),Z(1149),yz(1272),yz(981),'S-Video',Z(1077));box(Z(1150),Z(1291),yz(1272),yz(981),'Composite',Z(1220));box(Z(1292),Z(1433),yz(1272),yz(981),'Ref Loop',Z(1360));
 const iec=()=>{const g=new T.Group,B=P.dk('#1b1d21',.55),o=[[-7.4,12.4],[4.4,12.4],[8.6,7.8],[8.6,-7.8],[4.4,-12.4],[-7.4,-12.4]].reverse();g.add(P.holed(P.rr(22.8,31,1.6),[o],4.2,B,.6));g.add(pl(o,.2,HOLE,0));for(const [x,y] of [[-1.6,7.2],[2.6,0],[-1.6,-7.2]])put(g,bx(4,1.6,4,NI),x,y,.1);return g};
 con('ac1',iec(),L(349),yl(384));con('ac2',iec(),Z(1562),yz(1146));tag('P/S 1',L(282),yl(239),2.7);tag('P/S 2',Z(1489),yz(995),2.7);tag('100-240V~\n50/60Hz 0.3A',L(388),yl(239),1.9);tag('100-240V~\n50/60Hz 0.3A',Z(1594),yz(997),1.9);
 for(const [x,l] of [[L(223),[245,363,481].map(yl)],[Z(1690),[1006,1126,1245].map(yz)]])for(const y of l)put(R,cy(1.2,.1,HOLE),x,y,.05),put(R,rg(1.9,1.2,.12,back),x,y,0);
 const tri=(x,y,m)=>{const g=new T.Group,q=P.ink(INK),sh=k.shape([[-3.6,-3],[3.6,-3],[0,3.4]].map(p=>p.map(u)));sh.holes.push(new T.Path([[0,2.3],[2.6,-2.45],[-2.6,-2.45]].map(p=>new T.Vector2(...p.map(u)))));const o=k.mesh(new T.ShapeGeometry(sh),q);P.flat(o);g.add(o);const z=p=>{const n=k.mesh(new T.ShapeGeometry(k.shape(p.map(v=>v.map(u)))),q);P.flat(n);n.material.side=T.DoubleSide;g.add(n)};if(m){z([[-.35,1],[.35,1],[.2,-.9],[-.2,-.9]]);z([[-.3,-1.3],[.3,-1.3],[.3,-1.9],[-.3,-1.9]])}else{z([[.4,1.2],[-.7,-.5],[0,-.4]]);z([[-.1,-.1],[.7,0],[-.4,-2]])}put(R,g,x,y,.12)};
 tri(L(212),yl(310),0);tri(L(212),yl(425),1);tri(Z(1700),yz(1066),0);tri(Z(1700),yz(1183),1);
 const B=()=>P.bnc(15,'#6f6557'),io=(x,y)=>{tag('In',x,y+1.6,2);tag('Out',x,y-1.6,2)};
 [540,681,823,964].forEach((X,i)=>{con('aesin',B(),L(X),yl(288));con('aesout',B(),L(X),yl(417));tag(['Ch. 1/2','Ch. 3/4','Ch. 5/6','Ch. 7/8'][i],L([546,686,828,969][i]),yl(496),2.1)});for(const X of [617,758,898])io(L(X),yl(357));
 con('anain',P.dsub(25,38.6,24,1,1),L(1327),yl(287));con('anaout',P.dsub(25,38.6,24,1,1),L(1327),yl(438));tag('Ch. 1-8 In',L(1327),yl(344),2.1);tag('Ch. 1-8 Out',L(1327),yl(494),2.1);
 con('rs422',P.dsub(9,16.9,12.5,0,1),L(1748),yl(286));con('gpi',P.dsub(9,16.9,12.5,0,1),L(1748),yl(438));tag('RS-422',L(1748),yl(343),2.1);tag('GPI',L(1748),yl(495),2.1);
 logo(R,Z(108),yz(1022),18.5,INK);tag('www.aja.com',Z(108),yz(1051),1.7);tag('FS1',Z(251),yz(1021),4.2,{w:700});
 tag('ID',Z(28),yz(1217),2.1);led('idr','ID',Z(28),yz(1246),R,1.6);con('lan',P.rj45(17.3,13.6,'#8d9396','#8d9396'),Z(144),yz(1196));put(R,bx(16,2.6,.05,back),Z(144),yz(1260),1.62);put(R,TX('10/100 LAN',{h:2.1,color:INK}),Z(144),yz(1260),1.72);
 con('hole',(()=>{const g=new T.Group;g.add(cy(1.05,.1,HOLE));return g})(),Z(266),yz(1217),{zoom:3.4});
 for(const X of [376,516])con('sdiin',B(),Z(X),yz(1050));for(const X of [378,516])con('sdiout',B(),Z(X),yz(1200));io(Z(446),yz(1125));tag('1/A',Z(330),yz(1125),2);tag('2/B',Z(563),yz(1125),2);
 [661,802,944].forEach((X,i)=>{con('cmpin',B(),Z(X),yz(1050));con('cmpout',B(),Z(X),yz(1178));tag(['Y/G','Pb/B','Pr/R'][i],Z(X-4),yz(1252),2.1)});for(const X of [724,865])io(Z(X),yz(1125));
 // 4-pin mini-DIN socket
 const din=()=>{const g=new T.Group,K=P.dk('#1a1b1e',.55);g.add(rg(6,4.9,1.4,NI));g.add(cy(4.95,.6,K));for(const [x,y] of [[-3,1],[3,1],[-1.8,-1.8],[1.8,-1.8]])put(g,cy(.62,.06,HOLE),x,y,.6);put(g,bx(2.4,1.2,.06,HOLE),0,2.6,.6);for(const t of [Math.PI/2*3,.35,Math.PI-.35])put(g,bx(1.1,1.1,1.42,HOLE),Math.cos(t)*4.7,Math.sin(t)*4.7,.02);return g};
 con('svin',din(),Z(1077),yz(1077),{zoom:3.8});con('svout',din(),Z(1077),yz(1198),{zoom:3.8});
 con('cvin',B(),Z(1236),yz(1050));con('cvout',B(),Z(1236),yz(1178));con('ref',B(),Z(1377),yz(1050));con('ref',B(),Z(1377),yz(1178));
 P.backlight(root)};

function F1_LOGO(q,x,y,w){const h=w*.205,z=pts=>{q.beginPath();pts.forEach(p=>q.lineTo(x-w/2+p[0]*w,y-h/2+p[1]*h));q.closePath();q.fill()};z([[0,1],[.2,0],[.27,0],[.42,1],[.31,1],[.27,.72],[.17,.72],[.2,.5],[.245,.5],[.225,.3],[.11,1]]);z([[.47,0],[.565,0],[.565,.86],[.53,1.08],[.43,1.08],[.43,.84],[.47,.8]]);z([[.58,1],[.78,0],[.85,0],[1,1],[.89,1],[.85,.72],[.75,.72],[.78,.5],[.825,.5],[.805,.3],[.69,1]])}