// AJA HELO (first model), 3D model. 177.8 x 118.37 x 25.91 mm (manual p. 72). s = scene units per millimetre.
// Front: measured in AJA's product photo. Back: in the photo on p. 12 of the manual. Top print: in the photo on p. 6, corrected for its perspective.
const HELO_BUILD=k=>{
 const s=.06,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI}=P,T=k.T,u=P.u,W=177.8,D=118.37,H=25.91,INK='#f1f4f4',root=k.group(null,0,0,0);
 const C=c=>new T.MeshLambertMaterial({color:new T.Color(c).convertSRGBToLinear()}),lid=C('#394244'),top=C('#333b3d'),back=C('#474b53'),_=back.emissive.set('#474b53').convertSRGBToLinear().multiplyScalar(.75),part=(i,g,q={})=>k.part(i,g,{zoom:3.4,...q}),blk=P.dk('#08090b',.45);
 const TX=(t,h,q={})=>P.text(t,h,{color:INK,w:700,...q});
 // ---- case: one folded cover for the front, top and sides, with the back plate set into it
 put(root,rb(W-2,H-1,D-2,.6,back,.2),0,-.3,-(D-2)/2);
 {const t=rb(W,D,1.6,1,top,.45),g=new T.Group;g.add(t);g.rotation.x=-Math.PI/2;put(root,g,0,H/2-1.6,0)}
 for(const e of [-1,1]){const g=new T.Group;g.add(rb(D,H-.5,1.4,.6,lid,.3));g.rotation.y=e*Math.PI/2;put(root,g,e*(W/2-1.4),-.25,0)}
 put(root,rb(W-.4,H-.4,1.6,.7,lid,.45),0,-.2,D/2-1.6);
 const F=k.face(root,'left',0,0,u(D/2)),R=k.face(root,'right',0,0,u(-D/2)),U=k.face(root,'top',0,u(H/2),0);
 put(R,rb(W-3.6,H-2.4,1.2,.5,back,.2),0,-.3,-1.3);
 // ---- print on the top, sheet edge as a fine line
 {const a=W/2-3,b=D/2-3,o=P.holed(P.rr(a*2,b*2,1.5),[P.rr(a*2-.3,b*2-.3,1.4)],.03,C('#374042'));put(U,o,0,0,.02)}
 const tl=(t,x,y,h=1.95,q={})=>put(U,TX(t,h,q),x,y,.05);
 [['POWER',-74.4,42.9],['5-20 VDC',-74.4,40.5,1.25],['LAN',-50.7,42.9],['HDMI OUT',-27.1,42.9],['HDMI IN',-2.9,42.9],['SDI OUT',20,42.9],['SDI IN',40.6,42.9],['AUDIO OUT',59.7,42.9],['AUDIO IN',76.2,42.9],['RECORD',-67.9,-49.4],['STREAM',-45,-49.4],['USB CONFIG',-22,-49.4],['USB STORAGE',3.5,-49.4],['SD CARD',39.7,-49.4],['POWER',75.8,-46.4],['STATUS',75.7,-49.5]].forEach(a=>tl(...a));
 const tri=(x,up)=>put(U,P.flat(pl(up?[[-2.1,-2.9],[2.1,-2.9],[0,2.9]]:[[0,-2.9],[2.1,2.9],[-2.1,2.9]],.04,P.ink(INK))),x,52.2,.03);[[-27,1],[-3,0],[20.2,1],[40.3,0],[59.4,1],[76,0]].forEach(a=>tri(...a));
 const wide=(t,h,w,x,y)=>{const o=TX(t,h),b=new T.Box3().setFromObject(o),f=u(w)/(b.max.x-b.min.x);o.scale.multiplyScalar(f);put(U,o,x,y,.05)};wide('HELO',4.9,17.5,-.2,-20.2);wide('H.264 STREAM/RECORD',2.3,37.4,-.2,-25.4);
 {const c=document.createElement('canvas');c.width=1060;c.height=220;const q=c.getContext('2d');q.fillStyle='#009fe3';HELO_LOGO(q,490,101,960);q.font='600 44px Arial';q.fillText('®',988,204);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(u(56),u(11.62)),new T.MeshBasicMaterial({map:t,transparent:true}));put(U,m,.36,1.2,.05)}
 // ---- front
 const fl=(t,x,y,h=2.15,q={})=>put(F,TX(t,h,q),x,y,.08);
 fl('RECORD',-67,6.3);fl('STREAM',-43.9,6.3);fl('USB CONFIG',-21,6.3);fl('USB STORAGE',3.9,6.3);fl('SD CARD',39.6,6.3);fl('POWER',75.6,6.4);fl('STATUS',75.6,3.2);
 const btn=(i,x)=>{const g=new T.Group;g.add(rg(3.1,2.45,.5,blk));g.add(cy(2.4,2.2,blk,{seg:44}));put(g,cy(2.05,.3,P.dk('#17191c',.5),{top:1.85,seg:44}),0,0,2.2);part(i,put(F,g,x,-1.5,0),{press:1,zoom:3})};btn('rec',-67.1);btn('stream',-44.2);
 // small round lights behind a hole in the case; they shine in the colour the working copy sends. L[key] = colour or empty
 const led=(face,i,key,x,y,r=.75)=>{const g=new T.Group;g.add(cy(r+.1,.05,HOLE));const f=P.flat(cy(r*.95,.05,P.ink('#fff'))),h=P.flat(cy(r*2,.02,P.ink('#fff')));h.material.transparent=true;h.material.opacity=.28;h.material.depthWrite=false;put(g,h,0,0,.06);put(g,f,0,0,.1);
  P.lit.push(L=>{const c=L[key];f.visible=h.visible=!!c;if(c){f.material.color.set(c).convertSRGBToLinear();h.material.color.copy(f.material.color)}});return part(i,put(face,g,x,y,0),{zoom:2.6})};
 led(F,'recled','m',-57.1,-5);led(F,'strled','s1',-34.2,-5);led(F,'usbled','u',14.4,-5);led(F,'sdled','d',57.3,-5);led(F,'pwrled','p',76.9,-5);
 part('reset',put(F,cy(.75,.06,HOLE),-10.7,-1.2,.02),{zoom:2.6});
 {const g=new T.Group,o=[[-3.8,2.1],[-3.8,-.3],[-2.7,-2.1],[2.7,-2.1],[3.8,-.3],[3.8,2.1]],i=o.map(p=>[p[0]*.87,p[1]*.8]);g.add(P.holed(o,[i],.9,NI,.1));g.add(pl(i,.1,HOLE));put(g,bx(4.4,1,.8,P.dk('#1a1a1c',.5)),0,.35,.1);for(let n=0;n<5;n++)put(g,bx(.32,.25,.85,P.GOLD),-1.6+n*.8,-.25,.1);part('usbc',put(F,g,-21.5,-3.4,0),{zoom:2.8})}
 {const g=P.usba(0,'#1b1c1f');g.scale.set(.92,.92,.4);part('usb',put(F,g,3.6,-1.2,0),{zoom:3})}
 {const g=new T.Group;g.add(P.holed(P.rr(25.6,3.3,.2),[P.rr(24.4,2.3,.15)],.15,blk,.03));g.add(bx(24.6,2.5,.06,HOLE));put(g,bx(23,.9,.2,P.dk('#1c1f26',.5)),0,-.3,.04);part('sd',put(F,g,39.3,-4,0),{zoom:3})}
 // media, shown only while the working copy has them in
 const media=[];{const st=P.stick(20);st.scale.set(.85,.85,1);put(F,st,3.6,-1.2,0);media.push([st,'hasU']);const c=rb(23.6,2,3.2,.3,P.dk('#16181c',.5));put(F,c,39.3,-4,0);media.push([c,'hasS'])}
 // ---- back, x as seen from behind
 const rl=(t,x,y,h=2.15)=>put(R,TX(t,h),x,y,.08);
 rl('AUDIO IN',-76.2,9.7);rl('AUDIO OUT',-59.4,9.7);rl('SDI IN',-31,9.7);rl('SDI OUT',-9.4,9.7);rl('HDMI IN',3,5.9);rl('HDMI OUT',26.9,5.9);rl('LAN',50.5,9.7);rl('PWR',82.7,9.7);
 const jack=()=>{const g=new T.Group;g.add(rg(3.5,2.5,1.1,P.dk('#0b0c0e',.4)));put(g,rg(2.7,1.8,.75,P.dk('#1a1b1e',.35)));g.add(cy(1.85,.1,HOLE));return g};part('ain',put(R,jack(),-76.1,1.9,0),{zoom:3});part('aout',put(R,jack(),-59.5,1.9,0),{zoom:3});
 part('sdiin',put(R,P.bnc(12),-40.5,1.4,0),{zoom:3.4});part('sdiout',put(R,P.bnc(12),-19.8,1.4,0),{zoom:3.4});led(R,'sdiled','sdi',-30.1,-4.6);led(R,'hdmiled','hdmi',14.7,-4.6);
 const hd=()=>{const g=P.hdmi();g.scale.set(.95,.88,1);return g};part('hdmiin',put(R,hd(),2.8,-1.4,0),{zoom:3});part('hdmiout',put(R,hd(),26.8,-1.4,0),{zoom:3});
 // network socket: metal shell, latch slot up, a light in each upper corner
 {const g=new T.Group,op=[[-6,-4.4],[6,-4.4],[6,2.6],[3,2.6],[3,3.6],[1.8,3.6],[1.8,4.3],[-1.8,4.3],[-1.8,3.6],[-3,3.6],[-3,2.6],[-6,2.6]];g.add(P.holed(P.rr(18.2,12.4,.3),[op,P.rr(2.4,3.6,.1,-7.6,3.6),P.rr(2.4,3.6,.1,7.6,3.6)],.6,NI,.08));put(g,bx(12.2,8.9,.15,HOLE),0,-.1,.08);for(let i=0;i<8;i++)put(g,bx(.5,2.4,.05,P.ink('#c79a3e')),-3.57+i*1.02,-2.6,.3);for(const q of [-1,1])put(g,bx(2.3,3.5,.4,k.mat('#5d6377',{roughness:.35,metalness:0})),q*7.6,3.6,.05);
  for(const [q,key] of [[-1,'lanl'],[1,'lanr']]){const f=P.flat(bx(2.2,3.4,.05,P.ink('#fff')));put(g,f,q*7.6,3.6,.48);P.lit.push(L=>{f.visible=!!L[key];if(L[key])f.material.color.set(L[key]).convertSRGBToLinear()})}part('lan',put(R,g,50.2,.6,0),{zoom:3.2})}
 // power: round 2-pin connector in a black hex nut
 {const g=new T.Group,BK=P.dk('#121315',.4),nut=P.holed([0,1,2,3,4,5].map(i=>[Math.cos(i*Math.PI/3)*9.3,Math.sin(i*Math.PI/3)*9.3]),[P.rr(11,11,5.5)],2.2,BK,.35);nut.rotation.z=.17;g.add(nut);g.add(rg(6,4.5,8,BK));put(g,rg(6.3,5.9,2,BK),0,0,4);put(g,cy(4.5,.4,P.dk('#1c1a18',.6)),0,0,2);for(const q of [-1,1])put(g,cy(.5,4.5,P.GOLD,{top:.35}),q*1.4,0,2.2);part('pwr',put(R,g,74,.3,0),{zoom:3.4})}
 part('case',U,{zoom:9});
 root.add(k.screen(.001,.001,4,(g,w,h,st)=>{const L=st.L||{p:'#5dff6a',m:'#5dff6a'};P.setLights(L);for(const [o,key] of media)o.visible=!!L[key]}));
 P.backlight(root)};
// AJA word mark, x,y = middle
const HELO_LOGO=(q,x,y,w)=>{const h=w*.205,z=pts=>{q.beginPath();pts.forEach(p=>q.lineTo(x-w/2+p[0]*w,y-h/2+p[1]*h));q.closePath();q.fill()};z([[0,1],[.2,0],[.27,0],[.42,1],[.31,1],[.27,.72],[.17,.72],[.2,.5],[.245,.5],[.225,.3],[.11,1]]);z([[.47,0],[.565,0],[.565,.86],[.53,1.08],[.43,1.08],[.43,.84],[.47,.8]]);z([[.58,1],[.78,0],[.85,0],[1,1],[.89,1],[.85,.72],[.75,.72],[.78,.5],[.825,.5],[.805,.3],[.69,1]])};
