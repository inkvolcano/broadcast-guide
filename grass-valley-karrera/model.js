/* 3D models of the Grass Valley Karrera control panels (3-ME 35 and 2-ME 25) and the menu panel. 1 unit = 30 mm. Button places: panels.js. The menu panel is the same one as for Kayenne: menu-panel.js. */
function KarreraModel(k,id){
if(id=='menu')return KayenneModel(k,'menu');
const T=k.T,S=k.scene,put=k.put,M=k.mat,U=1/30,CAP=M('#6d7274',{roughness:.45}),BODY=M('#0b0c0d',{roughness:.6}),RIM=M('#060707',{roughness:.5}),KN=M('#0d0e0f',{roughness:.5}),MET=M('#7d8386',{metalness:.6,roughness:.4}),DK=new T.MeshBasicMaterial({color:'#030402'});
const caps=(L,W,H)=>{const P=[],N=[],I=[],cache={};let n=0;for(const [,x,y,w,h] of L){const g=cache[w+'x'+h]??=(()=>{let r=null;k.rbox(w*U,h*U,.17,.04,CAP,.02).traverse(o=>{if(o.isMesh&&!r)r=o});r.updateMatrix();const q=r.geometry.clone();q.applyMatrix4(r.matrix);return q})();
 const p=g.attributes.position,m=g.attributes.normal,dx=x*U-W/2,dy=H/2-y*U;for(let i=0;i<p.count;i++){P.push(p.getX(i)+dx,p.getY(i)+dy,p.getZ(i));N.push(m.getX(i),m.getY(i),m.getZ(i))}
 if(g.index)for(const i of g.index.array)I.push(i+n);else for(let i=0;i<p.count;i++)I.push(i+n);n+=p.count}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setIndex(I);return new T.Mesh(g,CAP)};
/* legends in see-through sheets, cut in parts so that they stay sharp */
const sheet=(x0,y0,w,h,draw)=>{const s=7,c=document.createElement('canvas');c.width=w*s;c.height=h*s;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;
 const r=()=>{g.setTransform(s,0,0,s,-x0*s,-y0*s);g.clearRect(x0,y0,w,h);draw(g);t.needsUpdate=true};r();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(r);
 const m=new T.Mesh(new T.PlaneGeometry(w*U,h*U),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.raycast=()=>{};m.userData.ink=1;return m};
const F='"Barlow Semi Condensed",Barlow,Arial,sans-serif';
const knob=(r,h)=>{const g=new T.Group;g.add(k.cyl(r,h*.75,KN,{top:r*.92}));const c=k.cyl(r*.9,h*.3,KN,{top:r*.8});c.position.z+=h*.7;g.add(c);return g};
const D=KAR_PANEL(id!='p25'),W=D.w*U,H=D.h*U,G=k.group(S,0,0,0),f=k.face(G,'top',0,0,0),P=(o,x,y,z=0)=>put(f,o,x*U-W/2,H/2-y*U,z);
/* body: total height with the lever 181.36 mm, from the catalog */
const top=k.rbox(W,H,.5,.32,BODY,.05);put(f,top,0,0,-.5);k.part('w-frame',top,{zoom:id=='p25'?36:42});const under=k.rbox(W-1.6,H-1.6,3.9,.3,RIM,.05);put(f,under,0,0,-4.3);k.part('w-frame',under,{zoom:42});
const by={};for(const q of D.k)(by[q[0]]??=[]).push(q);for(const c in by){const o=caps(by[c],W,H);f.add(o);k.part(c,o,{press:.05,zoom:by[c].length>40?18:7})}
const dy={};for(const [c,a,b,e,h] of D.d){const g=dy[c]??=new T.Group;put(g,k.rbox((e-a)*U,(h-b)*U,.06,.03,RIM,.01),(a+e)/2*U-W/2,H/2-(b+h)/2*U,0);const m=c=='t-ratedisp'?1:c=='t-disp'?3:4.5;put(g,new T.Mesh(new T.PlaneGeometry((e-a-2*m)*U,(h-b-2*m)*U),DK),(a+e)/2*U-W/2,H/2-(b+h)/2*U,.068)}
for(const c in dy){f.add(dy[c]);k.part(c,dy[c],{zoom:8})}
const lab=D.k.filter(q=>q[5]),draw=g=>{g.fillStyle='#101213';g.textAlign='center';g.textBaseline='middle';for(const [,x,y,w,,t] of lab){const L=t.split('\n'),mx=Math.max(...L.map(s=>s.length)),z=Math.min(3.7,(w-1.4)/mx*1.95);g.font='600 '+z+'px '+F;L.forEach((s,i)=>g.fillText(s,x,y+(i-(L.length-1)/2)*z*1.02))}};
for(let x=0;x<D.w;x+=290){if(!lab.some(q=>q[1]>x-8&&q[1]<x+298))continue;const w=Math.min(290,D.w-x);const m=sheet(x,0,w,D.h,draw);P(m,x+w/2,D.h/2,.177)}
/* knob names, figure 30 */
const kl=['Opacity','Gain / Clip Hi / Soft','Clip / Clip Lo / Size'];D.knob.forEach(([x,y],i)=>{const n=knob(.19,.5);P(n,x,y,0);k.part('f-knob',n,{turn:1,zoom:6});const t=k.text(kl[i],{h:.085,color:'#d9dedd'});P(t,x-1,y+12.5,.006)});
{const j=new T.Group;j.add(k.cyl(21*U,.06,RIM));put(j,k.cyl(.5,.3,KN,{top:.28}),0,0,.05);put(j,k.cyl(.15,.5,KN),0,0,.3);put(j,k.cyl(.36,.7,KN,{top:.42}),0,0,.7);put(j,k.cyl(.46,.14,KN),0,0,1.38);put(j,k.cyl(.3,.12,KN,{top:.24}),0,0,1.5);for(let i=0;i<24;i++){const a=i*Math.PI/12,z=k.box(.05,.05,.13,'#26292b');z.position.set(Math.cos(a)*.46,Math.sin(a)*.46,1.45);z.rotation.z=a;j.add(z)}P(j,...D.joy);k.part('f-joy',j,{turn:1,zoom:8})}
for(const [x,y] of D.lever){const g=new T.Group;g.add(k.rbox(72*U,102*U,.05,.1,M('#4c5254',{metalness:.4,roughness:.45}),.02));put(g,k.box(16*U,72*U,.012,'#020202'),1.5*U,1*U,.05);const b=new T.Group;put(b,k.rbox(6*U,56*U,.02,.03,'#1b1e1f',.005),0,0);P(g,x,y,0);k.part('t-lever',g,{zoom:7});P(b,x-27,y,.05);k.part('t-bar',b,{zoom:6});
 const l=new T.Group;put(l,k.box(.12,.3,1.15,MET),0,0,.5);const sh=[];for(let i=0;i<=12;i++){const t=i/12-.5;sh.push([t*51.5*U,(.5-Math.abs(t)**2.4*.95)*.62])}for(let i=0;i<12;i++){const [a,r]=sh[i],[e,q]=sh[i+1];const c=k.cyl(r/1.35,e-a+.002,M('#8d9394',{roughness:.35}),{top:q/1.35});c.rotation.y=Math.PI/2;put(l,c,a,0,1.2)}P(l,x+1.5,y+16,.03);k.part('t-lever',l,{zoom:7})}
const lg=k.cyl(.5,.015,'#0f7d8c');P(lg,49.5,29,0);P(k.text('GV',{h:.42,color:'#f2f6f6'}),49.5,29,.02);if(D.w>1300){P(k.box(105*U,27*U,.012,'#0f7d8c'),1317,14.5,.004);P(k.text('KARRERA',{h:.27,color:'#f2f6f6'}),1336,9,.02);P(k.text('VIDEO PRODUCTION CENTER',{h:.15,color:'#f2f6f6'}),1319,19,.02)}
}
