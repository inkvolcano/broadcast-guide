/* Building blocks for the Sennheiser 3D models. Everything is in millimetres on a group that is scaled by 1/20. */
function SN(k,U=.05){
 const T=k.T,met=(c,m=.7,r=.35)=>k.mat(c,{metalness:m,roughness:r}),N={U,met};
 /* matt paint: the stage light makes flat dark tops look nearly white otherwise */
 N.paint=c=>k.mat(c,{roughness:.95,metalness:0,envMapIntensity:.35});
 N.face=(side,x,y,z)=>{const f=k.face(null,side,x*U,y*U,z*U);f.scale.setScalar(U);return f};
 N.root=()=>{const g=k.group(null,0,0,0);g.scale.setScalar(U);return g};
 /* text of h mm */
 N.t=(f,s,x,y,z,h,o={})=>k.put(f,k.text(s,{h,w:700,...o}),x,y,z);
 /* outlined box printed on a panel */
 N.box=(f,x0,y0,x1,y1,z,c='#e9eceb',r=1.6,t=.3)=>k.put(f,k.frame(Math.abs(x1-x0),Math.abs(y1-y0),.08,t,r,c),(x0+x1)/2,(y0+y1)/2,z);
 N.screw=(r=2.6,c='#4a4b4c')=>{const g=new T.Group;g.add(k.cyl(r,1,met(c,.6,.4)));const s=new T.Shape;for(let i=0;i<12;i++){const a=i/12*Math.PI*2,q=r*(i%2?.3:.52);i?s.lineTo(Math.cos(a)*q,Math.sin(a)*q):s.moveTo(Math.cos(a)*q,Math.sin(a)*q)}k.put(g,k.mesh(new T.ShapeGeometry(s),'#161717'),0,0,1.02);return g};
 N.jack=(r=5,o={})=>{const g=new T.Group;g.add(k.ring(r,r*.72,o.h||2,met(o.c||'#b4b8ba')));g.add(k.ring(r*.74,3.2,(o.h||2)-.5,met('#8a8e90')));k.put(g,k.cyl(3.25,.1,'#050506'),0,0,.02);return g};
 N.xlrM=(o={})=>{const g=new T.Group,c=o.c||'#5c5d5e';g.add(k.ring(o.r||11,9.1,o.h||1.6,met(c,.4,.5)));g.add(k.cyl(9.15,.1,'#101112'));k.put(g,k.box(2.4,2.2,.3,'#29292a'),0,-7.2,.1);for(const [x,y] of [[-4,2],[4,2],[0,-3.2]])k.put(g,k.cyl(1.15,o.pin||1.5,met('#d9c68a',.8,.3)),x,y,.1);return g};
 N.bnc=(o={})=>{const g=new T.Group;g.add(k.cyl(o.hex||7.4,1.8,met('#a9aeb0'),{seg:6}));g.children[0].rotation.z=Math.PI/6;k.put(g,k.cyl(6.3,.8,met('#c0c5c7')),0,0,1.8);k.put(g,k.ring(4.8,4,11,met('#c9b98a',.75,.32)),0,0,2.4);k.put(g,k.cyl(4.05,.2,'#1a1a1a'),0,0,2.5);k.put(g,k.cyl(2.4,7,'#ded9cc'),0,0,2.5);k.put(g,k.cyl(.7,.2,met('#d9b45a',.8,.3)),0,0,9.45);for(const s of [-1,1])k.put(g,k.cyl(1,1.6,met('#c9b98a')),0,0,0),g.children.at(-1).rotation.x=s*Math.PI/2,g.children.at(-1).position.set(0,-s*4.4,8.6);return g};
 N.dc=(o={})=>{const g=new T.Group;g.add(k.cyl(o.r||4.9,1.6,met("#9fa4a6"),{seg:o.r?28:6}));k.put(g,k.ring(3.9,2.9,5,met('#b9aa80',.7,.35)),0,0,1.6);k.put(g,k.cyl(2.95,.1,'#0c0c0c'),0,0,1.7);k.put(g,k.cyl(1,4.4,met('#d3d6d7',.85,.25)),0,0,1.7);return g};
 N.rj45=(w=17,h=12.8)=>{const g=new T.Group;g.add(k.frame(w,h,1,2.1,.4,met('#c3c8c9',.5,.4)));g.add(k.box(w-.6,h-.6,.2,'#070808'));k.put(g,k.box(w-4,2.4,.7,met('#aab0b1',.4,.5)),0,-h/2+1.6,.3);k.put(g,k.box(5,2.4,.9,'#070808'),0,-h/2+1.9,.3);for(let i=0;i<8;i++)k.put(g,k.box(.45,4,.2,'#d9b45a'),-3.5+i,h/2-4.6,.15);for(const x of [-1,1])k.put(g,k.box(3.6,1.4,.3,'#3b3f38'),x*(w/2-3.2),-h/2+1.7,.75);return g};
 /* knurled knob, r at the front */
 N.knob=(r,h,c='#353637',o={})=>{const g=new T.Group,n=o.n||48;g.add(k.cyl(r*.97,h,c));for(let i=0;i<n;i++){const a=i/n*Math.PI*2,q=k.box(r*.06,r*.06,h*.94,c);q.position.set(Math.cos(a)*r*.96,Math.sin(a)*r*.96,h/2);q.rotation.z=a;g.add(q)}k.put(g,k.cyl(r*.88,.12,o.cap||'#1c1d1e'),0,0,h);if(o.mark){const m=k.box(r*.1,r*.5,.1,'#f0f0ee');m.position.set(Math.cos(o.mark)*r*.62,Math.sin(o.mark)*r*.62,h+.15);m.rotation.z=o.mark-Math.PI/2;g.add(m)}return g};
 N.key=(r,h,s,o={})=>{const g=new T.Group;g.add(k.cyl(r,h,o.m||'#191a1b',{top:r*.96}));if(s)N.t(g,s,0,0,h+.05,o.h||2.1,{color:o.c||'#e8eae9'});return g};
 N.power=(g,x,y,z,r,c='#d3222b')=>{const m=new T.Mesh(new T.RingGeometry(r*.78,r,28,1,Math.PI*.5+.55,Math.PI*2-1.1),new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));m.userData.ink=1;k.put(g,m,x,y,z);const l=new T.Mesh(new T.PlaneGeometry(r*.22,r),new T.MeshBasicMaterial({color:c}));l.userData.ink=1;k.put(g,l,x,y+r*.72,z)};
 /* a light: pick(state) gives a colour word, with ! for flashing */
 N.led=(r,pick,o={})=>{const m=k.cyl(r,o.h||.35,o.off||'#e9ebea');k.screens.push(s=>{const v=pick(s)||'',q=({green:'#22c33f',yellow:'#ffc400',red:'#f2261c',blue:'#1f78ff'})[v.split('!')[0]];m.material.color.set(q||o.off||'#8b8d8e').convertSRGBToLinear()});return m};
 /* sheet steel half-rack case behind the front: w x h x d, front face at z=zf */
 N.case=(w,h,d,zf,c)=>{const g=N.root(),b=k.put(g,k.rbox(w-1,h-1.2,d,2,typeof c=='string'?N.paint(c):c,.5),0,-.2,zf-d);return {g,b}};
 return N}
