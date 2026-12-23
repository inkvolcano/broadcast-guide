// AJA HELO Plus, 3D model. 215.9 x 139.7 x 25.91 mm (manual p. 100). s = scene units per millimetre.
// Front and back are measured in AJA's photos of both sides (6.36 and 7.58 photo pixels per mm), the top print in AJA's photo from above.
const HELO_BUILD=k=>{
 const s=.05,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2}=P,T=k.T,u=P.u,W=215.9,D=139.7,H=25.91,INK='#eef1f4',root=k.group(null,0,0,0);
 const coat=new T.MeshLambertMaterial({color:new T.Color('#1b1d22').convertSRGBToLinear()}),lid=new T.MeshLambertMaterial({color:new T.Color('#1c1e24').convertSRGBToLinear()}),part=(i,g,q={})=>k.part(i,g,{zoom:3.4,...q}),blk=P.dk('#08090b',.45);
 const TX=(t,h,q={})=>P.text(t,h,{color:INK,w:600,...q});
 // ---- case: a tray with the front and back, and a cover that wraps the top and the sides
 put(root,rb(W-3,H-1.2,D-3,.8,coat,.3),0,-.4,-(D-3)/2);
 const side=(w,h,d,r)=>{const g=rb(w,h,d,r,lid,.5);return g};
 {const top=side(W,D,1.8,1.4),g=new T.Group;g.add(top);g.rotation.x=-Math.PI/2;put(root,g,0,H/2-1.8,0)}
 for(const e of [-1,1]){const g=new T.Group,o=rb(D-1,H-.8,1.6,.8,lid,.3);g.add(o);g.rotation.y=e*Math.PI/2;put(root,g,e*(W/2-1.6),0,0)}
 put(root,rb(W-3.4,H-1.9,1.6,.9,coat,.4),0,-.6,D/2-1.6);
 const F=k.face(root,'left',0,0,u(D/2)),R=k.face(root,'right',0,0,u(-D/2)),U=k.face(root,'top',0,u(H/2),0);
 put(R,rb(W-3.4,H-2,1.6,.5,coat,.3),0,-.6,-1.7);
 // printed sheet on the top
 put(U,P.flat(P.outline(W-6,D-6,1.5,0,0,.12)),0,0,.02);U.children[U.children.length-1].material.color.set('#12151c').convertSRGBToLinear();
 const tl=(t,x,z,h=2.05,q={})=>put(U,TX(t,h,q),x,-z,.05);
 [['RECORD',-88.7,57],['STREAM',-65.8,57],['AUDIO LEVEL',-25.2,57],['USB STORAGE',27.8,56.8],['SD CARD',62.9,56.8],['POWER',95.8,53.4],['STATUS',95.9,57],['POWER',-87.7,-50.9],['LAN',-60.9,-50.9],['USB CONFIG',-35.9,-50.9],['HDMI OUT',-12.3,-50.9],['HDMI IN',11.4,-50.9],['SDI OUT',37.4,-50.9],['SDI IN',57.6,-50.9],['AUDIO OUT',79.5,-51.2],['AUDIO IN',96,-51.2]].forEach(a=>tl(...a));tl('10-20 VDC',-87.7,-47.9,1.6);
 const tri=(x,up)=>put(U,P.flat(pl(up?[[-2.1,-3.4],[2.1,-3.4],[0,3.4]]:[[0,-3.4],[2.1,3.4],[-2.1,3.4]],.04,P.ink(INK))),x,61.2,.03);[[-12.3,1],[11.4,0],[37.4,1],[57.6,0],[79.5,1],[96,0]].forEach(a=>tri(...a));
 // name: bold HELO, line, thin Plus (31 mm wide)
 {const A=TX('HELO',5.2,{w:700}),B=TX('Plus',5.2,{w:300}),bw=o=>{const b=new T.Box3().setFromObject(o);return (b.max.x-b.min.x)/s},wa=bw(A),wb=bw(B),f=28.4/(wa+wb);A.scale.x*=f;B.scale.x*=f;put(U,A,-15+wa*f/2,-23.6,.05);put(U,P.flat(bx(.28,7.6,.03,P.ink(INK))),-15+wa*f+1.4,-23.6,.04);put(U,B,16.2-wb*f/2,-23.6,.05);tl('H.264 STREAM / RECORD',.4,30.7,2.35)}
 // ---- front
 const fl=(t,x,y,h=2.05,q={})=>put(F,TX(t,h,q),x,y,.08);
 fl('RECORD',-88.9,6.4);fl('STREAM',-66.3,6.4);fl('AUDIO LEVEL',-26.2,1.2);fl('USB STORAGE',26.3,6.4);fl('SD CARD',61.2,6.4);fl('POWER',94,6.3);fl('STATUS',94,3.2);
 fl('MAIN',-81.5,-5.3,1.75,{align:'left'});fl('BACKUP',-81.5,-7.9,1.75,{align:'left'});fl('1',-58.7,-5.3,1.75);fl('2',-58.7,-7.9,1.75);fl('L',-48.2,-5.3,1.75);fl('R',-48.2,-7.9,1.75);
 const btn=(i,x)=>{const g=new T.Group;g.add(rg(3.7,3,.25,HOLE));g.add(cy(3.05,2.6,blk,{seg:44}));put(g,cy(2.75,.35,blk,{top:2.45,seg:44}),0,0,2.6);part(i,put(F,g,x,-2.3,0),{press:1,zoom:3})};btn('rec',-88.9);btn('stream',-66.3);
 // small round lights: a dark hole, a clear dome that shines in the colour the working copy sends. L.id = colour or empty
 const led=(face,i,key,x,y,r=.95,o)=>{const g=new T.Group;g.add(cy(r+.15,.05,HOLE));const d=k.mesh(new T.SphereGeometry(u(r),18,10,0,Math.PI*2,0,Math.PI/2),k.mat('#15171a',{roughness:.3,metalness:0}).clone());d.rotation.x=Math.PI/2;d.scale.y=.45;put(g,d,0,0,.04);const f=P.flat(cy(r*.92,.05,P.ink('#fff'))),h=P.flat(cy(r*1.9,.02,P.ink('#fff')));h.material.transparent=true;h.material.opacity=.28;h.material.depthWrite=false;put(g,h,0,0,.06);put(g,f,0,0,.45);
  P.lit.push(L=>{const c=L[key];f.visible=h.visible=!!c;if(c){f.material.color.set(c).convertSRGBToLinear();h.material.color.copy(f.material.color)}});return part(i,put(face,g,x,y,0),{zoom:2.6,...o})};
 led(F,'recled','m',-83.9,-5.3);led(F,'recled','b',-83.9,-7.9);led(F,'strled','s1',-61.1,-5.3);led(F,'strled','s2',-61.1,-7.9);
 for(let i=0;i<7;i++){led(F,'meter','l'+i,-44.7+i*6.3,-5.2,.95,{zoom:3.2});led(F,'meter','r'+i,-44.7+i*6.3,-7.8,.95,{zoom:3.2})}
 part('reset',put(F,cy(.95,.06,HOLE),11.4,-1.6,.02),{zoom:2.6});
 {const g=P.usba();g.scale.set(.92,.92,1);part('usb',put(F,g,27,-1.6,0),{zoom:3})}led(F,'usbled','u',38.3,-5.4);
 {const g=new T.Group;g.add(P.holed(P.rr(26.4,4.6,.7),[P.rr(24.6,2.5,.3)],.35,blk,.06));g.add(bx(24.8,2.7,.06,HOLE));put(g,bx(22,.55,.25,P.dk('#1d3a2c',.6)),0,-.7,.04);part('sd',put(F,g,62,-4.4,0),{zoom:3})}led(F,'sdled','d',80,-5.5);led(F,'pwrled','p',94.9,-5.5);
 // inserted media, shown only while the working copy has them in
 const media=[];{const st=P.stick(20);st.scale.set(.85,.85,1);put(F,st,27,-1.6,0);media.push([st,'hasU']);const c=rb(23.6,2,3.2,.3,P.dk('#16181c',.5));put(F,c,62,-4.4,0);media.push([c,'hasS'])}
 // ---- back, x as seen from behind
 const rl=(t,x,y,h=2.25)=>put(R,TX(t,h),x,y,.08);
 rl('AUDIO IN',-96.2,9);rl('AUDIO OUT',-79.9,9);rl('SDI IN',-49.3,8.9);rl('SDI OUT',-28.1,8.9);rl('HDMI IN',-12.7,5.4);rl('HDMI OUT',10.9,5.4);rl('USB CONFIG',34.1,2.9);rl('LAN',59.2,8.8);rl('PWR',97.5,8.8);
 const jack=()=>{const g=new T.Group;g.add(rg(3.65,2.5,1.1,P.dk('#0b0c0e',.4)));put(g,rg(2.7,1.8,.75,P.dk('#1a1b1e',.35)));g.add(cy(1.85,.1,HOLE));return g};part('ain',put(R,jack(),-96.2,1.2,0),{zoom:3});part('aout',put(R,jack(),-79.9,1.2,0),{zoom:3});
 part('sdiin',put(R,P.bnc(15),-57.9,1.4,0),{zoom:3.4});part('sdiout',put(R,P.bnc(15),-38.1,1.4,0),{zoom:3.4});
 led(R,'sdiled','sdi',-48.2,-5.1,.8);led(R,'hdmiled','hdmi',-.6,-5.1,.8);
 const hd=()=>{const g=P.hdmi();g.scale.set(.94,.86,1);return g};part('hdmiin',put(R,hd(),-12.5,-2.4,0),{zoom:3});part('hdmiout',put(R,hd(),11.3,-2.4,0),{zoom:3});
 {const g=new T.Group,o=[[-3.7,1.9],[-3.7,-.3],[-2.6,-1.9],[2.6,-1.9],[3.7,-.3],[3.7,1.9]],i=o.map(p=>[p[0]*.86,p[1]*.8]);g.add(P.holed(o,[i],1,NI,.1));g.add(pl(i,.1,HOLE));put(g,bx(4.4,1,.8,P.dk('#1a1a1c',.5)),0,.35,.1);for(let n=0;n<5;n++)put(g,bx(.32,.25,.85,P.GOLD),-1.6+n*.8,-.25,.1);part('usbc',put(R,g,34.8,-3.8,0),{zoom:2.8})}
 // network socket: metal shell, latch slot up, a light in each upper corner
 {const g=new T.Group,op=[[-6,-4.4],[6,-4.4],[6,2.6],[3,2.6],[3,3.6],[1.8,3.6],[1.8,4.3],[-1.8,4.3],[-1.8,3.6],[-3,3.6],[-3,2.6],[-6,2.6]];g.add(P.holed(P.rr(18.2,11.8,.5),[op,P.rr(2.6,3.3,.2,-7.6,3.5),P.rr(2.6,3.3,.2,7.6,3.5)],1.4,NI,.12));put(g,bx(12.2,8.9,.15,HOLE),0,-.1,.08);for(let i=0;i<8;i++)put(g,bx(.5,2.8,.05,P.ink('#c79a3e')),-3.57+i*1.02,-2.6,1);for(const q of [-1,1])put(g,bx(2.5,3.1,1,k.mat('#8b8f8a',{roughness:.35,metalness:0})),q*7.6,3.5,.1);
  for(const [q,key] of [[-1,'lanl'],[1,'lanr']]){const f=P.flat(bx(2.4,3,.05,P.ink('#fff')));put(g,f,q*7.6,3.5,1.12);P.lit.push(L=>{f.visible=!!L[key];if(L[key])f.material.color.set(L[key]).convertSRGBToLinear()})}part('lan',put(R,g,59.8,-.2,0),{zoom:3.2})}
 // power: 4-pin mini XLR in a hex nut
 {const g=new T.Group,nut=P.holed([0,1,2,3,4,5].map(i=>[Math.cos(i*Math.PI/3)*8.6,Math.sin(i*Math.PI/3)*8.6]),[P.rr(11,11,5.5)],2.4,NI,.35);nut.rotation.z=Math.PI/2+.12;g.add(nut);g.add(rg(5.7,4.7,9,NI));put(g,cy(4.7,.4,P.dk('#5e5548',.6)),0,0,1);for(let i=0;i<4;i++){const t=Math.PI/4+i*Math.PI/2;put(g,cy(.72,5,P.GOLD,{top:.5}),Math.cos(t)*2.4,Math.sin(t)*2.4,1.2)}const b=bx(1.2,1,6,NI2);put(g,b,0,4.4,1.2);part('pwr',put(R,g,87.1,1.4,0),{zoom:3.4})}
 part('case',U,{zoom:9});
 root.add(k.screen(.001,.001,4,(g,w,h,st)=>{const L=st.L||{p:'#5dff6a',m:'#5dff6a'};P.setLights(L);for(const [o,key] of media)o.visible=!!L[key]}));
 P.backlight(root)};
