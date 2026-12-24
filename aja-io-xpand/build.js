// AJA Io-Xpand, 3D model. Sizes in mm. Front and rear are measured in the drawings of the manual (p. 6 and 7) and the photos on AJA's product page, the inside in the drawing on p. 8.
// w = from the left side as seen from the front, h = up from the bottom of the case, d = from the front to the back.
const IOXP_BUILD=k=>{const s=.045,P=AJAParts(k,s),Q=IOP(k,P),T=k.T,G=()=>new T.Group,{put,rb,cy,rg,pl,HOLE,NI,NI2,GOLD}=P,u=P.u,bx=(w,h,d,m)=>{const g=G();put(g,P.bx(w,h,d,m),0,0,d/2);return g},W=77,H=140.2,D=283,root=k.group(null,0,0,0),part=(i,g,q={})=>k.part(i,g,{zoom:4,...q});
 const at=(o,w,h,d,p=root)=>put(p,o,w-W/2,h-H/2,D/2-d),X=x=>x-W/2,Y=y=>H/2-y;
 const blk=P.paint('#2a2b2c',.62),steel=k.mat('#6a6f72',{metalness:.35,roughness:.5}),cov=k.mat('#837f77',{metalness:.3,roughness:.55}),pcb=P.paint('#596063',.7),dark=P.dk('#151617',.6),grey=P.dk('#3a3d3f',.6),sil=k.mat('#c9ccce',{metalness:.5,roughness:.35});
 const circ=(x,y,r,n=20)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i/n*2*Math.PI),y+r*Math.sin(i/n*2*Math.PI)]),hex=(x,y,r=2.5)=>circ(x,y,r,6),box=(w,h,t,m,r=0)=>r?rb(w,h,t,r,m,.1):bx(w,h,t,m);
 const cross=(r,c='#303335')=>{const g=G(),m=P.dk(c,.6);g.add(bx(r*1.1,r*.26,.12,m));g.add(bx(r*.26,r*1.1,.12,m));return g},scr=(r,h,m=sil)=>{const g=G();g.add(cy(r,h,m,{top:r*.86}));put(g,cross(r),0,0,h);return g};
 // ---- front plate with 147 holes
 const F=k.face(root,'left',0,0,u(D/2)),fr=G(),holes=[];for(let c=0;c<9;c++){const e=c%2,x=12.95+c*6.375;for(let i=0;i<(e?17:c==4?15:16);i++)holes.push(circ(X(x),Y((e?19.3:22.3)+i*6.37),2.5))}holes.push(circ(X(38.45),Y(117.8),2.5));
 at(fr,W/2,H/2,3);fr.add(P.holed(P.rr(W,H,5),holes,3,blk,.3));
 for(const [x,y] of [[12.6,12.6],[63.9,12.6],[12.8,125.9],[64,125.9]]){const g=G();g.add(cy(2.6,1.5,sil,{top:2.1}));put(g,cy(1.35,.06,P.dk('#5b5f61',.5),{seg:6}),0,0,1.5);put(F,g,X(x),Y(y))}
 put(F,AJA_LOGO(k,P,28.1,{c:'#b9bcbe',r:'#b9bcbe'}),0,Y(8.2),.06);Q.tx(F,'Io',X(26.3),Y(130),5.3,{c:'#b9bcbe',b:700,w:5.8});put(F,P.flat(bx(.35,9.2,.03,P.ink('#b9bcbe'))),X(31.6),Y(130),.05);Q.tx(F,'Xpand',X(43.5),Y(130),5.3,{c:'#b9bcbe',b:300,w:19.5});
 const led=P.ink('#cfeaff');{const g=G();g.add(cy(2.45,1.4,P.dk('#1b1c1d',.5)));put(g,cy(1.6,.8,led,{top:1.1}),0,0,1.4);at(g,38.45,H-117.8,3);part('led',g,{zoom:2.6})}
 // ---- outer case and feet
 const sh=G();root.add(sh);at(P.holed(P.rr(W,H,5),[P.rr(W-3.2,H-3.2,3.6)],D-3,blk,0),W/2,H/2,D,sh);
 {const r=k.face(sh,'right',0,0,u(-D/2)),L=(q,m)=>{const a=q.map(([x,y])=>[m*X(x),Y(y)]);return put(r,pl(m>0?a:a.reverse(),1.4,blk,.1),0,0,-1.4)};L([[5.4,.4],[5.4,5],[7.2,6.7],[69.8,6.7],[71.6,5],[71.6,.4]],1);for(const m of [1,-1]){L([[.4,5.4],[.4,16.2],[5.8,16.2],[6.6,15.4],[6.6,7],[5,5.4]],m);L([[5.4,139.8],[21.4,139.8],[21.4,138],[20,134.4],[17,133.3],[5.4,133.3]],m)}}
 part('case',sh,{zoom:16,az:.5,el:.3});
 const foot=(d,m)=>{const g=G(),o=[];
  // fin along the side: a pointed arch, 31 mm high, that leans outward; then a pad below the case with a screw
  const N=12,arch=[];for(let i=0;i<=N;i++){const t=i/N*2-1;arch.push([t*13.2,31*(1-Math.abs(t)**2.1)])}
  const V=[],q=(x,y,z)=>[u(x),u(y),u(z)],fin=(y,off)=>-(.3+(31-y)/31*3.9)-off;for(let i=0;i<N;i++){const [a,ya]=arch[i],[b,yb]=arch[i+1];V.push(...q(fin(0,0),0,a),...q(fin(0,0),0,b),...q(fin(yb,0),yb,b),...q(fin(0,0),0,a),...q(fin(yb,0),yb,b),...q(fin(ya,0),ya,a));V.push(...q(1.2,0,b),...q(1.2,0,a),...q(1.2,ya,a),...q(1.2,0,b),...q(1.2,ya,a),...q(1.2,yb,b));V.push(...q(fin(ya,0),ya,a),...q(fin(yb,0),yb,b),...q(1.2,yb,b),...q(fin(ya,0),ya,a),...q(1.2,yb,b),...q(1.2,ya,a))}
  V.push(...q(fin(0,0),0,-13.2),...q(1.2,0,-13.2),...q(1.2,0,13.2),...q(fin(0,0),0,-13.2),...q(1.2,0,13.2),...q(fin(0,0),0,13.2));
  const b=new T.BufferGeometry;b.setAttribute('position',new T.Float32BufferAttribute(V,3));b.computeVertexNormals();const f=k.mesh(b,blk);f.material=blk.clone();f.material.side=T.DoubleSide;g.add(f);
  const pad=rb(21,22,3.4,6,blk,.4);pad.rotation.x=-Math.PI/2;put(g,pad,10.6,3.5,0);const r=bx(5,4,20,blk);put(g,r,2,1.5,-10);const sc=scr(2.6,.6);sc.rotation.x=Math.PI/2;put(g,sc,9,3.4,0);for(const z of [-9,9]){const c=rb(2.6,3,1,.6,dark,.1);c.rotation.x=-Math.PI/2;put(g,c,-2.3,-1,z)}
  g.scale.x=m;return g};
 const feet=G();sh.add(feet);for(const d of [40,242]){at(foot(d,1),0,-6.9,d,feet);at(foot(d,-1),W,-6.9,d,feet)}part('feet',feet,{zoom:4.5,at:[u(41),u(-63),u(101.5)],n:[1,0,0]});
 // ---- rear metal: strip at the top, then the plate, about 14 mm deeper
 const Rs=G();{const r=k.face(root,'right',0,0,u(D/2-281.5)*1);root.add(Rs);const S=k.face(Rs,'right',0,0,u(D/2-281)),h=[];
  for(let i=0;i<4;i++)h.push(hex(X(24.05+i*9.53),Y(9.4)));for(let i=0;i<5;i++)h.push(hex(X(19.3+i*9.53),Y(12.05)));for(const x of [9.7,66.9])h.push(circ(X(x),Y(9.5),1.5));put(S,P.holed(P.rr(68,13.5,1.2,0,Y(10.4)),h,1,steel,0),0,0,-1);for(const x of [9.7,66.9])put(S,rg(2,1.5,.3,sil),X(x),Y(9.5));
  at(bx(68,1,14,steel),W/2,122.9,281,Rs)}
 const B=k.face(root,'right',0,0,u(D/2-267)),hp=[],inn=(y0,x0,n,st=5.32)=>Array.from({length:n},(_,i)=>hex(X(x0),Y(y0+i*st)));
 hp.push(...inn(21.4,9.7,19),...inn(32,69.2,17),...inn(24.1,55,5),...inn(21.4,59.85,6),...inn(24.1,64.65,5));for(let i=0;i<16;i++)hp.push(P.rr(2.6,4.7,1.25,X(31.1),Y(22.4+i*6.37),3));hp.push(P.rr(11.8,98,.4,X(20.9),Y(67)),P.rr(11.8,98,.4,X(41.25),Y(67)));
 for(const y of [67.9,93.4]){hp.push(P.rr(7.8,13.8,3,X(56.7),Y(y)))}
 put(B,P.holed([[X(3),Y(17.3)],[X(3),Y(137)],[X(74),Y(137)],[X(74),Y(17.3)]].map(p=>p),hp,1,steel,0),0,0,-1);
 for(const x of [27.9,48.2])put(B,cy(2.6,.7,sil,{top:2.3}),X(x),Y(130.4));for(const y of [56.1,105.9]){const c=scr(2.8,1.2,steel);c.rotation.z=.4;put(B,c,X(59.9),Y(y))}
 const cover=()=>{const h=[];for(let i=0;i<18;i++)for(const x of [-4,4])h.push(circ(x,39.7-i*5,1.55,14));for(let i=0;i<17;i++)h.push(circ(0,37.2-i*5,1.55,14));const g=G();g.add(P.holed([[-6.5,50],[-6.5,-50.1],[6.5,-50.1],[6.5,50]],h,.8,cov,0));for(const a of h){const c=a.reduce((p,q)=>[p[0]+q[0]/14,p[1]+q[1]/14],[0,0]);put(g,rg(1.85,1.5,.3,cov),c[0],c[1],.8)}put(g,bx(13,.8,14,cov),0,50.2,0);return g};
 const c1=put(B,cover(),X(20.9),Y(67.3)),c2=put(B,cover(),X(41.25),Y(67.3));part('cover',c2,{zoom:5});
 // screws on top of the two slots
 const top=(x)=>{const g=scr(2.7,2);g.rotation.x=-Math.PI/2;return g};part('screw',at(top(),63,124,274),{zoom:3,n:[0,1,0]});at(top(),43,124,274);
 const port=(id,y)=>{const g=G(),e=k.mat('#a3a8ab',{metalness:.35,roughness:.45});g.add(P.holed(P.rr(8,14,3.1),[P.rr(3.4,9.3,1.6)],.6,e,.1));const t=Q.tb();t.rotation.z=Math.PI/2;put(g,t,0,0,-.5);put(B,g,X(56.7),Y(y),-.9);part(id,g,{zoom:2.8});return g},nuts=G();
 port('tb1',67.9);port('tb2',93.4);put(B,nuts,X(62.5),Y(80.65));for(const y of [12.75,-12.75]){const n=G();n.add(rg(2.3,1.15,.5,sil));put(n,cy(1.15,.05,HOLE,{seg:6}),0,0,0);put(nuts,n,0,y)}part('nut',nuts,{zoom:3.4,at:[0,u(12.75),.1]});
 put(B,AJA_BOLT(P,4,'#26292b'),X(63.7),Y(72.4),.05);put(B,Q.lap(3.9,'#26292b'),X(63.5),Y(76.4),.05);put(B,AJA_BOLT(P,4,'#26292b'),X(63.7),Y(97.9),.05);
 {const g=G();g.add(rg(3.7,2.75,3,dark));put(g,cy(2.75,.1,HOLE),0,0,.2);put(g,cy(1,2.4,NI,{top:.9}),0,0,.2);put(g,cy(.5,.06,HOLE),0,0,2.61);put(B,g,X(61.5),Y(118.6));part('power',g,{zoom:3});Q.tx(B,'12VDC, 5A',X(61.5),Y(123.6),1.9,{c:'#26292b',w:12})}
 // ---- inside, as in the drawing on p. 8
 at(P.holed(P.rr(65.6,132.5,4),[circ(0,-19.7,28.6,40)],1.6,steel,0),38.5,70,30);for(const [w,h] of [[12.6,127.6],[63.9,127.6],[12.8,14.3],[64,14.3]])at(cy(2.6,25.3,sil,{seg:6}),w,h,28.3);
 {const g=G(),fm=dark;g.add(P.holed(P.rr(60,60,3),[circ(0,0,28.4,40),...[-1,1].flatMap(a=>[-1,1].map(b=>circ(a*25,b*25,2.2,12)))],25,fm,.3));put(g,cy(12,16,P.dk('#1d1f20',.5)),0,0,5);for(let i=0;i<7;i++){const h=G(),b=bx(15,13,1,P.dk('#26282a',.45));b.rotation.x=.75;put(h,b,20,0,12);h.rotation.z=i/7*2*Math.PI;g.add(h)}for(let i=0;i<4;i++){const h=G();put(h,bx(19,2,1.6,fm),20,0,0);h.rotation.z=i/4*2*Math.PI+.5;g.add(h)}for(const a of [-1,1])for(const b of [-1,1])put(g,cy(3.2,1.6,sil,{top:2.8}),a*25,b*25,26.8);at(g,38.5,50.5,56);part('fan',g,{zoom:7,n:[0,0,-1],el:.35})}
 at(bx(71,.9,238,steel),38.5,3.5,267);for(const w of [3.4,73.6])at(bx(.9,8,238,steel),w,7,267);at(bx(67,1.6,181,pcb),38.5,9.7,266);
 for(const [w,h,d] of [[20,10.5,240],[44,10.5,150],[61,10.5,240],[61,10.5,100]]){const g=scr(2.7,1.8);g.rotation.x=-Math.PI/2;at(g,w,h,d)}
 // sockets that stand on the board: a box with slots, l = length from front to back
 const sock=(l,m)=>{const g=G();g.add(bx(7.4,10.8,l,m));const key=l>50?.68:.3;put(g,bx(1.7,.1,l*key-3,HOLE),0,5.45,l*(1-key)+1);put(g,bx(1.7,.1,l*(1-key)-3,HOLE),0,5.45,2);for(let i=0;i<l-4;i+=2)for(const q of [-1,1])put(g,bx(.14,.08,.6,GOLD),q*.95,5.46,2+i);return g};
 part('pcie',at(sock(56,grey),61.3,15.9,224),{zoom:4.5,n:[0,1,0]});at(sock(39.2,P.dk('#c9c9c4',.6)),20.6,15.9,224);
 {const side=(pts,t,m)=>{const g=G(),o=pl(pts,t,m);o.rotation.y=Math.PI/2;g.add(o);return g},g=G(),b=side([[177,27],[186,27],[186,21],[222,21],[222,27],[234,27],[234,37],[266,37],[266,84],[177,84]],1.6,pcb);put(g,b,0,0,0);for(const h of [76,42]){put(g,bx(1.2,11,11,steel),2.4,h,-262);const c=scr(2.2,1.6);c.rotation.y=Math.PI/2;put(g,c,3,h,-258)}for(const h of [72.3,46.8])put(g,bx(3.4,9.4,8,NI2),-1.8,h,-266);put(root,g,19.8-W/2,-H/2,D/2);part('tbcard',g,{zoom:8,at:[u(.8),u(56),u(-215)],n:[1,0,0]})}
 {const g=G(),m=P.dk('#1c1d1e',.55);g.add(bx(7,12,13,m));for(let i=0;i<3;i++)for(const q of [-1,1]){put(g,bx(2.5,.1,3.2,P.dk('#3a3c3e',.6)),q*1.65,6.02,.9+i*4.1);put(g,bx(1.6,.1,2.2,HOLE),q*1.65,6.08,1.4+i*4.1)}put(g,bx(1,8,3.4,m),3.9,.5,4.8);at(g,16.5,16.5,126);part('aux',g,{zoom:3.2,n:[0,1,0]})}
 {const g=G(),m=P.dk('#d2d0c8',.6);g.add(bx(16,8,10,m));for(let i=0;i<6;i++)for(const q of [-1,1])put(g,bx(1.6,1.6,.1,HOLE),-6.2+i*2.5,q*1.6,10);at(g,45,14.5,96)}
 at(bx(11,15,15,dark),15.5,18.5,266);
 // ---- PCIe card, plain as in the drawing on p. 12
 const card=G();root.add(card);{const o=pl([[124,26],[168,26],[168,19],[222,19],[222,26],[265,26],[265,105],[124,105]],1.6,P.paint('#6d7274',.7));o.rotation.y=Math.PI/2;put(card,o,60.5-W/2,-H/2,D/2);at(bx(13,100,.9,sil),56.1,72.9,268,card);at(bx(13,.9,13,sil),56.1,123.4,281,card);for(const h of [98,34]){at(bx(1.2,10,10,sil),59.6,h,267,card)}}
 k.extra('open',sh,true);k.extra('card',card);k.extra('card',c1,true);part('card',card,{zoom:11,at:[u(61.3-W/2),u(75-H/2),u(D/2-190)],n:[1,0,0]});
 root.add(k.screen(.001,.001,8,()=>{}));P.backlight(root);return root};
