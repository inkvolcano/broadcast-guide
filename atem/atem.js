/* Shared parts for every ATEM page.
   ATEM.def(id, model)  registers a model; ATEM.run(id) starts the page.
   Everything is built in millimetres. m.U is the scale: model units per millimetre.
   A sheet is a flat side of the device; its positions are read from the maker's square-on drawings
   (o.mm = millimetres per drawing unit). */
const ATEM={models:{},texts:{},
 def(id,m){this.models[id]=m},
 /* Shared explanations. Every manual has its own page numbers, so a family is one list. */
 family(id,list){this.texts[id]=list},
 /* The family of flat desktop switchers with a sloping top (ATEM Mini, ATEM SDI). */
 run(id){
  const m=this.models[id],all=this.texts[m.family];
  const build=k=>{m.build(k,this.tools(k,m.U));this.finish(k)};
  const ids=m.ids,controls=ids.map(i=>{const c=all[i];if(!c)throw Error('No text for '+i);return {id:i,...c,...(m.over?.[i]||{})}});
  /* a working copy of the LCD menu, where the manual describes one */
  const S=typeof ATEMMENU!='undefined'&&ATEMMENU.has(id);
  if(S){m.menus=ATEMMENU.menus(id);m.gaps=[...(m.gaps||[]),...ATEMMENU.gaps(id)];const D=ATEMMENU.get(id);if(D){const T=D.kind=='list'?this.tries.list:this.tries.page;for(const c of controls){const t=T[c.id]?.filter(([,a])=>!a.startsWith('scr:')||D.scr?.[a.slice(4)]);if(t?.length)c.try=t}}}
  const groups=(m.groups||this.texts[m.family].groups).filter(g=>controls.some(c=>c.g==g.id));
  /* the printed labels are drawn once, so wait for the lettering (at most two seconds) */
  const f=document.fonts,go=()=>Guide({maker:'Blackmagic Design',example:'fade to black',modelNote:'The model follows the drawings in the manual and the photos and drawings of the maker. Sizes and places are close, not exact.',...m,controls,groups,build,tasks:typeof ATEMTASKS=='undefined'?undefined:ATEMTASKS(id).map(t=>({...t,c:t.c.filter(i=>ids.includes(i))}))});
  Promise.race([Promise.all([f.load('600 44px "Barlow Semi Condensed"'),f.load('600 16px Barlow')]),new Promise(r=>setTimeout(r,2000))]).then(go,go);
 },
 tries:{list:{menu:[['Press MENU','menu']],set:[['Press SET','set']],knob:[['Turn left','dial:-1'],['Turn right','dial:1']],lcd:[['Open the menus','menu'],['Back to the picture','home']]},
  page:{home:[['Press HOME','scr:home']],settings:[['Press SETTINGS','scr:settings']],keyers:[['Press KEYERS','scr:keyers']],arrows:[['◁ Previous page','prev'],['Next page ▷','next']],stype:['mix:MIX','wipe:WIPE','dve:DVE','sting:STINGER','dip:DIP'].map(t=>{const [i,n]=t.split(':');return [n,'scr:'+i]}),sftb:[['Press FTB','scr:ftb']],mp:[['Press MEDIA PLAYERS','scr:mp']],color:[['Press COLOR','scr:color']],smacro:[['Press MACRO','scr:macro']],ss:[['Press SUPER SOURCE','scr:ss']],scam:[['Press CAMERA CONTROL','scr:cam']],cam:[['Press CAMERA CONTROL','scr:cam']],stalk:[['Press TALK','scr:talk']],saux:[['Press AUX','scr:aux']],
   soft:[1,2,3,4].map(i=>['Press '+i,'soft:'+(i-1)]),sknob:[1,2,3,4].flatMap(i=>[['Knob '+i+' left','kn:'+(i-1)+':-1'],['Knob '+i+' right','kn:'+(i-1)+':1']]),pad:['1','2','3','4','ENTER'].map(i=>[i,'pad:'+i])}},
 finish(k){k.scene.add(new k.T.HemisphereLight('#ffffff','#a9bcbc',2.6));for(const [x,z,i] of [[5,-12,1.3],[-8,-8,.6]]){const l=new k.T.DirectionalLight('#ffffff',i);l.position.set(x,5,z);k.scene.add(l)}},
 tools(k,U){
  const T=k.T,A={U},geo={},inks={};
  /* a selected control turns fully red, also when it is white or metal */
  for(const M of [T.MeshLambertMaterial,T.MeshStandardMaterial])M.prototype.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=1.-min(1.,emissive.r*1.15);')};
  /* ---- materials ---- */
  /* Matt paint and plastic get no mirror highlight, so black stays black; metal and knobs do */
  const matt={},S=(c,r=.55,m=.1,o={})=>m<.5&&!o.sheen?matt[c]??=new T.MeshLambertMaterial({color:new T.Color(c).convertSRGBToLinear()}):k.mat(c,{roughness:r,metalness:m,envMapIntensity:m<.5?.35:.8});
  const P=A.pal={hub:S('#0d0f10',.9,0),lipd:S('#131517'),body:S('#17191b'),lip:S('#2a2d2f'),black:S('#0e0f10'),pit:S('#050606',.9,0),key:S('#101112'),nickel:S('#8f8a80',.26,.95),steel:S('#8d9192',.32,.85),gold:S('#d8b056',.3,.9),white:S('#6b6f6e'),silver:S('#6d7273',.42,.8),dark:S('#3a3d3f'),clear:k.mat('#ffffff',{roughness:.06,metalness:0,transparent:true,opacity:.13,depthWrite:false})};
  const glow=c=>inks[c]??=new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear(),toneMapped:false});A.glow=glow;
  const lit={L:'#c9cccb',W:'#f4f7f6',R:'#f0141c',G:'#1fd32c',B:'#2f7fe0',Y:'#ffc44d',A:'#9fa3a2'};
  /* ---- shared shapes, in millimetres ---- */
  const C=(key,make,m)=>{const g=geo[key]??=make().geometry;return k.mesh(g,m)},n2=(...a)=>a.map(v=>typeof v=='number'?v.toFixed(2):v).join();
  const rb=A.rb=(w,h,d,r,m,b=.4)=>C('rb'+n2(w,h,d,r,b),()=>k.rbox(w,h,d,r,'#000000',b),m);
  const bx=A.bx=(w,h,d,m)=>C('bx'+n2(w,h,d),()=>k.box(w,h,d,'#000000'),m);
  const cy=A.cy=(r,h,m,seg=32,top)=>C('cy'+n2(r,h,seg,top??r),()=>k.cyl(r,h,'#000000',{seg,top}),m);
  const rg=A.rg=(a,b,h,m)=>C('rg'+n2(a,b,h),()=>k.ring(a,b,h,'#000000'),m);
  const pl=A.pl=(pts,d,m,b=0)=>C('pl'+JSON.stringify(pts)+d+b,()=>k.plate(pts,d,'#000000',b),m);
  /* Turned part: profile [[radius,z],...] from the back to the front; corners stay sharp */
  const la=A.la=(pf,m,seg=40)=>C('la'+JSON.stringify(pf)+seg,()=>{const q=[];pf.forEach((p,i)=>{q.push(new T.Vector2(p[0],p[1]));if(i&&i<pf.length-1)q.push(new T.Vector2(p[0],p[1]))});const g=new T.LatheGeometry(q,seg);g.rotateX(Math.PI/2);return {geometry:g}},m);
  /* Hull through loops of points [x,y,z], counter-clockwise from above, from bottom to top */
  A.skin=(L,m,flat)=>{const v=[],ix=[],n=L[0].length,add=l=>{const b=v.length/3;l.forEach(p=>v.push(...p));return b};
   for(let j=0;j<L.length-1;j++){const a=add(L[j]),b=add(L[j+1]);for(let i=0;i<n;i++){const q=(i+1)%n;ix.push(a+i,a+q,b+i,a+q,b+q,b+i)}}
   for(const [l,up] of [[L[0],0],[L[L.length-1],1]]){const b=add(l),c=v.length/3;v.push(...[0,1,2].map(i=>l.reduce((s,p)=>s+p[i],0)/n));for(let i=0;i<n;i++){const q=(i+1)%n;up?ix.push(c,b+i,b+q):ix.push(c,b+q,b+i)}}
   const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);const h=flat?g.toNonIndexed():g;h.computeVertexNormals();return k.mesh(h,m)};
  /* Rounded rectangle seen from above: x0..x1, z0 (rear) .. z1 (front), height y or y(x,z) */
  A.loop=(x0,x1,z0,z1,r,y,n=10)=>{const f=typeof y=='function'?y:()=>y,o=[];for(const [cx,cz,a0] of [[x1-r,z0+r,0],[x0+r,z0+r,1],[x0+r,z1-r,2],[x1-r,z1-r,3]])for(let i=0;i<=n;i++){const a=(a0+i/n)*Math.PI/2,x=cx+Math.cos(a)*r,z=cz-Math.sin(a)*r;o.push([x,f(x,z),z])}return A.sub(o,8,20,(x,z)=>f(x,z))};
  /* extra points on long edges, so slanted walls stay true */
  A.sub=(l,k,min=20,f)=>l.flatMap((p,i)=>{const q=l[(i+1)%l.length],o=[p];if(Math.hypot(q[0]-p[0],q[2]-p[2])>min)for(let j=1;j<k;j++){const c=p.map((v,a)=>v+(q[a]-v)*j/k);if(f)c[1]=f(c[0],c[2]);o.push(c)}return o});
  /* Everything that is not a control goes in here, in millimetres */
  A.body=new T.Group;A.body.scale.setScalar(U);k.scene.add(A.body);
  A.add=(o,x=0,y=0,z=0)=>{o.position.set(x,y,z);A.body.add(o);return o};
  A.feet=(list,h=2.5,m=P.pit)=>list.forEach(([x,z,w,d])=>A.add(bx(w,h,d,m),x,h/2,z));
  A.screw=(r=2.2,m=P.dark)=>{const g=new T.Group;g.add(la([[0,0],[r,0],[r,r*.35],[r*.8,r*.55],[0,r*.55]],m,24));k.put(g,cy(r*.45,.12,P.pit,6),0,0,r*.55);return g};
  /* A slanted grille on a side wall. c: corners [z,y] front-bottom, rear-bottom, rear-top, front-top; x: wall position at height y */
  A.grille=(c,xAt,side,n,bar=.9,off=.8)=>{const g=new T.Group,q=c.map(([z,y])=>[xAt(y,z)*side,y,z]),v=q.flat(),b=new T.BufferGeometry;b.setAttribute('position',new T.Float32BufferAttribute(v,3));b.setIndex(side>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]);b.computeVertexNormals();const m=k.mesh(b,P.pit);m.position.x=off*side;g.add(m);
   const at=(a,b,t)=>a.map((p,i)=>p+(b[i]-p)*t);for(let i=1;i<n;i++){const a=at(q[0],q[1],i/n),d=at(q[3],q[2],i/n),l=new T.Vector3(...d).sub(new T.Vector3(...a)),s=bx(.9,l.length(),bar,P.body);s.position.set(...at(a,d,.5));s.position.x+=(off-.1)*side;s.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),l.normalize());g.add(s)}A.body.add(g);return g};
  /* Field of six-sided vent holes. x0..x1, y0..y1 in mm on the parent; o: pitch p, hole radius r, skip(x,y), pale(x,y) for a fan behind the holes */
  A.hexes=(x0,x1,y0,y1,o={})=>{const g=new T.Group,p=o.p||3.8,h=p*.866,r=o.r||p*.47,a=[],b=[];let j=0;for(let y=y0+r;y<=y1-r+.01;y+=h,j++)for(let x=x0+r+(j%2?p/2:0);x<=x1-r+.01;x+=p)if(!o.skip?.(x,y))(o.pale?.(x,y)?b:a).push([x,y]);
   const m4=new T.Matrix4,ge=new T.CylinderGeometry(r,r,.3,6).rotateX(Math.PI/2);for(const [l,m] of [[a,P.pit],[b,o.pm||P.hub]]){if(!l.length)continue;const i=new T.InstancedMesh(ge,m,l.length);l.forEach(([x,y],n)=>i.setMatrixAt(n,m4.makeTranslation(x,y,0)));i.frustumCulled=false;g.add(i)}return g};
  /* A side wall of the device: put(obj, mm behind the front, mm above the ground, mm outwards) */
  A.wall=(i,x,z)=>{const g=new T.Group;g.position.set(i*x,0,z);g.rotation.y=i*Math.PI/2;A.body.add(g);return (o,d,y,out=0)=>{o.position.set(i*d,y,out);g.add(o);return o}};
  /* Rack ear plate: from |x|=xi to 241.5 mm, height H, oval holes at heights ys */
  A.ear=(i,xi,H,ys,d,m=P.body)=>{const r=8,w=241.5,s=new T.Shape;s.moveTo(xi,0);s.lineTo(w-r,0);s.absarc(w-r,r,r,-Math.PI/2,0);s.lineTo(w,H-r);s.absarc(w-r,H-r,r,0,Math.PI/2);s.lineTo(xi,H);s.closePath();
   for(const y of ys){const h=new T.Path,c=232.7,a=1.6,q=3.3;h.moveTo(c-a,y-q);h.lineTo(c+a,y-q);h.absarc(c+a,y,q,-Math.PI/2,Math.PI/2);h.lineTo(c-a,y+q);h.absarc(c-a,y,q,Math.PI/2,Math.PI*1.5);s.holes.push(h)}
   const e=k.ext(s,d,'#000000',.3);e.material=m;const g=new T.Group;g.add(e);if(i<0)g.rotation.y=Math.PI,e.position.z=-d;return g};
  /* Solid between two side walls. poly: outline seen from the right, [mm behind the front, mm up], counter-clockwise;
     X(d,h): half width. o.side: 1 or -1 makes a wall plate of thickness o.t on that side only */
  A.solid=(poly,X,m,zf,o={})=>{const n=poly.length,v=[],put=(d,h,x)=>v.push(x,h,zf-d),tri=T.ShapeUtils.triangulateShape(poly.map(p=>new T.Vector2(...p)),[]);
   const R=p=>o.side<0?-(X(...p)-(o.t||0)):X(...p)+(o.out||0),L=p=>o.side>0?X(...p)-o.t:-X(...p)-(o.out||0);
   for(const t of tri){t.forEach(i=>put(...poly[i],R(poly[i])));[t[0],t[2],t[1]].forEach(i=>put(...poly[i],L(poly[i])))}
   for(let i=0;i<n;i++){const a=poly[i],b=poly[(i+1)%n];put(...a,R(a));put(...a,L(a));put(...b,L(b));put(...a,R(a));put(...b,L(b));put(...b,R(b))}
   const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return A.add(k.mesh(g,m))};
  /* Row of equal keycaps drawn as one object, for panels with hundreds of buttons. st: one letter for each cap */
  A.caps=(F,id,xs,y,st='',o={})=>{const s=F.s,W=(o.w||16.9)*.965,q=new T.Group,c=(xs[0]+xs[xs.length-1])/2,n=xs.length,m4=new T.Matrix4,by={};
   xs.forEach((x,i)=>(by[st[i]||'L']??=[]).push((x-c)*s));
   const all=xs.map(x=>(x-c)*s),add=(ge,m,l,dy,dz)=>{const i=new T.InstancedMesh(ge,m,l.length);l.forEach((x,j)=>i.setMatrixAt(j,m4.makeTranslation(x,dy,dz)));i.frustumCulled=false;q.add(i)};
   add(rb(W,W,2.2,1.2,P.black,.3).geometry,P.black,all,0,0);for(const t in by)add(rb(W-2.6,W-2.6,5.6,1,P.white,.5).geometry,t=='L'?P.white:glow(lit[t]),by[t],0,2);
   add(rb(W,W,9,1.6,P.clear,.9).geometry,P.clear,all,0,0);add(bx(W*.18,.7,.1,P.pit).geometry,P.pit,all,W*.38,9.02);
   /* an unseen box as wide as the row, so the page can find the middle of it */
   const b=bx((xs[n-1]-xs[0])*s+W,W,1,P.black);b.position.z=.2;q.add(b);return F.mm(id,q,c,y,{zoom:9,...o})};
  /* Seven-segment figures. t: characters, F . - and digits */
  const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg',F:'afge','-':'g',' ':''};
  A.seg=(t,c='#f1f4f3',bg='#2b2d30')=>(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);const L=[...t].reduce((a,ch)=>(ch=='.'?a[a.length-1]+='.':a.push(ch),a),[]),H=h*.62,W=Math.min(H*.52,w*.86/L.length*.72),p=W*1.42,x0=w/2-(L.length-1)*p/2-W/2,y0=(h-H)/2,e=H*.1;g.transform(1,0,-.12,1,h*.06,0);
   L.forEach((ch,i)=>{const x=x0+i*p,r={a:[x+e*.6,y0,W-e*1.2,e],d:[x+e*.6,y0+H-e,W-e*1.2,e],g:[x+e*.6,y0+H/2-e/2,W-e*1.2,e],f:[x,y0+e*.5,e,H/2-e*.8],b:[x+W-e,y0+e*.5,e,H/2-e*.8],e:[x,y0+H/2+e*.3,e,H/2-e*.8],c:[x+W-e,y0+H/2+e*.3,e,H/2-e*.8]};for(const s of 'abcdefg'){g.fillStyle=SEG[ch[0]]?.includes(s)?c:'#33363a';g.fillRect(...r[s])}if(ch[1]){g.fillStyle=c;g.fillRect(x+W+e*.5,y0+H-e,e,e)}});g.setTransform(1,0,0,1,0,0)};
  A.vent=(F,x,y,w,h,n)=>{const g=new T.Group;g.add(rb(w,h,.3,1.5,P.pit,.05));for(let i=0;i<=n;i++)k.put(g,bx(w/n*.42,h*.96,.9,P.body),(i/n-.5)*(w-2),0,.3);F.mm(null,g,x,y)};

  /* ---- a side of the device. a and b are [y,z] in mm at the bottom and the top of the drawing ---- */
  A.sheet=(a,b,o)=>{
   const g=k.group(null,(o.x||0)*U,a[0]*U,a[1]*U);
   if(o.rear){g.rotation.order='YXZ';g.rotation.set(Math.atan2(a[1]-b[1],b[0]-a[0]),Math.PI,0)}else g.rotation.x=Math.atan2(b[1]-a[1],b[0]-a[0]);
   const s=o.mm||1,sy=o.my||s,F={g,s,sy,ink:o.ink||'#dfe3e2'};
   F.xy=(x,y)=>[(x-o.ox)*s*U,(o.oy-y)*sy*U];
   /* place something drawn in mm; with an id it becomes a control */
   /* on a nearly flat top the page looks at a control from the front side of the device */
   const nv=new T.Vector3(0,0,1).applyQuaternion(g.quaternion);F.flat=nv.y>.9?{n:[0,-.5,.866],az:0}:{};
   F.mm=(id,obj,x,y,opt={},z=0)=>{opt={...F.flat,...opt};const h=new T.Group,q=new T.Group;q.scale.setScalar(U);q.add(obj);h.add(q);const p=F.xy(x,y);k.put(g,h,p[0],p[1],z*U);if(id)k.part(id,h,opt);return h};
   const txt=(t,h,c,al)=>k.text(t,{h,color:c,align:al});
   F.lab=(x,y,t,h=1.5,al,c=F.ink)=>F.mm(null,txt(t,h,c,al),x,y,{},.12);
   F.line=(x0,y0,x1,y1,w=.25)=>F.mm(null,bx(Math.max(w,Math.abs(x1-x0)*s),Math.max(w,Math.abs(y1-y0)*sy),.05,glow(F.ink)),(x0+x1)/2,(y0+y1)/2,{},.05);
   /* bracket under a group of connectors with its name in the middle */
   F.brace=(x0,x1,y,t,h=1.6,gap=9,up=1)=>{F.line(x0,y,x0,y-up*2/sy);F.line(x1,y,x1,y-up*2/sy);const m=(x0+x1)/2;F.line(x0,y,m-gap/s,y);F.line(m+gap/s,y,x1,y);F.lab(m,y,t,h)};
   const fit=(t,w,h,f)=>{const L=String(t).split('\n'),n=Math.max(...L.map(l=>l.length));return Math.min(h*(L.length>1?.2:.27)*f,w*.8/(n*.6))};
   const face=(q,t,w,h,z,c,o)=>{if(o.icon){const d=k.screen(w*(o.iw||.8),h*(o.ih||.72),96,o.icon);k.put(q,d,0,0,z)}else if(t)k.put(q,txt(t,o.h||fit(t,w,h,o.f||1),c),0,o.ty||0,z)};
   /* Clear keycap over a lit white block, as on the broadcast panels */
   F.cap=(id,x,y,w,h,t,st='L',o={})=>{const q=new T.Group,W=w*s*.965,H=h*sy*.965,d=o.d||9;q.add(rb(W,H,2.2,1.2,P.black,.3));k.put(q,rb(W-2.6,H-2.6,d-3.4,1,st=='L'?P.white:glow(lit[st]),.5),0,0,2);q.add(rb(W,H,d,1.6,P.clear,.9));k.put(q,bx(W*.18,.7,.1,P.pit),0,H*.38,d+.02);face(q,t,W,H,d+.1,'#101314',o);return F.mm(id,q,x,y,{press:1,zoom:6,...o})};
   /* Small black key with lit lettering */
   F.key=(id,x,y,w,h,t,st='K',o={})=>{const q=new T.Group,W=w*s,H=h*sy,d=o.d||2.6;q.add(rb(W+.8,H+.8,.25,1.7,P.pit,.05));q.add(rb(W,H,d,1.3,P.key,.6));face(q,t,W,H,d+.08,{K:'#e3e6e5',W:'#ffffff',R:'#ff3a3a',G:'#35e04a'}[st],{f:1.15,...o});return F.mm(id,q,x,y,{press:1,zoom:5,...o})};
   /* Black key with a light rim, as on ATEM Mini */
   F.rim=(id,x,y,w,h,t,st='K',o={})=>{const q=new T.Group,W=w*s,H=h*sy,c={K:'#9b9f9e',W:'#ffffff',R:'#ff2a2a',G:'#22e02c'}[st];q.add(rb(W,H,2.4,1.6,st=='K'?S('#5a5e5d'):glow(c),.5));k.put(q,rb(W-1.3,H-1.3,.7,1.1,S('#0b0c0d',.4),.2),0,0,2.1);face(q,t,W-1.3,H-1.3,2.9,st=='K'?'#e2e5e4':c,{f:1.2,iw:.92,ih:.86,...o});return F.mm(id,q,x,y,{press:1,zoom:5,...o})};
   /* Large soft key, slightly domed */
   F.soft=(id,x,y,w,h,t,st='L',o={})=>{const q=new T.Group,W=w*s,H=h*sy,r=Math.min(W,H),big=r>8,z=big?4.6:3;q.add(rb(W,H,z-1,big?3:1.5,P.white,1));const m=st=='L'?S('#8d9291'):glow(lit[st]);q.add(rb(W-.5,H-.5,z,big?3:1.4,m,big?1.5:.9));face(q,t,W,H,z+.08,'#101314',{f:big?.95:1.2,...o});return F.mm(id,q,x,y,{press:1,zoom:6,...o})};
   const K={cap:'cap',key:'key',rim:'rim',soft:'soft'};
   F.row=(kd,id,xs,y,w,h,ts,st,o)=>xs.forEach((x,i)=>F[K[kd]](id,x,y,w,h,Array.isArray(ts)?ts[i]:ts,Array.isArray(st)?st[i]||st[st.length-1]:st,o));
   F.grid=(kd,id,xs,ys,w,h,ts,st,o)=>ys.forEach((y,j)=>xs.forEach((x,i)=>{const t=ts[j]?.[i];if(t!=null)F[K[kd]](typeof id=='function'?id(t,i,j):id,x,y,w,h,t,st,o)}));
   /* Knob: d diameter and h height in mm */
   F.knob=(id,x,y,d,h,o={})=>{const q=new T.Group,r=d/2,b=S('#090a0b',.72,.1,{sheen:1});q.add(cy(r*1.12,.4,P.pit));q.add(la([[r*.99,.3],[r,h*.2],[r*.86,h*.24],[r*.8,h*.9],[r*.7,h],[0,h]],b,48));for(let i=0;i<36;i++){const a=i/36*Math.PI*2,p=bx(r*.05,r*.06,h*.6,b);p.position.set(Math.cos(a)*r*.83,Math.sin(a)*r*.83,h*.56);p.rotation.z=a;q.add(p)}k.put(q,rg(r*.62,r*.58,.05,P.dark),0,0,h);if(o.mark)k.put(q,bx(r*.09,r*.5,.1,glow('#e9eceb')),0,r*.42,h);return F.mm(id,q,x,y,{turn:1,zoom:5,...o})};
   /* the first LCD follows the working menu beside the model */
   F.lcd=(id,x,y,w,h,px,draw0,o={})=>{const lead=id=='lcd'&&!A.lead&&(A.lead=1),draw=lead?(g,W,H,s)=>s&&s.scr?ATEMMENU.draw(g,W,H,s.scr):draw0(g,W,H,s):draw0;const q=new T.Group,W=w*s,H=h*sy;if(!o.bare)q.add(rb(W+3,H+3,.5,1.6,P.pit,.1));k.put(q,k.screen(W,H,px,draw),0,0,.6);return F.mm(id,q,x,y,{zoom:7,...o})};
   F.led=(id,x,y,c='#e9eceb',d=1.8)=>F.mm(id,cy(d/2,.5,glow(c),20),x,y,{zoom:5});
   F.fins=(x,y,w,h,z=8)=>[-1,1].forEach(i=>F.mm(null,rb(1.6,h*sy,z,.7,P.key,.4),x+i*w/2,y));

   /* ---- connectors at their real size ---- */
   F.bnc=(id,x,y,o={})=>{const q=new T.Group;q.add(la([[0,0],[8,0],[8,1.2],[7.3,1.6],[0,1.6]],P.nickel));q.add(k.put(q,cy(7,2.2,P.nickel,6),0,0,1.5));q.add(la([[6.2,3],[6.2,5.4],[5.6,5.8],[4.85,5.8],[4.85,14.6],[4.6,15],[4.1,15],[4.1,5]],P.nickel));for(let i=0;i<4;i++)k.put(q,rg(6.35,5.9,.25,P.steel),0,0,3.3+i*.55);q.add(cy(4.1,5.2,P.white));k.put(q,rg(4.05,3.3,8.2,P.steel),0,0,5);k.put(q,cy(2.1,5,P.white),0,0,5);k.put(q,cy(1.15,6.4,P.gold,18),0,0,5);k.put(q,cy(.5,.1,P.pit,12),0,0,11.4);for(const i of [-1,1]){const l=cy(1,1.2,P.nickel,16);l.rotation.y=i*Math.PI/2;k.put(q,l,i*4.7,0,11)}return F.mm(id,q,x,y,{zoom:5,...o})};
   F.hdmi=(id,x,y,o={})=>{const q=new T.Group,f=new T.Group,W=7.5,H=2.75,sh=(a,b,c)=>[[-a,b],[a,b],[a,-b+c],[a-c*1.25,-b],[-a+c*1.25,-b],[-a,-b+c]];
    const out=k.shape(sh(W,H,2.1)),i=k.shape(sh(W-.55,H-.55,1.9));const m=C('hdmi',()=>{out.holes.push(new T.Path(i.getPoints()));return k.ext(out,1.3,'#000000',.08)},P.steel);f.add(m);f.add(pl(sh(W-.4,H-.4,1.95),.12,P.pit));k.put(f,rb(10.6,1.15,.95,.2,P.black,.1),0,.1,.1);for(let n=0;n<19;n++)k.put(f,bx(.24,.18,.06,P.gold),(n-9)*.5,(n%2?-.62:.8)*1,.95);if(o.rot)f.rotation.z=o.rot;q.add(f);return F.mm(id,q,x,y,{zoom:4.5,...o})};
   F.rj=(id,x,y,o={})=>{const q=new T.Group;const s0=(w,h)=>[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],a=k.shape(s0(16.4,14));const hole=[[-5.9,-5.4],[5.9,-5.4],[5.9,2.2],[3.6,2.2],[3.6,3.7],[2,3.7],[2,5],[-2,5],[-2,3.7],[-3.6,3.7],[-3.6,2.2],[-5.9,2.2]];q.add(C('rj',()=>{a.holes.push(new T.Path(k.shape(hole).getPoints()));return k.ext(a,.9,'#000000',.08)},P.steel));q.add(pl(s0(14.5,12.6),.25,P.pit));k.put(q,rb(3.4,2,.35,.2,glow('#1d8f37'),.05),-5.4,4.9,.65);k.put(q,rb(3.4,2,.35,.2,glow('#d9b11f'),.05),5.4,4.9,.65);for(let i=0;i<8;i++)k.put(q,bx(.45,3,.25,P.gold),(i-3.5)*1.02,-3.2,.3);return F.mm(id,q,x,y,{zoom:4.5,...o})};
   F.usbc=(id,x,y,o={})=>{const q=new T.Group;q.add(rb(10.4,4.6,.35,2.2,P.black,.1));k.put(q,C('usb',()=>k.frame(9,3.3,.7,.35,1.6,'#000000'),P.steel),0,0,.1);k.put(q,rb(8.2,2.5,.15,1.2,P.pit,.03),0,0,.35);k.put(q,rb(6.7,.7,.3,.3,P.black,.08),0,0,.45);for(let i=0;i<12;i++)k.put(q,bx(.25,.12,.05,P.gold),(i-5.5)*.5,.37,.7);return F.mm(id,q,x,y,{zoom:4,...o})};
   F.mini=(id,x,y,o={})=>{const q=new T.Group;q.add(la([[1.85,0],[1.85,1.4],[2.3,1.6],[3.7,1.6],[3.9,1.3],[3.9,0]].reverse(),P.dark));q.add(cy(1.85,.05,P.pit));k.put(q,rg(2.05,1.8,.1,P.steel),0,0,1.2);return F.mm(id,q,x,y,{zoom:4,...o})};
   F.trs=(id,x,y,o={})=>{const q=new T.Group;q.add(cy(7.7,1.2,P.dark));k.put(q,cy(6.9,1.8,P.nickel,6),0,0,1.1);k.put(q,rg(5.6,3.4,1,P.nickel),0,0,2.8);k.put(q,cy(3.4,.1,P.pit),0,0,2.85);return F.mm(id,q,x,y,{zoom:4.5,...o})};
   F.rca=(id,x,y,c,o={})=>{const q=new T.Group;q.add(cy(5.6,1,P.nickel,6));k.put(q,la([[4.2,0],[4.2,8],[3.7,8.3],[3.1,8.3],[3.1,1]],P.nickel),0,0,.8);k.put(q,cy(3.1,6.4,S(c,.5,0)),0,0,1);k.put(q,cy(1.6,.1,P.pit),0,0,7.4);k.put(q,rg(1.65,1.35,.2,P.gold),0,0,7.4);return F.mm(id,q,x,y,{zoom:4.5,...o})};
   /* Locking round 12 V input with an outer thread */
   F.dcl=(id,x,y,o={})=>{const q=new T.Group;q.add(cy(6.6,.7,P.dark));q.add(la([[5.5,.5],[5.5,5.6],[5.1,6],[4.1,6],[4.1,1]],P.nickel));for(let i=0;i<5;i++)k.put(q,rg(5.7,5.3,.35,P.steel),0,0,1.2+i*.85);k.put(q,cy(4.1,.1,P.pit),0,0,1);k.put(q,rg(3.1,2.5,3.6,P.steel),0,0,1);k.put(q,cy(1.05,4.2,P.nickel,18),0,0,1);return F.mm(id,q,x,y,{zoom:4.5,...o})};
   /* XLR in a D-size flange. pins 3 to 5; male shows pins; combo adds the 1/4 inch jack */
   const at={3:[[-3.1,1.6],[3.1,1.6],[0,-3.2]],4:[[-3,2],[3,2],[3,-2.4],[-3,-2.4]],5:[[-3.9,.4],[-2.4,-3],[0,-4.1],[2.4,-3],[3.9,.4]]};
   F.xlr=(id,x,y,pins=3,o={})=>{const q=new T.Group;if(o.round)q.add(cy(12.4,1.4,P.black));else{q.add(rb(26,31,1.6,3,P.black,.4));for(const i of [-1,1])k.put(q,A.screw(2.4),i*9.7,i*-11.8,1.5)}
    k.put(q,la([[11.4,0],[11.4,2.2],[10.8,2.8],[9.7,2.8],[9.7,.2]],o.male||o.shiny?P.nickel:P.dark),0,0,1.3);
    k.put(q,cy(9.7,.1,P.pit),0,0,1.45);if(!o.male)k.put(q,cy(o.combo?9:8.2,1.9,P.key),0,0,1.4);
    if(o.combo){k.put(q,cy(3.3,.06,P.pit),0,0,3.3);for(const [a,b] of [[-4.4,.6],[4.4,.6],[0,-4.6]]){k.put(q,cy(2,.06,P.pit),a,b,3.3);k.put(q,cy(.8,.1,P.gold,12),a,b,3.3)}}
    else for(const [a,b] of at[pins])k.put(q,o.male?cy(1.2,6,P.nickel,16):cy(1.35,.08,P.pit,16),a,b,o.male?1.5:3.3);
    if(!o.male){k.put(q,rb(8,5,2.2,1.2,P.steel,.5),0,o.round?10.6:12,1.2);if(!o.noPush)k.put(q,k.text('PUSH',{h:1.3,color:'#22282a'}),0,o.round?10.6:12,3.5)}return F.mm(id,q,x,y,{zoom:5,...o})};
   /* Mains inlet; fuse: drawer below it */
   F.iec=(id,x,y,o={})=>{const q=new T.Group,f=o.fuse;q.add(rb(o.w||30,f?33:25,1.6,2.4,P.black,.4));const g=new T.Group;const o6=(w,h,c)=>[[-w,-h],[w,-h],[w,h-c],[w-c,h],[-w+c,h],[-w,h-c]];g.add(pl(o6(12.4,8.6,5),.2,P.pit));g.add(C('iec',()=>{const a=k.shape(o6(13.2,9.4,5.2));a.holes.push(new T.Path(k.shape(o6(12.2,8.4,4.9)).getPoints()));return k.ext(a,1.2,'#000000',.1)},P.key));for(const [a,b] of [[-7,-1.4],[0,2.6],[7,-1.4]])k.put(g,bx(2,6.4,5,P.steel),a,b,1.2);k.put(q,g,0,f?4.6:0,1.5);
    if(f){k.put(q,rb(24,8.6,.7,1,P.key,.2),0,-10.8,1.5);k.put(q,k.text('USE ONLY WITH A 250V FUSE',{h:1,color:'#cfd3d2'}),0,-13.6,2.3)}return F.mm(id,q,x,y,{zoom:5,...o})};
   F.db=(id,x,y,n=9,o={})=>{const q=new T.Group,w={9:16.9,15:25.2,25:38.9}[n]/2,m=o.male;q.add(rb(w*2+14,12.5,.8,1.5,P.steel,.2));const d=(a,b)=>[[-a+1.4,-b],[a-1.4,-b],[a,b],[-a,b]];k.put(q,pl(d(w,4.2),4.6,P.steel,.3),0,0,.7);k.put(q,pl(d(w-.6,3.7),.15,m?P.pit:P.key),0,0,5.3);const r1=(n+1)/2,r2=(n-1)/2;for(let i=0;i<n;i++){const t=i<r1,c=t?i-(r1-1)/2:i-r1-(r2-1)/2;k.put(q,cy(m?.5:.6,m?.8:.05,m?P.gold:P.pit,12),c*2.76,t?1.4:-1.4,5.5)}for(const i of [-1,1])k.put(q,cy(2.6,4,P.nickel,6),i*(w+4),0,.7),k.put(q,cy(1.3,.05,P.pit,14),i*(w+4),0,4.75);return F.mm(id,q,x,y,{zoom:5,...o})};
   F.sfp=(id,x,y,o={})=>{const q=new T.Group;q.add(C('sfp',()=>k.frame(14.8,10,1.2,.6,.6,'#000000'),P.steel));q.add(rb(13.8,9,.15,.4,P.pit,.03));k.put(q,bx(9,.5,.3,P.gold),0,-2,.2);for(let i=-1;i<2;i++)k.put(q,bx(2,.3,1.1,P.steel),i*4,5.1,.4);return F.mm(id,q,x,y,{zoom:4.5,...o})};
   F.usba=(id,x,y,o={})=>{const q=new T.Group;q.add(C('usba',()=>k.frame(14,6.6,1,.6,.4,'#000000'),P.steel));q.add(rb(13,5.6,.15,.3,P.pit,.03));k.put(q,rb(11.4,2,.5,.2,o.blue?S('#1e58b8',.5,0):P.white,.05),0,1,.2);for(let i=0;i<4;i++)k.put(q,bx(1.1,.1,.4,P.gold),(i-1.5)*2.5,-.1,.35);return F.mm(id,q,x,y,{zoom:4.5,...o})};
   F.usbb=(id,x,y,o={})=>{const q=new T.Group;q.add(C('usbb',()=>k.ext(k.shape([[-6,-5.5],[6,-5.5],[6,3],[3.6,5.5],[-3.6,5.5],[-6,3]]),1,'#000000',.1),P.steel));k.put(q,pl([[-5.2,-4.8],[5.2,-4.8],[5.2,2.7],[3.2,4.8],[-3.2,4.8],[-5.2,2.7]],.1,P.pit),0,0,1);k.put(q,rb(5.6,3.4,.6,.2,P.white,.1),0,0,1);return F.mm(id,q,x,y,{zoom:4.5,...o})};
   return F};
  /* Fader bar: a lever that swings from a pivot under a slot. x,y0,y1: slot in drawing units. */
  A.tbar=(F,id,x,y0,y1,o={})=>{const s=F.s,L=Math.abs(y1-y0)*F.sy,pw=o.pw||28,q=new T.Group;q.add(rb(pw,L+6,1,2,P.pit,.3));k.put(q,rb(4,L,.2,1.5,P.pit,.05),o.sx||4,0,1);for(let i=0;i<(o.n||14);i++)k.put(q,bx(5.6,.55,.1,glow(i<6?'#f4f7f6':'#4d5152')),(o.sx||4)-9.5,(i/((o.n||14)-1)-.5)*L*.86,1.05);const ym=(y0+y1)/2,top=F.mm(null,q,x,ym);
   const h=new T.Group,piv=new T.Group,arm=new T.Group;h.add(piv);piv.position.z=-(o.deep||14)*U;piv.add(arm);arm.scale.setScalar(U);const R=o.len||58;k.put(arm,rb(o.aw||7,9,R,1.5,P.black,.6),0,0,0);const gr=la([[0,-(o.gw||42)/2],[6.1,-(o.gw||42)/2],[6.8,-(o.gw||42)/2+.8],[6.8,(o.gw||42)/2-.8],[6.1,(o.gw||42)/2],[0,(o.gw||42)/2]],P.key,36);gr.rotation.y=Math.PI/2;k.put(arm,gr,o.gx||0,0,R);
   for(const i of [-1,1])k.put(arm,rg(7,6.4,.6,P.dark),0,0,0).visible=false;
   arm.rotation.x=o.ang??.62;h.userData.lever=piv;const p=F.xy(x,ym);k.put(F.g,h,p[0]+(o.sx||4)*U,p[1],0);k.part(id,h,{zoom:8,...F.flat});k.part(id,top,{...F.flat});return h};
  /* Three-axis joystick with a turning head */
  A.joy=(F,id,x,y,o={})=>{const q=new T.Group,f=o.f||1;q.add(la([[0,0],[19,0],[19,1.6],[17.6,2.6],[15.5,2.6],[0,2.6]],P.key,56));for(let i=0;i<5;i++)k.put(q,la([[15-i*1.6,0],[14.6-i*1.6,2.4],[13-i*1.6,2.4]],P.black,48),0,0,2.2+i*1.7);k.put(q,la([[7,0],[7,14],[8.5,17],[11.5,21],[11.5,25],[0,25]],P.key,48),0,0,8);k.put(q,la([[12.2,0],[12.2,26],[11,28],[0,28]],P.key,48),0,0,32);for(let i=0;i<40;i++){const a=i/40*Math.PI*2,p=bx(.7,.7,23,P.black);p.position.set(Math.cos(a)*12.2,Math.sin(a)*12.2,45.5);p.rotation.z=a;q.add(p)}k.put(q,rg(10.6,9.8,.1,P.dark),0,0,60);q.scale.setScalar(f);return F.mm(id,q,x,y,{zoom:8,...o})};
  return A}};
