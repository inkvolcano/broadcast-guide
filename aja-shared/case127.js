/* AJA's 127 x 190.5 x 41.8 mm converter case with a ribbed top (IP25-R, DANTE-12GAM; same case as the UDC-4K). For all AJA guides; needs parts.js.
   AJACase(k) gives the case and helpers: F front plate, R back plate (x as seen from behind), all in mm from the middle.
   plate(face, holes [[x, y]..]) black plate with round holes, scr(face,x,y,phillips?) screw, tx(face, text, x, y, height, width), bnc(), power(), usbc(), part(id, group, options), underside(), done(). */
const AJACase=k=>{
 const s=.075,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,T=k.T,u=P.u,W=127,D=190.5,H=41.8,INK='#e6e8e9',root=k.group(null,0,0,0),G=()=>new T.Group;
 const coat=P.paint('#38383a',.62),groove=P.paint('#19191b',.8),pan=P.dk('#111214',.72),part=(i,g,q={})=>k.part(i,g,{zoom:3.6,...q}),wid=o=>{const b=new T.Box3().setFromObject(o);return (b.max.x-b.min.x)/s};
 const tx=(f,t,x,y,h,w,q={})=>{const o=P.text(t,h,{color:INK,w:700,...q}),g=G();if(w)o.scale.x*=w/wid(o);g.add(o);return put(f,P.flat(g),x,y,.05)};
 const cs=G(),o=k.face(cs,'left',0,0,u(-D/2)),wall=2.9;root.add(cs);
 const half=up=>{const a=W/2,b=H/2,r=3.4,i=r-1,A=[];const q=(cx,cy,R,f,t)=>{for(let n=0;n<=6;n++){const w=(f+(t-f)*n/6)*Math.PI/180;A.push([cx+R*Math.cos(w),cy+R*Math.sin(w)])}};A.push([a,.35]);q(a-r,b-r,r,0,90);q(-a+r,b-r,r,90,180);A.push([-a,.35],[-a+wall,.35]);q(-a+wall+i,b-wall-i,i,180,90);q(a-wall-i,b-wall-i,i,90,0);A.push([a-wall,.35]);return up?A:A.map(([x,y])=>[x,-y]).reverse()};
 for(const up of [1,0])o.add(pl(half(up),D,coat,.35));for(const e of [-1,1])put(cs,bx(1.2,1.4,D-1.2,groove),e*(W/2-1.4),0,0);
 const F=k.face(root,'left',0,0,u(D/2-1.2)),R=k.face(root,'right',0,0,u(-D/2+1.2)),U=k.face(cs,'top',0,u(H/2),0),B=G();B.rotation.x=Math.PI/2;B.position.y=u(-H/2);root.add(B);
 for(let i=0;i<25;i++){const x=(12-i)*4.75,g=(a,b)=>{put(U,rb(1.05,b-a,.05,.5,groove,0),x,-(a+b)/2,-.01);put(U,rb(.35,b-a-.5,.04,.17,P.paint('#56575a',.6),0),x+.62,-(a+b)/2,.02)};if(i>9&&i<15){g(-90,-50.1);g(49.6,90.5)}else g(-90,90.5)}
 const plate=(f,pts)=>{put(f,P.holed(P.rr(W-2*wall-.1,H-2*wall-.1,2.3),pts.map(([x,y,r=1.18])=>P.rr(2*r,2*r,r,x,y,3)),1.2,pan,.12),0,0,-1.2);put(f,bx(W-2*wall+.2,H-2*wall+.2,.2,HOLE),0,0,-1.7)};
 const scr=(f,x,y,ph)=>{const g=G();if(ph){g.add(cy(2.55,.9,P.dk('#26272a',.35),{top:2.1}));put(g,bx(1.9,.55,.05,HOLE),0,0,.9);put(g,bx(.55,1.9,.05,HOLE),0,0,.9);g.rotation.z=.25}else{g.add(rg(1.75,1.25,.15,P.dk('#2a2b2d',.5)));g.add(cy(1.3,.1,P.dk('#1b1c1e',.5)));put(g,pl(Array.from({length:6},(_,i)=>[.72*Math.cos(i*Math.PI/3),.72*Math.sin(i*Math.PI/3)]),.03,HOLE),0,0,.1)}return put(f,g,x,y,0)};
 const thread=(g,r,a,b,m)=>{for(let z=a;z<b-.3;z+=.7)put(g,rg(r,r-.6,.4,m),0,0,z);put(g,rg(r-.32,r-1.4,b-a,m),0,0,a)};
 // BNC: 15 mm beyond the case (205.5 - 190.5), so 16.2 from the plate
 const bnc=()=>{const g=G(),L=16.2;g.add(rg(6.95,5,.7,NI2));g.add(cy(6.9,.05,HOLE));put(g,P.holed(P.rr(12.4,12.4,3.4),[P.rr(9,9,4.5)],2,NI,.3),0,0,.7);thread(g,5.8,2.7,4.6,NI);put(g,rg(4.85,4.15,L-4.6,NI),0,0,4.6);put(g,rg(5,4.15,.6,NI),0,0,L-.6);put(g,cy(4.2,6,P.dk('#4d473b',.5)),0,0,3);put(g,rg(4.15,3.6,8,NI2),0,0,6);put(g,cy(1.6,2,P.dk('#5a5242',.5)),0,0,8.8);put(g,cy(.8,3.6,GOLD),0,0,9);put(g,cy(.36,.05,HOLE),0,0,12.6);for(const q of [1,-1]){const h=G();h.add(cy(.95,1.1,NI,{seg:16}));h.rotation.x=-q*Math.PI/2;put(g,h,0,q*4.7,L-4)}return g};
 // male 4-pin mini XLR in a hex nut; a = turn of the nut
 const power=(a=0)=>{const g=G();g.add(P.holed(Array.from({length:6},(_,i)=>[8*Math.cos(i*Math.PI/3+a),8*Math.sin(i*Math.PI/3+a)]),[P.rr(9.8,9.8,4.9)],2.6,NI,.4));put(g,rg(5.2,4.5,4.6,NI),0,0,1.4);g.add(cy(4.75,1.2,P.dk('#17181a',.6)));for(const [x,y] of [[-2.25,.8],[2.25,.8],[0,.2],[0,-2.3]])put(g,cy(.6,3.6,GOLD,{top:.42}),x,y,1);put(g,bx(1.6,.8,4,NI2),0,4.3,1.2);return g};
 const usbc=()=>{const g=G();g.add(rb(9.2,3.5,.12,1.7,HOLE,0));g.add(P.holed(P.rr(8.9,3.2,1.6),[P.rr(8.2,2.5,1.25)],.7,NI,.08));put(g,rb(6.4,.75,.6,.3,P.dk('#3a3b3d',.5),.05),0,0,.05);return g};
 // underside: four 4-40 holes, four round openings and the label field (drawing in the manuals)
 const underside=id=>{for(const e of [-1,1]){for(const z of [69.85,120.65]){const g=G();g.add(rg(2.1,1.35,.12,NI2));g.add(cy(1.35,.06,HOLE));part(id,put(B,g,e*54.61,D/2-z,.01),{zoom:4})}for(const z of [49.5,141])put(B,(()=>{const g=G();g.add(rg(2.75,1.5,.1,groove));g.add(cy(1.5,.05,HOLE));return g})(),e*54.61,D/2-z,.01)}put(B,rb(71.6,46.3,.12,.6,P.dk('#3a3936',.8),0),0,0,.01)};
 const lights=L=>root.add(k.screen(.001,.001,5,(g,w,h,st)=>{for(const [m,q,off] of L){const c=st.L?.[q];m.color.set(c||off||'#0b0c0d').convertSRGBToLinear()}}));
 const done=id=>{part(id,cs,{zoom:9,at:[0,u(H/2),0]});P.backlight(root);const l=new T.PointLight('#ffffff',.5,0,0);l.position.set(3,-16,2);root.add(l)};
 return {...P,P,T,W,D,H,root,G,cs,F,R,B,U,tx,plate,scr,bnc,power,usbc,underside,part,lights,done,wid,line:(x0,x1,n,y)=>Array.from({length:n},(_,i)=>[x0+(x1-x0)*i/(n-1),y])};
};
