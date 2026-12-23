/* First V-Series desktop panels (V12LDD, V12PDD, V12RDD), 3D model. Sizes in mm, 1 unit = 20 mm.
   260 x 150 x 175 mm (user guide page 188). Side: Figure 4-2 (page 29), a square side view, 3.58 pixels per mm. Underside: Figures 4-4 and 4-5 (pages 30, 31).
   Front: measured in Clear-Com's front photos. Rear: line drawing of the V12RDD and the rear photo. World: x from the middle, y and z in mm from the table and from the rear, moved by 75 and 87.5. */
function buildVSD(k,model){
 const T=k.T,U=.05,m=v=>v*U,KY={v12ldd:'L',v12pdd:'P'}[model]||'R',TY='R',COLS=3,REP=9,ZF=12,ZK=10.4,YL='#f4e63a';
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.75:.42),envMapIntensity:o.metalness>.5?.85:.14,roughness:.7,metalness:.05,side:T.DoubleSide,shadowSide:T.BackSide,...o});
 const alu=(o={})=>mat('#9da1a8',{metalness:.35,roughness:.62,envMapIntensity:.3,...o}),nick=()=>mat('#cfccc4',{metalness:.85,roughness:.3}),blk=(o={})=>mat('#0f1113',{roughness:.6,envMapIntensity:.07,...o}),dark=()=>new T.MeshBasicMaterial({color:lin('#050607'),side:T.DoubleSide}),BLUE='#2d3761',BODY='#333e5c',INK='#eef2f4';
 /* F: the sloped front, 45 degrees. x, y in mm from its middle, ZF = surface. TP: the top. LP: the upright strip at the front. R: the rear */
 const wy=y=>m(y-75),wz=z=>m(z-87.5),q2=Math.SQRT1_2,F=k.group(null,0,wy(100-12.3*q2),wz(125-12.3*q2)),TP=k.group(null,0,wy(144.4),0),LP=k.group(null,0,0,wz(168)),R=k.group(null,m(92.1),wy(49.6),wz(.4));F.rotation.x=-Math.PI/4;TP.rotation.x=-Math.PI/2;R.rotation.y=Math.PI;
 const at=(g,o,x,yy,z=0)=>k.put(g,o,m(x),m(yy),m(z)),pts=a=>{const s=a.map(p=>p.map(m)),r=s.reduce((q,p,i)=>{const n=s[(i+1)%s.length];return q+p[0]*n[1]-n[0]*p[1]},0);return r<0?s.reverse():s};
 const poly=a=>k.shape(pts(a)),rnd=(a,r)=>{const P=pts(a),s=new T.Shape,n=P.length;r=m(r);P.forEach((p,i)=>{const q=P[(i+n-1)%n],e=P[(i+1)%n],d=(u,v)=>Math.hypot(v[0]-u[0],v[1]-u[1]),f=v=>{const l=Math.min(r,d(p,v)*.45)/d(p,v);return [p[0]+(v[0]-p[0])*l,p[1]+(v[1]-p[1])*l]},A=f(q),B=f(e);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(p[0],p[1],...B)});s.closePath();return s};
 const hole=(s,x,yy,r)=>{const c=new T.Path;c.absarc(m(x),m(yy),m(r),0,Math.PI*2);s.holes.push(c)},rect=(s,x,yy,w,h)=>{const c=new T.Path;[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](m(x+a),m(yy+b)));c.closePath();s.holes.push(c)};
 const lathe=(p,mt,seg=36)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)};
 const txt=(g,t,x,yy,h,z,o={})=>at(g,k.text(t,{h:m(h),w:700,color:INK,...o}),x,yy,z);
 const box=(g,w,h,d,mt,x,yy,z)=>at(g,k.box(m(w),m(h),m(d),mt),x,yy,z);
 const flat=(sh,mt)=>{const o=k.mesh(new T.ShapeGeometry(sh,20),mt);o.castShadow=false;return o};
 const Z=[0,0,1],P=(id,o,z=5,x={})=>k.part(id,o,{n:Z,zoom:z,...x});
 /* a light that follows the working copy */
 const glow=(o,f,base)=>{k.screens.push(s=>{const q=o.material,c=f(s);q.color.copy(lin(c||base)).multiplyScalar(c?.22:.42);q.emissive.copy(lin(c||'#000000'));q.emissiveIntensity=c?.72:0});return o};


 /* extrude an outline of the side view (z, y) from x0 to x1 */
 const side=(p,x0,x1,mt,b=0)=>{const g=k.group(null,m(x1),0,0),e=k.ext(k.shape(pts(p.map(([z,y])=>[z-87.5,y-75]))),m(x1-x0),mt,m(b));g.rotation.y=-Math.PI/2;g.add(e);return g};
 /* outline of the front cover, o = a little larger. The bends are rounded */
 const arc=(cz,cy,r,a,b,n=8)=>[...Array(n+1)].map((_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return [cz+r*Math.cos(t),cy+r*Math.sin(t)]}),RB=10.9;
 const top=o=>arc(70.5,150-RB,RB+o,90,45),low=o=>arc(174.8-RB,45.7,RB+o,45,0);
 const cover=(o=0)=>[[57.4,140.8],[57.4,146],[60.5,150+o],...top(o),...low(o),[174.8+o,35.5],[171.8,31.3-o],[167,31.3],[165,48.6],[74,140.2]];
 {const B=()=>mat(BODY),C=()=>mat(BLUE);
  /* case: side plates, sloped back, top, underside, front */
  for(const e of [-1,1])side([[0,4.7],[0,109.5],[35,144.4],[71.6,144.4],[168,48],[168,4.7]],e<0?-125.5:124,e<0?-124:125.5,B(),.3);
  side([[10,6],[10,108],[43,140],[60,140],[160,40],[160,6]],-123.8,123.8,mat('#20283c'));
  side([[0,109.5],[35,144.4],[43,144.4],[43,142.8],[35.7,142.8],[1.6,108.7]],-124,124,B());
  for(const e of [-1,1])side([[43,144.4],[60,144.4],[60,142.8],[43,142.8]],e<0?-124:14,e<0?-14:124,B());
  side([[0,4.7],[168,4.7],[168,6.2],[0,6.2]],-124,124,B());
  for(const e of [-1,1])side([[166,6],[168,6],[168,50],[166,50]],e<0?-124:14,e<0?-14:124,B());side([[166,6],[168,6],[168,20],[166,20]],-14,14,B());
  /* front cover: two ends, rounded bends, top with the lip for the microphone, upright strip with the lip for the headset */
  side(cover(),-130,-119,C(),1.2);side(cover(),119,130,C(),1.2);
  for(const f of [top,low]){const a=f(0),b=f(-4);side([...a,...b.reverse()],-122,122,C())}
  const t=rnd([[-122,-66],[122,-66],[122,-60.5],[26,-60.5],[21,-43],[-21,-43],[-26,-60.5],[-122,-60.5]].map(([x,z])=>[x,z+87.5]),4.5);hole(t,0,87.5-54,9.4);TP.add(k.ext(t,m(5.6),C(),m(.8)));
  for(const e of [-1,1])box(TP,111.5,7.5,5.6,C(),e*66.2,87.5-66.75,2.8);box(TP,24,5.6,5.6,C(),0,87.5-67.7,2.8);
  const l=rnd([[-122,45.2],[122,45.2],[122,31.3],[28,31.3],[21,11.5],[-21,11.5],[-28,31.3],[-122,31.3]].map(([x,y])=>[x,y-75]),4.5);hole(l,0,33.8-75,9.6);LP.add(k.ext(l,m(6.8),C(),m(.8)));
  for(const e of [-1,1])box(LP,110,4,6.8,C(),e*67,43.8-75,3.4);box(LP,26,1.4,6.8,C(),0,45.1-75,3.4);
  /* two joints that run over the whole cover */
  for(const x of [36.8,118.5])side([...cover(.05).slice(2,-4),[170,40],[160,48],[72,136],[60.5,146]],x-.25,x+.25,mat('#141a2c'));
  /* four countersunk screws on each side (Figure 4-2) */
  for(const e of [-1,1])for(const [z,y] of [[74,133.2],[102.2,104.7],[130.5,76],[157.8,47.8]]){const g=k.group(null,m(e*125.55),wy(y),wz(z));g.rotation.y=e*Math.PI/2;g.add(lathe([[2.9,0],[2.7,.12],[0,.12]],blk({roughness:.4}),24));for(const a of [.78,2.36]){const c=k.box(m(2.7),m(.5),m(.03),nick());c.position.z=m(.14);c.rotation.z=a;g.add(c)}}
  /* underside: feet, two bosses, two slots and two screw holes for the wall brackets */
  const D=k.group(null,0,wy(4.7),0);D.rotation.x=Math.PI/2;const feet=[];
  for(const e of [-1,1]){for(const z of [19,148]){const g=k.group(D,m(e*109),m(z-87.5),0);g.add(lathe([[11.3,0],[11.3,3],[10.2,4.7],[4.6,4.7],[4.2,2],[0,2]],blk({roughness:.9}),40));g.add(lathe([[2.8,2],[2.6,3],[0,3.2]],nick(),20))}
   const b=k.group(D,m(e*80),m(90-87.5),0);b.add(lathe([[8.6,0],[7.4,1.3],[4,1.9],[2,1.9]],B(),36));b.add(k.cyl(m(2),m(1.6),dark()))}
  const w=k.group(D,0,0,0);for(const e of [-1,1]){const x=e*81,y=140-87.5;box(w,25,14,.1,dark(),x,y,.05);const f=k.ext(rnd([[-10.5,-8],[10.5,-8],[10.5,4],[-10.5,4]],.8),m(1.6),B(),m(.2));at(w,f,x,y,.1);const c=k.cyl(m(1.7),m(.2),dark());at(w,c,e*19.6,19-87.5,0);w.add(k.put(w,k.ring(m(2.3),m(1.7),m(.12),B()),m(e*19.6),m(19-87.5),0))}P('wallmount',w,19)}

 /* ---- key field ---- */
 const FX0=-120.4,FX1=27.8,FY0=-46.7,FY1=48.3,KX=c=>-116.9+c*49.2,KT=[41.9,22,-2.9,-23.1];
 {const s=poly([[FX0-1,FY0-1],[FX1+1,FY0-1],[FX1+1,FY1+1],[FX0-1,FY1+1]]);if(KY=='L'){for(let i=0;i<12;i++)rect(s,KX(i%3)+5.5,KT[i/3|0]-9.3,13.2,13.4);box(F,FX1-FX0,FY1-FY0,.5,dark(),(FX0+FX1)/2,(FY0+FY1)/2,.6)}F.add(k.ext(s,m(ZK),mat('#0b0c0f',{roughness:.95,metalness:0,envMapIntensity:.05}),m(.2)));
  /* raised rim around the keys */
  const r=rnd([[FX0-2.4,FY0-2.4],[FX1+2.4,FY0-2.4],[FX1+2.4,FY1+2.4],[FX0-2.4,FY1+2.4]],5);r.holes.push(new T.Path(rnd([[FX0,FY0],[FX1,FY0],[FX1,FY1],[FX0,FY1]],3.2).getPoints(8)));at(F,k.ext(r,m(1.1),mat(BLUE),m(.45)),0,0,ZF-.2)}
 /* ribs, three rows */
 for(const [a,b] of [[-129.2,-123.2],[30.6,37.2],[119.2,128.8]])for(let i=0;i<30;i++){const q=k.cyl(m(.52),m(b-a),mat(BLUE),{seg:10});q.rotation.y=Math.PI/2;q.position.set(m(a),m(25.6-i*1.65),m(ZF+.3));F.add(q)}

 /* ---- microphone socket on the top ---- */
 {const g=k.group(TP,0,m(87.5-54),m(5.6));g.add(lathe([[9.4,-10],[9.4,.8],[9,1.5],[8,1.5],[7,.2],[6.7,-8]],nick(),56));const c=k.cyl(m(6.8),m(4.4),blk());c.position.z=-m(6.4);g.add(c);for(const [a,b] of [[-4.1,0],[4.1,0],[0,-4.1]]){const h=k.cyl(m(.85),m(.05),dark());h.position.set(m(a),m(b),-m(1.97));g.add(h);const r=k.ring(m(1.15),m(.85),m(.08),mat('#2c2f33'));r.position.set(m(a),m(b),-m(2));g.add(r)}const q=k.box(m(2.6),m(1.9),m(.06),dark());q.position.set(0,m(4.7),-m(1.96));g.add(q);P('panelmic',g)}
 at(TP,k.text('MIC',{h:m(1.5),w:700,color:INK}),13.5,87.5-60,5.68);
 /* ---- headset socket at the front, key at the top ---- */
 {const g=k.group(LP,0,m(33.8-75),m(6.8));g.rotation.z=-Math.PI/2;g.add(lathe([[9.4,-10],[9.4,.8],[9.2,1.6],[8.5,1.6],[8.3,.6],[8.2,-10]],nick(),56));const c=k.cyl(m(8.3),m(.4),mat('#587a6c'));c.position.z=-m(10);g.add(c);for(const [a,b] of [[-.5,4.7],[4.2,3.2],[4.7,-3.2],[0,-4.8]]){const q=lathe([[1.1,-9.7],[1.1,-2.4],[.6,-1.4],[0,-1.3]],nick(),18);q.position.x=m(a);q.position.y=m(b);g.add(q)}const kw=k.box(m(3.2),m(4.2),m(8.6),blk());kw.position.set(-m(6.6),0,-m(5.4));g.add(kw);{g.scale.set(.89,.89,1);const f=lathe([[8.6,.2],[8.8,1.5],[9.4,2],[12.2,2],[12.8,1.5],[12.8,0]],nick(),64);g.add(f)}P('headset',g)}
 at(LP,k.text('H/S',{h:m(1.6),w:700,color:INK}),12.6,43.6-75,6.88);
 /* ---- gooseneck microphone ---- */
 {const g=k.group(TP,0,m(87.5-54),m(5.6)),w=new T.Group;g.add(w);w.add(lathe([[6.6,-3],[6.6,7.6],[7.6,8],[10,8.4],[10.2,9],[10.2,31],[9.4,32.4],[7.6,32.4],[7.4,34],[4.8,43],[4.4,45],[4.4,55],[3.8,55.4]],blk({roughness:.45}),40));
  for(let i=0;i<44;i++){const a=i*Math.PI/22,q=k.box(m(.55),m(.5),m(20),mat('#1d2024',{roughness:.6}));q.position.set(m(10.2*Math.cos(a)),m(10.2*Math.sin(a)),m(20));q.rotation.z=a;w.add(q)}
  const c=new T.CatmullRomCurve3([[0,54],[2,85],[9,122],[20,155],[36,190],[56,222],[80,250],[108,274],[140,292],[172,305],[200,314]].map(([a,h])=>new T.Vector3(0,-m(a),m(h)))),n=1100,N=12,t=new T.TubeGeometry(c,n,m(3.6),N),p=t.attributes.position,o=t.attributes.normal;for(let i=0;i<p.count;i++){const f=m(.32)*Math.sin((i/(N+1)|0)*Math.PI*2/9);p.setXYZ(i,p.getX(i)+o.getX(i)*f,p.getY(i)+o.getY(i)*f,p.getZ(i)+o.getZ(i)*f)}t.computeVertexNormals();w.add(k.mesh(t,blk({roughness:.4,envMapIntensity:.14})));
  const d=k.group(w,0,-m(192),m(311.5),0);d.rotation.x=Math.PI/2-.29;d.add(lathe([[4.6,-4],[4.6,8],[4,9]],blk(),24));const f=lathe([[0,0],[6,.6],[10.6,4],[13.6,10],[14.6,18],[14.2,26],[12,33],[7.6,38],[3,40],[0,40.3]],mat('#121315',{roughness:1,envMapIntensity:.02}),36);f.position.z=m(6);d.add(f);
  k.part('gooseneck',g,{n:[0,-1,.4],zoom:32});k.extra('mic',g)}

 /* ---- dial pad and buttons, right part of the front ---- */
 const RST=[103,-54.5],BT=[['micon',96.2,-34,95.8,-27.4,'MIC ON',96.6,-39.8],['shiftkey',109.6,-34,109.3,-27.4,'SHIFT',109.6,-39.8],['hsel',96.2,-50.6,96.2,-43.4,'H/S',96.4,-56.2],['menukey',109.6,-50.6,109.5,-43.4,'MENU',109.4,-56.2]];
 const LF={micon:s=>s.mic&&'#ff2b20',shiftkey:s=>s.shift&&'#ff2b20',hsel:s=>s.hs&&'#ff2b20',menukey:s=>s.menu&&'#3f8dff'},
  lamp=(id,a,b,f,r)=>{const l=k.group(F,m(a),m(b),m(ZF));l.scale.set(r,r,1);l.add(lathe([[2.05,0],[1.95,.25],[1.6,.25]],mat('#2b3644'),24));l.add(glow(lathe([[1.6,0],[1.5,.5],[.9,.85],[0,.95]],mat('#7f8b95',{roughness:.35}),24),f,'#a7b2ba'));P(id,l,4.5)};
 for(const [id,bx,by,lx,ly,t,tx,ty] of BT){const g=k.group(F,m(bx),m(by),m(ZF));g.add(lathe([[4.5,0],[4.4,.35],[3.8,.35]],mat('#2b3644'),36));g.add(lathe([[3.75,0],[3.75,1.7],[3.4,2.2],[0,2.35]],mat('#4a6cbd',{roughness:.45}),36));P(id,g,4.5,{press:1});lamp(id+'led',lx,ly,LF[id],1);txt(F,t,tx,ty,1.75,ZF+.36)}
 {const g=k.group(F,m(RST[0]),m(RST[1]),m(ZF));g.add(k.ring(m(1.1),m(.75),m(.34),mat('#2b3644')));const h=k.cyl(m(.75),m(.05),dark());h.position.z=m(.32);g.add(h);P('reset',g,3)}
 ['123#','4560','789*'].forEach((r,j)=>[...r].forEach((c,i)=>{const g=k.group(F,m(48.4+i*10.15),m(-30.2-j*10.2),m(ZF));g.add(lathe([[4.5,0],[4.4,.35],[3.8,.35]],mat('#1b232c'),36));g.add(lathe([[3.75,0],[3.75,1.7],[3.4,2.2],[0,2.35]],mat('#4a6cbd',{roughness:.45}),36));const o=new T.Group;o.position.z=m(2.45);g.add(o);if(c=='*')for(const a of [0,1,2]){const q=k.box(m(.6),m(2.6),m(.08),new T.MeshBasicMaterial({color:lin(INK)}));q.rotation.z=a*Math.PI/3;o.add(q)}else o.add(k.text(c,{h:m(3.1),w:700,color:INK}));P('dialpad',g,6,{press:1})}));

 /* ---- loudspeaker, volume knobs and their lights: the same part as on the V24 rack panels, moved to its place here ---- */
 const XR=p=>p-334.8,YR=p=>68.6-p;let RM;
 {const cone=(x,y,r)=>{const g=k.group(F,m(XR(x)),m(YR(y)),m(ZF));g.add(lathe([[r,-7],[r*.5,-9.6],[0,-10]],new T.MeshBasicMaterial({color:lin('#15181b'),side:T.DoubleSide}),56));return g};
  /* the sloped front is one plate, with the opening for the keys and the slots of the loudspeaker */
  RM=poly([[-122,-66.3],[122,-66.3],[122,66.3],[-122,66.3]]);RM.holes.push(new T.Path(rnd([[FX0,FY0],[FX1,FY0],[FX1,FY1],[FX0,FY1]],3.2).getPoints(8)));
  const CX=XR(413.1),CY=YR(40.4),D=Math.PI/180,arc=(a,b,t0,t1,th)=>{const n=26,p=new T.Path,o=[],i=[],e=th/2;for(let j=0;j<=n;j++){const t=t0+(t1-t0)*j/n,c=Math.cos(t),s=Math.sin(t);o.push([CX+(a+e)*c,CY+(b+e)*s]);i.push([CX+(a-e)*c,CY+(b-e)*s])}
    const cap=(u,v)=>{const q=[],mx=(u[0]+v[0])/2,my=(u[1]+v[1])/2,r=Math.hypot(u[0]-v[0],u[1]-v[1])/2,A=Math.atan2(u[1]-my,u[0]-mx);for(let j=1;j<6;j++)q.push([mx+r*.6*Math.cos(A+j*Math.PI/6)*(j>1&&j<5?1:1.35),my+r*.6*Math.sin(A+j*Math.PI/6)*(j>1&&j<5?1:1.35)]);return q};
    const L=[...o,...cap(o[n],i[n]),...i.slice().reverse(),...cap(i[0],o[0])];L.forEach(([x,yy],j)=>p[j?'lineTo':'moveTo'](m(x),m(yy)));p.closePath();RM.holes.push(p)},both=(a,b,t0,t1,th=2.3)=>{arc(a,b,t0,t1,th);arc(a,b,Math.PI-t1,Math.PI-t0,th)};
  [[15,7.3],[19.6,11.2],[23.3,15.3],[26.8,19.6],[30.8,24],[34.6,27.9],[38.7,32.1],[42.2,36.1]].forEach(([a,b],i)=>{const gv=Math.asin(1.9/a),td=Math.atan(.637*a/b),g=1.75/Math.hypot(a*Math.sin(td),b*Math.cos(td)),up=[0,0,0,0,0,10.6,20,26.8][i];
   if(i<5)both(a,b,-(td-g),Math.PI/2-gv);else both(a,b,Math.asin(up/b),Math.PI/2-gv);if(i==5)both(a,b,-(td-g),-Math.asin(11/b));
   both(a,b,-Math.PI/2+gv,i==7?-70.5*D:i==6?-40*D:-(td+g))});
  for(const p of [394,431.7]){const c=new T.Path;c.absellipse(m(XR(p)),m(YR(80.8)),m(1.95),m(5),0,Math.PI*2);RM.holes.push(c)}
  F.add(k.ext(RM,m(ZF+.3),mat(BLUE),0));at(F,k.box(m(80),m(76),m(.4),dark()),XR(413),YR(42),.4);
  const g=cone(413.1,40.4,33);for(const e of [-1,1]){const a=[e*8,4.8],b=[e*29,16.9],l=Math.hypot(b[0]-a[0],b[1]-a[1]),q=k.box(m(l),m(1),m(1.6),mat('#33414f'));q.position.set(m((a[0]+b[0])/2),m((a[1]+b[1])/2),-m(3));q.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);g.add(q)}
  /* plain oval badge: the logo is left out */
  const oval=(a,b)=>k.shape([...Array(72)].map((_,i)=>[m(a*Math.cos(i*Math.PI/36)),m(b*Math.sin(i*Math.PI/36))])),z=new T.Group;z.position.set(m(.4),-m(.2),0);g.add(z);z.add(k.ext(oval(13.3,5.9),m(.9),mat('#2f3b48'),m(.2)));const b=k.ext(oval(12.6,5.2),m(.5),mat('#dfe5ee',{roughness:.35}),m(.2));b.position.z=m(.75);z.add(b);P('speaker',g,9);
  if(KY=='L'){txt(F,'LISTEN',XR(382.2),YR(6.3),1.4,ZF+.36);txt(F,'TALK',XR(381.7),YR(13.6),1.4,ZF+.36);for(const e of [-1,1]){const p=[],n=10;for(let i=0;i<=n;i++){const a=(90+i*7)*Math.PI/180;p.push([2.6*Math.cos(a),2.7*Math.sin(a)])}const q=[...p,...p.slice().reverse().map(([u,v])=>[u*.62,v*.8])].map(([u,v])=>[u,e*v]);at(F,flat(poly(q),new T.MeshBasicMaterial({color:lin(INK)})),XR(381.6),YR(9.9),ZF+.34)}}}
 var knob=(R0,h,c,o={})=>{const g=new T.Group,n=100,v=[],ix=[],pr=[[1,0],[1,h*.35],[.99,h*.62],[.9,h*.9],[.8,h]];pr.forEach(([r,z],j)=>{for(let i=0;i<=n;i++){const a=i/n*Math.PI*2+1.57,f=((i+n/10)%(n/5))/(n/5)-.5,d=j>1?Math.max(0,1-(f/.34)**2)*[0,0,.1,.26,.3][j]:0;v.push(Math.cos(a)*m(R0*(r-d)),Math.sin(a)*m(R0*(r-d)),m(z))}});for(let j=0;j<4;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}const b=v.length/3;v.push(0,0,m(h));for(let i=0;i<n;i++)ix.push(4*(n+1)+i,4*(n+1)+i+1,b);
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);q.computeVertexNormals();g.add(k.mesh(q,mat(c,o)));return g};
 const KN=[['mainvol',383.4,79.4,394,80.8,s=>s.ml],['auxvol',443.6,79.4,431.7,80.8,s=>s.al]];
 for(const [id,p,py,q,ly,f] of KN){const w=k.group(F,m(XR(p)),m(YR(py)),m(ZF));w.add(lathe([[7.3,.05],[7,.5],[6.7,.1]],mat('#3a4a5b'),40));const g=new T.Group;w.add(g);g.add(knob(6.5,8,'#4a555f',{roughness:.32,envMapIntensity:.22}));P(id,g,5,{turn:1,press:1});
  const l=k.group(F,m(XR(q)),m(YR(ly)),m(ZF-1.2)),e=k.shape([...Array(48)].map((_,i)=>[m(1.8*Math.cos(i*Math.PI/24)),m(4.7*Math.sin(i*Math.PI/24))]));l.add(glow(k.ext(e,m(1.6),mat('#4a5058',{roughness:.35}),m(.5)),f,'#4a5058'));P(id+'led',l,4)}
 {for(const [id,x,f,t] of [['lscut',383.2,s=>s.cut&&'#ff2b20','LS CUT'],['info',443.1,()=>0,'INFO']]){const g=k.group(F,m(XR(x)),m(YR(66.9)),m(ZF));g.add(lathe([[2,0],[1.9,.25],[1.6,.25]],mat('#1b232c'),24));g.add(glow(lathe(id=='info'?[[1.6,0],[1.5,.6],[0,.75]]:[[1.6,0],[1.4,.4],[0,.6]],mat('#39434d'),24),f,'#39434d'));P(id,g,4,id=='info'?{press:1}:{});txt(F,t,XR(x+.2),YR(70),1.6,ZF+.36)}}
 for(const [t,x,y,wx,wy] of [['MAIN',401.7,84.7,402,82.8],['AUX',424.5,84.7,424.6,82.8]]){txt(F,t,XR(x),YR(y),1.75,ZF+.36);at(F,flat(poly([[-2.8,-.65],[2.8,-.65],[2.8,.65]]),new T.MeshBasicMaterial({color:lin(INK)})),XR(wx),YR(wy),ZF+.34)}



 /* ---- keysets, four rows of three ---- */
 const GR=()=>new T.MeshBasicMaterial({color:lin('#8d9092')}),COL={r:'#ff3a2c',g:'#46e05a',a:'#ffa52a',dr:'#7a201c',dg:'#1f6e30',da:'#7d5418',b:'#4b86ff'};
 for(let i=0;i<12;i++){const x=KX(i%COLS),t=KT[i/COLS|0],first=i==REP?'reply':null,p1=i==0,on=s=>s.keys?.[i],reg=(id,o,z,e={})=>P(first||id,o,z*1.7,p1||first?e:{});
  const ln=(a,b,c,d)=>{const q=box(F,Math.abs(c-a)+.62,Math.abs(d-b)+.62,.05,GR(),x+(a+c)/2,t+(b+d)/2,ZK+.04);q.castShadow=false};
  if(TY=='R'){ln(.6,0,43.8,0);ln(0,-.5,0,KY=='R'?-3.6:-1.5);ln(44.3,-.5,44.3,-15.4);if(KY=='R'){ln(31.6,-16,43.8,-16);const q=box(F,2.6,.62,.05,GR(),x+12,t-15,ZK+.04);q.rotation.z=-.7;q.castShadow=false}else{ln(11.9,-15.9,25.6,-15.9);ln(33.6,-15.9,37.2,-15.9)}}
  /* display */
  {const c=document.createElement('canvas');c.width=312;c.height=100;const g=c.getContext('2d'),tx=new T.CanvasTexture(c);tx.anisotropy=8;tx.encoding=T.sRGBEncoding;const d=k.mesh(new T.PlaneGeometry(m(26),m(8.33)),new T.MeshBasicMaterial({map:tx}));d.castShadow=false;const dg=k.group(F,m(x+30.2),m(t-5.1),m(ZK+.05));dg.add(d);let was;
   const f=s=>{const q=on(s)||{},sig=JSON.stringify([q.n,q.v,q.ty,q.lt,q.ll,q.inv,q.two,q.pg,q.ul,q.ic]);if(sig==was)return;was=sig;const bg=q.inv?YL:'#14160c',fg=q.inv?'#14160c':YL;g.fillStyle=bg;g.fillRect(0,0,312,100);g.fillStyle=fg;g.font='700 47px "Courier New",Courier,"Liberation Mono",monospace';g.textBaseline='alphabetic';
     const w1=(t,x)=>{g.save();g.translate(x,48);g.scale(1.05,1.25);g.fillText(t,0,0);g.restore()};
     if(q.two){w1(q.two[0],30);w1(q.two[1],180)}else w1(q.n||'',8);
     if(q.ul)g.fillRect(8,60,296,5);
     if(q.pg!=null){g.font='700 20px Arial,sans-serif';g.fillText(q.pg,34,74)}
     if(q.v!=null){if(q.v)g.fillRect(24,60,q.v*7.7,14);g.fillRect(180,60,4,14);g.font='700 17px Arial,sans-serif';g.fillText(q.ty||'',232,74);if(q.ll){g.beginPath();g.moveTo(4,66);g.lineTo(18,66);g.lineTo(11,57);g.fill()}if(q.lt){g.beginPath();g.moveTo(4,69);g.lineTo(18,69);g.lineTo(11,78);g.fill()}}tx.needsUpdate=true};
   f({});k.screens.push(f);reg('disp',dg,4)}
  if(TY=='R'){
  if(KY=='R'){const w=k.group(F,m(x+5),m(t-8.95),m(ZK)),g=new T.Group;w.add(g);g.add(knob(5.85,9.5,'#2a3350',{roughness:.3,envMapIntensity:.25}));const l=k.cyl(m(1.75),m(.35),mat('#1d5e35',{roughness:.4}));l.position.z=m(9.4);g.add(l);glow(l,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#1d5e35');reg('knob',g,4,{turn:1,press:1});
   const b=k.group(F,m(x+22.6),m(t-15.5),m(ZK));b.add(k.rbox(m(18),m(5.4),m(.3),m(2.6),blk(),0));const q=k.rbox(m(17.2),m(4.6),m(2),m(2.28),mat('#9dc2b2',{roughness:.4,envMapIntensity:.2}),m(.6));b.add(q);const z=k.rbox(m(4.6),m(3.2),m(.2),m(1.55),mat('#d98088',{roughness:.35}),m(.05));k.put(b,z,m(5.6),0,m(1.95));glow(z,s=>{const q=on(s);return q&&(q.tc=='dr'?'#d9656b':COL[q.tc]||null)},'#d98088');reg('talk',b,4,{press:1})}
  if(KY=='L'){const g=k.group(F,m(x+5.5),m(t-9.3),m(ZK-1.6)),a=new T.Group;g.add(a);const s1=poly([[-5.2,5.4],[5.2,5.4],[5.2,-6.2],[-5.2,-6.2]]);
    /* rocker with a ridge across the middle */
    const pr=new T.Shape;[[6.2,-3],[6.2,.6],[4.2,2.2],[1.9,3],[1.6,4.3],[1.2,8.4],[.4,9],[-.9,8.6],[-1.5,3.6],[-3.8,2.2],[-6.2,-.4],[-6.2,-3]].forEach(([u,v],j)=>pr[j?'lineTo':'moveTo'](m(v),m(u)));pr.closePath();const e=new T.ExtrudeGeometry(pr,{depth:m(11.6),bevelEnabled:true,bevelSize:m(.2),bevelThickness:m(.2),bevelSegments:2});e.rotateY(-Math.PI/2);e.translate(m(5.8),0,0);a.add(k.mesh(e,mat('#15171a',{roughness:.8,envMapIntensity:.08})));
    k.screens.push(s=>{const q=on(s);a.rotation.x=q?.pos=='t'?.2:q?.pos=='l'?-.2:0});reg('lever',g,4,{});
    const l=k.group(F,m(x+18.4),m(t-14.8),m(ZK));const b=k.ext(rnd([[-6.6,1],[4.2,1],[6.9,-1.4],[-6,-1.4]],.4),m(.5),mat('#a9b6b8',{roughness:.4}),m(.12));l.add(glow(b,s=>{const q=on(s);return q&&(q.lc=='da'?'#d9a878':COL[q.lc]||null)},'#a9b6b8'));reg('status',l,3.4)}
  if(KY=='P'){const g=k.group(F,m(x+5),m(t-9.2),m(ZK));g.add(k.rbox(m(13.4),m(14.4),m(.5),m(1.6),blk(),m(.1)));const b=new T.Group;g.add(b);const c=k.rbox(m(12),m(13),m(4.6),m(1.8),mat('#3a3d41',{roughness:.3,envMapIntensity:.35}),m(.9));b.add(c);const d=k.cyl(m(1.15),m(.25),mat('#6d7276',{roughness:.3}));d.position.set(m(3.6),-m(4.2),m(4.5));b.add(d);glow(c,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#3a3d41');glow(d,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#6d7276');reg('push',b,4,{press:1})}
  if(KY!='R')for(const [d,a] of [['dn',-1],['up',1]]){const g=k.group(F,m(x+(a<0?29.4:41.2)),m(t-15.7),m(ZK));g.add(k.ext(poly([[-3,-a*-1.35*-1],[3,-a*-1.35*-1],[0,a*1.35]]),m(1.1),mat('#4a66bd',{roughness:.45}),m(.3)));reg('updn',g,3.4,{press:1})}}
 }

 /* ---- rear: X, Y in mm from the middle of the rear of the rack panel, which has the same circuit board; R moves them to their place here ---- */
 {const s=poly([[-124+92.1,5.6-49.6],[124+92.1,5.6-49.6],[124+92.1,109-49.6],[-124+92.1,109-49.6]]);hole(s,-5.05,-25.3,7.2);hole(s,171.2,-23.7,8.2);R.add(k.ext(s,m(.4),mat('#aeb3ba',{metalness:.2,roughness:.7,envMapIntensity:.25}),0))}
 const IK='#23272b',rt=(s,a,b,h=1.9,o={})=>txt(R,s,a,b,h,.46,{color:IK,w:500,...o}),ln2=(x,yy,w,h)=>{box(R,w,h,.03,new T.MeshBasicMaterial({color:lin(IK)}),x,yy,.45).castShadow=false},fr=(x,yy,w,h,G=R)=>{const q=k.frame(m(w),m(h),m(.22),m(.3),m(.03),new T.MeshBasicMaterial({color:lin(IK)}));at(G,q,x,yy,.44);q.traverse?.(o=>o.castShadow=false)};
 const DCX=-5.05,DCY=-25.3,dcs=(x,yy)=>{ln2(x,yy+.45,3.2,.3);for(let i=0;i<3;i++)ln2(x-1.2+i*1.2,yy-.35,.8,.3)};
 /* power: 4-pin locking DIN */
 {const g=k.group(R,m(DCX),m(DCY),m(.4));g.add(lathe([[8.7,0],[8.7,.7],[8.1,1.3],[7.5,1.3],[7.2,-9]],nick(),44));const c=k.cyl(m(7.2),m(.4),blk());c.position.z=-m(6);g.add(c);const kw=k.box(m(2.6),m(1.3),m(5),blk());kw.position.set(0,m(6.3),-m(3.4));g.add(kw);for(const [a,b] of [[-3.7,1.2],[3.7,1.2],[-1.9,-2.9],[1.9,-2.9]]){const q=lathe([[.75,-5.7],[.75,-1.8],[0,-1.3]],nick(),14);q.position.x=m(a);q.position.y=m(b);g.add(q)}P('dc',g,4)}
 const rj=(id,a,b,w,h,led)=>{const g=k.group(R,m(a),m(b),m(.4));g.add(k.frame(m(w),m(h),m(1.4),m(1.2),m(.3),nick()));g.add(k.box(m(w-2),m(h-2),m(.3),dark()));g.add(k.frame(m(w-2.2),m(h-2.2),m(1.1),m(.5),m(.2),blk()));
  if(led)for(const e of [-1,1]){const n=k.box(m(3),m(1.8),m(1.3),mat(e<0?'#2c9a4c':'#c9a02a',{roughness:.35}));n.position.set(m(e*(w/2-3.4)),m(h/2-2.4),m(.45));g.add(n)}else for(const e of [-1,1]){const n=k.box(m(3),m(2.2),m(1.1),blk());n.position.set(m(e*(w/2-2.8)),-m(h/2-2.4),m(.45));g.add(n)}
  const u=led?-1:1;for(let i=0;i<8;i++){const q=k.box(m(.45),m(3),m(.5),mat('#cda54c',{metalness:.8,roughness:.3}));q.position.set(m((i-3.5)*1.02),m(u*(h/2-3.4)),m(.35));g.add(q)}P(id,g,4)};
 rj('lan',83.2,-28.7,18.4,15.2,1);rj('expansion',197,-29.2,17.2,12.6,0);
 const lab=(x,yy,w,h)=>{const g=k.group(R,m(x),m(yy),m(.42));g.add(k.rbox(m(w),m(h),m(.08),m(1),mat('#d5d9dc'),0));return g};
 lab(104.3,-17,18,10.8);{const g=lab(132.4,-13,30.5,10.8);g.add(k.rbox(m(25.5),m(8.6),m(.12),m(1.4),mat('#f1f3f4'),0))}
 rt('24V',DCX-7.6,-39.7,2);dcs(DCX-2.6,-39.7);rt('2.0A MAX',DCX+6.4,-39.7,2);
 rt('Matrix (Digital)',41,-23.3,2);for(const e of [-1,1]){ln2(41+e*16.5,-22.6,13,.3);ln2(41+e*23,-24.4,.3,3.6)}
 for(const [t,x] of [['Control',41],['Ethernet',83.4],['Aux. Audio',126],['Matrix (Analogue)',170.6]])rt(t,x,x>170?-41.3:-39.7,1.9);
 rt('V Series Desktop',-16.2,10.7,2);rt('www.clearcom.com',10.4,10.7,2);rt('V',-27.3,6.9,2.2);rt('COMMERCIAL AUDIO PRODUCT',48,3.2,1.3);
 [[-25.9,['6','12']],[-15.1,['L','P']],[-4,['4','5','7']],[6.7,['D','']],[17.5,['AES','']]].forEach(([x,r])=>r.forEach((t,i)=>{for(const j of [0,1])fr(x+2.6+j*5.1,6.9-i*4,5.1,4);if(t)rt(t,x+2.6,6.9-i*4,t=='AES'?1.6:2.2)}));
 /* etherCON with latch and two screws */
 {const g=k.group(R,m(171.2),m(-23.7),m(.4));g.add(lathe([[10.6,0],[10.6,1],[10,1.7],[8.6,1.7],[8.2,-9]],nick(),56));const c=k.cyl(m(8.2),m(.4),blk());c.position.z=-m(1);g.add(c);const f=k.frame(m(12.6),m(11.6),m(1),m(1),m(.3),blk());f.position.z=-m(.4);g.add(f);const d=k.box(m(10.8),m(8),m(.1),dark());d.position.set(0,-m(.6),-m(.55));g.add(d);const e=k.box(m(5.6),m(3),m(.1),dark());e.position.set(0,m(4.4),-m(.55));g.add(e);for(let i=0;i<8;i++){const q=k.box(m(.45),m(2.6),m(.3),mat('#cda54c',{metalness:.8,roughness:.3}));q.position.set(m((i-3.5)*1.02),-m(3),-m(.35));g.add(q)}
  const l=k.rbox(m(8.6),m(4),m(2.6),m(1.9),nick(),m(.4));l.position.set(0,-m(12.7),m(.2));g.add(l);for(const [a,b] of [[-10,9.4],[9.5,-10.8]]){const n=k.group(g,m(a),m(b),0);n.add(lathe([[2.4,0],[2.2,.7],[1.3,1],[0,1]],blk({roughness:.4}),22));for(const t of [0,1.571]){const x=k.box(m(2.2),m(.45),m(.05),nick());x.position.z=m(1.03);x.rotation.z=t;n.add(x)}}P('matrix',g,5)}
 for(const [id,a,fe] of [['control',41,1],['auxaudio',125.6,0]]){const g=k.group(R,m(a),m(-31.9),m(.4));const w=fe?38.8:38.3,o=[[-w/2,4.4],[w/2,4.4],[w/2-1.5,-4.4],[-w/2+1.5,-4.4]];const s=rnd(o,1.6);const h=new T.Path(rnd(o.map(([u,v])=>[u*.955,v*.8]),1.3).getPoints(8));s.holes.push(h);g.add(k.ext(rnd([[-26.5,6.2],[26.5,6.2],[26.5,-6.2],[-26.5,-6.2]],1),m(.8),nick(),m(.15)));g.add(k.ext(s,m(5.6),nick(),m(.2)));g.add(k.ext(rnd(o.map(([u,v])=>[u*.95,v*.79]),1.2),m(fe?5.2:1.6),blk(),0));
  for(let i=0;i<25;i++){const r=i<13?0:1,u=(r?i-13-5.5:i-6)*2.76,v=r?-1.42:1.42;const z=fe?k.cyl(m(.62),m(.04),dark()):lathe([[.5,1.6],[.5,4.6],[0,5]],mat('#d9b75c',{metalness:.8,roughness:.3}),12);z.position.set(m(fe?u:-u),m(v),fe?m(5.22):0);g.add(z);if(fe){const y1=k.ring(m(.85),m(.6),m(.03),mat('#cda54c',{metalness:.7}));y1.position.set(m(u),m(v),m(5.2));g.add(y1)}}
  for(const e of [-1,1]){const n=k.cyl(m(2.6),m(4.6),nick(),{seg:6});n.position.set(m(e*23.6),0,m(.6));g.add(n);const i=k.cyl(m(1.4),m(.05),dark());i.position.set(m(e*23.6),0,m(5.22));g.add(i)}P(id,g,5)}
}
