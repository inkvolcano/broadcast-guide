/* Green-GO beltpacks, 95 x 119 x 41 mm without clip and wheels. Shape and places: Green-GO's technical drawings PRO-GGO-BPX, -BPXSP, -WBPX, -WBPXSP (scale 1:2, measured at 9.843 px/mm).
   Back of the 5G models: picture in the online manual. Colours: photos in the online manual. 1 unit = 9.5 mm. Lies flat: logo up, display to the front (+z). */
function buildBP(k,id){
 const H=HL(k,1/9.5),T=k.T,m=H.m,root=H.group(null),sp=/sp$/.test(id),w=/^w/.test(id),g5=/5g/.test(id),FZ=59.5,PD=7.8,Pi=Math.PI;
 const bd=()=>k.mat('#08090a',{roughness:.6}),dk=()=>k.mat('#060708',{roughness:.5}),blk='#040505',grn=()=>k.mat('#02491c',{roughness:.42}),steel=()=>k.mat('#b9bfc1',{metalness:.85,roughness:.3});
 /* outline, quarter by quarter, seen from the front */
 const q=[];for(let i=0;i<=16;i++){const t=i/16,y=13.83*t;q.push([47.4-1.9*t*t,y])}for(let i=1;i<=16;i++){const a=(15+75*i/16)*Pi/180;q.push([36.8+9*Math.cos(a),11.5+9*Math.sin(a)])}for(const x of [34,24,12,0])q.push([x,20.5]);
 const mx=q.slice(0,-1).reverse().map(([x,y])=>[-x,y]),top=[...q,...mx],O=[...top,...top.slice(1,-1).reverse().map(([x,y])=>[x,-y])],n=O.length;
 const N=O.map((p,i)=>{const a=O[(i+n-1)%n],b=O[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return [dy/l,-dx/l]}),sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
 const push=(x,y,zf)=>{const X=Math.abs(x),Y=Math.abs(y);let d=0;const u=Math.abs(zf-34.5)/8.2;if(u<1)d=Math.max(d,3.4*Math.min(1,(1-u)*3.2)*sm(36.5,41,X));
  if(X>36&&Y>10)for(const zc of [59.5,84.6]){const uu=(zf-zc)/7.9,a=Math.atan2(Y-11.5,X-36.8),t=(a-.85)/.78,r=uu*uu+t*t;if(r<1)d=Math.max(d,2.7*Math.pow(1-r,.8))}
  if(zf>41&&zf<54.4&&X>40){const hw=6.2*Math.pow(1-(zf-41)/13.4,.6);if(Y<hw)d=Math.max(d,2.6*(1-(Y/hw)**2))}return d};
 const dip=(x,y)=>Math.abs(y)<14&&Math.abs(x)>40?3.66*Math.cos(Math.abs(y)/14*Pi/2)**2:0;
 const ring=(zf,ins)=>{const back=zf>FZ,e=back?119-zf:zf,f=Math.max(0,1-e/18);return [FZ-zf,O.map(([x,y],i)=>{const d=ins+push(x,y,zf);return [x-N[i][0]*d,y-N[i][1]*d,(back?1:-1)*dip(x,y)*f]})]};
 const zs=[[0,1.9],[.4,1.1],[1.1,.5],[2.2,.12],[3.8,0]];for(let z=5;z<=114.2;z+=z>25&&z<94?.65:1.6)zs.push([z,0]);zs.push([115.2,0],[116.8,.12],[117.9,.5],[118.6,1.1],[119,1.9]);
 root.add(H.loft(zs.reverse().map(([z,i])=>ring(z,i)),bd(),{back:false,front:false})[0]);H.crease(root.children[0].geometry,50);
 const at=(zf,ins,d)=>[FZ-zf,H.inset(O,ins).map(([x,y],i)=>[x,y,d*dip(O[i][0],O[i][1])])];
 root.add(H.loft([at(PD,5.6,0),at(5,3.6,-.4),at(.2,2.5,-1),at(0,1.9,-1)],dk(),{back:false,front:false})[0]);root.add(H.loft([at(119,1.9,1),at(118.8,2.5,1),at(119-PD,2.6,0)],dk(),{back:false,front:false})[0]);
 for(const s of [-1,1])for(const [a,b] of [[6,26],[55,113]]){const l=k.box(m(.1),m(.22),m(b-a),blk);l.position.set(m(s*47.42),0,m(FZ-(a+b)/2));root.add(l)}
 const phil=(r,h,mt='#24282a')=>{const g=new T.Group;g.add(H.lathe([[0,0],[r,0],[r,h*.6],[r*.8,h*.92],[0,h]],k.mat(mt,{metalness:.5,roughness:.4}),24));for(const a of [0,1]){const b=H.box(a?r*.3:r*1.1,a?r*1.1:r*.3,.06,.05,blk,.01);H.put(g,b,0,0,h)}return g};
 /* front */
 {const f=H.group(root,0,0,FZ-PD);f.add(H.plate(H.inset(O,5.55),.4,k.mat('#0c0e0f',{roughness:.45}),.05));const z=.42;
  const scr=H.group(f,0,0,z);scr.add(H.box(24,16.8,.3,.6,blk,.08));H.put(scr,k.screen(m(22.1),m(14.7),768,(c,W,HH,st)=>{const S=st&&st[id]||BP0(id);bpDraw(c,W,HH,S)}),0,0,.34);k.part('lcd',scr,{zoom:6,n:[0,0,1]});
  const L=H.group(f);[[-17,7],[-17,-7],[17,7],[17,-7]].forEach(([x,y],i)=>{const e=k.screen(m(3.1),m(5.2),48,(c,W,HH,st)=>{const S=st&&st[id]||BP0(id);c.fillStyle='#0c0e0f';c.fillRect(0,0,W,HH);c.fillStyle=bpLeds(S)[i];c.beginPath();c.ellipse(W/2,HH/2,W*.46,HH*.46,0,0,7);c.fill()});H.put(L,e,x,y,z+.05);H.put(L,H.plate(H.rr(4.6,6.6,.8),.12,k.mat('#0c0e0f',{roughness:.45}),.02,[H.circ(1,0,0,28).map(([a,b])=>[a*1.5,b*2.55])]),x,y,z+.03)});k.part('leds',L,{zoom:7,n:[0,0,1],at:[m(-17),m(7),m(1)]});
  {const a=H.plate(H.ccw([[-9.2,1.2],[-4.4,1.4],[-7.6,-1.4],[-7.8,-.1]]),.05,'#d9dedf',.01);H.put(f,a,1.2,-11.3,z);H.put(f,H.text('Green-GO',2.5,'#d9dedf',{w:500}),3.2,-11.3,z+.05)}
  const dome=()=>{const g=new T.Group,r=k.mat('#17191a',{roughness:.8});g.add(H.lathe([[0,9.5],[2.3,9.4],[2.5,9.1],[2.9,9.3],[5.4,8.4],[6.3,7.4],[6.5,6.2],[7,6.1],[7.6,3.4],[8.7,1.6],[8.7,0]],r,40));return g};
  const PL=[['b1',-27,8],['b2',-27,-8],['b3',27,8],['b4',27,-8]];
  for(const [i,x,y] of PL){if(!sp){const g=H.group(f,x,y,z);g.add(H.ring(5.3,4.85,.4,dk()));const c=H.lathe([[0,6.3],[3.6,6.25],[3.9,6],[4.6,5],[4.78,4.6],[4.78,0]],grn(),36);g.add(c);k.part(i,g,{press:.12,zoom:6,n:[0,0,1]})}
   else if(y<0){const g=H.group(f,x,0,z);g.add(dome());k.part(i,g,{press:.1,zoom:6,n:[0,0,1]})}
   else{const g=H.group(root,x<0?-23.1:23.1,20.4,FZ-17.8),d=dome();d.scale.z=.76;d.rotation.x=-Pi/2;g.add(d);k.part(i,g,{zoom:7,n:[0,1,0]})}}}
 /* wheels */
 for(const s of [-1,1]){const g=H.group(root,s*37.6,0,FZ-34.45),R=11.5,gm=grn();const c=H.lathe([[0,-4.95],[R-1.2,-4.95],[R-.4,-4.5],[R-.4,4.5],[R-1.2,4.95],[0,4.95]],k.mat('#02300f'),48);g.add(c);for(let i=0;i<44;i++){const a=i/44*Pi*2,x=Math.cos(a)*s;if(x*s<.2)continue;const b=H.box(.95,.95,9.2,.3,gm,.2);b.position.set(m(Math.cos(a)*(R-.55)*s),m(Math.sin(a)*(R-.55)),m(-4.6));b.rotation.z=s>0?a:-a;g.add(b)}
  k.part(s<0?'encl':'encr',g,{zoom:9,n:[s,0,0],at:[s*m(R),0,0]})}
 /* top: logo plate and oval */
 {const f=H.face(root,'top',0,20.5,FZ-46.7),g=H.group(f);g.rotation.z=Pi;g.add(H.plate(H.rr(50.4,35.4,4.6),.35,dk(),.15));H.put(g,H.plate(H.rr(45,29,2.4),.15,k.mat('#08090a',{roughness:.18}),.05),0,0,.35);H.put(g,H.plate(H.ccw([[-19.6,10.7],[18,11.1],[-12,-10.7],[-11.4,.8]]),.05,k.mat('#024d1d',{roughness:.3}),.01),0,0,.51);
  const t=H.text('GREEN',5.2,'#050606',{w:700});t.rotation.z=.55;H.put(g,t,-2.4,3.4,.6);H.put(g,H.text('GO',5.6,'#0a7a36',{w:700}),9.6,-3.4,.56);
  H.put(f,H.plate(H.rr(50.4,12.2,6),.1,dk(),.04),0,99.6-46.7,0);k.part('logo',g,{zoom:12,n:[0,1,0]})}
 /* bottom: clip */
 {const f=H.face(root,'bottom',0,-20.5,0),y=zf=>FZ-zf;H.put(f,H.plate(H.rr(50.4,35.4,4.6),.1,dk(),.04),0,y(46.7),0);H.put(f,H.plate(H.rr(50.4,12.2,6),.1,dk(),.04),0,y(99.6),0);
  const g=H.group(root),P=[[33.4,.5],[43.3,.5],[47.4,4.5],[82.2,4.5],[86.2,1.1],[104,1.1],[108.7,5]],o=.48,up=[],lo=[];P.forEach((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;up.push([p[0]+nx*o,p[1]+ny*o]);lo.push([p[0]-nx*o,p[1]-ny*o])});
  const c=H.frame(g,[-15,-20.5,FZ],[0,0,-1],[0,-1,0]);const pl=H.plate(H.ccw([...up,...lo.reverse()]),30,k.mat('#1b1e20',{metalness:.6,roughness:.42}),.1);c.add(pl);const zdir=new T.Vector3(0,0,-1).cross(new T.Vector3(0,-1,0));if(zdir.x<0)c.position.x=m(15);
  for(const x of [-11,11]){const s=H.group(H.face(g,'bottom',x,-21.5,FZ-37.5));s.add(phil(2.95,1.7))}k.part('clip',g,{zoom:15,n:[0,-1,0],at:[0,m(-25.4),m(FZ-65)]})}
 /* back */
 {const b=H.face(root,'right',0,0,-(FZ-PD)),pm=k.mat('#0c0e0f',{roughness:.5});b.add(H.plate(H.inset(O,2.6),.4,pm,.05));const z=.42;H.put(b,H.box(66,2.2,1,.3,dk(),.15),0,-16.9,z);
  const xlr=(x,y)=>{const g=H.group(b,x,y,z);g.add(H.ring(11.2,8.3,2.4,k.mat('#1b1e20',{roughness:.4})));g.add(H.cyl(8.3,.1,blk));for(const [px,py] of [[-5.2,-.5],[-2.6,-4.2],[2.6,-4.2],[5.2,-.5]])H.put(g,H.lathe([[0,5],[.5,4.8],[.65,4.2],[.65,0]],steel(),14),px,py,.1);k.part('headset',g,{zoom:7,n:[0,0,1]})};
  if(!w){const g=H.group(b,-24,-1.9,z);g.add(H.ring(11.2,9.8,2.4,k.mat('#1b1e20',{roughness:.4})));g.add(H.cyl(9.8,.1,blk));g.add(H.ring(7.8,7.2,1.6,dk()));g.add(H.box(12,7.4,.5,.4,'#000000',.05));H.put(g,H.box(5.6,2.6,.5,.3,'#000000',.05),0,-4.5,0);for(let i=0;i<8;i++)H.put(g,k.box(m(.4),m(2),m(.2),H.gold()),(i-3.5)*1,2.6,.62);const t=H.group(g,0,13.3,0);t.add(H.box(10,4,1.6,1.8,k.mat('#23282a'),.3));H.put(t,H.box(6,4.4,1.4,.3,k.mat('#23282a'),.2),0,-3,0);k.part('net',g,{zoom:7,n:[0,0,1]});
   for(const [x,y] of [[-33.8,8],[-14,-11.8],[14.2,8],[34,-11.8]])H.put(b,phil(2.8,1.3,'#2c3032'),x,y,z);xlr(24.1,-1.9)}
  else{const B=g5?[9.3,3]:[-8.8,5.9],g=H.group(b,...B,z);g.add(k.frame(m(41.2),m(17.6),m(.7),m(1.2),m(3),dk()));g.add(H.box(38.6,15,.12,2,blk,.03));
   const ct=H.group(null);ct.add(H.box(13,8.2,.3,.3,'#1d2123',.08));for(let i=0;i<5;i++)H.put(ct,H.box(1.4,2.6,.25,.2,H.gold(),.06),(i-2)*2.5,-1.4,.3);H.put(g,ct,0,0,.12);k.extra('battery',ct,true);
   const e=H.group(null);e.add(H.box(38,14,1,2.4,k.mat('#141718',{roughness:.6}),.25));H.put(e,H.cyl(4.7,.6,dk()),0,0,1);H.put(e,H.box(2.2,8.8,2.8,.8,k.mat('#24292b'),.3),0,0,1.4);H.put(g,e,0,0,.12);k.extra('battery',e);k.part('bat',g,{zoom:8,n:[0,0,1]});
   const S=g5?[29.5,-12]:[-27.4,-10.9],s=H.group(b,...S,z);s.add(H.box(7.6,4.6,.4,.4,'#1b1e20',.1));H.put(s,H.box(6,3,.1,.2,blk,.02),0,0,.4);for(let i=0;i<5;i++)H.put(s,k.box(m(.4),m(2.8),m(1.4),'#23282a'),.6+i*.55-1.1,0,.9);H.put(s,H.box(3,2.8,.9,.1,'#23282a',.05),.6,0,.4);k.part('power',s,{zoom:5,n:[0,0,1]});
   if(!g5){const l=H.group(b,-17.1,-9.4,z);l.add(H.cyl(1.55,.5,k.mat('#2c5a38',{roughness:.3})));k.part('cled',l,{zoom:5,n:[0,0,1]})}
   const u=H.group(b,...(g5?[13.5,-14.1]:[-11.1,-12.4]),z);u.add(g5?H.usbc(9,3.3):H.hdmi(8.4,4.2));k.part('usb',u,{zoom:5,n:[0,0,1]});
   if(g5)xlr(-29,0);else{for(const [x,y] of [[14.2,7.9],[34,-11.9]])H.put(b,phil(2.8,1.3,'#2c3032'),x,y,z);xlr(24.1,-2)}}}
 return root}
