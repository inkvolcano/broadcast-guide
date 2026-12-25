/* AJA Mini-Converters, shared 3D model parts. Q: W, D, H size of the box in mm; kind 'fold' (one folded cover around bright end plates) or 'plate' (bright metal front and ends, dark cover behind) or 'box' (12G models, one dark box; plain: ends in the same colour); endc colour of the end plates of 'fold'; dots lights in the printed side;
   S printed sheet [x0,x1,z0,z1]; T print [text,x0,x1,z,height,italic]; height 0 keeps the letters in proportion; cs scale of the BNC and power connectors; cz length of the BNC connectors; rz length of the RCA connectors; ar size of the arrows; coat colour of the cover; A arrows [x,z,direction]; l, r connectors [kind,id,z,h,light]; top holes and screws {v:[[x,h]],s:[[x,h]]}; noseam leaves out the line in the long side; S can be left out; slot [x0,x1] dark opening in the front edges of 'plate'; hole [z,h].
   x from the left end, z from the upper long edge, h from the underside, all in mm. */
const MC_LED={off:'#aeb8c0',green:'#35d04c',red:'#ff3b2a',amber:'#ffa21f',purple:'#a04dff',blue:'#2f6bff',on:'#f3f6ff'};
const AJAMini=(k,Q)=>{
 const s=.075,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,T=k.T,u=P.u,{W,D,H}=Q,INK='#dfe2e3',root=k.group(null,0,0,0),IN=1.6;
 const coat=Q.coat?P.dk(Q.coat,.8):P.paint('#454649',.62),sheet=P.paint(Q.sheet||'#3f4042',.7),metal=P.paint('#868b8e',.36),dark=P.dk('#151618',.55),part=(i,g,q={})=>k.part(i,g,{zoom:4,...q}),X=x=>x-W/2,Y=z=>D/2-z;
 const cs=new T.Group;root.add(cs);
 const L=k.face(root,'front',u(-W/2),0,0),R=k.face(root,'rear',u(W/2),0,0),F=k.face(cs,'left',0,0,u(H/2)),U=k.face(cs,'top',0,u(D/2),0),B=k.face(root,'right',0,0,u(-H/2));
 if(Q.kind=='fold'){const g=new T.Group,o=k.face(cs,'front',0,0,0);put(g,P.holed(P.rr(H,D,1.3),[P.rr(H-2.6,D-2.6,.6)],W,coat,.3),0,0,-W/2);o.add(g);
  for(const e of [-1,1]){const p=k.face(cs,e<0?'front':'rear',u(e*(W/2-IN)),0,0);put(p,rb(H-2.5,D-2.5,.8,.4,Q.endc?P.dk(Q.endc,.8):metal,.05),0,0,-.8)}}
 else if(Q.kind=='box'){put(cs,rb(W-(Q.plain?0:.6),D,H,1.1,coat,.5),0,0,-H/2);if(!Q.plain)for(const e of [-1,1])put(cs,rb(.9,D-2.6,H-2.4,.4,sheet,.2),e*(W/2-.45),0,-H/2-.2)}
 else{put(cs,rb(W-1.2,D-2,H-1,1,Q.endc?P.dk(Q.endc,.8):metal,.4),0,0,-H/2+.8);
  if(Q.slot)for(const q of [1,-1])put(F,bx(Q.slot[1]-Q.slot[0],.9,.08,HOLE),X((Q.slot[0]+Q.slot[1])/2),q*(D/2-1.35),-.12);
  // dark cover: back, top and bottom, a little wider than the metal part
  const c=new T.Group,d=H-1.4;put(cs,rb(W,D,1.2,.6,coat,.2),0,0,-H/2);for(const q of [1,-1]){const t=k.face(cs,q>0?'top':'bottom',0,u(q*D/2),0);put(t,rb(W,d,1.1,.4,coat,.2),0,q>0?.7:-.7,-1.1)}}
 if(Q.S){const [x0,x1,z0,z1]=Q.S,w=x1-x0,h=z1-z0,cx=X((x0+x1)/2),yy=Y((z0+z1)/2),r=Q.kind!='plate'?1.4:1;put(F,rb(w,h,.3,r,sheet,0),cx,yy,Q.kind!='plate'?-.15:-.05);const o=P.outline(w,h,r,cx,yy,.16);o.material.color.set('#6f7173').convertSRGBToLinear();put(F,o,0,0,Q.kind!='plate'?.17:.28)}
 const TOP={v:[[60.6,8.4],[56.4,16.4]].flatMap(([n,h])=>[-3,-2,-1,0,1,2,3].map(i=>[n+i*8.1,h])),s:[[22.4,8.4],[94.4,8.4],[22.4,16.4],[94.4,16.4]],...(Q.kind=='box'?{v:[],s:[[28.7,H/2],[88.1,H/2]]}:{}),...Q.top};
 for(const [x,h] of TOP.v){const g=new T.Group;g.add(cy(1.35,.06,HOLE));put(U,g,X(x),h-H/2,.02)}
 for(const [x,h] of TOP.s){const g=new T.Group;g.add(rg(3,1.9,.12,P.dk('#2f3032',.6)));g.add(cy(1.9,.1,NI2));for(const a of [0,1]){const b=bx(2.1,.5,.06,HOLE);b.rotation.z=a*Math.PI/2+.5;put(g,b,0,0,.08)}put(U,g,X(x),h-H/2,0)}
 if(Q.kind=='fold'&&!Q.noseam)put(U,bx(W-.6,.16,.05,P.dk('#26272a',.8)),0,-.4,.01);
 part('case',cs,{zoom:9});
 // ---- print
 const wid=o=>{const b=new T.Box3().setFromObject(o);return (b.max.x-b.min.x)/s},fz=Q.kind!='plate'?.2:.3;
 for(const [t,x0,x1,z,h,it] of Q.T){const o=P.text(t,h||2,{color:INK,w:it?800:700,...(it?{style:'italic',it:1}:{})}),g=new T.Group;if(it)o.geometry.applyMatrix4?.(new T.Matrix4().set(1,.24,0,0,0,1,0,0,0,0,1,0,0,0,0,1));if(h)o.scale.x*=(x1-x0)/wid(o);else o.scale.multiplyScalar((x1-x0)/wid(o));g.add(o);put(F,P.flat(g),X((x0+x1)/2),Y(z),fz)}
 const tl=6.4*(Q.ar||1),th=2.3*(Q.ar||1);for(const [x,z,r] of Q.A){const o=P.flat(pl(r>0?[[0,-th],[tl,-.25],[tl,.25],[0,th]]:[[tl,-th],[tl,th],[0,.25],[0,-.25]],.04,P.ink(INK)));put(F,o,X(x),Y(z),fz-.02)}
 // ---- connectors, each seen from its own front
 const lights=[],lamp=(m,q)=>{lights.push([m,q]);return m},dot=(m,q)=>{lights.push([m,q,'#6c6e70']);return m};
 const hex=(r,h,m)=>pl(Array.from({length:6},(_,i)=>[r*Math.cos(i*Math.PI/3+Math.PI/6),r*Math.sin(i*Math.PI/3+Math.PI/6)]),h,m,.35);
 const thread=(g,r,a,b,m)=>{for(let z=a;z<b-.3;z+=.75)put(g,rg(r,r-.6,.42,m),0,0,z);put(g,rg(r-.35,r-1.4,b-a,m),0,0,a)};
 const GO=k.mat('#b5812c',{metalness:.85,roughness:.28}),bnc=(M,L,turn)=>{const g=new T.Group,o=new T.Group;g.add(cy(8,.9,NI2));put(g,hex(7.9,2.4,NI),0,0,.7);thread(g,6.3,3,turn?7.2:5.7,M);put(g,rg(5.05,4.2,L-5.6,M),0,0,5.6);put(g,rg(5.2,4.2,.5,M),0,0,L-.5);put(g,cy(4.25,8,turn?P.dk('#8a5a1c',.6):P.dk('#0c0c0d',.6)),0,0,3);put(g,cy(1.5,2.6,dark),0,0,11);put(g,cy(.75,3.6,GOLD),0,0,11);put(g,cy(.35,.05,HOLE),0,0,14.6);for(const a of [1,-1]){const h=new T.Group,p=cy(.95,1.3,M,{seg:16});h.add(p);h.rotation.y=a*Math.PI/2;put(g,h,a*4.9,0,L-4.2)}if(turn)g.rotation.z=Math.PI/2;o.add(g);return o};
 const K={bnc:()=>bnc(NI,18.4),bncg:()=>bnc(GO,21,1),bncs:()=>bnc(GO,18,1),usb:()=>{const o=K.usbx();o.children[0].rotation.z=-Math.PI/2;return o},
  usbx(){const g=new T.Group,o=new T.Group,a=[[-4,1.9],[-4,-.3],[-3.3,-.9],[-3.3,-1.9],[3.3,-1.9],[3.3,-.9],[4,-.3],[4,1.9]],c=.82;g.add(P.holed(a,[a.map(p=>[p[0]*c+(p[0]>0?-.05:.05),p[1]*.72])],.7,NI2,.08));g.add(pl(a.map(p=>[p[0]*.86,p[1]*.8]),.08,HOLE));put(g,bx(4.6,.7,.45,dark),0,.55,.08);for(let i=0;i<5;i++)put(g,bx(.35,.18,.5,GOLD),-1.6+i*.8,.1,.1);g.rotation.z=Math.PI/2;o.add(g);return o},
  pwr(){const g=new T.Group,m=P.dk('#17181a',.5),m2=P.dk('#1d1e20',.42);put(g,hex(8.9,3,m),0,0,0);thread(g,5.4,3,8,m2);put(g,rg(4.6,3.75,5,m),0,0,7.8);put(g,rg(5.05,3.75,.9,m2),0,0,11.7);for(const a of [0,2.09,4.19]){const h=new T.Group,b=bx(1.7,.5,3,HOLE);h.rotation.z=a;put(h,b,0,4.55,9.6);g.add(h)}put(g,cy(3.76,5,HOLE),0,0,1);put(g,bx(.9,1.3,4.4,m2),0,-3.1,7.6);for(const q of [-1.3,1.3])put(g,cy(.5,5,GOLD),q,.4,5.4);const o=new T.Group;g.rotation.z=-Math.PI/2;o.add(g);return o},
  lens(q){const g=new T.Group,m=lamp(P.ink(MC_LED.off),q);g.add(rg(2.1,1.5,.5,NI2));g.add(P.flat(put(g,cy(1.5,2.4,m),0,0,.2)));const b=new T.Mesh(new T.SphereGeometry(u(1.5),20,12),m);put(g,b,0,0,2.6);P.flat(b);return g},
  hdmi(){const o=new T.Group,g=P.hdmi();g.rotation.z=-Math.PI/2;o.add(g);return o},
  rca(){const g=new T.Group;g.add(rg(4.6,3.4,.5,NI2));put(g,rg(4.3,3.35,4.8,NI),0,0,.4);put(g,cy(3.35,3.9,P.dk('#1a1a1b',.8)),0,0,.3);put(g,rg(1.75,.95,.6,NI2),0,0,4.1);put(g,cy(.95,.05,HOLE),0,0,4.15);return g},
  hole(){return cy(1.7,.1,HOLE)}};
 const inn=Q.kind=='fold'?IN:Q.kind=='box'?0:.6;
 for(const [fc,A,d] of [[L,Q.l,1],[R,Q.r,-1]])for(const [kd,pid,z,h,lk] of A){const g=(Q.K?.[kd]||K[kd])(lk),o=new T.Group;if(Q.cs&&/^(bnc|pwr)/.test(kd))g.scale.multiplyScalar(Q.cs);if(Q.cz&&/^bnc/.test(kd))g.scale.z*=Q.cz;if(Q.rz&&kd=='rca')g.scale.z*=Q.rz;if(d<0)g.scale.x*=-1;o.add(g);put(fc,o,d*(h-H/2),Y(z),-inn);if(pid)part(pid,o,{zoom:kd=='lens'?3:4,press:0});else cs.add(new T.Group)}
 // lights in the printed side: [id, x, z, light]
 for(const [pid,x,z,lk] of Q.dots||[]){const g=new T.Group;g.add(P.flat(cy(1.1,.05,dot(P.ink('#6c6e70'),lk))));put(F,g,X(x),Y(z),Q.kind=='plate'?.27:.18);part(pid,g,{zoom:3})}
 // DIP switch block: n rows from top to bottom with their numbers; returns the sliders
 const dips=(nums,x,y,body='#1c1e20')=>{const n=nums.length,g=new T.Group,kn=[],h=n*2.54+1.3,row=i=>((n-1)/2-i)*2.54;put(g,rb(9.6,h+1.8,.12,.6,P.dk('#0b0c0d',.8),0),0,0,.02);put(g,rb(7.6,h,.7,.3,P.dk(body,.6),.1),0,0,.05);nums.forEach((t,i)=>{put(g,bx(4.2,1.3,.04,HOLE),-.6,row(i),.76);kn.push(put(g,bx(1.9,1.1,.7,P.dk('#e8e8e4',.45)),-1.6,row(i),.7));put(g,P.flat(P.text(String(t),1.1,{color:body=='#1c1e20'?INK:'#1b2a38',w:600})),2.7,row(i),.8)});put(B,g,x,y,0);part('dip',g,{zoom:5});return {kn,row}};
 // label right of the switches, rows in line with them: x, y middle of the switch block; rows [left, middle, right]; o {dark white on the case, sep rows with a line under them, foot lines under the model name, blank empty line for the serial number}
 const label=(rows,model,x,y,o={})=>{const g=new T.Group,n=rows.length,c=o.dark?'#e3e5e7':'#26282b',lw=24.6,r0=(n-1)*1.27,F=o.foot||[],tx=(s,x,yy,z,mw)=>{const t=P.text(s,z,{color:c,w:700}),b=new T.Group,w=wid(t);if(w>mw)t.scale.x*=mw/w;b.add(t);put(g,P.flat(b),x,yy,.2)},line=yy=>put(g,rb(lw,.18,.05,.05,P.ink(c),0),0,yy,.17);
  let yy=-r0-1.5;rows.forEach((r,i)=>{r.forEach((q,j)=>q&&tx(q,(j-1)*8.6,r0-i*2.54,1.35,j==1?9.2:7.4));if(o.sep?.includes(i))line(r0-i*2.54-1.27)});
  if(model){line(yy);tx(model,0,yy-1.7,1.6,22);yy-=o.blank?6.4:3.2;if(F.length){line(yy);F.forEach((f,i)=>f&&tx(f,0,yy-2-i*2.4,1.3,22));yy-=F.length*2.4+1.4}}
  const top=r0+1.8,h=top-yy;if(!o.dark||o.plate){const s=new T.Group;put(s,rb(lw,h,.12,1.4,P.paint(o.dark?'#2a2c2f':'#8f9599',.7),0),0,top-h/2,.03);g.add(s)}else{line(top-.2);line(yy+.3)}
  put(B,g,x+17.1,y,0);part('dip',g,{zoom:6});return g};
 const follow=(more)=>root.add(k.screen(.001,.001,8,(g,w,h,st)=>{const S=st.L||{};for(const [m,q,off] of lights)m.color.set(S[q]&&S[q]!='off'?MC_LED[S[q]]:off||MC_LED.off).convertSRGBToLinear();more?.(st,u)}));
 P.backlight(root);return {root,P,T,u,B,F,X,Y,part,wid,dips,label,follow,INK,put,rb,bx}};
