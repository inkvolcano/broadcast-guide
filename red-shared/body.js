/* RED V-RAPTOR 8K VV and V-RAPTOR 8K S35: one 3D body with an RF mount. The dimensioned drawings of both guides are the same (955-0198 PDF p. 260-265, 955-0214 PDF p. 225-230),
   so the measures come from there; colours and texts follow the photos on p. 14-19 and p. 13-18. The V-RAPTOR [X] has its own model.js with the same origin.
   Use: build: VR_BUILD({menu: VR})          menu = the menu tree for the LCD, s35: true = texts and sensor of the 8K S35.
   Scale: S = 0.07 units per mm. X = to the right seen from the front (lens axis = 0), Y = up (lens axis = 0), u = distance behind the front of the body.
   Front is +z, the side with the LCD is at -x. */
window.VR_BUILD=V=>k=>{
const T=k.T,S=.07,PI=Math.PI,s35=!!V.s35;
const blk=k.mat('#121314',{roughness:.62,metalness:.15}),bd=k.mat('#0d0e0f',{roughness:.7,metalness:.1}),dk=k.mat('#030303',{roughness:.9}),key=k.mat('#17191a',{roughness:.55}),nik=k.mat('#7d8385',{metalness:.85,roughness:.3}),gold=k.mat('#9c7628',{metalness:.85,roughness:.3}),steel=k.mat('#2a2c2e',{metalness:.7,roughness:.4}),red=k.mat('#8c0704',{roughness:.45}),yel=k.mat('#8a6700',{roughness:.45}),INK='#e6e8e8';
const G=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S),put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x*S,y*S,z*S),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),rb=(w,h,d,r,m,b=.3)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,...(o.top!=null?{top:o.top*S}:{})}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m),plate=(q,d,m,b=.3)=>k.plate(q.map(([x,y])=>[x*S,y*S]),d*S,m,b*S);
const txt=(s,h,o={})=>{const t=k.text(s,{h:h*1.15*S,color:INK,...o});t.scale.x*=o.sx||.86;return t},flat=c=>new T.MeshBasicMaterial({color:c,toneMapped:false,side:T.DoubleSide});
const ink=(g,c=INK)=>{const o=new T.Mesh(g,flat(c));o.userData.ink=1;return o},line=(p,pts,w=.35,z=.08,c=INK)=>{for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])+w,o=ink(new T.PlaneGeometry(l*S,w*S),c);o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(p,o,(a[0]+b[0])/2,(a[1]+b[1])/2,z)}},dot=(p,x,y,r=.3,z=.08,c=INK)=>put(p,ink(new T.CircleGeometry(r*S,14),c),x,y,z),rect=(p,x,y,w,h,z=.08,c=INK,lw=.35)=>line(p,[[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2],[x-w/2,y-h/2]],lw,z,c),tri=(p,x,y,r,a,z=.08,c=INK)=>{const o=ink(new T.CircleGeometry(r*S,3),c);o.rotation.z=a;return put(p,o,x,y,z)};
/* letters drawn as an outline, for the engraved name */
const outline=(s,w,h,lw=5)=>{const c=document.createElement('canvas');c.width=768;c.height=Math.round(768*h/w);const g=c.getContext('2d');g.font=`900 ${c.height*1.02}px "Arial Black","Barlow Semi Condensed",Arial,sans-serif`;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=lw;g.strokeStyle='#b9bdbd';const m=g.measureText(s).width;g.setTransform((c.width-20)/m,0,0,1,10,0);g.strokeText(s,0,c.height*.54);const t=new T.CanvasTexture(c);t.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(w*S,h*S),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));o.userData.ink=1;return o};
const F=(p,x,y,z,X,Y)=>{const g=G(p,x,y,z),a=new T.Vector3(...X).normalize(),b=new T.Vector3(...Y).normalize(),c=new T.Vector3().crossVectors(a,b).normalize();b.crossVectors(c,a);g.setRotationFromMatrix(new T.Matrix4().makeBasis(a,b,c));return g};
const glow=d=>d.traverse(o=>{if(o.isMesh){o.material.color.set('#050505');o.material.roughness=1;o.material.emissive.set('#17a02c').convertSRGBToLinear()}});
const rot=(o,a)=>{o.rotation.z=a;return o};
/* solid through rings of points [x,y,z] */
const solid=(rs,m,crease=.86)=>{const v=[],n=rs[0].length,t=(a,b,c)=>v.push(a,b,c);for(let r=0;r<rs.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n;t(rs[r][i],rs[r][j],rs[r+1][j]);t(rs[r][i],rs[r+1][j],rs[r+1][i])}
 const cw=T.ShapeUtils.area(rs[0].map(p=>new T.Vector2(p[0],p[1])))<0?1:0;for(const [q,f] of [[rs[0],1-cw],[rs.at(-1),cw]])for(const [a,b,c] of T.ShapeUtils.triangulateShape(q.map(p=>new T.Vector2(p[0],p[1])),[]))f?t(q[a],q[c],q[b]):t(q[a],q[b],q[c]);
 let V=0;const P=v.map(p=>new T.Vector3(...p).multiplyScalar(S));for(let i=0;i<P.length;i+=3)V+=P[i].dot(P[i+1].clone().cross(P[i+2]));if(V<0)for(let i=0;i<P.length;i+=3)[P[i+1],P[i+2]]=[P[i+2],P[i+1]];
 const N=[],M=new Map,K=p=>[p.x,p.y,p.z].map(q=>Math.round(q*2e3)).join();for(let i=0;i<P.length;i+=3){const f=P[i+1].clone().sub(P[i]).cross(P[i+2].clone().sub(P[i]));N.push(f);for(let j=0;j<3;j++){const q=K(P[i+j]);M.has(q)||M.set(q,[]);M.get(q).push(f)}}
 const a=[],b=[];P.forEach((p,i)=>{const u=N[i/3|0].clone().normalize(),s=new T.Vector3;for(const q of M.get(K(p)))if(q.lengthSq()>1e-14&&u.dot(q.clone().normalize())>crease)s.add(q);s.normalize();a.push(p.x,p.y,p.z);b.push(s.x,s.y,s.z)});const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('normal',new T.Float32BufferAttribute(b,3));return k.mesh(g,m)};
/* rounded outline from x0 to x1 and y0 to y1 */
const rr=(x0,x1,y0,y1,r,u,n=6)=>{const o=[];[[x1-r,y1-r,0],[x0+r,y1-r,1],[x0+r,y0+r,2],[x1-r,y0+r,3]].forEach(([x,y,q])=>{for(let i=0;i<=n;i++){const a=(q+i/n)*PI/2;o.push([x+r*Math.cos(a),y+r*Math.sin(a),-u])}});return o};
const cam=G(k.scene,0,0,72);
const FR=F(cam,0,0,0,[1,0,0],[0,1,0]),R=F(cam,-54,0,0,[0,0,1],[0,1,0]),L=F(cam,54,0,0,[0,0,-1],[0,1,0]),U=F(cam,0,54,0,[0,0,1],[1,0,0]),B=F(cam,0,-54,0,[0,0,-1],[1,0,0]),E=F(cam,0,0,-127.5,[-1,0,0],[0,1,0]);
/* local axes: R x = -u; L x = u; U x = -u, y = X; B x = u, y = X; E x = -X */
const pt=(id,o,x)=>k.part(id,o,x);
/* threaded hole and socket screw, flush with the face */
const hole=(p,x,y,r=3.2,c=nik)=>{const g=G(p,x,y,0);g.add(ring(r+1,r,.35,c));put(g,cyl(r,.12,dk),0,0,0);for(const q of [r*.9,r*.8])put(g,ring(q,q-.12,.16,'#3b3e40'),0,0,.05);return g},scr=(p,x,y,z=0,r=2.4)=>{const g=G(p,x,y,z);g.add(ring(r+.7,r,.12,bd));g.add(cyl(r,.3,steel));put(g,cyl(r*.5,.08,dk,{seg:6}),0,0,.28);return g};

/* ================= body ================= */
cam.add(solid([rr(-52,52,-52,52,8,10.4),rr(-54,54,-54,54,9,12.4),rr(-54,54,-54,54,9,113),rr(-54,52.6,-54,54,9,118),rr(-54,48,-53.6,53.6,9,123.5),rr(-53,43,-52.6,52.6,8,126.8),rr(-52,42,-52,52,8,127.5)],blk));
/* the bars across the top and the bottom of the front */
for(const s of [1,-1]){const lip=(x,y0,top,u)=>{const r=8,o=[[-x,y0*s,-u]];for(let i=0;i<=6;i++){const a=PI-i/6*PI/2;o.push([-x+r+r*Math.cos(a),s*(top-r+r*Math.sin(a)),-u])}for(let i=0;i<=6;i++){const a=PI/2-i/6*PI/2;o.push([x-r+r*Math.cos(a),s*(top-r+r*Math.sin(a)),-u])}o.push([x,y0*s,-u]);return o};
 cam.add(solid([lip(52.6,44.8,52.8,0),lip(54,44.2,54,1.3),lip(54,33.6,54,10.6),lip(54,33.6,54,13)],blk,.93));
 /* notches along the bar */
 for(let i=-4;i<=3;i++){const g=F(cam,i*10+5,s*42.2,-2.6,[1,0,0],[0,s*.75,-.66*-1]);put(g,rb(5.2,6,1,.8,bd,.2),0,0,-.55)}}
/* corners beside the lens: raised rails at the left and right of the front */
for(const s of [-1,1])cam.add(solid([rr(s>0?51:-52.6,s>0?52.6:-51,-35,35,1,8.6),rr(s>0?50:-54,s>0?54:-50,-36,36,1,11.5)],blk));

/* ================= front ================= */
{const open=(q,d)=>{const h=k.shape(q.map(([x,y])=>[x*S,y*S])),c=new T.Path;c.absarc(0,0,27.2*S,0,PI*2,true);h.holes.push(c);return k.ext(h,d*S,blk,.3*S)};const zf=-4.6,P=G(FR,0,0,-10.6),h=6;
  {P.add(open([[-49.8,-31],[-45,-36.5],[45,-36.5],[49.8,-31],[49.8,31],[45,36.5],[-45,36.5],[-49.8,31]],h));
  for(const q of [[[-45,33],[-31,23],[-36,13],[-37,2],[-45,2]],[[-39,35.8],[-15.5,35.8],[-30,26]],[[39,35.8],[16,35.8],[30,26]],[[45,33],[31,23],[36,13],[37,8.5],[45,8.5]],[[45,-8.5],[37,-8.5],[35,-17],[30.5,-23.5],[36,-24.5],[45,-24]],[[-45,-2],[-37,-2],[-38,-12],[-45,-19]],[[-30,-36],[-15.5,-36],[-24,-29.5]],[[28,-36],[16,-36],[25,-28.5]]])put(P,plate(q,.25,bd,.05),0,0,h)}
 const Q=G(FR,0,0,zf);
 /* labels of the upper bar */
 const lab=txt('V-RAPTOR',5,{w:900,sx:1.55});lab.scale.x*=36/(lab.geometry.parameters.width*lab.scale.x/S);put(FR,lab,0,48.71,.1);
 if(s35){const w8=txt('8K',4.4,{w:900,sx:1.3});put(Q,w8,-36,31.9,1.55);put(Q,txt('35',4.4,{w:900,sx:1.3}),40.6,31.9,1.55);put(Q,outline('S',4.4,4.9,38),34,31.9,1.55)}
 for(const s of [-1,1]){pt('fholeu',hole(FR,s*25,48.71),{n:[0,0,1]});put(FR,txt('1/4-20',3,{w:600}),s*35.4,48.71,.1);rect(FR,s*35.2,48.71,12.2,4.8)}
 for(let i=0;i<8;i++)pt('fholel',hole(FR,-35+10*i,-48.71),{n:[0,0,1]});for(const s of [-1,1]){put(FR,txt('1/4',2.8,{w:600}),s*41.6,-48.71,.1);rect(FR,s*41.6,-48.71,4.6,4.4)}
 /* REC button and tally */
 const rx=35,ry=-31.9;{const g=G(Q,rx,ry,0);g.add(ring(7.4,4.4,1.2,blk));g.add(cyl(4.4,.4,dk));pt('frec',put(g,cyl(3.7,2.2,red,{top:3.5}),0,0,.3),{press:.04});put(Q,txt('REC',2.8,{w:600}),46.3,ry,.1)}
 const tl=pt('tally',put(Q,cyl(1.9,.5,'#3a0605'),-31.8,ry,.05));k.led=(k.led||{});k.led.tally=tl;for(const s of [-1,1])put(Q,cyl(.6,.15,dk),s*26,ry,.02);
 /* lens release */
 {const g=G(Q,40.5,0,.1),w=9,q=[[-w/2+.5,-6.6],[1,-6.6],[3.2,-5.6],[4.4,-3.2],[4.8,0],[4.4,3.2],[3.2,5.6],[1,6.6],[-w/2+.5,6.6]];const b=G(g);b.add(plate(q,1.6,key,.3));for(let i=-5;i<=5;i++)for(const a of [.7,-.7]){const o=box(6,.22,.12,'#2c2f31');o.rotation.z=a;put(b,o,0,i*.9,1.62)}pt('release',b,{press:.05})}
 /* ---- lens mount ---- */
 const fz=0,ri=27,M=G(FR,0,0,fz),mount=G(M);
 mount.add(put(mount,ring(33.3,ri,3.4,nik),0,0,-3.4));const deep=-10.35-fz;put(mount,ring(ri,ri-1.4,-deep-1.6,steel),0,0,deep);put(mount,cyl(ri,.1,dk),0,0,deep);
 for(const [x,y] of [[-20.6,22],[20.6,22],[-25.5,-16.2],[25.5,-16.2],[0,-30.2]]){const g=G(mount,x,y,-.05);g.add(cyl(1.9,.25,steel));put(g,cyl(.85,.1,dk,{seg:6}),0,0,.24)}
 put(mount,cyl(1,.5,steel),30.2,0,-.1);
 /* tabs that hold the lens */
 for(let i=0;i<3;i++){const s=new T.Shape,a0=.35+i*PI*2/3;s.absarc(0,0,ri*S,a0,a0+.95);s.absarc(0,0,(ri-2.4)*S,a0+.95,a0,true);const o=k.mesh(new T.ExtrudeGeometry(s,{depth:1.1*S,bevelEnabled:false,curveSegments:16}),nik);put(mount,o,0,0,-1.6)}
 pt('mount',mount,{at:[0,30,0].map(q=>q*S)});
 {const g=G(M),a0=-PI/2,n=12,w=.62,s=new T.Shape;s.absarc(0,0,24.6*S,a0-w,a0+w);s.absarc(0,0,20.6*S,a0+w,a0-w,true);put(g,k.mesh(new T.ExtrudeGeometry(s,{depth:2.4*S,bevelEnabled:false,curveSegments:20}),dk),0,0,-6.2);for(let i=0;i<n;i++){const a=a0+(i-(n-1)/2)*(1.1/(n-1));put(g,cyl(.55,.5,gold,{seg:12}),Math.cos(a)*22.5,Math.sin(a)*22.5,-3.8)}pt('contacts',g)}
 {const s=G(M,0,0,-10.2);s.add(box(s35?29.8:44.5,s35?17.4:25.8,.3,'#0b0c0d'));put(s,box(s35?26.21:40.96,s35?13.82:21.6,.12,k.mat('#1b1730',{metalness:.5,roughness:.22})),0,0,.2);pt('sensor',s)}
 /* locking ring with its lever */
 {const g=G(M),c=key;put(g,ring(36.8,33.7,2.6,c),0,0,-2.9);const a=211*PI/180,l=G(g,0,0,-2.6);l.rotation.z=a+PI/2;const h2=5.2;/* lever points away from the axis: local -y */
  const lv=plate([[-7.4,-36.4],[-6,-38.2],[-5.2,-46],[5.2,-46],[6,-38.2],[7.4,-36.4]],h2+2.4,c,.4);put(l,lv,0,0,0);for(let i=-4;i<=4;i++)put(l,box(.45,4.2,.4,steel),i*1.1,-44.2,h2+2.4);{const st=[];for(let i=0;i<=10;i++){const q=PI/2+i*PI/5,r=i%2?1.15:2.6;st.push([r*Math.cos(q),r*Math.sin(q)])}const g=G(l,0,-39.6,h2+2.46);line(g,st,.42,0,'#a9aeae')}
  /* LOCK and UNLOCK along the ring */
  for(const [w,a1] of [['LOCK',163],['UNLOCK',190]])[...w].forEach((q,i)=>{const b=(a1-(i-(w.length-1)/2)*3.5)*PI/180;put(g,rot(txt(q,1.9,{w:600}),b-PI/2),35.3*Math.cos(b),35.3*Math.sin(b),-.22)});
  for(const [d,e] of [[154,150],[201,205]]){const q=[];for(let i=0;i<=4;i++){const b=(d+(e-d)*i/4)*PI/180;q.push([35.3*Math.cos(b),35.3*Math.sin(b)])}line(g,q,.3,-.22);const b=e*PI/180;tri(g,...q[4],.75,b+(e<180?-PI/2:PI/2),-.21)}
  pt('lock',g,{at:[Math.cos(a)*42*S,Math.sin(a)*42*S,.2]})}
 /* body cap */
 {const g=G(M,0,0,.05);const clr=k.mat('#8d9496',{transparent:true,opacity:.28,roughness:.15});clr.depthWrite=false;g.add(cyl(27,6.5,bd));put(g,ring(33.2,27,6.5,clr),0,0,0);put(g,ring(33.6,33,1.2,clr),0,0,5.4);for(let i=0;i<16;i++){const a=i/16*PI*2;put(g,cyl(2.2,6.4,clr,{seg:12}),Math.cos(a)*30.6,Math.sin(a)*30.6,0)}put(g,ring(27,25.6,.5,key),0,0,6.4);put(g,cyl(1.1,.4,red),Math.cos(.49)*29.8,Math.sin(.49)*29.8,6.4);put(g,outline('RED',36,10.5),0,1,6.7);pt('cap',g);k.extra('cap',g)}}

/* ================= side with the LCD ================= */
{const X=u=>-u;
 const vh=(p,z)=>{for(const y of [45,-45])pt('sholes',hole(p,p==R?X(12.6):12.6,y),{n:[0,0,1]})};vh(R);
 for(const y of [34.8,-34.6])scr(R,X(15.6),y);for(const y of [39,-39])scr(R,X(116),y,.05);
 const strip=(p,sg)=>{line(p,[[sg*17.6,38.6],[sg*18.4,35.5],[sg*15.4,31],[sg*15.4,8.4]],.4);line(p,[[sg*17.6,-38.6],[sg*18.4,-35.5],[sg*15.4,-31],[sg*15.4,-8.4]],.4);put(p,rot(txt('1/4-20',3.4,{w:600}),-PI/2),sg*15.4,0,.1)};strip(R,-1);
 const focal=(p,x)=>{const g=G(p);for(let i=0;i<34;i++)dot(g,x,44-i*1.25,.18);const o=ink(new T.RingGeometry(1.05*S,1.4*S,24));put(g,o,x,0,.08);line(g,[[x-2,0],[x+2,0]],.3);line(g,[[x,2],[x,-2]],.3);const hit=box(4,46,.02,bd);put(g,hit,x,22,-.02);pt('focal',g,{at:[x*S,0,0]})};focal(R,X(20.9));
 /* raised panel around the LCD */
 const pz=3.3;R.add(plate([[-24.5,-12.5],[-24.5,50],[-26,51.5],[-104,51.5],[-105.5,50],[-105.5,45.5],[-103.5,43.4],[-95.6,43.4],[-93.6,41.4],[-93.6,-12.5]],pz,blk,.6));
 const T0=G(R,0,0,pz);
 {const g=G(T0,X(65.6),20,0);g.add(frame(51.8,40.4,1,1.7,2,key));g.add(rb(49,37.4,.15,.6,'#000000',.02));const s=k.screen(48*S,36*S,960,(c,w,h,st)=>{if(!k.lcdL){k.lcdL=RedLCD(V.menu);k.lcd0=k.lcdL.start({})}let q=k.lcd0;if(st&&st.lcd)try{q=JSON.parse(st.lcd)}catch(e){}k.lcdL.draw(c,w,h,q);const f=(p,m,c1)=>{if(p)p.traverse(o=>{if(o.isMesh&&!o.userData.ink&&o.material.color){o.material.color.set('#050505');o.material.roughness=1;o.material.emissive&&o.material.emissive.set(m=='#000'?c1:m).convertSRGBToLinear()}})};const D=k.led,z=st||{};f(D.tally,z.rec&&z.tally!=0?'#e01b10':'#000','#2a0605');f(D.rec,z.rec?'#e01b10':z.fin?'#e08a10':z.med===0?'#000':'#17a02c','#2a2c2e');f(D.cf,z.med===0?'#000':z.rec?'#e01b10':z.fin?'#e08a10':'#17a02c','#2a2c2e');f(D.ph,z.ph?'#2f62e8':'#000',z.ph?'#335':'#223')});put(g,s,0,0,.18);pt('lcd',g,{zoom:5.6,az:0})}
 const kb=(id,u,y,w,h,s,o={})=>{const g=G(T0,X(u),y,0);g.add(rb(w+4.4,h+4.4,.9,1.4,bd,.3));const b=G(g,0,0,.8);b.add(rb(w,h,1,1,key,.25));if(s=='u'||s=='d')put(b,ink(new T.ShapeGeometry(k.shape((o.v?[[-2,-1.4],[0,1.7],[2,-1.4],[0,-.5]]:[[-1.6,-1.2],[0,1.5],[1.6,-1.2]]).map(([x,q])=>[x*S,q*S*(s=='u'?1:-1)]))),o.v?INK:'#7e8485'),0,0,1.06);else put(b,txt(s,2.5,{w:700}),0,0,1.06);pt(id,b,{press:.045,zoom:5});return g};
 [83.4,71.6,59.8,47.7].forEach((u,i)=>{kb('kt'+(i+1),u,46,5.4,5.4,'d');kb('kb'+(i+1),u,-6,5.4,5.4,'u')});
 kb('kmenu',32.2,37.8,8.4,5.6,'MENU');kb('kup',32.2,26,8.4,5.6,'u',{v:1});kb('kdown',32.2,14,8.4,5.6,'d',{v:1});kb('ksel',32.2,2,8.4,5.6,'SEL');pt('klock',put(T0,txt('LOCK',1.7,{w:600}),X(32.2),20,.12),{zoom:4});
 /* bar with the name along the top edge */
 cam.add(solid([[[-57.3,46,-26.5],[-57.3,50.2,-26.5],[-55.6,52.6,-26.5],[-45,54.7,-26.5],[-45,50,-26.5]],[[-57.3,46,-106],[-57.3,50.2,-106],[-55.6,52.6,-106],[-45,54.7,-106],[-45,50,-106]]].map(q=>q),blk,.95));
 {const g=F(cam,-50.3,53.72,-66,[0,0,1],[10.6,2.1,0]);const t=txt('RED DIGITAL CINEMA',4.4,{w:900});t.scale.x*=57/(t.geometry.parameters.width*t.scale.x/S);put(g,t,0,0,.12)}
 /* power switch */
 {const g=G(R,X(107.7),33,0);g.add(rb(11,15.6,1.6,5.5,bd,.4));put(g,rb(7,11.6,.2,3.5,dk,.05),0,0,1.5);const n=G(g,0,1.6,1.6);n.add(cyl(3.1,1.6,key));const pw=ink(new T.RingGeometry(1.1*S,1.45*S,20,1,PI*.62,PI*1.76));put(n,pw,0,0,1.68);line(n,[[0,.4],[0,1.7]],.35,1.68);pt('power',g);put(R,txt('PWR',2.3,{w:700}),X(116.4),33,.1);rect(R,X(116.4),33,6,3.2);const l=G(R);put(l,txt('ON',2.3,{w:700}),X(96.6),34.8,.1);put(l,txt('OFF',2.3,{w:700}),X(96.4),31.3,.1);line(l,[[X(100.2),33.8],[X(100.2),35.8]],.35);tri(l,X(100.2),36,.7,PI/2);line(l,[[X(100.2),32.3],[X(100.2),30.4]],.35);tri(l,X(100.2),30.2,.7,-PI/2);rect(l,X(97.7),33,7.6,6.4);const d=pt('pled',put(R,cyl(1.7,.4,'#0b5a18'),X(99.5),38.2,.02));k.led.power=d;glow(d)}
 /* hollow for the thumb */
 put(R,rb(22,22,.25,4,bd,.08),X(106),13,0);
 /* loudspeaker */
 {const g=G(R,X(107.3),-6.4,0);g.add(rb(12.6,16.5,1.3,2.5,bd,.4));for(let i=-2;i<=2;i++)put(g,rb(1.1,12.6,.12,.5,dk,.02),i*2,0,1.26);pt('speaker',g);const s=G(R,X(97.3),-3.7,.1);rect(s,0,0,6.6,6.4,.02);const sp=ink(new T.ShapeGeometry(k.shape([[2.2,.7],[1.1,.7],[-.2,1.9],[-.2,-1.9],[1.1,-.7],[2.2,-.7]].map(([x,y])=>[x*S,y*S]))));put(s,sp,.2,0,.03);for(const r of [1.4,2.2,3])put(s,ink(new T.RingGeometry(r*S,(r+.3)*S,12,1,PI-.7,1.4)),.6,0,.03)}
 /* REC */
 {const g=G(R,X(107.8),-27.7,0);g.add(ring(10.6,6.6,2.4,bd));g.add(cyl(6.6,.3,dk));pt('rec',put(g,cyl(5.4,2.6,red,{top:5.1}),0,0,.3),{press:.05});const l=pt('recled',put(R,cyl(1.6,.5,'#555'),X(107.8),-16.4,.05));k.led.rec=l;put(R,txt('REC',3.1,{w:600}),X(107.8),-40.2,.1);}
 /* labels at the rear edge */
 for(const [s,y] of [['SDI-1',25],['SDI-2',6]]){put(R,txt(s,3,{w:600}),X(127.6),y,3.1);rect(R,X(127.8),y,9,4.6,3.1)}
 put(R,txt('DC-IN',2.7,{w:600}),X(129.2),-27.7,3.1);{const g=G(R,X(129.4),-10.5,3.1);put(g,ink(new T.RingGeometry(1.9*S,2.3*S,20,1,0,PI)),0,0,0);for(const s of [-1,1])put(g,ink(new T.PlaneGeometry(1.1*S,2.2*S)),s*2,-.9,0)}}
/* air intakes: dark field with ribs, wrapped around the lower edge */
const intake=(sg,u0,u1,y0,yb,n,id)=>{const g=G(cam);/* outline from the side, round the lower edge, to the underside. d = height above the body */
 const path=d=>{const o=[[54+d,y0]];for(let i=0;i<=8;i++){const a=-i/8*PI/2;o.push([45+(9+d)*Math.cos(a),-45+(9+d)*Math.sin(a)])}o.push([yb,-54-d]);return o},bar=(d0,d1,w,m,u)=>{const q=[...path(d1),...path(d0).reverse()].map(([x,y])=>[x*sg,y]);put(g,plate(q,w,m,.12),0,0,-u-w/2)};
 bar(-.6,.12,u1-u0,dk,(u0+u1)/2);for(let i=0;i<=n;i++)bar(-.5,2,1.25,blk,u0+i*(u1-u0)/n);
 const f=sg>0?L:R;for(const y of [-14,-24.5,-35,-44.5].filter(q=>q<y0-3)){const o=box(u1-u0,1,1.1,bd);put(g,o,sg*54.5,y,-(u0+u1)/2);o.rotation.y=PI/2}
 const t=box(u1-u0+3,2,2.4,blk);put(g,t,sg*54.8,y0+.6,-(u0+u1)/2);t.rotation.y=PI/2;const e=box(u1-u0+3,2,1.6,blk);put(g,e,sg*(yb-.6),-54.4,-(u0+u1)/2);e.rotation.set(PI/2,0,PI/2);
 pt(id,g,{n:[sg,0,0],at:[sg*57*S,(y0-20)*S,-(u0+u1)/2*S]});return g};
intake(-1,30.5,92,-11.6,36.5,15,'intaker');intake(1,31.6,76.7,-3.4,37,11,'intakel');
{const wt=(p,x,y,h)=>{const g=G(p,x,y,.1);g.add(rot(txt('INTAKE: DO NOT OBSTRUCT',1.75,{w:600}),PI/2));const l=h/2;tri(g,0,l,.8,-PI/2);tri(g,0,-l,.8,PI/2);return g};wt(R,-94.8,-32,29);wt(R,-27.8,-32,29);wt(L,29.2,-23,33)}

/* ================= side with the media door ================= */
{for(const y of [45,-45])pt('sholes',hole(L,12.6,y),{n:[0,0,1]});for(const y of [34.8,-34.6])scr(L,15.6,y);
 line(L,[[17.6,38.6],[18.4,35.5],[15.4,31],[15.4,8.4]],.4);line(L,[[17.6,-38.6],[18.4,-35.5],[15.4,-31],[15.4,-8.4]],.4);put(L,rot(txt('1/4-20',3.4,{w:600}),PI/2),15.4,0,.1);
 {const g=G(L),x=20.9;for(let i=0;i<34;i++)dot(g,x,44-i*1.25,.18);put(g,ink(new T.RingGeometry(1.05*S,1.4*S,24)),x,0,.08);line(g,[[x-2,0],[x+2,0]],.3);line(g,[[x,2],[x,-2]],.3);put(g,box(4,46,.02,bd),x,22,-.02);pt('focal',g,{at:[x*S,0,0]})}
 /* raised panel */
 const pz=2;L.add(plate([[26.5,-3],[26.5,50.5],[28,52],[104,52],[105.5,50.5],[105.5,6],[108.5,2],[108.5,-51],[78,-52],[78,-1],[76,-2.2],[28,-2.2]],pz,blk,.5));
 cam.add(solid([[[45,50,-26.5],[45,54.7,-26.5],[55,52.8,-26.5],[56.2,50.4,-26.5],[56.2,46,-26.5]],[[45,50,-106],[45,54.7,-106],[55,52.8,-106],[56.2,50.4,-106],[56.2,46,-106]]],blk,.95));
 put(L,outline('RED',65,17.5,7),66.5,38.6,pz+.08);
 scr(L,109.4,41.2,.05);scr(L,109,-43.8,.05);
 const cf=pt('cfled',put(L,cyl(1.9,.6,'#555'),100.2,3.4,pz-.1));k.led.cf=cf;put(L,ring(3,1.9,.4,bd),100.2,3.4,pz);
 /* latch */
 {const g=G(L,81.4,7.7,pz);g.add(rb(11.4,14.2,.3,1.6,bd,.1));put(g,txt('ACCESS',2,{w:700}),0,5.2,.34);put(g,txt('MEDIA',2,{w:700}),0,-5,.34);const b=G(g,0,1.1,.25);b.add(rb(9.2,3.4,1.1,.6,red,.25));pt('latch',b,{press:.03});for(const x of [-2.6,0,2.6])tri(g,x,-2.2,.95,-PI/2,.36,'#d41512')}
 /* door */
 {const w=25.4,h=47.6,x=92.3,y=-26.3,g=G(L,x,y,pz);g.add(frame(w,h,.4,1,2,bd));const d=G(g,0,0,0);d.add(rb(w-2.2,h-2.2,1.1,1.8,blk,.35));for(const s of [1,-1])put(d,rb(6,5.4,.7,.8,bd,.2),6.6,s*18.6,1);line(d,[[9,-15],[9,15]],.35,1.15,'#5c6162');put(d,rot(txt('WARNING',4,{w:700}),PI/2),-7.2,0,1.16);for(const s of [1,-1]){const o=ink(new T.RingGeometry(1.4*S,2*S,3,1));o.rotation.z=PI;put(d,o,-7.2,s*17,1.16)}put(d,rot(txt('UNMOUNT MEDIA BEFORE REMOVAL',1.8,{w:600}),PI/2),-2.4,0,1.16);pt('door',d);k.extra('open',d,true);
  const o=G(g,0,0,.02);o.add(rb(w-2.2,h-2.2,.2,1.8,dk,.05));put(o,rb(5.6,34,.5,1,bd,.15),1.5,0,.15);put(o,rb(3.8,30,.2,.5,'#000000',.02),1.5,0,.6);put(o,rb(2.2,30.5,.3,1,bd,.1),8,0,.15);pt('slot',o,{zoom:6});k.extra('open',o);const c=put(o,rb(3.3,28,1.4,.4,'#d9dcdc',.15),1.5,0,.1);pt('card',c,{zoom:6});put(o,rb(2.6,7,.9,.6,red,.2),-5.6,2,.15)}
 /* EJECT */
 {const g=G(L,121,27,-.6);g.add(rb(11.4,26,1.4,2.2,bd,.4));const b=G(g,0,2.6,1);b.add(rb(8.4,18.4,2,1.8,red,.5));put(b,rot(txt('EJECT',3.4,{w:700}),PI/2),0,0,2.06);rect(b,0,0,5.4,14.4,2.06);put(g,txt('PUSH',2.2,{w:600}),0,-10,1.46);pt('eject',b,{press:.05})}
 {const g=F(cam,49.6,-28,-121.7,[-.62,0,-.78],[0,1,0]);const t=txt(s35?'8K-S35':'8K-VV',6.4,{w:900});t.scale.x*=(s35?44:36)/(t.geometry.parameters.width*t.scale.x/S);put(g,rot(t,PI/2),0,0,.15)}}

/* ================= rear ================= */
{const X=x=>-x;E.add(plate([[-42,-53],[-42,51],[-40,52.5],[24,52.5],[24,-53]],1,blk,.4));
 /* battery plate */
 const V=G(E,X(14.8),0,1);{const g=G(V);const w=20.4;g.add(plate([[-w,48],[w,48],[w,20],[w-.5,14],[14.6,11.5],[14.6,5.4],[13,4.2],[-13,4.2],[-14.6,5.4],[-14.6,11.5],[-w+.5,14],[-w,20]],2.2,bd,.5));put(g,frame(2*w,40,.3,.5,1,key),0,28,2.2);
  /* wedge guides */
  for(const s of [-1,1])put(g,plate([[s*20,47],[s*12.6,47],[s*4.6,9.6],[s*9,9.6],[s*9.4,20],[s*20,24]],6.4,bd,.5),0,0,1.8);put(g,rb(9,2.4,3,.4,bd),0,10.6,2);put(g,rb(2,5,2.4,.8,key),7.6,30,4.6);scr(g,0,43.8,2.2,2.6);for(const s of [-1,1])scr(g,s*15.8,16.2,2.2,2.6);pt('vlock',g)}
 {const g=G(V);g.add(plate([[-21.4,-48.6],[-21.4,-31],[-20.6,-29],[-20.4,-25],[-17,-23.4],[-13.6,-25],[-12.6,-30],[12.6,-30],[13.6,-25],[17,-23.4],[20.4,-25],[20.6,-29],[21.4,-31],[21.4,-48.6]],2,bd,.4));put(g,rb(42.6,16.4,8.2,.8,blk,.5),0,-40.6,1);put(g,box(37.5,5.2,.1,dk),0,-35.6,9.22);put(g,txt('+',3.4,{w:600}),-16,-35.6,9.3);put(g,txt('−',3.4,{w:600}),16,-35.6,9.3);for(let i=-2;i<=2;i++)put(g,box(1,6,.12,gold),i*5,-42,9.2);for(const s of [-1,1]){scr(g,s*17,-27.4,2,2.4);const q=G(g,s*23.6,-41.2,0);q.add(cyl(3.4,1.6,bd));scr(q,0,0,1.6,2.2)}pt('bcont',g)}
 put(V,outline('RED',40.5,10.4,8),0,-9.8,.08);for(const [x,y] of [[-17.8,-.6],[17.8,-.6],[-17.8,-19.2],[17.8,-19.2]]){const o=ink(new T.ShapeGeometry(k.shape([[-2,1.8],[0,.6],[2,1.8],[0,-2]].map(([a,b])=>[a*S,b*S]))));put(V,o,x,y,.1)}
 for(const y of [30.5,23.4]){const o=ink(new T.ShapeGeometry(k.shape([[-1.6,1.6],[1.6,0],[-1.6,-1.6],[-.6,0]].map(([a,b])=>[a*S,b*S]))));put(F(cam,46.3,y,-125.4,[-.74,0,-.67],[0,1,0]),o,0,0,.3)}
 /* connector housing. Outline and centres from the drawing on p. 270 */
 cam.add(solid([rr(-53.8,-25.5,-52.4,53,7,119),rr(-56.4,-25,-52.4,53,7,125),rr(-56.5,-25,-52,52.6,7,131)],blk));
 const H=G(E,0,0,8.5-1.4),px=(q)=>q.map(([a,b])=>[(a-322)/5.353,(728-b)/5.353-54]);H.add(plate(px([[458,215],[466,182],[486,168],[512,166],[540,176],[566,164],[592,166],[606,180],[612,215],[630,262],[636,300],[634,420],[614,466],[612,545],[594,625],[566,648],[556,690],[536,712],[506,718],[476,712],[458,688]]),1.9,bd,.5));
 const C=G(E,0,0,8.5);const at=(a,h)=>[a,h-54];
 const lab=(s,x,h,w,ht,hs)=>{const g=G(C,x,h-54,.52);rect(g,0,0,w,ht,.02,INK,.25);const t=txt(s,1.9,{w:600});put(g,t,0,hs<0?ht/2-1.6:-ht/2+1.6,.03);for(let i=0;i<4;i++){const y0=hs<0?-ht/2+.4:-ht/2+3.4,a=ht-4.2,x0=-w/2+.6+i*(w-1.4)/3.6;line(g,[[x0,y0],[Math.min(w/2-.3,x0+a*.7),y0+a]],.5,.03)}};
 lab('SDI-1',34.3,79,9.4,10.6,1);lab('SDI-2',34.3,60.5,9.4,10.6,-1);lab('AUDIO',34,48.6,9.2,7.6,-1);lab('11-17V',34.2,30.5,9.2,8,-1);lab('EXT',33,17.8,6.6,8,-1);
 /* antenna */
 {const g=G(C,...at(33.2,97.5));g.add(cyl(3.6,1.2,gold,{seg:6}));put(g,cyl(3,3,gold),0,0,1.2);put(g,cyl(1.2,4,gold),0,0,2);pt('antport',g);const a=G(C,...at(33.2,97.5));put(a,cyl(4,6,gold,{seg:6}),0,0,2.4);put(a,cyl(3.7,11,bd),0,0,8.2);put(a,cyl(3.7,1.7,bd,{top:2.4}),0,0,19.2);pt('antenna',a);k.extra('ant',a);const w=G(C,33.2,97.5-54-7.6,.55);rect(w,0,0,6.6,5.6,.02,INK,.25);for(const r of [1,1.9,2.8])put(w,ink(new T.RingGeometry(r*S,(r+.4)*S,16,1,PI/4,PI/2)),0,-1.6,.03);dot(w,0,-1.5,.4,.03)}
 /* USB-C, upright */
 {const g=G(C,...at(47,96),.45);g.add(rb(5.2,11,.3,2.4,key,.1));const u=G(g,0,0,.25);u.add(k.usbc());u.rotation.z=PI/2;u.scale.setScalar(8.9*S/.36);pt('usbc',g)}
 for(const [id,h] of [['sdi1',79],['sdi2',60]]){const g=G(C,...at(47,h));g.add(ring(7.6,5.2,1,bd));g.add(cyl(5.4,1.4,nik));put(g,ring(4.85,3.6,13.4,nik),0,0,0);put(g,cyl(3.6,9.4,'#d8d2c0'),0,0,0);put(g,ring(2.2,1.7,3,nik),0,0,9.4);put(g,cyl(.6,3.2,gold),0,0,9.4);for(const s of [-1,1]){const l=cyl(1,1.6,nik);l.rotation.x=s*-PI/2;put(g,l,0,s*4.6,10)}put(g,ring(5.4,4.8,1.2,nik),0,0,4);pt(id,g)}
 const odu=(id,a,h,r,n,o=1.6)=>{const g=G(C,...at(a,h));g.add(ring(r,r*.72,o,nik));g.add(cyl(r*.72,.3,dk));put(g,cyl(r*.5,o*.7,'#6a5a33'),0,0,0);for(let i=0;i<n;i++){const c=n>6&&i==n-1,q=i/(c?1:n>6?n-1:n)*PI*2+.4;put(g,cyl(r*.07,.4,gold,{seg:10}),c?0:Math.cos(q)*r*.33,c?0:Math.sin(q)*r*.33,o*.7)}put(g,box(r*.14,r*.2,o,nik),0,r*.66,0);pt(id,g);return g};
 odu('audio',34,43,5.8,5);odu('dcin',43.25,26,8.2,6,2);odu('ext',34,11,6.6,9);
 {const g=G(C,...at(48.4,43));g.add(cyl(2.7,.55,key));put(g,cyl(1.75,.1,dk),0,0,.52);pt('phones',g);const w=G(C,48.4,43-54+5.4,.55);rect(w,0,0,4.8,5,.02,INK,.25);put(w,ink(new T.RingGeometry(1.2*S,1.55*S,16,1,0,PI)),0,-.2,.03);for(const s of [-1,1])put(w,ink(new T.PlaneGeometry(.7*S,1.4*S)),s*1.3,-.8,.03)}
 k.led.ph=pt('phled',put(C,cyl(1.3,.55,'#223'),(555-322)/5.353,(728-468)/5.353-54,.1));const dl=pt('dcled',put(C,cyl(1.3,.55,'#0b5a18'),(556-322)/5.353,(728-524)/5.353-54,.1));glow(dl)}

/* ================= top ================= */
{const X=u=>-u;/* y = X, so the LCD side is at the bottom, as in the photo on p. 18 */
 for(const s of [-1,1]){pt('tholef',hole(U,X(7.5),s*35),{n:[0,0,1]});pt('tholef',hole(U,X(13),s*25),{n:[0,0,1]});put(U,rot(txt('1/4-20',2.7,{w:600}),-PI/2),X(6.4),s*22.6+(s<0?1:0),.1);line(U,[[X(7.5),s*30.4],[X(7.5),s*28]],.3)}
 {const g=G(U,X(13),0,0);g.add(plate([[-4.1,-9],[0,-11.8],[4.1,-9],[4.1,9],[0,11.8],[-4.1,9]],.35,k.mat('#8b6f35',{metalness:.6,roughness:.4}),.1));g.add(plate([[-3.6,-8.7],[0,-11.2],[3.6,-8.7],[3.6,8.7],[0,11.2],[-3.6,8.7]],.45,dk,.05));for(let i=0;i<14;i++)for(const x of [-2.8,0,2.8])put(g,cyl(.42,.2,gold,{seg:10}),x,-8.45+i*1.3,.42);for(const s of [-1,1])put(g,cyl(.9,.2,gold,{seg:14}),0,s*10.2,.4);pt('topport',g)}
 put(U,cyl(1.25,.15,dk),X(13),-16,.02);put(U,cyl(1.5,.15,dk),X(13),16,.02);{const t=txt('RED',5,{w:900});t.scale.x*=21/(t.geometry.parameters.width*t.scale.x/S);put(U,rot(t,-PI/2),X(5.6),0,.1)}
 U.add(put(U,rb(94.6,81,.5,1.5,blk,.2),X(65.7),.4,0));const P=G(U,0,0,.5);
 for(const [u,y] of [[22.3,37],[22.3,-37],[109.3,28],[109.3,-28]])scr(P,X(u),y);
 for(let i=0;i<6;i++)pt('tholes',hole(P,X(35+10*i),-36.5),{n:[0,0,1]});for(const u of [35,85])pt('tholes',hole(P,X(u),36.5),{n:[0,0,1]});
 for(let u=86+4.5;u<100;u+=1)for(const y of [36.5,-36.5])dot(P,X(u),y,.2);for(let u=40;u<80.5;u+=1)dot(P,X(u),36.5,.2);for(let i=0;i<5;i++)for(const d of [4.6,5.4])dot(P,X(35+10*i+d-0),-36.5,.2);
 put(P,rot(txt('1/4-20',2.7,{w:600}),PI),X(105),36.5,.1);put(P,txt('1/4-20',2.7,{w:600}),X(105),-36.5,.1);line(P,[[X(35),40],[X(35),41],[X(85),41],[X(85),40]],.25);line(P,[[X(75),-40.2],[X(75),-41.2],[X(85),-41.2],[X(85),-40.2]],.25);
 /* fan grille */
 {const g=G(P,X(64),0,0),w=31,h=30.4,c=15,oct=(a,b,q)=>[[-a+q,b],[a-q,b],[a,b-q],[a,-b+q],[a-q,-b],[-a+q,-b],[-a,-b+q],[-a,b-q]];g.add(plate(oct(w+1.2,h+1.2,c),.3,bd,.1));g.add(plate(oct(w,h,c),.36,dk,.02));for(let y=-28.5;y<=28.6;y+=1.9){const l=Math.min(w,w-(Math.abs(y)-(h-c)))-.6;put(g,box(2*l,.75,.9,blk),0,y,.3)}for(const x of [-4.6,4.6,-22,22])put(g,box(1,Math.abs(x)>10?42:58,.7,blk),x,0,.3);pt('exhaust',g);for(const [x,y] of [[25,24.5],[-25,24.5],[25,-24.5],[-25,-24.5]])scr(P,X(64)+x*1.02,y,0,1.7);
  for(const s of [-1,1]){const q=G(P,X(64)+s*35.4,0,.1);q.add(rot(txt('EXHAUST:   DO NOT OBSTRUCT',2.2,{w:600}),s>0?-PI/2:-PI/2));tri(q,0,29,.9,PI/2);tri(q,0,-29,.9,PI/2)}}}

/* ================= bottom ================= */
{B.add(put(B,rb(105,66,.5,1.5,blk,.2),64.5,0,0));const P=G(B,0,0,.5);for(const [x,y] of [[16,29],[16,-6],[16,-29],[112.5,29],[112.5,-29]])scr(P,x,y,.02,2.6);
 pt('b14',hole(P,35,0),{n:[0,0,1]});for(const u of [47.5,72.5])pt('b38',hole(P,u,0,4.6),{n:[0,0,1]});
 const hatch=(x0,x1)=>{const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*25/(x1-x0));const g=c.getContext('2d');g.strokeStyle='#dfe3e2';const p=512/(x1-x0);g.lineWidth=1.05*p;for(let x=-c.height;x<512+c.height;x+=2.15*p){g.beginPath();g.moveTo(x,0);g.lineTo(x+c.height,c.height);g.stroke()}g.globalCompositeOperation='destination-out';const cut=(u,r)=>{g.beginPath();g.arc((u-x0)*p,c.height/2,r*p,0,7);g.fill()};cut(35,5.4);cut(47.5,7);cut(72.5,7);for(const [a,b] of [[18.5,30],[53,67]])g.fillRect((a-x0)*p,c.height/2-2.6*p,(b-a)*p,5.2*p);g.fillRect((33.8-x0)*p,c.height/2,2.4*p,c.height);g.fillRect((46.2-x0)*p,0,2.6*p,c.height);g.fillRect((71.2-x0)*p,0,2.6*p,c.height/2);const t=new T.CanvasTexture(c);t.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry((x1-x0)*S,25*S),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));o.userData.ink=1;put(P,o,(x0+x1)/2,0,.07)};hatch(12.2,85);
 put(P,txt('1/4-20',3,{w:600}),24.4,0,.1);put(P,txt('3/8-16',3,{w:600}),60,0,.1);line(P,[[47.5,8],[47.5,19],[72.5,19],[72.5,8]],.4,.1);line(P,[[35,-7],[35,-19],[47.5,-19],[47.5,-8]],.4,.1);put(P,rot(txt('25mm',2.2,{w:600}),PI/2),58.8,19,.12);put(P,rot(txt('12.5mm',2.2,{w:600}),PI/2),41,-19,.12);
 {const g=G(P,103.5,0,.02);g.add(rb(21,40,.12,.6,'#050606',.02));}
 /* the part of the intakes under the camera has its own name */
 for(const [u,x,w,l] of [[61.2,-41,8,62],[54,41,8,45]])pt('intakeb',put(B,box(l,w,.05,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})),u,x,2.2),{n:[0,0,1]});
 const q=(p,a,l)=>{const t=txt('RED',4.4,{w:900});t.scale.x*=l/(t.geometry.parameters.width*t.scale.x/S);put(p,rot(t,a),0,0,.12)};
 const b=F(cam,47.5,-53.6,-92.5,[0,0,-1],[1,.18,0]);b.add(put(b,rb(31,13,5,1,blk,.3),0,0,-3.6));{const c=G(b,0,0,1.4);q(c,0,20)}
 q(F(cam,-51.36,-51.36,-108,[0,0,1],[-1,1,0]),0,18)}
};
