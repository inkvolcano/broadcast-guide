/* Broadcast guide kit. One call: Guide({...}). Data shape: see CONVENTIONS.md. Needs three.js r128 (global THREE). */
{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),$=(s,r=document)=>r.querySelector(s);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- 3D building blocks. On a face, x is right, y is up and z points out of the device. ---------- */
function Kit(scene){
 const T=THREE,mats={},parts={},k={T,parts,scene};
 k.mat=(c,o={})=>mats[c+JSON.stringify(o)]??=(()=>{const m=new T.MeshStandardMaterial({color:c,roughness:.6,metalness:.1,...o});m.color.convertSRGBToLinear();m.emissive.convertSRGBToLinear();return m})();
 const M=m=>typeof m=='string'?k.mat(m):m;
 k.put=(p,o,x=0,y=0,z=0)=>{o.position.set(x,y,z);p.add(o);return o};
 k.group=(p,x,y,z)=>k.put(p||scene,new T.Group,x,y,z);
 /* A face: 'left' is the main side you look at (+z), then right, front (-x), rear (+x), top, bottom. */
 k.face=(p,side,x=0,y=0,z=0)=>{const g=k.group(p,x,y,z),r={left:[0,0],right:[0,Math.PI],rear:[0,Math.PI/2],front:[0,-Math.PI/2],top:[-Math.PI/2,0],bottom:[Math.PI/2,0]}[side];g.rotation.set(r[0],r[1],0);return g};
 const mesh=(g,m)=>{const o=new T.Mesh(g,M(m));o.castShadow=o.receiveShadow=true;return o};k.mesh=mesh;
 k.box=(w,h,d,m)=>mesh(new T.BoxGeometry(w,h,d),m);
 k.shape=pts=>{const s=new T.Shape;pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s};
 const rr=(w,h,r)=>{const s=new T.Shape,a=w/2,b=h/2;r=Math.min(r,a,b);s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.absarc(a-r,-b+r,r,-Math.PI/2,0);s.lineTo(a,b-r);s.absarc(a-r,b-r,r,0,Math.PI/2);s.lineTo(-a+r,b);s.absarc(-a+r,b-r,r,Math.PI/2,Math.PI);s.lineTo(-a,-b+r);s.absarc(-a+r,-b+r,r,Math.PI,Math.PI*1.5);return s};
 /* Extruded: the back sits at z=0 and the front at z=d.
    three.js turns a clockwise hole round only when the outline is not clockwise. When both are, the walls of the hole come out inside out, so turn that hole here. */
 /* points that almost coincide, where a line meets an arc, would give spikes in the rounded edge */
 const single=(o,C)=>{const q=[];for(const v of o.getPoints(8)){const l=q[q.length-1];if(!l||l.distanceTo(v)>1e-5)q.push(v)}while(q.length>3&&q[0].distanceTo(q[q.length-1])<1e-5)q.pop();return new C(q)};
 k.ext=(s0,d,m,b=.03)=>{const s=single(s0,T.Shape);s.holes=(s0.holes||[]).map(h=>single(h,T.Path));b=Math.min(b,d/3);if(s.holes?.length&&T.ShapeUtils.isClockWise(s.getPoints(8)))s.holes=s.holes.map(h=>{const p=h.getPoints(8);return T.ShapeUtils.isClockWise(p)?new T.Path(p.reverse()):h});const g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:2,curveSegments:8});g.translate(0,0,b);return mesh(g,m)};
 k.plate=(pts,d,m,b)=>k.ext(k.shape(pts),d,m,b);
 k.rbox=(w,h,d,r,m,b)=>k.ext(rr(w,h,r),d,m,b);
 /* A frame: rounded rectangle with a rounded hole. */
 k.frame=(w,h,d,t,r,m)=>{const s=rr(w,h,r),i=rr(w-2*t,h-2*t,Math.max(.01,r-t));s.holes.push(new T.Path(i.getPoints(8)));return k.ext(s,d,m,.01)};
 k.cyl=(r,h,m,o={})=>{const g=new T.CylinderGeometry(o.top??r,r,h,o.seg||36,1,!!o.open);g.rotateX(Math.PI/2);g.translate(0,0,h/2);return mesh(g,m)};
 k.ring=(ro,ri,h,m)=>{const s=new T.Shape;s.absarc(0,0,ro,0,Math.PI*2);const p=new T.Path;p.absarc(0,0,ri,0,Math.PI*2);s.holes.push(p);const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:40});return mesh(g,m)};
 /* Convex body from rings [{x,pts:[[y,z],...]}] along x. */
 /* Hollow round tube, r0 at the back and r1 at the front. */
 k.tube=(r0,r1,ri,h,m)=>{const g=new T.LatheGeometry([[ri,0],[r0,0],[r1,h],[ri,h],[ri,0]].map(p=>new T.Vector2(...p)),48);g.rotateX(Math.PI/2);const o=mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
 k.loft=(rings,m,open)=>{const v=[],n=rings[0].pts.length,q=(a,b,c)=>v.push(...a,...b,...c),P=(r,i)=>{const q=r.pts[(i+n)%n];return [r.x+(q[2]||0),q[0],q[1]]};
  for(let r=0;r<rings.length-1;r++)for(let i=0;i<n;i++){const a=P(rings[r],i),b=P(rings[r],i+1),c=P(rings[r+1],i),d=P(rings[r+1],i+1);q(a,c,b);q(b,c,d)}
  for(const [r,f] of [[rings[0],1],[rings.at(-1),0]].slice(open?1:0))for(let i=1;i<n-1;i++)f?q(P(r,0),P(r,i),P(r,i+1)):q(P(r,0),P(r,i+1),P(r,i));
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
 /* Printed text. h is the letter height in units. */
 k.text=(s,o={})=>{const h=o.h||.12,c=document.createElement('canvas'),g=c.getContext('2d'),f=(o.w||600)+' 44px "Barlow Semi Condensed",Barlow,Arial,sans-serif',L=String(s).split('\n');g.font=f;const w=Math.max(...L.map(l=>g.measureText(l).width))+8;c.width=w;c.height=50*L.length;g.font=f;g.fillStyle=o.color||'#e9eceb';g.textBaseline='middle';g.textAlign=o.align||'center';L.forEach((l,i)=>g.fillText(l,o.align=='left'?4:o.align=='right'?w-4:w/2,50*i+27));
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const sc=h/34,a=w*sc,b=c.height*sc,m=new T.Mesh(new T.PlaneGeometry(a,b),new T.MeshBasicMaterial({map:t,toneMapped:false,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));if(o.align=='left')m.geometry.translate(a/2,0,0);if(o.align=='right')m.geometry.translate(-a/2,0,0);m.userData.ink=1;return m};
 /* A display. draw(ctx,w,h,state) is called again whenever the menu simulator reports a change. */
 k.screens=[];
 k.screen=(w,h,px,draw)=>{const c=document.createElement('canvas');c.width=px;c.height=Math.round(px*h/w);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,toneMapped:false}));m.userData.ink=1;const r=s=>{draw(c.getContext('2d'),c.width,c.height,s||{});t.needsUpdate=true};k.screens.push(r);r();return m};
 /* Ready-made controls. All are groups you can hand to part(). */
 const D='#17191b',G='#8f9698';
 k.btn=(w,h,s,o={})=>{const g=new T.Group;g.add(k.rbox(w,h,o.d||.1,o.r||.05,o.m||D));if(s)k.put(g,k.text(s,{h:o.h||Math.min(.11,h*.42),color:o.c}),0,0,(o.d||.1)+.004);return g};
 k.knob=(r,h,o={})=>{const g=new T.Group,n=o.n||28,b=k.cyl(r*.94,h,o.m||D);g.add(b);for(let i=0;i<n;i++){const a=i/n*Math.PI*2,q=k.box(r*.09,r*.12,h*.9,o.m||D);q.position.set(Math.cos(a)*r*.95,Math.sin(a)*r*.95,h/2);q.rotation.z=a;g.add(q)}if(o.mark!==0)k.put(g,k.box(r*.1,r*.4,.02,'#e9eceb'),0,r*.62,h);return g};
 /* Wheel whose edge sticks out of the panel; it turns up and down. */
 k.wheel=(r,w,o={})=>{const g=new T.Group,i=new T.Group;g.add(i);const c=k.cyl(r,w,o.m||D);c.rotation.y=Math.PI/2;c.position.x=-w/2;i.add(c);for(let n=0;n<30;n++){const a=n/30*Math.PI*2,q=k.box(w*.96,r*.07,r*.09,o.m||D);q.position.set(0,Math.sin(a)*r,Math.cos(a)*r);q.rotation.x=-a;i.add(q)}g.userData.turn=i;return g};
 k.slide=(w,h,o={})=>{const g=new T.Group;g.add(k.rbox(w,h,.03,.04,'#0c0d0e'));if(o.c)k.put(g,k.box(w*.7,h*.4,.012,o.c),0,-(o.at??1)*h*.24,.03);for(let i=-1;i<2;i++)k.put(g,k.box(w*.6,.012,.012,'#0c0d0e'),0,(o.at??1)*h*.24+i*h*.11,.142);const n=k.rbox(w*.78,h*.42,.12,.03,o.m||G);k.put(g,n,0,(o.at??1)*h*.24,.02);g.userData.nub=n;g.userData.h=h*.24;return g};
 k.lever=(o={})=>{const g=new T.Group;g.add(k.ring(.12,.075,.05,'#3b3f42'));g.add(k.cyl(.08,.03,'#0c0d0e'));const s=k.cyl(.034,.24,k.mat('#aeb4b5',{metalness:.8,roughness:.3}),{top:.055});s.rotation.x=o.tilt||0;g.add(s);g.userData.lever=s;return g};
 k.screw=(r=.09)=>{const g=new T.Group;g.add(k.cyl(r,.03,'#5d6365'));g.add(k.put(g,k.cyl(r*.45,.034,'#0c0d0e',{seg:6}),0,0,0));return g};
 k.bnc=(o={})=>{const g=new T.Group;g.add(k.cyl(.3,.06,'#b9bfc0',{seg:6}));g.add(k.cyl(.2,.42,k.mat('#c9cfd0',{metalness:.75,roughness:.3})));k.put(g,k.cyl(.15,.02,'#0c0d0e'),0,0,.41);k.put(g,k.cyl(.04,.05,k.mat('#d9b45a',{metalness:.8,roughness:.3})),0,0,.41);for(const s of [-1,1])k.put(g,k.box(.09,.07,.07,'#c9cfd0'),s*.22,0,.3);return g};
 /* XLR. male: pins in a shell. pins: 3, 4 or 5. */
 k.xlr=(pins=3,o={})=>{const g=new T.Group,r=o.r||.42;g.add(k.ring(r,r*.8,.12,o.m||'#6d7476'));g.add(k.cyl(r*.8,.02,'#0c0d0e'));if(!o.male)k.put(g,k.cyl(r*.72,.09,'#1f2224'),0,0,0);for(let i=0;i<pins;i++){const a=(o.a??.8)+i/pins*Math.PI*2,q=k.cyl(r*.085,o.male?.13:.012,o.male?k.mat('#d9dedf',{metalness:.8,roughness:.25}):'#000000');k.put(g,q,Math.cos(a)*r*.42,Math.sin(a)*r*.42,o.male?.02:.085)}return g};
 /* A cable through points [[x,y,z],...]. */
 k.cable=(pts,r,m)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),48,r,12),m||'#131415');
 /* D-sub socket or plug with n pins in two rows. */
 k.dsub=(w,h,n,o={})=>{const g=new T.Group,q=[[-w/2,h/2],[-w/2+h*.18,-h/2],[w/2-h*.18,-h/2],[w/2,h/2]],a=Math.ceil(n/2);g.add(k.plate(q,.09,k.mat('#b9bdbd',{metalness:.8,roughness:.35}),.02));k.put(g,k.plate(q.map(([x,y])=>[x*.9,y*.78]),.02,'#0c0d0e',.004),0,0,.08);for(let i=0;i<n;i++){const t=i<a,c=t?a:n-a,j=t?i:i-a;k.put(g,k.cyl(h*.055,.02,k.mat('#d9b45a',{metalness:.8,roughness:.3}),{seg:8}),(j-(c-1)/2)*(w*.8/a),t?h*.16:-h*.16,.09)}for(const x of [-1,1])k.put(g,k.cyl(h*.2,.08,'#b9bdbd',{seg:6}),x*(w/2+h*.35),0,0);return g};
 k.rj45=()=>{const g=new T.Group;g.add(k.frame(.6,.56,.05,.04,.03,'#a4abad'));g.add(k.box(.52,.48,.02,'#050606'));for(let i=0;i<8;i++)k.put(g,k.box(.025,.16,.02,'#d9b45a'),-.14+i*.04,-.12,.02);for(const x of [-.2,.2])k.put(g,k.box(.08,.06,.03,'#2fbf4a'),x,.19,.02);return g};
 k.jack=(r=.13)=>{const g=new T.Group;g.add(k.ring(r,r*.5,.05,'#a4abad'));g.add(k.cyl(r*.5,.01,'#000000'));return g};
 k.usbc=()=>{const g=new T.Group;g.add(k.frame(.36,.15,.05,.03,.07,'#a4abad'));g.add(k.rbox(.3,.09,.012,.04,'#000000',0));k.put(g,k.box(.2,.02,.03,'#5d6365'),0,0,.015);return g};
 k.port=(w,h,m)=>{const g=new T.Group;g.add(k.frame(w,h,.05,.03,.04,m||'#a4abad'));g.add(k.rbox(w-.05,h-.05,.012,.02,'#000000',0));return g};
 k.round=(r,n)=>{const g=new T.Group;g.add(k.ring(r,r*.76,.13,'#8f9698'));g.add(k.cyl(r*.76,.05,'#0c0d0e'));for(let i=0;i<n;i++){const q=i<n*.7?[r*.55,i/(n*.7)]:[r*.22,(i-n*.7)/(n*.3)],a=q[1]*Math.PI*2;k.put(g,k.cyl(r*.07,.02,'#d9b45a',{seg:10}),Math.cos(a)*q[0],Math.sin(a)*q[0],.05)}return g};
 /* Something you can put on or take off, such as a handle. Declared in Guide({extras}). */
 k.extras={};k.extra=(id,obj,hides)=>{((k.extras[id]??={on:[],off:[]})[hides?'off':'on']).push({obj,home:obj.parent});return obj};
 /* Register a clickable control. o.zoom sets how close the camera flies. */
 k.part=(id,obj,o={})=>{obj.traverse(m=>{m.userData.part=id;if(m.isMesh&&!m.userData.ink)m.material=m.material.clone()});(parts[id]??=[]).push({obj,o,z0:obj.position.clone()});return obj};
 return k}

/* ---------- working menu ----------
 Built from the same records as the setting list. Give an item `v` and it can be changed:
  v:['A','B']            choices            v:'on' | 'off'     switch
  v:{r:[min,max,step],u:'K'}  value         v:'text:Default'   text field
  v:'act' | 'act:Message'     button        v:'info:12.4 V'    read only
 vp = page that gives the range of a value (without it the value cannot be changed). d = value at the start, dp = page that documents it (without it the start is a dash), pg = page (or `at:'page 2'`), bar = label on the picture, fx = what it does to the picture. */
/* values kept in a table apart from the texts: {tab:{setting: props | [several lines] | record=>props}} */
function withValues(M,W){for(const t of M.tabs){const w=W[t.n]||{};t.items=t.items.flatMap(q=>{let x=w[q.n];if(typeof x=='function')x=x(q);return !x?[q]:Array.isArray(x)?x.map(y=>({...q,opts:undefined,...y})):[{...q,...x}]})}return M}
function Live(el,D,{pages,pick,state}){
 if(D.menus.live.tiles)return Tiles(el,D,{pages,pick,state,Live,esc}); /* kit/tiles.js */
 /* Facts only. live.layout = page(s) of an official picture that the drawn screen matches row by row.
    live.order = page(s) that give the tabs and settings, without a match in looks: then it is a plain form, not a screen.
    Neither: nothing is drawn. */
 if(D.menus.live===true||(D.menus.live.layout==null&&D.menus.live.order==null)){el.innerHTML='<p class="lm-n">The manual lists these settings but no official picture of the menu screen has been checked for this guide, so the layout is not drawn. The documented settings are in the list.</p>';return {act(){},go(){}}}
 const L0=D.menus.live,plain=L0.layout==null,L=plain?{...L0,pic:false,open:1,keys:[]}:L0,skin=plain?'touch':L0.skin||'touch',touch=skin=='touch',tabs=D.menus.tabs,mt=tabs.map((t,i)=>i).filter(i=>(plain||!tabs[i].home)&&(!L0.only||tabs[i].items.some((x,j)=>L0.only(i+'.'+j)))),hm=plain?-1:tabs.findIndex(t=>t.home);
 const V={},all=tabs.flatMap((t,ti)=>t.items.map((x,i)=>({x,ti,i,id:ti+'.'+i}))).filter(q=>!L0.only||L0.only(q.id)),kind=x=>{const v=x.v;return v==null?'none':Array.isArray(v)?'list':typeof v=='object'?(x.vp==null?'none':'num'):v=='on'||v=='off'?'sw':v.split(':')[0]};
 const key=q=>q.x.id||(q.x.go&&q.x.v!=null&&all.find(a=>a.x.go==q.x.go&&a.x.v!=null&&JSON.stringify(a.x.v)==JSON.stringify(q.x.v))?.id)||q.id;
 for(const q of all){const x=q.x,k=kind(x),K=key(q);q.k=k;q.key=K;if(K in V&&V[K]!==undefined)continue;V[K]=x.dp==null&&k!='act'?undefined:k=='list'?(typeof x.d=='number'&&!x.v.includes(x.d)?x.v[x.d]:x.d??x.v[0]):k=='num'?x.d??x.v.r[0]:k=='sw'?x.v=='on':k=='text'||k=='info'?x.v.slice(k.length+1):null}
 const at=(ti,i)=>all.find(q=>q.ti==ti&&q.i==i),show=q=>V[q.key]===undefined&&q.k!='none'&&q.k!='act'?'–':q.k=='sw'?(V[q.key]?'On':'Off'):q.k=='num'?(+V[q.key]).toFixed((String(q.x.v.r[2]).split('.')[1]||'').length)+(q.x.v.u||''):V[q.key]??'';
 const pgk=x=>String(x.pg||(/^page \d+/i.exec(x.at||'')||[''])[0].toLowerCase()),pgs=t=>[...new Set(all.filter(q=>q.ti==t).map(q=>pgk(q.x)))];
 const S={o:L.open?1:0,t:touch?mt[0]:null,p:0,r:0,e:0,msg:'',quick:null,rec:0};
 const list=()=>S.t==null?mt.map(i=>({tab:i})):touch?all.filter(q=>q.ti==S.t&&pgk(q.x)==pgs(S.t)[S.p]):all.filter(q=>q.ti==S.t);
 const cur=()=>S.quick||(S.o&&S.t!=null&&list()[S.r])||null;
 const fxv=n=>{const q=all.find(q=>q.x.fx==n&&q.k!='none');return q?V[q.key]:undefined},num=v=>{const m=/-?\d+(\.\d+)?/.exec(v??'');return m?+m[0]:NaN};
 const step=(q,d)=>{const x=q.x,K=q.key;if(V[K]===undefined){V[K]=q.k=='list'?x.v[d>0?0:x.v.length-1]:q.k=='num'?x.v.r[d>0?0:1]:true;return}if(q.k=='list'){const n=x.v.length,i=x.v.indexOf(V[K]);V[K]=x.v[touch?Math.max(0,Math.min(n-1,i+d)):(i+d+n)%n]}else if(q.k=='num'){const [a,b,s]=x.v.r;V[K]=+Math.max(a,Math.min(b,+V[K]+d*s)).toFixed(4)}else if(q.k=='sw')V[K]=!V[K]};
 const run=q=>{S.msg='On the device this button does the following. '+q.x.what};
 el.innerHTML=`<div class="lm ${skin}${plain?' plain':''}${L.side?' side':''}"><div class="lm-s">${L.pic===false?'':'<canvas width="960" height="540" aria-hidden="true"></canvas>'}<div class="lm-u"></div></div><div class="lm-k"></div><p class="lm-n">${esc(L.note||(plain?'Try the settings here. This is a plain list, not a picture of the device screen. Tabs, names and options are from the manual.':'Practice copy. The screen follows the picture in the manual, and the names and options are from the manual.'))} A dash means the manual does not give the start value.</p>${pages(L.layout??L.order)}<div class="lm-x" aria-live="polite"></div></div>`;
 const U=el.querySelector('.lm-u'),X=el.querySelector('.lm-x'),C=el.querySelector('canvas');
 const keys=L.keys||(touch?[['MENU','menu'],['REC','rec']]:[['MENU','menu'],['▲','up'],['▼','down'],['SET','ok'],['BACK','back']]);
 el.querySelector('.lm-k').innerHTML=(L.keyNote?`<span>${esc(L.keyNote)}</span>`:'')+keys.map(([t,a])=>`<button data-lk="${esc(a)}">${esc(t)}</button>`).join('');
 const ctl=(q,n)=>{const a=`data-q="${q.id}"`,l=esc(q.x.n);
  if(q.k=='sw')return `<button class="sw${V[q.key]===undefined?' na':''}" role="switch" aria-checked="${!!V[q.key]}" aria-label="${l}${V[q.key]===undefined?', start value not documented':''}" ${a} data-d="1"><i></i></button>`;
  if(q.k=='num'&&touch){const [mi,ma,s]=q.x.v.r;return `<span class="nu"><output>${esc(show(q))}</output><input type="range" aria-label="${l}" min="${mi}" max="${ma}" step="${s}" value="${V[q.key]??mi}" ${a}></span>`}
  if(q.k=='list'||q.k=='num')return `<span class="st"><button ${a} data-d="-1" aria-label="${l}, previous">◀</button><output>${esc(show(q))}</output><button ${a} data-d="1" aria-label="${l}, next">▶</button></span>`;
  if(q.k=='text')return `<input class="tx" aria-label="${l}" value="${esc(V[q.key]??'')}" placeholder="–" ${a}>`;
  if(q.k=='act')return `<button class="do" ${a} data-run="1">${esc(q.x.do||'Select')}</button>`;
  if(q.k=='info')return `<output>${esc(show(q))}</output>`;return `<button class="do" ${a} data-row="${n}" aria-label="About ${l}">i</button>`};
 const bars=()=>all.filter(q=>q.x.bar),big=q=>`<button data-bar="${q.id}" aria-label="${esc(q.x.n)}, ${esc(show(q))}"><small>${esc(q.x.bar)}</small><b>${esc(show(q)||'–')}</b></button>`;
 function ui(){
  const L1=list();S.r=Math.min(S.r,Math.max(0,L1.length-1));let h='';
  if(touch){
   if(S.o){const P=S.t==hm?[pgs(hm)[0]]:pgs(S.t);h=`<div class="mn"><div class="tb">${hm>=0&&S.t==hm?`<b>${esc(tabs[hm].n)}</b>`:mt.map((i,j)=>`<button data-t="${i}" aria-pressed="${i==S.t}" aria-label="${esc(tabs[i].n)}">${L.side?L.side[j]:esc(tabs[i].n)}</button>`).join('')}<button class="cl" data-lk="menu" aria-label="Close the menu">✕</button></div><div class="rw">${L.side?`<h4>${esc(tabs[S.t].n)}</h4>`:''}${L1.map((q,n)=>`<div class="${n==S.r?'on':''}"><button class="nm" data-row="${n}">${esc(q.x.n)}</button>${ctl(q,n)}</div>`).join('')}</div>${pgs(S.t).length>1?`<div class="pn"><button data-p="-1" ${S.p?'':'disabled'} aria-label="Previous page">◀</button><span>${esc(pgs(S.t)[S.p]||'page 1')} of ${pgs(S.t).length}</span><button data-p="1" ${S.p<pgs(S.t).length-1?'':'disabled'} aria-label="Next page">▶</button></div>`:''}</div>`}
   else{h=fxv('clean')===true?'':`<div class="br">${hm>=0?`<button data-hm="1" aria-label="${esc(tabs[hm].n)}">☰</button>`:''}${bars().map(big).join('')}</div>`;h+=`<div class="bt"><span class="tc ${S.rec?'rec':''}">${S.rec?'● REC 00:00:12:08':'00:00:00:00'}</span></div>`;if(S.quick)h+=`<div class="qk"><b>${esc(S.quick.x.n)}</b>${ctl(S.quick,0)}<button data-cq="1" aria-label="Close">✕</button></div>`}}
  else if(S.o){const n=L.rows||(skin=='lcd'?4:9),a=Math.max(0,Math.min(S.r-(n>>1),L1.length-n));h=`<div class="mn"><div class="ti">${esc(S.t==null?L.title||D.menus.title||'Menu':tabs[S.t].n)}<span>${S.r+1}/${L1.length}</span></div><div class="rw">${L1.slice(a,a+n).map((q,j)=>{const i=a+j,t=q.tab!=null;return `<button class="${i==S.r?'on':''} ${i==S.r&&S.e?'ed':''}" data-row="${i}"><span>${i==S.r&&!S.e?'▶':' '} ${esc(t?tabs[q.tab].n:q.x.n)}</span><b>${t?'›':q.k=='act'?'‹'+esc(q.x.do||'run')+'›':esc(show(q))}</b></button>`}).join('')}</div></div>`}
  else h=`<div class="hm">${(L.idle||bars().map(q=>q.x.bar+' '+show(q))).map(t=>`<span>${esc(t)}</span>`).join('')}</div>`;
  if(S.msg)h+=`<div class="ms"><p>${esc(S.msg)}</p><button data-ok="1">OK</button></div>`;
  const f=el.contains(document.activeElement)?document.activeElement:null,sg=f&&[...f.attributes].filter(a=>a.name.startsWith('data-')).map(a=>`[${a.name}="${CSS.escape(a.value)}"]`).join(''),sc=U.querySelector('.rw')?.scrollTop;
  U.innerHTML=h;const rw=U.querySelector('.rw');if(rw&&sc&&!S.new)rw.scrollTop=sc;S.new=0;if(sg)U.querySelector((f.tagName=='INPUT'?'input':'')+sg)?.focus({preventScroll:true});
  const q=cur();X.innerHTML=q?`<h3>${esc(q.x.n)}</h3><p>${esc(q.x.what)}</p>${q.x.opts?`<p><b>Options:</b> ${esc(q.x.opts)}</p>`:''}${q.x.warn?`<p><b>Watch out:</b> ${esc(q.x.warn)}</p>`:''}${q.k=='none'?`<p class="no">${q.x.v&&q.x.v.r?'No documented range for this setting, so it cannot be changed here.':'This working copy does not simulate this one.'}</p>`:''}${pages(q.x.p)}`:`<p>${esc(L.hint||(touch?'Tap a value on the picture to change it, or open the menu. Tap a setting to read what it does.':'Open the menu, then use the buttons or tap a line. Each setting is explained here.'))}</p>`;
  draw();state?.({menu:!!S.o,tab:S.t==null?null:tabs[S.t].n,rec:!!S.rec,row:S.r,values:Object.fromEntries(all.filter(q=>q.k!='none').map(q=>[q.x.id||q.x.fx||q.x.n,V[q.key]]))})}
 const said=()=>{const q=cur();if(q)pick(q.ti,q.i)};
 function act(a){S.msg='';const T=S.t==null,q=!T&&list()[S.r];
  if(plain&&/^(menu|close|rec|back)$/.test(a))return;if(a=='menu'){S.quick=null;if(S.o&&!T&&!touch){S.t=null;S.r=0;S.e=0;S.o=0}else{S.o=+!S.o;if(S.o){S.t=touch?mt[0]:null;S.p=S.r=S.e=0;S.new=1}}}
  else if(a=='rec'){S.rec=+!S.rec;if(touch){S.o=0;S.quick=null}}
  else if(a=='close'){S.o=0;S.quick=null}
  else if(a.startsWith('press:')){const x=all.find(q=>q.x.go==a.slice(6)&&q.k!='none');if(x){step(x,1);S.o=0;S.quick=touch?x:null}}
  else if(S.o&&(a=='up'||a=='down')){const d=a=='up'?-1:1;if(S.e)step(q,L.flip?-d:-d);else S.r=(S.r+d+list().length)%list().length}
  else if(S.o&&(a=='left'||a=='right')&&!T)step(q,a=='left'?-1:1);
  else if(a=='ok'){if(!S.o){S.o=1;S.r=0}else if(T){S.t=mt[S.r];S.r=0}else if(S.e)S.e=0;else if(q.k=='act')run(q);else if(q.k=='sw')step(q,1);else if(q.k=='list'||q.k=='num')S.e=1}
  else if(a=='back'&&S.o){if(S.e)S.e=0;else if(!T&&!touch){S.r=mt.indexOf(S.t);S.t=null}else S.o=0}
  ui();said()}
 function go(g){const q=/^\d+\.\d+$/.test(g)?at(...g.split('.').map(Number)):all.find(q=>q.x.go==g);S.msg='';S.e=0;if(!q)return;if(L.side&&tabs[q.ti].home)return;if(touch&&!plain&&q.x.bar&&q.ti==hm){S.o=0;S.quick=q}else{S.o=1;S.quick=null;S.t=q.ti;S.p=touch?pgs(q.ti).indexOf(pgk(q.x)):0;S.r=list().indexOf(q);S.new=1}ui();if(S.o&&touch)U.querySelector('.rw .on')?.scrollIntoView?.({block:'nearest'})}
 el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;e.stopPropagation();
  if(d.lk)return act(d.lk);if(d.ok)S.msg='';else if(d.t){S.t=+d.t;S.p=S.r=0;S.new=1}else if(d.p){S.p+=+d.p;S.r=0;S.new=1}else if(d.hm){S.o=1;S.t=hm;S.p=S.r=0;S.quick=null;S.new=1}else if(d.cq)S.quick=null;else if(d.bar){const q=at(...d.bar.split('.').map(Number));S.quick=S.quick==q?null:q}
  else if(d.q&&(d.d||d.run)){const q=at(...d.q.split('.').map(Number));if(S.o)S.r=Math.max(0,list().indexOf(q));d.run?run(q):step(q,+d.d)}
  else if(d.row){const r=+d.row;if(!touch){if(S.t==null||S.r==r){S.r=r;return act('ok')}S.e=0}S.r=r}
  ui();said()});
 el.addEventListener('input',e=>{const i=e.target,d=i.dataset;if(!d.q)return;const q=at(...d.q.split('.').map(Number));V[q.key]=i.type=='range'?+i.value:i.value;if(i.type=='range'){i.previousElementSibling.textContent=show(q);draw()}});
 el.addEventListener('change',e=>{if(e.target.dataset.q){const q=at(...e.target.dataset.q.split('.').map(Number));if(S.o)S.r=Math.max(0,list().indexOf(q));ui();said()}});
 /* the picture: shows what the settings with `fx` do */
 let base=null;
 function draw(){if(!C)return;const w=960,h=540,g=C.getContext('2d');
  if(!base){base=document.createElement('canvas');base.width=w;base.height=h;const b=base.getContext('2d'),s=b.createLinearGradient(0,0,0,340);s.addColorStop(0,'#5d86ad');s.addColorStop(1,'#d9c7a6');b.fillStyle=s;b.fillRect(0,0,w,h);b.fillStyle='#fffbe8';b.beginPath();b.arc(760,130,52,0,7);b.fill();b.fillStyle='#55705c';b.beginPath();b.moveTo(0,330);b.lineTo(190,215);b.lineTo(380,330);b.lineTo(620,240);b.lineTo(960,335);b.lineTo(960,540);b.lineTo(0,540);b.fill();b.fillStyle='#6f7f4c';b.fillRect(0,335,w,205);b.fillStyle='#8b5a3c';b.fillRect(90,260,120,120);b.fillStyle='#5b2f22';b.beginPath();b.moveTo(75,262);b.lineTo(150,205);b.lineTo(225,262);b.fill();b.fillStyle='#f2e3a8';b.fillRect(130,290,38,34);
   b.fillStyle='#2d3f63';b.beginPath();b.ellipse(480,560,130,190,0,0,7);b.fill();b.fillStyle='#c8906c';b.fillRect(455,325,50,60);b.beginPath();b.ellipse(480,275,58,72,0,0,7);b.fill();b.fillStyle='#3a261c';b.beginPath();b.ellipse(480,232,62,40,0,Math.PI,0);b.fill();b.fillStyle='#1c1512';b.fillRect(455,268,10,7);b.fillRect(496,268,10,7);b.fillRect(466,312,30,4)}
  if(fxv('bars')===true){const c=['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'];c.forEach((x,i)=>{g.fillStyle=x;g.fillRect(i*w/7,0,w/7+1,h)});return}
  const iso=num(fxv('iso')),gn=num(fxv('gain')),fs=num(fxv('iris')),nd=num(fxv('nd')),sh=num(fxv('shutter'));let ev=0;if(iso)ev+=Math.log2(iso/(L.iso||800));if(!isNaN(gn))ev+=gn/6;if(fs)ev-=2*Math.log2(fs/(L.iris||4));if(sh&&sh<=360&&!/\//.test(fxv('shutter')))ev+=Math.log2(sh/180);if(nd)ev-=nd;
  const br=Math.max(.12,Math.min(4,2**(ev*.6)));g.filter=`brightness(${br})${fxv('mono')===true?' saturate(0)':''}`;g.drawImage(base,0,0);g.filter='none';
  const K=num(fxv('wb'));if(K){const t=Math.max(-1,Math.min(1,Math.log2(K/(L.wb||5600))));g.globalCompositeOperation='soft-light';g.fillStyle=t>0?`rgba(255,140,30,${t*.8})`:`rgba(40,110,255,${-t*.8})`;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over'}
  const ti=num(fxv('tint'));if(ti){g.fillStyle=ti>0?`rgba(255,0,200,${Math.min(.3,ti/160)})`:`rgba(0,255,60,${Math.min(.3,-ti/160)})`;g.fillRect(0,0,w,h)}
  const Z=fxv('zebra'),P=fxv('peak'),F=fxv('false'),N=v=>v===true||(typeof v=='string'&&!/^(off|none)$/i.test(v));
  if(N(Z)||N(F)||N(P)){const im=g.getImageData(0,0,w,h),a=im.data,b=new Uint8ClampedArray(a),lv=(num(fxv('zebraLevel'))||num(Z)||95)*2.55,pc={red:[255,30,30],green:[40,255,60],blue:[60,120,255],white:[255,255,255],black:[0,0,0]}[String(fxv('peakColor')||'green').toLowerCase()]||[40,255,60];
   for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=(y*w+x)*4,Y=b[i]*.3+b[i+1]*.59+b[i+2]*.11;
    if(N(F)){const c=Y<18?[90,20,140]:Y<45?[30,60,200]:Y>248?[230,20,20]:Y>232?[240,220,40]:Y>96&&Y<116?[60,190,70]:Y>146&&Y<166?[240,130,170]:[Y,Y,Y];a[i]=c[0];a[i+1]=c[1];a[i+2]=c[2]}
    if(N(P)){const j=i+w*4,e=Math.abs(b[i]-b[i+4])+Math.abs(b[i]-b[j])+Math.abs(b[i+1]-b[i+5])+Math.abs(b[i+1]-b[j+1]);if(e>38){a[i]=a[i+4]=pc[0];a[i+1]=a[i+5]=pc[1];a[i+2]=a[i+6]=pc[2]}}
    if(N(Z)&&Y>=lv&&(x+y)%14<5){a[i]=a[i+1]=a[i+2]=20}}g.putImageData(im,0,0)}
  const G=fxv('guide'),on=fxv('guideOn');if(N(G)&&on!==false){const m=/([\d.]+)\s*:\s*([\d.]+)/.exec(G),r=m?m[1]/m[2]:0,op=(num(fxv('guideOpacity'))||50)/100;if(r){g.fillStyle=`rgba(0,0,0,${op})`;const wd=r*h;if(wd<w){g.fillRect(0,0,(w-wd)/2,h);g.fillRect((w+wd)/2,0,(w-wd)/2,h)}else{const hh=w/r;g.fillRect(0,0,w,(h-hh)/2);g.fillRect(0,(h+hh)/2,w,(h-hh)/2)}}}
  g.strokeStyle='#ffffffd0';g.lineWidth=2;const s=fxv('safe');if(N(s)&&s!==false){const q=(num(fxv('safeSize'))||num(s)||90)/100;g.strokeRect(w*(1-q)/2,h*(1-q)/2,w*q,h*q)}
  const R=fxv('grid');if(N(R)&&fxv('gridOn')!==false){const t=String(R).toLowerCase(),l=(a,b,c,d)=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};if(R===true||/third/.test(t))for(const i of [1,2]){l(w*i/3,0,w*i/3,h);l(0,h*i/3,w,h*i/3)}if(/cross/.test(t)){l(w/2-26,h/2,w/2+26,h/2);l(w/2,h/2-26,w/2,h/2+26)}if(/dot/.test(t)){g.fillStyle='#fff';g.beginPath();g.arc(w/2,h/2,5,0,7);g.fill()}if(/horizon/.test(t))l(w/2-150,h/2,w/2+150,h/2)}
  const B=num(fxv('bright'));if(!isNaN(B)&&B<100){g.fillStyle=`rgba(0,0,0,${(1-B/100)*.75})`;g.fillRect(0,0,w,h)}}
 ui();return {act,go}}

let live=null;
/* models: one page for several devices. m:['id'] on a control, group or menu item limits it to those models. */
async function Guide(D0,want){
 /* names on the model are drawn once, so wait for the typeface first */
 if(!Guide.font){Guide.font=1;await Promise.race([Promise.all(['600 44px "Barlow Semi Condensed"','600 16px Barlow'].map(f=>document.fonts?.load?.(f))).catch(()=>{}),new Promise(r=>setTimeout(r,2500))])}
 live?.();const off=new AbortController,on=(t,e,f,o={})=>t.addEventListener(e,f,{...o,signal:off.signal});
 let D=D0;if(D0.models){let id=want;if(!id)try{id=localStorage.getItem('guide-model-'+D0.title)}catch(e){}const m=D0.models.find(m=>m.id==id)||D0.models[0],ok=x=>!x.m||x.m.includes(m.id);try{localStorage.setItem('guide-model-'+D0.title,m.id)}catch(e){}
  D={...D0,...m.over,model:m.id,controls:(m.over?.controls||D0.controls).filter(ok)};D.groups=(m.over?.groups||D0.groups).filter(g=>ok(g)&&D.controls.some(c=>c.g==g.id));if(D.menus)D.menus={...D.menus,tabs:D.menus.tabs.filter(ok).map(t=>({...t,items:t.items.filter(ok)})).filter(t=>t.items.length)};if(D.menus&&!D.menus.tabs.length)D.menus=null;D.gaps=(D.gaps||[]).filter(g=>typeof g=='string'||ok(g)).map(g=>g.t||g)}
 const url=p=>D.manual.page?D.manual.page(p):D.manual.url+'#page='+(p+(D.manual.offset||0)),by=Object.fromEntries(D.controls.map(c=>[c.id,c])),grp=Object.fromEntries(D.groups.map(g=>[g.id,g]));
 const plab=n=>D.manual.label?esc(D.manual.label(n)):`page ${n}`,plist=c=>{const a=[].concat(c.p??[]);return !a.length?(c.ref?esc(c.ref.s||c.ref.n):''):D.manual.label?a.map(plab).join(', '):'p. '+a.join(', ')};
 const pages=(p,ref)=>{const a=[].concat(p??[]);return (a.length?`<div class="pg"><b>${esc(D.manual.word||'Manual')}:</b> ${a.map(n=>`<a href="${url(n)}" target="_blank" rel="noopener">${plab(n)}</a>`).join('')}</div>`:'')+(ref?`<div class="pg"><b>${esc(ref.t)}</b> <a href="${esc(ref.u)}" target="_blank" rel="noopener">${esc(ref.n)}</a></div>`:'')};
 const order=D.groups.flatMap(g=>D.controls.filter(c=>c.g==g.id));
 const items=(D.menus?.tabs||[]).flatMap((t,ti)=>t.items.map((x,i)=>({...x,ti,i,t:t.n})));
 $('#app').innerHTML=`<header class="top"><div><h1>${esc(D.title)}</h1><p>${esc(D.intro)}</p>${D0.models?`<div class="mods" role="group" aria-label="Model">${D0.models.map(m=>`<button data-model="${m.id}" aria-pressed="${m.id==D.model}">${esc(m.n)}</button>`).join('')}</div>`:''}</div><div class="hr"><button id="theme" aria-label="Switch between light and dark"></button><a class="man" href="${esc(D.manual.url)}" target="_blank" rel="noopener">${esc(D.manual.name)}</a></div></header>
 <section class="work" aria-label="3D model"><div class="stage" id="stage"><canvas id="gl" aria-label="3D model of the ${esc(D.title)}. Every control is also in the list below."></canvas><div class="wires" id="wires" aria-hidden="true"><svg></svg><div></div></div><div class="tag" id="hov" hidden></div><div class="tag sel" id="tag" hidden></div>${D.door?`<button class="door" id="door"></button>`:''}${D.extras?`<div class="xs" role="group" aria-label="Accessories"><span>Attach</span>${D.extras.map(x=>`<button data-x="${x.id}">${esc(x.n)}</button>`).join('')}</div>`:''}<div class="views" role="group" aria-label="Views"><button id="arrows" class="wb" aria-pressed="false"><svg viewBox="0 0 20 14" aria-hidden="true"><path d="M1 7h15M11 2l6 5-6 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>Names</button>${Object.entries(D.views).map(([i,v])=>`<button data-view="${i}">${esc(v.n)}</button>`).join('')}</div>${D.unsure?.length?`<details class="uns"><summary>Not confirmed</summary><p>These parts of the 3D model are not shown in any official drawing:</p><ul>${D.unsure.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></details>`:''}<div class="load" id="load">Building the model…</div></div>
 <div class="panel" id="panel"><div class="find"><input id="q" type="search" autocomplete="off" aria-label="Search controls and menu settings" placeholder="Search, e.g. ${esc(D.example||'white balance')}"></div><div class="card" id="card" aria-live="polite"></div><div class="nav"><button id="prev">Previous</button><button id="next">Next</button></div></div></section>
 ${D.menus?`<section class="band menus" id="menus"><h2>${esc(D.menus.title||'Menus')}</h2><p>${esc(D.menus.intro||'')}</p><div class="mg ${D.menus.frame||D.menus.live?'':'nosim'}">${D.menus.frame?`<div class="sim"><iframe id="sim" ${(f=>{const m=/^([\w-]+\.html)(\?[^#]*)?(.*)$/.exec(f);return m&&window.__sims?.[m[1]]?`name="sim:${m[1]}@${window.__dir||""}" src="${esc((window.__dir?location.pathname.split("/").pop():"index.html")+(m[2]||"?sim")+m[3])}"`:`src="${esc(f)}"`})(D.menus.frame)} title="Working menu"></iframe></div>`:D.menus.live?`<div class="sim" id="live" role="region" aria-label="Working menu"></div>`:''}<div><div class="tabs" role="tablist">${D.menus.tabs.map((t,i)=>`<button role="tab" data-tab="${i}">${esc(t.n)}</button>`).join('')}</div><div class="set" id="set"></div></div></div></section>`:''}
 <section class="band" id="list"><h2>All controls and connections</h2><div class="list">${D.groups.map(g=>`<section><h3>${esc(g.n)}</h3>${D.controls.filter(c=>c.g==g.id).map(c=>`<button data-id="${c.id}"><span>${esc(c.n)}</span><span>${plist(c)}</span></button>`).join('')}</section>`).join('')}</div></section>
 <section class="band end" id="sources"><div class="two"><div><h2>Sources</h2><p>Everything here comes from the ${esc((D.manual.word||'manual').toLowerCase())}${D.sources?'s':''} below, put in our own words. ${D.manual.note?esc(D.manual.note):`Page links open the PDF on the maker's site${D.manual.size?'; it is about '+esc(D.manual.size)+', so the first one takes a while':''}.`}</p><ul><li><a href="${esc(D.manual.url)}" target="_blank" rel="noopener">${esc(D.manual.name)}</a>, ${esc(D.manual.date)}</li>${(D.sources||[]).map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.n)}</a></li>`).join('')}</ul></div><div><h2>Good to know</h2><ul>${(D.gaps||[]).map(g=>`<li>${esc(g)}</li>`).join('')}<li>${esc(D.modelNote||"The model is built from the manual's drawings. Sizes and placement are approximate.")}</li><li>This is an independent learning aid, not a product of ${esc(D.maker)}.</li></ul></div></div></section>`;

 /* light and dark: follows the system or the page around it until someone presses the button */
 {const r=document.documentElement,b=$('#theme'),dark=()=>r.dataset.theme?r.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches,show=()=>{b.textContent=dark()?'Light mode':'Dark mode'};show();
  on(b,'click',()=>{r.dataset.theme=dark()?'light':'dark';show()});const mo=new MutationObserver(show);mo.observe(r,{attributes:true,attributeFilter:['data-theme']});off.signal.addEventListener('abort',()=>mo.disconnect());on(matchMedia('(prefers-color-scheme:dark)'),'change',show)}
 /* ---------- panel ---------- */
 let sel=null,tab=0,mi=null,state={};
 const box=$('#live'),sim=$('#sim')||box;let lv=null;const send=m=>lv?(m.go!=null?lv.go(m.go):lv.act(m.act)):sim?.contentWindow?.postMessage({guide:m},'*');
 const pos=p=>p?`<dl>${p.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>`:'';
 function card(){const c=by[sel];$('#card').innerHTML=c?`<div><div class="g">${esc(grp[c.g].n)}</div><h2>${esc(c.n)}</h2></div>${c.label?`<div>Marked on the device: <span class="pl">${esc(c.label)}</span></div>`:''}<p>${esc(c.what)}</p>${c.use?`<p>${esc(c.use)}</p>`:''}${pos(c.pos)}${pos(c.spec)}${c.warn?`<div class="warn"><b>Watch out.</b> ${esc(c.warn)}</div>`:''}${c.est?`<p class="est"><b>Not confirmed on the 3D model:</b> ${esc(c.est)}</p>`:''}${Array.isArray(c.try)&&sim?`<div class="try">${c.try.map((t,i)=>`<button data-try="${i}">${esc(t[0])}</button>`).join('')}</div>`:''}${c.go&&sim?`<button class="jump" data-go="${esc(c.go)}">Show in the menu</button>`:c.go&&items.some(x=>x.go==c.go)?`<button class="jump" data-list="${esc(c.go)}">Show the setting</button>`:''}${pages(c.p,c.ref)}`:`<h2>${esc(D.start?.n||'Pick a control')}</h2><p>${esc(D.start?.what||'Drag to turn the model. Tap any button, switch or connector to read what it does.')}</p>`}
 function setTab(i){if(!D.menus)return;tab=i;const t=D.menus.tabs[i];document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab==i));$('#set').innerHTML=(t.what?`<div><p>${esc(t.what)}</p>${pages(t.p)}</div>`:'')+t.items.map((x,j)=>`<div class="${mi==i+'.'+j?'on':''}" id="s-${i}-${j}"><h4>${box||sim&&x.go?`<button data-set="${j}">${esc(x.n)}</button>`:esc(x.n)}</h4>${x.at?`<small>${esc(x.at)}</small>`:''}<p>${esc(x.what)}</p>${x.opts?`<p class="o"><b>Options:</b> ${esc(x.opts)}</p>`:''}${x.warn?`<p class="o"><b>Watch out:</b> ${esc(x.warn)}</p>`:''}${pages(x.p)}</div>`).join('')}
 const openSet=(t,i,scroll)=>{mi=t+'.'+i;setTab(t);const x=D.menus.tabs[t].items[i];if(lv)lv.go(t+'.'+i);else if(x.go)send({go:x.go});if(scroll)$(sim&&innerWidth<981?'.sim':`#s-${t}-${i}`).scrollIntoView({block:innerWidth<981?'start':'center',behavior:calm?'auto':'smooth'})};
 function look(){const q=$('#q').value.trim().toLowerCase().split(/\s+/).filter(Boolean);if(!q.length)return card();const hit=(...a)=>{const t=a.flat(9).join(' ').toLowerCase();return q.every(w=>t.includes(w))},rk=n=>-q.every(w=>n.toLowerCase().includes(w));
  const a=order.filter(c=>hit(c.n,c.label||'',c.what,c.use||'',c.pos||[],c.spec||[],c.k||'')).map(c=>[c.n,grp[c.g].n,`data-id="${c.id}"`]),b=items.filter(x=>hit(x.n,x.what,x.opts||'',x.k||'')).map(x=>[x.n,'Menu, '+x.t+(x.at?', '+x.at:''),`data-item="${x.ti}.${x.i}"`]);
  const r=[...a,...b].sort((x,y)=>rk(x[0])-rk(y[0]));$('#card').innerHTML=r.length?`<div class="res">${r.map(x=>`<button ${x[2]}>${esc(x[0])}<small>${esc(x[1])}</small></button>`).join('')}</div>`:'<p>Nothing found. Try the word printed on the device.</p>'}

 /* ---------- 3D ---------- */
 let R=null;try{R=stage()}catch(e){console.error(e);$('#load').textContent='The 3D model needs WebGL, which this browser has switched off. The explanations still work.'}
 function stage(){
  const T=THREE,cv=$('#gl'),gl=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});gl.outputEncoding=T.sRGBEncoding;gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.25;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;
  const sc=new T.Scene,cam=new T.PerspectiveCamera(28,1,.5,200);
  {const e=new T.Scene,l=(c,i,x,y,z,w,h,d)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i)}));m.position.set(x,y,z);e.add(m)};e.background=new T.Color('#3d4a4a');l('#ffffff',9,0,9,3,9,.2,5);l('#dff5f4',4,-9,2,5,.2,6,6);l('#ffffff',3,8,3,-6,.2,6,8);l('#ffffff',3,2,2,10,8,4,.2);const g=new T.PMREMGenerator(gl);sc.environment=g.fromScene(e,.04).texture;g.dispose()}
  const key=new T.DirectionalLight('#ffffff',2.4);key.position.set(-6,12,10);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40});key.shadow.bias=-.0006;key.shadow.normalBias=.03;sc.add(key);const fill=new T.DirectionalLight('#eef6ff',1.5);fill.position.set(9,5,-11);sc.add(fill);const under=new T.DirectionalLight('#dff5f4',.5);under.position.set(-3,-10,3);sc.add(under);
  const k=Kit(sc);D.build(k,D.model);for(const l of Object.values(k.parts||{}))for(const q of l)q.z0=q.obj.position.clone();
  /* A part can sit inside another part. The inner one keeps its own id, whichever of the two the guide made first: a click picks the inner part, and each lights up on its own. */
  const own=new Map;for(const id in k.parts)for(const q of k.parts[id])own.set(q.obj,id);
  for(const id in k.parts)for(const q of k.parts[id]){const out=[];for(let a=q.obj.parent;a;a=a.parent)if(own.has(a))out.push(own.get(a));if(out.length)(function set(o,top){if(!top&&own.has(o))return;if(out.includes(o.userData.part))o.userData.part=id;o.children.forEach(c=>set(c))})(q.obj,true)}
  const meshes=id=>{const l=[],all=[];for(const q of k.parts[id]||[]){q.obj.traverse(m=>all.push(m));(function add(o,top){if(!top&&own.has(o)&&own.get(o)!=id)return;l.push(o);o.children.forEach(c=>add(c))})(q.obj,true)}return new Set(l.some(m=>m.isMesh&&!m.userData.ink)?l:all)};
  const live3=p=>{let q=p.obj;while(q&&q!=sc)q=q.parent;return !!q},onx={};
  const extra=(id,v)=>{const x=D.extras?.find(x=>x.id==id);if(!x)return;if(v&&x.slot)for(const y of D.extras)if(y!=x&&y.slot==x.slot)onx[y.id]=false;onx[id]=v;for(const y of D.extras){const e=k.extras[y.id];if(!e)continue;for(const q of e.on)onx[y.id]?q.home.add(q.obj):q.home.remove(q.obj);for(const q of e.off)D.extras.some(z=>onx[z.id]&&k.extras[z.id]?.off.some(w=>w.obj==q.obj))?q.home.remove(q.obj):q.home.add(q.obj)}document.querySelectorAll('[data-x]').forEach(b=>b.setAttribute('aria-pressed',!!onx[b.dataset.x]));fl.position.y=Math.min(D.floor??-3,...D.extras.filter(y=>onx[y.id]&&y.floor).map(y=>y.floor));dirty=true};
  const fl=new T.Mesh(new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.2}));fl.rotation.x=-Math.PI/2;fl.position.y=D.floor??-3;fl.receiveShadow=true;sc.add(fl);
  let wire=innerWidth>700;try{const v=localStorage.getItem('guide-names');if(v)wire=v=='1'}catch(e){}
  const o={az:0,el:0,d:20,t:new T.Vector3},cu={...o,t:new T.Vector3};let W=1,H=1,dirty=true,open=0,wantOpen=0,first=true;
  const fit=()=>Math.max(1,1.55/((wire?W-2*Math.min(150,W*.17):W)/H));
  const view=i=>{const v=D.views[i];o.az=near(v.az*Math.PI/180,cu.az);o.el=v.el*Math.PI/180;o.d=(v.d||D.dist||24)*fit();o.t.set(...(v.t||D.center||[0,0,0]));if(D.door&&v.open!=null)wantOpen=v.open;press(i);dirty=true};
  const near=(a,b)=>a+Math.round((b-a)/(2*Math.PI))*2*Math.PI;
  const press=i=>{document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view==i));if(D.door)$('#door').textContent=wantOpen?D.door.close:D.door.open};
  const size=()=>{const r=$('#stage').getBoundingClientRect();if(!r.width)return;const f0=fit();W=r.width;H=r.height;gl.setPixelRatio(Math.min(2,devicePixelRatio||1));gl.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();o.d*=fit()/f0;if(first){cu.d=o.d}dirty=true};
  const world=p=>{if(p.o.at){p.obj.updateWorldMatrix(true,true);return p.obj.localToWorld(new T.Vector3(...p.o.at))}const b=new T.Box3;p.obj.updateWorldMatrix(true,true);p.obj.traverse(m=>{if(m.isMesh)b.expandByObject(m)});return b.getCenter(new T.Vector3)};
  const norm=p=>new T.Vector3(...(p.o.n||[0,0,1])).applyQuaternion(p.obj.parent.getWorldQuaternion(new T.Quaternion)).normalize();
  /* a control can have several parts, such as a lens mount per accessory: use the one on the model */
  const one=id=>k.parts[id]?.find(live3)||k.parts[id]?.[0];
  const fly=id=>{const c=by[id];if(!k.parts[id])return;need(c);const p=one(id);if(D.door&&grp[c.g].open!=null)wantOpen=grp[c.g].open;const keep=open;open=wantOpen;D.door?.set(open);sc.updateMatrixWorld(true);const w=world(p),n=norm(p);open=keep;D.door?.set(open);o.t.copy(w);/* a part that faces up or down is read from the front, so turn back when the model is seen from the side or the rear */const a0=Math.atan2(Math.sin(cu.az),Math.cos(cu.az));o.az=near(Math.abs(n.y)>.9?(Math.abs(a0)>1.05?p.o.az??-.22:cu.az):Math.atan2(n.x,n.z)+(p.o.az??-.22),cu.az);o.el=Math.max(-1.45,Math.min(1.45,Math.asin(n.y)*.82+(p.o.el??.16)));o.d=(p.o.zoom||grp[c.g].zoom||9)*Math.max(1,fit()*.8);press(null);dirty=true};
  /* put on what a control sits on, take off what covers it */
  const need=c=>{const x=c.x||grp[c.g].x,f=[].concat(c.off||grp[c.g].off||[]);if(x&&!onx[x])extra(x,true);for(const y of f)if(onx[y])extra(y,false);if(!x)for(const y of D.extras||[])if(onx[y.id]&&k.extras[y.id]?.off.some(q=>k.parts[c.id]?.some(p=>{let a=p.obj;while(a){if(a==q.obj)return true;a=a.parent}})))extra(y.id,false)};
  const red=new T.Color('#e0101c').convertSRGBToLinear();
  /* red for the chosen part, and back to its own light afterwards, so lamps that are on stay on */
  let litNow=null,simNow;const light=id=>{litNow=id;const lit=meshes(id),all=[];for(const i in k.parts)for(const p of k.parts[i])p.obj.traverse(m=>{if(m.isMesh&&!m.userData.ink&&m.material.emissive)all.push([m,p.o.xray])});for(const [m] of all){const u=m.material.userData;if(u.em){m.material.emissive.copy(u.em[0]);m.material.emissiveIntensity=u.em[1];u.em=0}}if(simNow)k.screens.forEach(f=>f(simNow));for(const [m,x] of all){const q=m.material,on=lit.has(m);if(on){q.userData.em||=[q.emissive.clone(),q.emissiveIntensity];q.emissive.copy(red);q.emissiveIntensity=1}if(x){q.depthTest=!on;q.transparent=on;m.renderOrder=on?9:0}}hot();dirty=true};
  /* movement when a control is used */
  let an=null;const nudge=id=>{/* a part that is still moving goes back first */if(an&&an.id!=id)k.parts[an.id]?.forEach(q=>pose(q,0));an={id,t:performance.now()};dirty=true};
  const pose=(p,f)=>{const u=p.obj.userData;if(u.turn)u.turn.rotation.x=f*1.2;else if(u.lever)u.lever.rotation.x=-f*.45;else if(u.nub)u.nub.position.y=(1-2*f)*u.h;else if(p.o.turn)p.obj.rotation.z=-f*1.2;else if(p.o.press)p.obj.position.z=p.z0.z-f*(p.dz??=p.o.press<1?Math.min(p.o.press,.06/p.obj.parent.getWorldScale(new T.Vector3).z):.06)};
  const ray=new T.Raycaster,v2=new T.Vector2,scr=v=>{const q=v.clone().project(cam);return [(q.x+1)/2*W,(1-q.y)/2*H,q.z]};
  function pick(x,y,slack){v2.set(x/W*2-1,1-y/H*2);ray.setFromCamera(v2,cam);const h=ray.intersectObjects(sc.children,true).filter(h=>h.object.material.type!='ShadowMaterial');if(h[0]?.object.userData.part)return h[0].object.userData.part;
   let best=null,bd=slack;const lim=h[0]?h[0].distance+.5:1e9;for(const i in k.parts)for(const p of k.parts[i]){if(!live3(p))continue;const w=world(p);if(w.distanceTo(cam.position)>lim)continue;const n=norm(p);if(n.dot(cam.position.clone().sub(w))<=0)continue;const s=scr(w),d=Math.hypot(s[0]-x,s[1]-y);if(d<bd){bd=d;best=i}}return best}
  const put=(e,s)=>{const w=e.offsetWidth;e.style.transform=`translate(${Math.max(6,Math.min(W-w-6,s[0]-w/2))}px,${Math.max(6,s[1])}px)`};
  /* pointer: drag turns, two fingers zoom and move, wheel zooms */
  const pt=new Map;let moved=0,pin=0,mid=null;
  const at=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
  const pan=(dx,dy)=>{const s=cu.d*.5/H,x=new T.Vector3(1,0,0).applyQuaternion(cam.quaternion),y=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion);o.t.addScaledVector(x,-dx*s).addScaledVector(y,dy*s)};
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pt.set(e.pointerId,at(e));if(pt.size==1)moved=0;pin=0});
  cv.addEventListener('pointermove',e=>{const p=at(e);if(!pt.has(e.pointerId)){const i=e.pointerType=='mouse'?pick(...p,14):null,h=$('#hov');cv.classList.toggle('hit',!!i);hot(i);h.hidden=!i||i==sel||shown(i);if(!h.hidden){h.textContent=by[i]?.n||i;put(h,[p[0],p[1]-40])}return}
   const q=pt.get(e.pointerId),dx=p[0]-q[0],dy=p[1]-q[1];pt.set(e.pointerId,p);moved+=Math.abs(dx)+Math.abs(dy);if(moved<5)return;$('#hov').hidden=true;
   if(pt.size==1){if(e.shiftKey||e.buttons==2)pan(dx,dy);else{o.az-=dx*.007;o.el=Math.max(-1.5,Math.min(1.5,o.el+dy*.007))}}
   else{const [a,b]=[...pt.values()],l=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(pin){o.d*=pin/l;pan(m[0]-mid[0],m[1]-mid[1])}pin=l;mid=m}
   o.d=Math.max(3,Math.min(60,o.d));press(null);dirty=true});
  const up=e=>{if(!pt.delete(e.pointerId))return;pin=0;if(e.type=='pointerup'&&moved<6&&!pt.size){const i=pick(...at(e),e.pointerType=='mouse'?14:26);if(i)select(i,{fly:false})}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',()=>$('#hov').hidden=true);cv.addEventListener('contextmenu',e=>e.preventDefault());
  cv.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.shiftKey&&!cv.matches(':focus')&&!grab)return;e.preventDefault();o.d=Math.max(3,Math.min(60,o.d*Math.exp(e.deltaY*.0012)));press(null);dirty=true},{passive:false});
  /* the wheel zooms only after the model was clicked, so the page still scrolls */
  let grab=false;cv.addEventListener('pointerdown',()=>grab=true);$('#stage').addEventListener('mouseleave',()=>grab=false);
  /* ---------- names with arrows: every control in sight gets its name at the side and a line to the part ----------
     They wait until the model stands still. Which parts are in sight is worked out a little per frame, so a big mixer does not stall. */
  const WB=$('#wires'),WS=WB.firstChild,WL=WB.lastChild;let wst=0,wtop=8,wq=null,wgot=null,wcam='',wset=new Map;
  const shown=id=>wst==3&&wset.has(id);
  const hot=id=>{for(const [i,e] of wset){const v=i==id||i==sel;e.b.classList.toggle('on',v);e.g.classList.toggle('on',v)}};
  const wclear=()=>{WB.classList.remove('in');wst=1;wq=null};
  /* where the arrow for a part goes: a spot on the part itself that the eye can see. No such spot, no arrow. */
  const wbx=new T.Box3,wsz=new T.Vector3;
  const seen=(id,p)=>{if(!live3(p)||p.o.xray)return null;if(D.door&&grp[by[id].g].open!=null&&Math.abs(grp[by[id].g].open-open)>.5)return null;
   const c=world(p),n=norm(p);if(n.dot(cam.position.clone().sub(c).normalize())<.12)return null;const m=W<600?54:id==sel?60:Math.min(170,W*.18),in2=s=>s[2]<1&&s[0]>=m&&s[0]<=W-m&&s[1]>=wtop&&s[1]<=H-70;
   const face=(b,q)=>{b.getSize(wsz);return q.addScaledVector(n,(Math.abs(n.x)*wsz.x+Math.abs(n.y)*wsz.y+Math.abs(n.z)*wsz.z)/2)};
   let near1=null;const hit=w=>{if(!in2(scr(w)))return null;const d=w.clone().sub(cam.position),l=d.length();ray.set(cam.position,d.multiplyScalar(1/l));const h=ray.intersectObjects(sc.children,true).find(h=>h.object.material.type!='ShadowMaterial');if(h&&h.object.userData.part==id)return h;if(h&&Math.abs(h.distance-l)<.1)near1=near1||h;return null};
   let h=hit(c)||(p.o.at?null:hit(face(wbx.setFromObject(p.obj),c.clone())));
   if(!h){const l=[];p.obj.traverse(o=>{if(o.isMesh&&o.visible&&!o.userData.ink)l.push(o)});const t=l.map(o=>{const b=wbx.setFromObject(o),q=b.getCenter(new T.Vector3);return [q.distanceTo(c),face(b,q.clone()),q]}).sort((a,b)=>a[0]-b[0]).slice(0,10);for(const [,a,b] of t)if(h=hit(a)||hit(b))break}
   h=h||near1;if(!h)return null;const s=scr(h.point),b=new T.Box3().setFromObject(h.object.userData.part==id&&!h.object.isInstancedMesh&&!h.object.userData.ink?h.object:p.obj);
   /* room around that spot, so the arrow stops at the edge of a small part */
   let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<8;i++){const q=scr(new T.Vector3(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z));x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}
   return {id,x:s[0],y:s[1],rx:Math.max(2,Math.min(s[0]-x0,x1-s[0])),ry:Math.max(2,Math.min(s[1]-y0,y1-s[1]))}};
  function wlay(){
   const sm=W<600,gap=sm?22:25,lw=Math.round(Math.min(sm?112:212,W*.29)),top=q=>{const e=$('#stage').querySelector(q);return e&&e.offsetHeight&&e.offsetTop<H/2?e.offsetTop+(q=='.uns'?36:e.offsetHeight)+10:0};
   const vb=$('#stage').querySelector('.views'),xb=$('#stage').querySelector('.xs'),bot=Math.min(vb?vb.offsetTop:H,xb&&xb.offsetTop>H/2?xb.offsetTop:H)-(sm?36:18),tL=Math.max(16,top('.xs')),tR=Math.max(16,top('.door'),top('.uns'),sm?0:top('.xs')),cL=Math.max(0,Math.floor((bot-tL)/gap)+1),cR=Math.max(0,Math.floor((bot-tR)/gap)+1);
   const n=wgot.length,max=sm?18:cL+cR;let a=wgot;
   if(n>max){/* more than fit: keep the picked one and spread the rest evenly */
    const d=a.map(()=>1e9),out=[];let i=a.findIndex(q=>q.id==sel);if(i<0)i=a.reduce((m,q,j)=>Math.hypot(q.x-W/2,q.y-H/2)<Math.hypot(a[m].x-W/2,a[m].y-H/2)?j:m,0);
    while(out.length<max){out.push(a[i]);d[i]=-1;let m=-1,md=-1;a.forEach((q,j)=>{if(d[j]<0)return;d[j]=Math.min(d[j],Math.hypot(q.x-a[i].x,q.y-a[i].y));if(d[j]>md){md=d[j];m=j}});if(m<0)break;i=m}a=out}
   WS.innerHTML='';WL.innerHTML='';wset=new Map;WS.setAttribute('viewBox',`0 0 ${W} ${H}`);
   for(const q of wgot){const b=q.b=document.createElement('button');b.className='wl';b.dataset.wire=q.id;b.tabIndex=-1;b.textContent=by[q.id].n;b.title=by[q.id].n;b.style.cssText=`max-width:${lw}px;height:${gap-2}px;line-height:${gap-2}px`;WL.append(b)}for(const q of wgot)q.w=q.b.offsetWidth;
   /* Lines as in a technical drawing: 45 degrees from the part, then level to the name. Such a line reaches a row only if the name is at least as far to the side as it is up or down.
      Every row beside the model is a place for a name; the names are divided over them so that the lines together are as short as possible. */
   const ed=sm?4:10,rows=[];for(let i=0;i<cL;i++)rows.push({side:0,y:tL+i*gap});for(let i=0;i<cR;i++)rows.push({side:1,y:tR+i*gap});
   const room=(q,r)=>r.side?W-ed-q.w-q.x:q.x-ed-q.w,ok=(q,r)=>room(q,r)-12>=Math.abs(r.y-q.y),cost=(q,r)=>{const d=Math.abs(r.y-q.y);return ok(q,r)?room(q,r)+q.w+d*.6+Math.max(0,d-room(q,r)+lw-q.w)*.5:q.id==sel?1e7:1e5};
   const deal=(A,R)=>{/* Hungarian method */const n=A.length,m=R.length,u=Array(n+1).fill(0),v=Array(m+1).fill(0),p=Array(m+1).fill(0),way=Array(m+1).fill(0);
    for(let i=1;i<=n;i++){p[0]=i;let j0=0;const mi=Array(m+1).fill(1/0),us=Array(m+1).fill(false);do{us[j0]=true;const i0=p[j0];let d=1/0,j1=0;for(let j=1;j<=m;j++)if(!us[j]){const c=cost(A[i0-1],R[j-1])-u[i0]-v[j];if(c<mi[j]){mi[j]=c;way[j]=j0}if(mi[j]<d){d=mi[j];j1=j}}for(let j=0;j<=m;j++)if(us[j]){u[p[j]]+=d;v[j]-=d}else mi[j]-=d;j0=j1}while(p[j0]);do{const j1=way[j0];p[j0]=p[j1];j0=j1}while(j0)}
    for(let j=1;j<=m;j++)if(p[j]&&ok(A[p[j]-1],R[j-1]))A[p[j]-1].r=R[j-1]};
   for(const q of wgot)q.r=null;if(rows.length)deal(a.slice(0,rows.length),rows);
   const path=(q,r)=>{const s=r.side?1:-1,bx=q.x+s*Math.abs(r.y-q.y);return [[q.x,q.y],[bx,r.y],[r.side?W-ed-q.w:ed+q.w,r.y]]};
   const cut=(a,b,c,d)=>{const o=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return o(a,b,c)*o(a,b,d)<-1e-6&&o(c,d,a)*o(c,d,b)<-1e-6};
   const cross=(q,r,q2,r2)=>{const A=path(q,r),B=path(q2,r2);for(let i=0;i<2;i++)for(let j=0;j<2;j++)if(cut(A[i],A[i+1],B[j],B[j+1]))return true;return false};
   let on=wgot.filter(q=>q.r);const hits=(q,r,not)=>on.filter(z=>z!=q&&z!=not&&cross(q,r,z,z.r)).length;
   /* lines that cross trade places, or move to a free row */
   for(let k=0,go=1;go&&k<12;k++){go=0;for(const q of on)for(const z of on)if(q!=z&&cross(q,q.r,z,z.r)&&ok(q,z.r)&&ok(z,q.r)&&!cross(q,z.r,z,q.r)){const o=hits(q,q.r,z)+hits(z,z.r,q),w=hits(q,z.r,z)+hits(z,q.r,q);if(w<=o){[q.r,z.r]=[z.r,q.r];go=1}}
    const free=rows.filter(r=>!on.some(q=>q.r==r));for(const q of on){const h=hits(q,q.r);if(!h)continue;const r=free.filter(r=>ok(q,r)&&hits(q,r)<h).sort((x,y)=>hits(q,x)-hits(q,y)||cost(q,x)-cost(q,y))[0];if(r){free.splice(free.indexOf(r),1,q.r);q.r=r;go=1}}}
   /* a name whose line still crosses others gives way; the picked one stays */
   for(;;){const w=on.map(q=>[q.id==sel?0:hits(q,q.r),q]).sort((x,y)=>y[0]-x[0])[0];if(!w||!w[0])break;w[1].r=null;on=on.filter(q=>q.r)}
   /* free rows go to names that were left out, if their line crosses nothing */
   {const free=rows.filter(r=>!on.some(q=>q.r==r));for(const q of wgot){if(q.r||sm&&on.length>=max)continue;const r=free.filter(r=>ok(q,r)&&!hits(q,r)).sort((x,y)=>cost(q,x)-cost(q,y))[0];if(r){free.splice(free.indexOf(r),1);q.r=r;on.push(q)}}}
   /* where there is space, a name moves level with its part */
   for(const q of on)q.r={...q.r};for(const side of [0,1]){const l=on.filter(q=>q.r.side==side).sort((p,q)=>p.r.y-q.r.y);for(let k=0;k<8;k++)l.forEach((q,i)=>{const y=Math.max(i?l[i-1].r.y+gap:side?tR:tL,Math.min(i<l.length-1?l[i+1].r.y-gap:bot,q.y)),r={side,y};if(Math.abs(y-q.y)<Math.abs(q.r.y-q.y)&&!hits(q,r))q.r=r})}
   for(const q of wgot)if(!q.r)q.b.remove();a=on;
   for(const q of on){const {side,y}=q.r,b=q.b,s=side?1:-1,x=side?W-ed-q.w:ed+q.w;b.style.top=y-gap/2+1+'px';b.style[side?'right':'left']=ed+'px';
    const dv=y-q.y,flat=Math.abs(dv)<7,D2=Math.abs(dv)*Math.SQRT2,vx=flat?s:s*Math.SQRT1_2,vy=flat?0:Math.sign(dv)*Math.SQRT1_2,cy=flat?y:q.y;
    /* the tip: on the edge of a small part, inside a big one */
    const rr=flat?q.rx:Math.min(q.rx,q.ry)*Math.SQRT2,back=Math.max(0,Math.min(rr>26?rr*.55:rr*.8,flat?1e9:D2-9)),tx=q.x+vx*back,ty=cy+vy*back,A=6,f=v=>v.toFixed(1),d=`M${f(x)} ${f(y)}${flat?'':`L${f(q.x+s*Math.abs(dv))} ${f(y)}`}L${f(tx)} ${f(ty)}M${f(tx+vx*A-vy*A*.55)} ${f(ty+vy*A+vx*A*.55)}L${f(tx)} ${f(ty)}L${f(tx+vx*A+vy*A*.55)} ${f(ty+vy*A-vx*A*.55)}`;
    const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=`<path class="u" d="${d}"/><path d="${d}"/>`;WS.append(g);wset.set(q.id,{b,g})}
   if(n>a.length){const p=document.createElement('p');p.textContent=`${a.length} of ${n} names shown. Zoom in for the rest.`;p.style.top=bot+(sm?20:0)+'px';WL.append(p)}
   wst=3;hot();WB.classList.add('in');dirty=true}
  /* wst: 0 off, 1 waiting for the model to stand still, 2 looking what is in sight, 3 shown */
  let wt=0;
  function wires(moved,now){if(!wire){if(wst){wst=0;wset=new Map;WB.classList.remove('in');WS.innerHTML=WL.innerHTML='';dirty=true}return}
   const c=[...cam.position.toArray(),...cu.t.toArray(),W,H,open,...Object.entries(onx).filter(e=>e[1]).map(e=>e[0])].map(v=>v.toFixed?v.toFixed(3):v).join();if(c!=wcam||!wst){wcam=c;wt=now;wclear();return}
   if(wst==3)return;if(wst==1){if(now-wt<(calm?0:140)||pt.size&&moved)return;wst=2;wgot=[];const xb=$('#stage').querySelector('.xs');wtop=xb&&xb.offsetTop<H/2?xb.offsetTop+xb.offsetHeight+4:8;wq=order.filter(c=>k.parts[c.id])}
   const t=performance.now();do{const c=wq.shift();if(!c)return wlay();for(const p of k.parts[c.id]){const e=seen(c.id,p);if(e){wgot.push(e);break}}}while(performance.now()-t<7)}
  const names=(v,keep)=>{const f0=fit();wire=v;if(keep)try{localStorage.setItem('guide-names',v?'1':'0')}catch(e){}o.d*=fit()/f0;$('#arrows').setAttribute('aria-pressed',v);$('#arrows').title=v?'Hide the names and arrows':'Show the names of the parts with arrows';dirty=true};
  $('#arrows').onclick=()=>names(!wire,true);
  WL.addEventListener('pointerover',e=>{const i=e.target.dataset?.wire;if(i)hot(i)});WL.addEventListener('pointerout',()=>hot());WL.addEventListener('click',e=>{const i=e.target.dataset?.wire;if(i){select(i,{fly:false});hot()}});
  if(D.door)$('#door').onclick=()=>{wantOpen=wantOpen?0:1;press(null);dirty=true};
  function frame(now){if(off.signal.aborted)return;let go=dirty;dirty=false;const s=calm||first?1:.14,mix=(a,b)=>a+(b-a)*s;
   for(const f of ['az','el','d']){if(Math.abs(o[f]-cu[f])>1e-3){cu[f]=mix(cu[f],o[f]);go=true}else cu[f]=o[f]}
   if(cu.t.distanceTo(o.t)>1e-3){cu.t.lerp(o.t,s);go=true}
   if(D.door&&open!=wantOpen){open=Math.abs(open-wantOpen)<.004||calm||first?wantOpen:open+(wantOpen-open)*.16;D.door.set(open);go=true}
   if(an){const f=(now-an.t)/360,p=k.parts[an.id];p?.forEach(q=>pose(q,f>=1?0:Math.sin(f*Math.PI)));if(f>=1)an=null;go=true}
   if(go){const c=Math.cos(cu.el);cam.position.set(cu.t.x+Math.sin(cu.az)*c*cu.d,cu.t.y+Math.sin(cu.el)*cu.d,cu.t.z+Math.cos(cu.az)*c*cu.d);cam.up.set(0,1,0);cam.lookAt(cu.t);cam.updateMatrixWorld();sc.updateMatrixWorld(true);gl.render(sc,cam);
    const p=one(sel),t=$('#tag');t.hidden=!p||!live3(p)||shown(sel);if(p&&!t.hidden){const w=world(p),q=scr(w);t.hidden=q[2]>1||norm(p).dot(cam.position.clone().sub(w))<0||(D.door&&grp[by[sel].g].open!=null&&Math.abs(grp[by[sel].g].open-open)>.5);if(!t.hidden){ray.set(cam.position,w.clone().sub(cam.position).normalize());const h=ray.intersectObjects(sc.children,true).find(h=>h.object.material.type!='ShadowMaterial'),l=w.distanceTo(cam.position);t.hidden=!p.o.xray&&!!h&&h.object.userData.part!=sel&&h.distance<l-.6}if(!t.hidden){t.textContent=by[sel].n;const b=new T.Box3().setFromObject(p.obj),y=scr(new T.Vector3((b.min.x+b.max.x)/2,b.max.y,(b.min.z+b.max.z)/2))[1];put(t,[q[0],Math.min(q[1],y)-38])}}}
   wires(go&&!an,now);
   first=false;if(!off.signal.aborted&&!stage.stop)requestAnimationFrame(frame)}
  const ro=new ResizeObserver(size);ro.observe($('#stage'));size();names(wire);view(Object.keys(D.views)[0]);D.door?.set(0);
  document.fonts?.load?.('600 44px "Barlow Semi Condensed"').then(()=>{dirty=true});
  $('#load').hidden=true;requestAnimationFrame(frame);
  D.extras?.forEach(x=>extra(x.id,!!x.on));
  window.__guide={names,wired:()=>!wire||wst==3,extra,k,o,cu,view,fly,parts:k.parts,scr,world};
  off.signal.addEventListener('abort',()=>{ro.disconnect();gl.dispose();gl.forceContextLoss()});
  return {view,fly,light,nudge,toggle:id=>extra(id,!onx[id]),screens(s){simNow=s;light(litNow)}}}

 /* ---------- wiring ---------- */
 function select(id,{fly=true,quiet=false}={}){if(!by[id])return;sel=id;$('#q').value='';card();$('#card').scrollTop=0;R?.light(id);R?.nudge(id);if(fly)R?.fly(id);document.querySelectorAll('.list [data-id]').forEach(b=>b.setAttribute('aria-current',b.dataset.id==id));if(!quiet&&location.hash!='#'+id)try{history.replaceState(null,'','#'+id)}catch(e){}}
 const step=d=>{const i=order.findIndex(c=>c.id==sel);select(order[(i+d+order.length)%order.length].id)};
 $('#prev').onclick=()=>step(sel?-1:0);$('#next').onclick=()=>step(1);$('#q').oninput=look;
 on(document,'click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.model){if(d.model!=D.model){try{history.replaceState(null,'','#')}catch(e){}Guide(D0,d.model)}}else if(d.x){R?.toggle(d.x)}else if(d.view){R?.view(d.view)}else if(d.id){select(d.id);if(b.closest('.list')||innerWidth<981)$('.work').scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})}
  else if(d.tab){mi=null;setTab(+d.tab)}else if(d.set)openSet(tab,+d.set,innerWidth<981)
  else if(d.item){const [t,i]=d.item.split('.');openSet(+t,+i,true)}
  else if(d.try){by[sel].try[d.try].slice(1).forEach(a=>{const [d,t]=a.includes('!')?a.split('!'):[0,a];send(d?{act:t,dev:d}:{act:t})});R?.nudge(sel)}
  else if(d.list){const i=items.find(x=>x.go==d.list);if(i)openSet(i.ti,i.i,true)}
  else if(d.go){const i=items.find(x=>x.go==d.go);if(i)openSet(i.ti,i.i,true);else{send({go:d.go});$('.sim').scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})}}});
 on(window,'message',e=>{if(!sim||box||e.source!=sim.contentWindow)return;const m=e.data?.sim;if(!m)return;if(m.h)sim.style.height=Math.min(1200,Math.max(260,m.h))+'px';if(m.state){state=m.state;R?.screens(state)}});
 const route=()=>{const h=decodeURIComponent(location.hash.slice(1));if(by[h])select(h,{quiet:true})};on(window,'hashchange',route);
 setTab(0);if(box)lv=Live(box,D,{pages,pick:(t,i)=>{mi=t+'.'+i;if(tab!=t)setTab(t);document.querySelectorAll('.set>.on').forEach(e=>e.classList.remove('on'));$(`#s-${t}-${i}`)?.classList.add('on')},state:s=>{state=s;R?.screens(s)}});window.__live=lv;card();route();if(!sel&&D.first)select(D.first,{fly:false,quiet:true});
 live=()=>off.abort();
}
window.Guide=Guide;window.withValues=withValues;
}
