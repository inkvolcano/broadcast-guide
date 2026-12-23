/* DJI Osmo 360 II, 3D model. Scale: 0.09 units per mm. Overall size from the DJI specs page: 61 x 36.3 x 81 mm.
 Front measured from the square-on drawing on p. 11, base and depth from the one on p. 5, side covers from p. 8, mount and stick from p. 7.
 Top, right side and rear read back from the angled drawings on p. 5 (parallel projection), battery side from p. 8.
 The body has the size and front of the first Osmo 360. New: the lens ring with its teeth, the rear cover with six screws, the vent and the microphone grille.
 All numbers below are mm: x = 0 the middle of the body, y = 0 its underside, z = 0 its middle, +z the screen side. */
const OSMO3602=(k)=>{
const T=k.T,S=.09,rad=Math.PI/180;
/* colors read from DJI's own product photo (see sources). env keeps the stage light from washing them out */
const env=.45,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#2f3133',.72),SIDE=BODY,DARK=q3('#131313',.7),GLOSS=q3('#060707',.12,{metalness:.2,envMapIntensity:.8}),HOLE=q3('#030303',1,{envMapIntensity:.1}),METAL=k.mat('#a7adb0',{metalness:.8,roughness:.32}),LINE=q3('#0a0a0b',.9,{envMapIntensity:.2}),RIM=BODY,LRING=q3('#1e1f20',.6),RMARK=q3('#8f1f28',.6),SCREW=k.mat('#54585b',{metalness:.6,roughness:.4}),STRIP=q3('#2a2b2c',.6),MARK=q3('#7d7a78',.6),SEAL=q3('#151616',.95),INK='#c9cecf',INKM=k.mat(INK);
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x*S,y*S,z*S);p.add(g);return g};
const put=(p,o,x=0,y=0,z=0)=>{o.position.set(x*S,y*S,z*S);p.add(o);return o};
const rbox=(w,h,d,r,m,b=.15)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,top:o.top!=null?o.top*S:undefined,seg:o.seg||64}),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),plate=(p,d,m,b=.2)=>k.plate(p.map(q=>[q[0]*S,q[1]*S]),d*S,m,b*S),frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m);
const W=30,H=81,SF=8.9,SR=-8.8,ZF=12.25,ZR=-12.2,LY=61.4;
const arc=(x,y,r,a,b,n=10)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*rad;return [x+Math.cos(t)*r,y+Math.sin(t)*r]});
/* outline with the soft corners of the drawing: 13 mm wide and 14 mm high, a little squarer than a circle */
const N=2.4,corner=(cx,cy,rx,ry,q,n=18)=>Array.from({length:n+1},(_,i)=>{const t=(q+i/n)*Math.PI/2,c=Math.cos(t),s=Math.sin(t);return [cx+Math.sign(c)*Math.pow(Math.abs(c),2/N)*rx,cy+Math.sign(s)*Math.pow(Math.abs(s),2/N)*ry]});
const outline=(l=0)=>{const w=W-l,rx=13-l*.5,ry=14-l*.5;return [...corner(w-rx,H-l-ry,rx,ry,0),...corner(-w+rx,H-l-ry,rx,ry,1),...corner(-w+rx,l+ry,rx,ry,2),...corner(w-rx,l+ry,rx,ry,3)]};
const skin=(rings,m)=>{const v=[],ix=[],n=rings[0].length;rings.forEach(r=>r.forEach(p=>v.push(p[0]*S,p[1]*S,p[2]*S)));
 for(let r=0;r<rings.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n,c=a+n,d=b+n;ix.push(a,b,c,b,d,c)}
 for(const [r,f] of [[0,0],[rings.length-1,1]]){const o=v.length/3;let cx=0,cy=0;rings[r].forEach(p=>{cx+=p[0]/n;cy+=p[1]/n;v.push(p[0]*S,p[1]*S,p[2]*S)});v.push(cx*S,cy*S,rings[r][0][2]*S);for(let i=0;i<n;i++)f?ix.push(o+n,o+i,o+(i+1)%n):ix.push(o+n,o+(i+1)%n,o+i)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,m)};
const root=G(k.scene,0,-H/2,0);
/* -- body: front and rear shell, and the band between them with room for the two side covers -- */
const q=t=>1-Math.sqrt(Math.max(0,1-t*t)),TT=[0,.2,.4,.6,.75,.86,.94,.985,1];
root.add(skin(TT.map(t=>outline(3.5*q(t)).map(p=>[...p,SF+.15+(ZF-SF-.15)*t])),BODY));
root.add(skin([...TT].reverse().map(t=>outline(4.2*q(t)).map(p=>[...p,SR-.15+(ZR-SR+.15)*t])),BODY));
const O=outline(),UTOP=23.75,BTOP=49.7,UX=W-4.2,BX=-W+4.2,xb=23.9;
{const c=O.filter(([x,y])=>y>=30&&(x>0||y>BTOP)),lo=O.filter(([x,y])=>y<30&&Math.abs(x)<xb),core=[[UX,UTOP],[W,UTOP],...c,[-W,BTOP],[BX,BTOP],[BX,4.4],[-xb,3.2],...lo,[xb,3.2],[UX,4.4]];
 const add=(p,z0,z1)=>put(root,plate(p,z1-z0,BODY,0),0,0,z0);add(core,-8,8.4);add(O,8.4,SF);add(O,SR,-8);
 put(root,plate(outline(.35),.3,LINE,0),0,0,SF-.05);put(root,plate(outline(.35),.3,LINE,0),0,0,SR-.2);
 add([[BX,4.4],[BX,BTOP],[-W,BTOP],...O.filter(([x,y])=>x<-xb&&y<20)],-8,-7.4)}
const face=(p,x,y,z,ry,rx=0)=>{const g=G(p,x,y,z);g.rotation.set(rx,ry,0,'YXZ');return g};
/* -- the two lenses: raised collar and a glass dome -- */
const lathe=(pts,m)=>{const o=k.mesh(new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(r*S,z*S)),96),m);o.rotation.x=Math.PI/2;const g=new T.Group;g.add(o);return g};
const lens=(p,id)=>{const g=G(p);g.add(lathe([[19.4,-.1],[18.4,.12],[17.5,.45],[16.8,.95],[16.75,1.3]],BODY));put(g,ring(16.75,15.3,.12,LINE),0,0,.95);const c=new T.Group;g.add(c);
 /* ring that you turn to change the lens: small waves around the edge */
 const wave=(R,a)=>Array.from({length:240},(_,i)=>{const t=i/240*2*Math.PI,q=R-a*Math.pow(Math.abs(Math.sin(t*10)),5);return [Math.cos(t)*q,Math.sin(t)*q]});put(c,plate(wave(15.5,.45),.9,LRING,.1),0,0,.85);put(c,ring(15.2,15,.06,LINE),0,0,1.74);c.add(lathe([[15,1.7],[14.4,1.9],[12.4,2.15],[12.2,1.95]],LRING));
 const Rs=22.4,sag=3.6,d=[];for(let i=0;i<=20;i++){const r=12.2*(1-i/20);d.push([r,2.1+Math.sqrt(Rs*Rs-r*r)-(Rs-sag)])}/* behind the glass, from the product photo: a thin light ring and the small lens in the middle */put(c,cyl(12.2,.1,HOLE),0,0,1.85);put(c,ring(8.2,7.95,.3,MARK),0,0,2.1);put(c,cyl(7.9,.25,GLOSS),0,0,1.95);put(c,ring(1.2,1,.2,MARK),0,0,2.2);const dm=lathe(d,q3('#0c1614',.06,{transparent:true,opacity:.42,envMapIntensity:1}));dm.children[0].castShadow=false;c.add(dm);
 k.part(id,c,{zoom:10});const t=G(g);t.add(plate([[-1.75,-16.5],[-1.9,-18],[-1.5,-18.8],[1.5,-18.8],[1.9,-18],[1.75,-16.5]].reverse(),.5,LINE,.05));k.part('protslot',t,{zoom:7});return g};
lens(G(root,0,LY,ZF),'lens');{const g=G(root,0,LY,ZR);g.rotation.y=Math.PI;lens(g,'lens')}
/* -- front: glass plate, screen 2.0 inch with 556 x 314 dots, buttons and microphone -- */
{const g=G(root,0,0,ZF),pl=(l,d,m)=>plate([[-25.6+l,12.8],[-25.6+l,38-0],...arc(-21.6+l,38-l,4,180,90,8),...arc(21.5-l,38-l,4,90,0,8),[25.5-l,12.8]].reverse(),d,m,.08);
 const lo=(l,d,m)=>plate([[25.5-l,12.7],...corner(25.5-l-7.5,3.2+l+8,7.5,8,3,12).reverse(),...corner(-25.6+l+7.5,3.2+l+8,7.5,8,2,12).reverse(),[-25.6+l,12.7]],d,m,.08);
 put(g,pl(-.15,.1,LINE));put(g,lo(-.15,.1,LINE));const s=new T.Group;g.add(s);s.add(pl(.1,.3,GLOSS));put(g,lo(.1,.3,STRIP));put(g,box(50.8,.2,.1,LINE),0,12.75,.3);
 put(s,k.screen(44*S,24.85*S,1000,(c,w,h,st)=>{c.fillStyle='#050606';c.fillRect(0,0,w,h);if(st.power!==false&&st.page!=='other')OSMO3602_UI[st.page||'live'](c,w,h)}),-.15,27.4,.34);k.part('screen',s,{zoom:10});
 const f=G(g,0,0,.3);{const b=G(f,-11.9,7.8);const c=new T.Group;b.add(c);c.add(cyl(2.6,.02,STRIP));c.add(ring(2.65,2.3,.05,RMARK));k.part('shutter',c,{zoom:6,press:1})}
 {const b=G(f,12.2,7.8);const c=new T.Group;b.add(c);c.add(rbox(4.4,4.4,.02,.3,STRIP,0));c.add(frame(4.4,4.4,.05,.35,.35,MARK));k.part('func',c,{zoom:6,press:1})}
 {const m=G(f,0,8.1);m.add(rbox(1.5,2.4,.05,.72,HOLE,0));k.part('mic',m,{zoom:6})}}
/* -- NFC area, dashed line on p. 5; it is not printed on the camera -- */
{const g=G(root,0,0,ZF+.45),pt=[[-28.5,2],[28.5,2],[28.5,14.6],[-28.5,14.6]];for(let e=0;e<4;e++){const a=pt[e],b=pt[(e+1)%4],n=e%2?5:22;for(let i=0;i<n;i++){const f=t=>[(a[0]+(b[0]-a[0])*t)*S,(a[1]+(b[1]-a[1])*t)*S,0];g.add(k.cable([f(i/n),f((i+.28)/n),f((i+.55)/n)],.14*S,INKM))}}k.part('nfc',g,{zoom:9})}
/* -- rear: cover with six screws, vent, status LED, microphone grille -- */
{const g=G(root,0,0,ZR);g.rotation.y=Math.PI;const v=G(g,0,39.9);v.add(cyl(.85,.05,LINE,{seg:32}));put(v,cyl(.65,.07,HOLE,{seg:32}));k.part('vent',v,{zoom:6});
 for(const sx of [-1,1])for(const [x,y,a] of [[22.6,77.3,50],[24.4,40.9,0],[22.6,4.8,-50]]){const q=G(g,sx*x,y,0),e=G(q);e.rotation.z=sx>0?a*rad:(180-a)*rad;const l=a?1.5:1.9,o=[[l,2],[0,2.35],...arc(0,0,2.35,100,260,16),[l,-2]];if(y!=40.9)o.splice(0,1,[1.4,2.3]),o.splice(-1,1,[1.4,-2.3]);if(a){put(q,cyl(2,.1,LINE),0,0,-.02);put(q,cyl(1.85,.13,DARK),0,0,-.02)}else{e.add(plate(o,.1,LINE,0));put(e,plate(o.map(([x,y])=>[x*.93,y*.93]),.13,DARK,0))}put(q,cyl(1.45,.25,SCREW,{seg:32}));put(q,cyl(.62,.28,HOLE,{seg:6}))}
 {const p=G(g,0,8.9);p.add(rbox(15.4,10.6,.06,2.6,LINE,0));put(p,rbox(15,10.2,.09,2.4,DARK,0));const m=G(p,0,-2,.1);m.add(rbox(12.6,4.8,.03,.8,HOLE,0));for(let r=0;r<5;r++)for(let i=0;i<13;i++)put(m,cyl(.33,.05,MARK,{seg:8}),-5.9+i*.95+(r%2)*.47,-1.8+r*.9,.02);k.part('mic',m,{zoom:6});
  const l=G(p,0,3.3,.08);l.add(rbox(7.4,1.1,.05,.5,LINE,0));put(l,k.screen(6.8*S,.6*S,128,(c,w,h,s)=>{c.fillStyle=s.power===false?'#1d2021':s.rec?'#ff2a2a':'#2fe06a';c.fillRect(0,0,w,h)}),0,0,.07);k.part('led',l,{zoom:6})}}
/* -- top: two microphones and two long slots -- */
{const g=G(root,0,H,0);g.rotation.x=-Math.PI/2;for(const x of [-19.8,19.8]){const m=G(g,x,-.1);m.add(cyl(.9,.05,LINE,{seg:32}));put(m,cyl(.7,.07,HOLE,{seg:32}));k.part('mic',m,{zoom:6})}
 for(const s of [-1,1]){const v=G(g,0,s*6.1);v.add(rbox(16.2,3.1,.05,1,LINE,0));put(v,rbox(15.9,2.8,.07,.9,HOLE,0));put(v,box(15.4,.25,.12,RIM),0,s*.1,0);k.part('protslot',v,{zoom:8})}}
/* -- right side: power button, speaker -- */
{const g=face(root,W,46.6,0,Math.PI/2);g.add(rbox(12.4,12.4,.06,2.8,LINE,0));const b=new T.Group;g.add(b);b.add(rbox(12,12,.7,2.6,SIDE,.45));
 const ic=[];for(let i=0;i<=28;i++){const a=(122+i*296/28)*rad;ic.push([(Math.cos(a)*2+.7)*S,(Math.sin(a)*2-.6)*S,.72*S])}b.add(k.cable(ic,.16*S,INKM));put(b,rbox(.35,1.7,.08,.17,INKM,0),.7,1,.7);k.part('power',b,{zoom:7,press:1});
 const s=G(g);for(const y of [34.65,32.05,29.45])put(s,rbox(3.8,1.4,.08,.7,HOLE,0),0,y-46.6,0);k.part('speaker',s,{zoom:6})}
/* latch as on p. 20: field, ribbed sliding tab, arrow, line under it. dx/tw/th: place and size of the tab */
const latch=(p,id,w,h,dx,tw,th,ax,ly,lw)=>{const g=new T.Group;p.add(g);g.add(rbox(w,h,.1,2,LINE,0));put(g,rbox(w-.35,h-.35,.12,1.85,HOLE,0));put(g,rbox(tw+1.2,th+.3,.14,1,DARK,0),dx+.6,0,0);const t=G(g,dx);t.add(rbox(tw,th,.8,.8,RIM,.15));
 for(const s of [-1,1])for(let i=-2;i<=2;i++){const l=box(tw*.95,.14,.08,LINE);l.rotation.z=s*.75;const y=i*th/5.6;if(Math.abs(y)<th/2-tw*.32)put(t,l,0,y,.82)}
 put(g,plate([[-.75,-.85],[.8,0],[-.75,.85]],.06,INKM,0),ax,0,.12);put(p,rbox(lw,1.2,.1,.6,HOLE,0),dx*.4,ly,0);k.part(id,g,{zoom:6});return g};
const shell=(p,out,z0,z1,m)=>{const inn=out.map(([x,y],i)=>{const a=out[Math.max(0,i-1)],b=out[Math.min(out.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return [x-dy/l*1.3,y+dx/l*1.3]});return put(p,plate([...out,...inn.reverse()],z1-z0,m,.12),0,0,z0)};
const cover=(s,top,z0,z1,id,mk,ly,open)=>{const hx=s*(W-.6),hy=top-.6,g=G(root,hx,hy,0),c=new T.Group;g.add(c);let o=O.filter(([x,y])=>s*x>xb&&y<24);o=o.sort((a,b)=>s>0?a[1]-b[1]||a[0]-b[0]:b[1]-a[1]);o=s>0?[...o,[W,top]]:[[-W,top],...o];
 shell(c,o.map(([x,y])=>[x+s*.03-hx,y-hy]),z0,z1,SIDE);const f=face(c,s*(W+.05)-hx,ly-hy,s>0?0:.6,s*Math.PI/2);mk(f);
 if(open){const hgt=top-13,pad=rbox(z1-z0-3.4,hgt,1.4,3,SEAL,.4),b=face(c,s*(W-1.25)-hx,top-3-hgt/2-hy,(z0+z1)/2,-s*Math.PI/2);b.add(pad);g.rotation.z=s*Math.PI/2}k.part(id,c,{zoom:s>0?10:15,n:[s,0,0]});return g};
const uL=f=>latch(f,'usbrelease',10.4,7.5,-2.3,3.6,5.6,2.9,-5.2,7.3),bL=f=>latch(f,'batrelease',8.1,9.9,-1.3,3.8,8,2.9,-6.4,6);
for(const o of [0,1]){k.extra('usbopen',cover(1,UTOP,-8,8,'usbcover',uL,13.5,o),!o);k.extra('batopen',cover(-1,BTOP,-7.3,8.35,'batcover',bL,31,o),!o)}
/* USB-C side with the cover open: the port sits towards the screen side */
{const g=face(root,UX,14.3,0,Math.PI/2);g.add(rbox(15.4,18,.08,1.6,LINE,0));put(g,rbox(9.6,13.6,.5,1.8,SIDE,.2),-.1,.6,0);const u=G(g,-4+.6,.9,.5);u.add(frame(3.4,9,.35,.3,1.7,METAL));put(u,rbox(2.8,8.4,.1,1.4,HOLE,0));put(u,rbox(.7,6.4,.3,.3,DARK,0));k.part('usb',u,{zoom:10})}
/* battery side with the cover open: battery towards the screen, card slot behind it */
{const g=face(root,BX,27,.35,-Math.PI/2);const b=G(g,1.35,3.7,0);b.add(rbox(12.9,33.6,.1,1.2,LINE,0));put(b,rbox(12.4,33.1,.14,1,HOLE,0));k.part('battery',b,{zoom:12});const s=G(g,-6.3,-3.5,.05);s.add(rbox(2,13.4,.12,.4,RIM,0));put(s,rbox(1.1,11.4,.16,.2,HOLE,0));k.part('sd',s,{zoom:10})}
/* -- base, seen from below: x keeps its sign, y is +z -- */
{const f=G(root,0,0,0);f.rotation.x=Math.PI/2;
 for(const s of [-1,1]){const g=G(f,s*18.65,1.4);/* the openings follow the round corner of the base */const cut=(x0,x1,d,o,m)=>{const e=[];for(let x=x0;x<=x1+.01;x+=(x1-x0)/10){const u=Math.max(0,(x-17)/13);e.push([x,14*(1-Math.pow(1-Math.pow(u,N),1/N))])}const pts=[...e.map(([x,y])=>[s*x,y-o]),...e.map(([x,y])=>[s*x,y+.6]).reverse()],b=plate(s>0?pts:pts.reverse(),d,m,0),h=new T.Group;h.rotation.x=-Math.PI/2;g.add(h);put(h,b,-s*18.65,0,-d/2)};cut(14.5,22.8,11.4,.05,LINE);cut(14.9,22.4,10.5,.1,HOLE);put(g,box(.15,10.3,.16,RIM),s*-.85,0,.05);const t=plate([[-1.05,-2.1],[1.05,-2.5],[1.05,2.5],[-1.05,2.1]],.35,RIM,.05);t.rotation.z=s>0?Math.PI:0;put(g,t,s*-2.05,0,.06);k.part('slot',g,{zoom:7})}
 const u=G(f);u.add(cyl(3.85,.12,RIM));put(u,ring(2.95,2.55,.16,METAL));put(u,cyl(2.55,.14,HOLE));k.part('thread',u,{zoom:6});
 const c=G(f);for(const x of [-6,6])for(const z of [-4.2,4.2])put(c,cyl(1.1,.12,METAL,{seg:32}),x,z,0);k.part('contacts',c,{zoom:6})}
/* -- adapter mount, p. 9; its button on the rear from p. 18 -- */
const mount=p=>{const m=G(p),D=18,u=[[-20.2,-1],[-20.2,-8],[-18,-10.3],[-14.7,-10.6],[-9.9,-23],[9.9,-23],[14.7,-10.6],[18,-10.3],[20.2,-8],[20.2,-1],[18.2,-.1],[-18.2,-.1]];
 put(m,plate(u,D,SIDE,.4),0,0,-D/2);for(const s of [-1,1])for(const x of [-17.2,17.2]){const c=cyl(.9,.1,METAL,{seg:24});if(s<0)c.rotation.y=Math.PI;put(m,c,x,-3.6,s*D/2)}
 put(m,k.text('OSMO',{h:2.6*S,color:INK}),0,-4.8,D/2+.05);const h=G(m,0,-16,D/2);h.add(rbox(13.8,13.4,.1,1.2,LINE,0));put(h,rbox(11.4,12.4,.5,2,DARK,.15),0,-.2,0);put(h,rbox(8.8,3.5,.16,1.1,LINE,0),0,1.15,.45);put(h,rbox(7.4,1.4,.3,.6,RIM,.1),0,.5,.45);
 const b=G(m,0,-7.4,-D/2);b.rotation.y=Math.PI;b.add(rbox(11.2,5.6,1,1.5,RIM,.2));put(b,rbox(6.6,1.7,.1,.8,HOLE,0),0,0,1);k.part('mountbutton',b,{zoom:7,n:[0,0,-1]});
 const d=cyl(9.7,4.5,SIDE);d.rotation.x=-Math.PI/2;put(m,d,0,-28.3,0);put(m,box(17,1,14,DARK),0,-23.4,0);k.part('adapter',m,{zoom:11})};
/* -- selfie stick, p. 8: one section pulled out -- */
const stick=(p,y)=>{const g=G(p,0,y,0),up=(r,h,m,yb,o)=>{const c=cyl(r,h,m,o);c.rotation.x=-Math.PI/2;return put(g,c,0,yb,0)};up(7.1,1.5,RIM,-1.5);up(7.85,17.3,DARK,-18.8);
 for(let i=0;i<20;i++){const a=i*Math.PI/10,b=box(.25,16.6,.25,HOLE);b.rotation.y=a;put(g,b,Math.sin(a)*7.86,-10.1,Math.cos(a)*7.86)}for(let i=0;i<5;i++){const r=new T.Mesh(new T.TorusGeometry(7.86*S,.14*S,6,64),HOLE);r.rotation.x=Math.PI/2;put(g,r,0,-4-i*3.1,0)}
 up(5.8,57.2,RIM,-76);up(11.25,2,DARK,-77.8);up(11.25,232.7,SIDE,-310.5);up(11.6,2,DARK,-312.5);
 const s=G(g,0,-85,11.2);s.add(rbox(3.8,3.8,.3,.6,LINE,.1));k.part('stick',g,{zoom:46})};
{const a=G(root),b=G(root),s1=G(a),s2=G(b);mount(a);stick(s1,-28.3);stick(s2,0);k.extra('stick',s1);k.extra('stick',s2);k.extra('mount',a);k.extra('mount',b,true)}
};
