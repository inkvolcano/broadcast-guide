/* Shared parts of the manual Fujinon cine zooms (Premista, Premier HK, ZK12x25): PL mount, front glass, rings with figures, sockets. Sizes in mm, building blocks: lens3d.js.
   Angle 0 = the side with the scales, 90 = top. L = distance from the mount face to the front. */
window.FUJICINE=(k,L)=>{
const H=FUJI3D(k,.05),{T,S,PI,deg,ink,nik,dk,G,put,box,rb,cyl,ring,txt,line,dot,F,tube,scr,C,turn,gear,smooth,relief}=H;
const M={blk:k.mat('#18191b',{roughness:.5,metalness:.3}),blk2:k.mat('#101113',{roughness:.6,metalness:.2}),sil:k.mat('#c3c8ca',{metalness:.85,roughness:.28}),hole:k.mat('#030303',{roughness:1}),gld:k.mat('#c9a44c',{metalness:.85,roughness:.3}),bz:k.mat('#8f9598',{metalness:.8,roughness:.32})},{blk,blk2,sil,hole,gld}=M;
const cam=G(k.scene,0,-1,-(L/2-4)),bar=G(cam),pt=(i,o,x)=>k.part(i,o,x);
/* PL mount: rear tube, flange with four slots and eight screws. t = [end of the wide tube, start of the black end piece, very end, radius there, glass radius] */
const mount=(t,{top=true,side=false,rf=30.4,slot=45,scr8=true,thin,lobe=1.2,np=1.6}={})=>{turn(bar,[[t[0],22],[t[0],26.7],[t[0]+.4,27],[0,27]],sil);turn(bar,[[t[2],t[3]-2],[t[2],t[3]],[t[1],26.2],[t[1]+.6,26.6],[t[0],26.6]],blk2);turn(bar,[[t[2]+4,0],[t[2]+4,t[4]],[t[2]+2,t[3]-2],[t[2],t[3]-2]],dk);
 {const g=new T.SphereGeometry(2.4*t[4]*S,40,16,0,2*PI,0,Math.asin(1/2.4));g.rotateX(-PI/2);put(bar,k.mesh(g,k.mat('#1a2228',{roughness:.07,metalness:.5})),0,0,t[2]+3.4+2.35*t[4])}
 const fl=G(bar);turn(fl,[[0,26.9],[0,rf],[.4,rf+.4],[2,rf+.4],...(thin?[[2,27]]:[[2,rf+1],[4.4,rf+1]])],sil);
 for(let q=0;q<4;q++){const a=slot+90*q;turn(fl,[[-.06,27],[-.06,rf+lobe-.6],[.2,rf+lobe],[2,rf+lobe],[2.05,rf-.4]],sil,24,(a-27)*deg,(a+27)*deg);const n=F(fl,(rf+np)*Math.cos(a*deg),(rf+np)*Math.sin(a*deg),-.12,[-1,0,0],[0,1,0]);put(n,cyl(2,.12,hole),0,0,-.02);
  if(scr8)for(const e of [-14.6,14.6]){const h=(a+e)*deg,f=F(fl,28.8*Math.cos(h),28.8*Math.sin(h),-.1,[-1,0,0],[0,1,0]);f.add(cyl(2.1,.25,nik));put(f,cyl(1.15,.05,hole,{seg:6}),0,0,.25)}}
 pt('mount',fl,{zoom:6,n:[.35,.1,-1],at:[1.3,1,0]});
 if(top||side){const c=G(fl);for(const [a,flip] of [...(top?[[90,0]]:[]),...(side?[[0,1]]:[])]){turn(c,[[-.35,27.4],[-.35,31.4],[0,31.4]],k.mat('#1d2022',{roughness:.7}),30,(a-22)*deg,(a+22)*deg);const p=u=>flip?[Math.sqrt(900-u*u),u]:[-u,Math.sqrt(900-u*u)];
  for(const u of [-4.2,-1.5,1.5,4.2]){const f=F(c,...p(u),-.4,[-1,0,0],[0,1,0]);f.add(cyl(1.05,.35,gld))}for(const u of [-8.6,8.6]){const [x,y]=p(u);scr(F(c,x*.97,y*.97,-.4,[-1,0,0],[0,1,0]),0,0,0,1.6)}}
  pt('contacts',c,{zoom:5,n:[-.1,.3,-1],at:top?[0,30*S,0]:[30*S,0,0]})}return fl};
/* front glass: g = radius, s0 = where its rim lies, r1 = inner radius of the thread; e = front end */
const glass=(g,s0,r1,e=L)=>{const q=[[e,r1]];for(let i=0;i<=9;i++)q.push([e-.6-i*.75,i%2?r1-.5:r1]);q.push([e-7.6,r1-1]);const n=9;for(let i=0;i<=n;i++){const t=i/n,r=r1-1-(r1-1-g-.6)*t,s=e-7.8-(e-7.8-s0-.4)*t;q.push([s,r+.5],[s-.2,r-.3])}q.push([s0-3,g]);turn(bar,q,blk2,140);
 const Rg=g*1.7,Hh=Rg-Math.sqrt(Rg*Rg-g*g),gg=new T.SphereGeometry(Rg*S,64,24,0,2*PI,0,Math.asin(g/Rg));gg.rotateX(PI/2);const gm=k.mesh(gg,new T.MeshPhysicalMaterial({color:'#030208',roughness:.05,metalness:.1,clearcoat:.7,clearcoatRoughness:.03,transparent:true,opacity:.62}));put(bar,gm,0,0,s0-Rg+Hh*.9);
 const inn=G(bar),z=s0-3;for(let i=0;i<8;i++){const r=g*(1-.08*i),y=z-i*6;turn(inn,[[y,r],[y-6,r-.4],[y-6,g*(1-.08*(i+1))-.3]],k.mat('#050507',{roughness:.95}),72)}
 const g2=new T.SphereGeometry(g*S,48,20,0,2*PI,0,.42);g2.rotateX(PI/2);put(inn,k.mesh(g2,k.mat('#1b2a3a',{roughness:.12,metalness:.35})),0,0,z-52-g*.9);turn(inn,[[z-48,g*.42],[z-52,g*.42]],dk,48);turn(inn,[[z-52,.1],[z-52,g*.6]],dk,48);
 pt('front',gm,{zoom:10,n:[.35,.12,1]})};
/* figures along the lens: q=-1 reads from the scale side, q=1 stands the other way round. add = turn of the whole list */
const figs=(p,l,s,r,h,{q=-1,add=0,end,tilt=0}={})=>{for(const [t,a] of l){if(!t||t[0]=='.')continue;const c0=C(p,s,a+add,r),c=G(c0),o=txt(t.replace('_',''),h);c.rotation.x=tilt;o.rotation.z=q*PI/2;if(end!=null){const w=o.geometry.parameters.width*o.scale.x/S/2;put(c,o,0,end*(w-0),.14)}else put(c,o,0,0,.14);if(t[0]=='_'){const w=o.geometry.parameters.width*o.scale.x/S*.42,y=end!=null?end*(o.geometry.parameters.width*o.scale.x/S/2):0;line(c,[[h*.72*-q*-1,y-w],[h*.72*-q*-1,y+w]],.25,.14)}}};
const ticks=(p,l,s,r,w,{add=0,th=.35,tilt=0}={})=>{for(const [t,a] of l)if(!/^(ft|m|T)$/.test(t)){const c=G(C(p,s,a+add,r));c.rotation.x=tilt;put(c,box(th,t?w:w*.55,.05,ink),0,0,.05)}};
/* ring gear with bevelled ends: module 0.8, so the pitch diameter / 0.8 = number of teeth */
const teeth=(p,s0,s1,pd,m=blk2,h=.9)=>{const n=Math.round(pd/.8),R=pd/2+.8;turn(p,[[s0,R-3],[s0,R-1.9],[s1,R-1.9],[s1,R-3]],m);const g=gear(p,s0+.02,s1-.02,R-1.8,R,n,m,h);return g};
/* threaded socket with a silver rim */
const socket=(p,s,a,r,R=3,o={})=>{const c=C(p,s,a,r);c.add(ring(R,R-.35,.25,o.m||M.bz));put(c,cyl(R-.35,.12,M.bz),0,0,.02);put(c,cyl(R*.52,.16,hole),0,0,.02);put(c,ring(R*.62,R*.5,.24,nik),0,0,.03);return c};
const outline=(p,s0,s1,a0,a1,r,w=.2,rc=3)=>{const o=[],rd=rc/r/deg,add=(s,a,b)=>{for(let i=0;i<=5;i++){const t=b+i*18;o.push([s+rc*Math.cos(t*deg),a+rd*Math.sin(t*deg)])}};add(s1-rc,a1-rd,0);add(s0+rc,a1-rd,90);add(s0+rc,a0+rd,180);add(s1-rc,a0+rd,270);const q=[];o.forEach(([s,a],i)=>{const [s2,b]=o[(i+1)%o.length],n=Math.max(1,Math.round(Math.abs(b-a)/5));for(let j=0;j<n;j++){const A=(a+(b-a)*j/n)*deg;q.push([(r+.02)*Math.cos(A),(r+.02)*Math.sin(A),s+(s2-s)*j/n])}});return tube(p,q,w,hole,true)};
const index=(p,l,a=0,w=.75)=>{for(const [s0,s1,r] of l)line(C(p,(s0+s1)/2,a,r),[[0,-(s1-s0)/2+w/2],[0,(s1-s0)/2-w/2]],w,.1)};
/* cylinder of radius r between s0 and s1 with openings: win(a) gives [[from, to], ...] in s for the angle a, sorted. d = depth of the opening */
const cut=(p,s0,s1,r,win,m,d=2.5,step=.75)=>{const v=[],n=Math.round(360/step),P=(a,s,R)=>[R*Math.cos(a*deg)*S,R*Math.sin(a*deg)*S,s*S],quad=(a,b,c,e)=>v.push(...a,...b,...c,...a,...c,...e);
 for(let i=0;i<n;i++){const a=i*step,b=a+step,A=win(a),B=win(b),k0=Math.max(A.length,B.length),f=(W,O,j)=>W[j]||(O[j]?[(O[j][0]+O[j][1])/2,(O[j][0]+O[j][1])/2]:0);let x=s0,y=s0;for(let j=0;j<=k0;j++){const wa=j<k0?f(A,B,j):[s1,s1],wb=j<k0?f(B,A,j):[s1,s1];quad(P(a,x,r),P(b,y,r),P(b,wb[0],r),P(a,wa[0],r));if(j<k0)for(const e of [0,1])quad(P(a,wa[e],r),P(b,wb[e],r),P(b,wb[e],r-d),P(a,wa[e],r-d));x=wa[1];y=wb[1]}}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));const pos=g.attributes.position,nr=[];g.computeVertexNormals();const N0=g.attributes.normal;for(let i=0;i<pos.count;i++){const X=pos.getX(i),Y=pos.getY(i),R=Math.hypot(X,Y);const tri=Math.floor(i/3)*3,on=[0,1,2].every(q=>Math.abs(Math.hypot(pos.getX(tri+q),pos.getY(tri+q))-r*S)<1e-4);on?nr.push(X/R,Y/R,0):nr.push(N0.getX(i),N0.getY(i),N0.getZ(i))}g.setAttribute('normal',new T.Float32BufferAttribute(nr,3));
 const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;p.add(o);return o};
/* the rings follow the practice panel: foc 1 = infinity, iris 1 = open, zoom 0 = wide */
const move=(r,e)=>{k.screens.push(s=>{const x=(s&&s.x)||{};r.zoom.rotation.z=-(x.zoom??0)*e.zoom*deg;r.foc.rotation.z=-(1-(x.foc??1))*e.foc*deg;r.iris.rotation.z=-(1-(x.iris??1))*e.iris*deg});k.screens.at(-1)({})};
return {H,M,cam,bar,pt,mount,glass,figs,ticks,teeth,socket,outline,index,move,cut}};
