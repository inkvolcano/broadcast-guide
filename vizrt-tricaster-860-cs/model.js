/* Control panels for TriCaster and VMC1, in inches (scaled per model). All places come from layout.js, measured in the pictures of the manual.
   D: w,d size; s inches per dot; ox,oy offset in inches; h height of a cap; H height of the top; b,zone,line,tx,kn,bar,led,joy,scr as explained in layout.js. */
const tcM=k=>{const m={},T=k.T;return (c,o={})=>m[c+JSON.stringify(o)]??=(()=>{const q=new T.MeshPhongMaterial({color:c,specular:'#111111',shininess:30,...o});q.color.convertSRGBToLinear();return q})()};
function tcPanel(k,D){
 const T=k.T,P=tcM(k),W=D.w,L=D.d,SL=D.H,R=new T.Group;R.scale.setScalar(D.S);k.scene.add(R);
 const X=x=>D.ox+x*D.s,Y=y=>L-D.oy-y*D.s,F={n:[0,-.55,1],az:0,el:.55};
 const O=k.put(R,new T.Group,-W/2,SL,L/2),top=k.put(O,new T.Group);top.rotation.x=-Math.PI/2+(D.tilt||0);   /* x right, y away from you, z up */
 const BLK=P('#0b0c0d'),BODY=P('#17181a'),met=k.mat(D.metal||'#5d6163',{metalness:.6,roughness:.3});
 {const g=new T.Group;top.add(g);
  if(D.edge=='slab'){const r=.35;k.put(g,k.rbox(W,L,D.th,r,P('#101113'),.04),W/2,L/2,-D.th);k.put(g,k.box(W-3,L-2.2,SL-D.th,P('#0c0d0e')),W/2,L/2,-D.th-(SL-D.th)/2)}
  else if(D.edge=='plate'){k.put(g,k.rbox(W,L,D.th,.12,BODY,.03),W/2,L/2,-D.th);k.put(g,k.box(D.bw,D.bd,SL-D.th,P('#101113')),W/2,L/2,-D.th-(SL-D.th)/2)}
  else{/* low at the front, high at the back, with metal sides and a front bar, as in the photo on page 353 */
   k.put(g,k.rbox(W-.3,L,.3,.05,BODY,.03),W/2,L/2,-.3);const b=k.rbox(W-.7,.55,.62,.08,P('#141518'),.05);k.put(g,b,W/2,.28,-.6);
   const a=D.tilt,c=Math.cos(a),n=Math.sin(a),side=P('#3f3d38'),pr=(e,m,x,w)=>{const v=[[e,.05-SL],[e,-.02],[L-e,-.02+0*n],[L-e,-(SL+L*n)*.97]].map(p=>p);const sh=new T.Shape;v.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));const q=k.mesh(new T.ExtrudeGeometry(sh,{depth:w,bevelEnabled:false}),m),h=new T.Group;h.add(q);h.rotation.set(Math.PI/2,Math.PI/2,0);k.put(g,h,x,0,0)};
   pr(.3,P('#101113'),.3,W-.6);pr(.12,side,0,.14);pr(.12,side,W-.14,.14);for(const s of [0,1])k.put(g,k.rbox(.4,.6,.95,.1,k.mat('#8f9294',{metalness:.7,roughness:.35}),.05),s?W-.2:.2,.3,-.93)}
  k.put(g,k.box(W-.3,L-.3-(D.edge=='bar'?.5:0),.012,P(D.face||'#0a0b0c',{specular:'#0a0b0c'})),W/2,L/2+(D.edge=='bar'?.25:0),.004);
  k.part(D.body,g,{at:[W*.3,.05,0],n:[0,-1,.8],zoom:16,az:0,el:.4})}
 const merge=(geo,pos,m)=>{const q=geo.index?geo.toNonIndexed():geo,p=q.attributes.position.array,n=q.attributes.normal.array,v=new Float32Array(p.length*pos.length),u=new Float32Array(v.length);pos.forEach(([x,y,z],j)=>{const o=j*p.length;for(let i=0;i<p.length;i+=3){v[o+i]=p[i]+x;v[o+i+1]=p[i+1]+y;v[o+i+2]=p[i+2]+z}u.set(n,o)});const G=new T.BufferGeometry;G.setAttribute('position',new T.BufferAttribute(v,3));G.setAttribute('normal',new T.BufferAttribute(u,3));return k.mesh(G,m)};
 const geo={},H=D.h,dk=D.caps=='dark',cap=(w,h)=>geo[w+','+h]??={c:k.rbox(w-.03,h-.03,H,.05,BLK,.05).geometry,h:k.rbox(w+.07,h+.07,.03,.03,BLK,.008).geometry,f:k.rbox(w-(dk?.07:.13),h-(dk?.07:.13),dk?.03:.01,.05,BLK,0).geometry};
 /* first the cap, then its middle. The colours of the pictures, darkened for the strong stage lights */
 const CL=D.cl||{w:['#8b9096','#a9aeb3'],o:['#b06a10','#d08314'],b:['#1f86b8','#2ea2d8'],r:['#a03034','#c63c40'],g:['#2b7e34','#379c40'],y:['#a39a20','#c4b928']},lab=[];
 const ids=[...new Set(D.b.map(b=>b[0]))];
 for(const id of ids){const q=new T.Group,all=D.b.filter(b=>b[0]==id),by={};all.forEach(b=>(by[b[3]+b[4]]??=[]).push(b));
  for(const i in by){const [,,,pw,c]=by[i][0],h=pw>60||D.sq&&pw>D.sq?D.sq||41:pw,g=cap(pw*D.s,h*D.s),p=by[i].map(b=>[X(b[1]),Y(b[2])]);q.add(merge(g.h,p.map(a=>[...a,.01]),BLK));q.add(merge(g.c,p.map(a=>[...a,.035]),P(CL[c][0])));q.add(merge(g.f,p.map(a=>[...a,(dk?.02:.032)+H]),P(CL[c][1])))}
  all.forEach(b=>lab.push(b));const f=all[Math.floor((all.length-1)/2)];top.add(q);k.part(id,q,{...F,at:[X(f[1]),Y(f[2]),H+.05],zoom:all.length>9?14:5,press:all.length>9?0:.12})}
 for(const [id,x,y] of D.kn){const q=new T.Group;q.add(k.cyl(.26,.03,'#050606'));q.add(k.knob(D.kr||.2,D.kh||.8,{n:18,mark:0,m:P('#131416')}));k.put(q,k.cyl((D.kr||.2)*.8,.01,P('#2c2f32')),0,0,D.kh||.8);k.part(id,k.put(top,q,X(x),Y(y),.012),{...F,turn:1,zoom:4})}
 /* T-bars: [part, x, slot top, slot bottom, handle y, ring colour, kind]. kind: rings (metal with two light rings), clear (lit plastic), plain (metal with a black middle) */
 for(const [id,x,y0,y1,hy,c,kind] of D.bar){const q=new T.Group,l=(y1-y0)*D.s,mid=(y0+y1)/2;q.add(k.box(.24,l,.02,P('#010101',{specular:'#000000'})));
  const lathe=(p,m)=>{const g=new T.LatheGeometry(p.map(a=>new T.Vector2(...a)),36);g.rotateZ(Math.PI/2);return k.mesh(g,m)},w=D.bl||1.1,rs=a=>a.map(([r,x])=>[r*(D.br||1),x]);
  const h=k.put(q,new T.Group,0,(mid-hy)*D.s,1.35),band=(x0,x1,m)=>h.add(lathe(rs([[.325,x0],[.345,x0],[.345,x1],[.325,x1]]),m)),sh=[[0,-w],[.2,-w],[.23,-w+.05],[.32,-.3],[.33,0],[.32,.3],[.23,w-.05],[.2,w],[0,w]];
  if(kind=='clear'){const m=k.mat('#1c4f8a',{emissive:'#1d5fb5',emissiveIntensity:.35,roughness:.4});h.add(lathe([[.05,-.16],[.3,-.18],[.36,-.6],[.34,-w],[0,-w]],m));h.add(lathe([[0,w],[.34,w],[.36,.6],[.3,.18],[.05,.16]],m));h.add(lathe([[0,-.2],[.12,-.2],[.12,.2],[0,.2]],P('#1a1c1e')))}
  else{h.add(lathe(rs(sh),met));if(kind=='rings'){const m=k.mat(c,{emissive:c,emissiveIntensity:.25,roughness:.6});band(-.24,-.1,m);band(-.1,.1,P('#050505'));band(.1,.24,m)}else band(-.13,.13,P('#050505'))}
  k.put(q,k.box(.16,.3,1.25,P('#0c0d0e')),0,h.position.y,.65);k.part(id,k.put(top,q,X(x),Y(mid),.012),{...F,at:[0,h.position.y,1.4],zoom:7})}
 if(D.led){const q=new T.Group;D.led.forEach(([x,y])=>{k.put(q,k.cyl(.09,.03,'#050606'),X(x),Y(y),0);k.put(q,k.cyl(.06,.05,k.mat('#1c3a20')),X(x),Y(y),0)});k.part('x-leds',k.put(top,q,0,0,.012),{...F,at:[X(D.led[0][0]),Y(D.led[0][1]),.05],zoom:4})}
 /* joystick: rubber bellows, a thin stick and a black grip in steps */
 for(const [id,x,y,r] of D.joy){const q=new T.Group,r1=r*D.s,B=P('#101113'),lz=(p,m)=>{const g=new T.LatheGeometry(p.map(a=>new T.Vector2(...a)),44);g.rotateX(Math.PI/2);return k.mesh(g,m)};
  q.add(k.cyl(r1+.12,.05,P('#0e0f10',{specular:'#050505'})));const p=[];for(let i=0;i<5;i++){const a=r1*(1-i*.17);p.push([a,.05+i*.06],[a-.05,.14+i*.06])}p.push([.16,.5],[0,.5]);q.add(lz(p,P('#141517',{specular:'#050505'})));k.put(q,k.cyl(.13,1.5,B),0,0,.4);
  k.put(q,lz([[0,0],[.3,0],[.42,.12],[.5,.35],[.52,.36],[.52,.62],[.56,.64],[.56,1],[.5,1.04],[.48,1.3],[.36,1.36],[.34,1.42],[.34,1.78],[.3,1.82],[0,1.82]],B),0,0,1.75);for(let i=0;i<40;i++){const a=i/40*Math.PI*2,c=k.put(q,k.box(.03,.03,.3,B),Math.cos(a)*.565,Math.sin(a)*.565,2.57);c.rotation.z=a}k.put(q,k.cyl(.17,.05,P('#1e2022')),0,0,3.56);
  k.part(id,k.put(top,q,X(x),Y(y),.012),{...F,at:[0,0,2.7],zoom:8})}
 /* displays: [part, x, y, w, h, kind, texts]. Kinds: lcd (blue strip, texts [column, line, text]) and oled */
 for(const [id,x,y,w,h,kind,t] of D.scr||[]){const g=new T.Group,iw=w*D.s,ih=h*D.s;g.add(k.box(iw+.08,ih+.08,.02,P('#050606')));
  k.put(g,k.screen(iw,ih,Math.round(iw*(kind=='lcd'?230:300)),(d,a,b)=>{d.textBaseline='middle';d.textAlign='left';if(kind=='lcd'){d.fillStyle='#0f28d8';d.fillRect(0,0,a,b);d.fillStyle='#dfe6ff';d.font=`500 ${b*.36}px "Share Tech Mono",Consolas,monospace`;t.forEach(([u,n,s])=>d.fillText(s,u*a,b*(n?.7:.3)))}else{d.fillStyle='#000';d.fillRect(0,0,a,b);d.fillStyle='#fff';d.textAlign='center';d.font=`700 ${b*.8}px Barlow,Arial`;d.fillText(t,a/2,b*.54,a*.94)}}),0,0,.022);
  k.part(id,k.put(top,g,X(x+w/2),Y(y+h/2),.012),{...F,at:[0,0,.05],zoom:kind=='lcd'?6:3})}
 /* printed texts, in pieces so that they stay sharp */
 const font=(d,s,wt=600)=>d.font=`${wt} ${s}px "Barlow Semi Condensed",Arial Narrow,Arial,sans-serif`,N=D.sheets||2,M=D.sheetsY||1,px=D.px||210;
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){const w=W/N,hh=L/M,x0=i*w,y0=j*hh,sheet=(z,fn)=>{const c=document.createElement('canvas');c.width=Math.round(w*px);c.height=Math.round(hh*px);const d=c.getContext('2d');d.textBaseline='middle';fn(d,x=>(X(x)-x0)*px,y=>(L-Y(y)-y0)*px,D.s*px);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,hh),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.renderOrder=2;m.raycast=()=>{};k.put(top,m,x0+w/2,L-y0-hh/2,z)};
  sheet(.013,(d,x,y,s)=>{D.zone.forEach(([a,b,c,e,q])=>{d.fillStyle=q||'#20272d';d.fillRect(x(a),y(b),c*s,e*s)});D.line.forEach(([a,b,c,e,q])=>{d.fillStyle=q||'#1779a8';d.fillRect(x(a),y(b)-(e?0:s),c*s,(e||2)*s)});d.fillStyle='#e8eaeb';D.tx.forEach(([t,a,b,al,h,wt])=>{font(d,h*1.12*s,wt||600);d.textAlign={l:'left',r:'right',c:'center'}[al];d.fillText(t,x(a),y(b))})});
  sheet((dk?.06:.05)+H,(d,x,y,s)=>{d.fillStyle=dk?'#c9cdd0':'#0a0b0c';d.textAlign='center';lab.forEach(([,a,b,w,,t])=>{if(!t)return;const u=x(a),v=y(b),sm=Math.min(w,D.sq||41)/34*s;
   if(t[0]=='@'){const q=7*sm,tri=(o,f)=>{d.beginPath();d.moveTo(u+o-f*q*.6,v-q);d.lineTo(u+o+f*q*.8,v);d.lineTo(u+o-f*q*.6,v+q);d.fill()};if(t=='@stop')d.fillRect(u-q*.8,v-q*.8,1.6*q,1.6*q);if(t=='@play')tri(0,1);if(t=='@prev'){tri(q*.1,-1);d.fillRect(u-q*1.1,v-q,q*.3,2*q)}if(t=='@next'){tri(-q*.1,1);d.fillRect(u+q*.8,v-q,q*.3,2*q)}return}
   const l=t.split('|'),big=/^\d+$|^[A-D]$/.test(t);l.forEach((e,n)=>{const un=e.endsWith('_');e=e.replace('_','');font(d,(big?17:e.length<3?13:10.5)*sm,700);const yy=v+(l.length>1?(n?6:-6)*sm:0);d.fillText(e,u,yy,w*.86*s);if(un)d.fillRect(u-9*sm,v-.7*sm,18*sm,1.4*sm)})})})}
}
const tcBuild=(k,id)=>tcPanel(k,TC_D[id]);
