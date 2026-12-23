/* Shared 3D building blocks for the Panasonic guides. Sizes are in millimetres; put parts in a group scaled by 1/30.
   PAN_TOOLS(k, white) returns the finishes and shape tools. */
window.PAN_TOOLS=(k,white)=>{
 const T=k.T;
 /* ---- finishes ---- */
 const grain=(()=>{const c=document.createElement('canvas'),n=c.width=c.height=256,g=c.getContext('2d');let s=11;const rnd=()=>(s=s*16807%2147483647)/2147483647;g.fillStyle='#808080';g.fillRect(0,0,n,n);
  for(let i=0;i<6000;i++){const v=95+rnd()*100|0,x=rnd()*n,y=rnd()*n,r=.6+rnd()*1.4;g.fillStyle=`rgb(${v},${v},${v})`;for(const a of [-n,0,n])for(const b of [-n,0,n]){if(x+a<-3||x+a>n+3||y+b<-3||y+b>n+3)continue;g.beginPath();g.arc(x+a,y+b,r,0,7);g.fill()}}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(.045,.045);t.anisotropy=8;return t})();
 const mt=(c,o)=>k.mat(c,o),rough=(c,n,o)=>{const m=mt(c,{roughness:.6,metalness:.1,name:n,...o});m.bumpMap=grain;m.bumpScale=.004;return m};
 const BODY=white?rough('#e4e7e7','body'):rough('#1d1f23','body',{roughness:.5,metalness:.25}),PANEL=mt('#17181b',{roughness:.6}),BLK=mt('#0f1012',{roughness:.45}),GLOSS=mt('#08090b',{roughness:.12,metalness:.2}),DEEP=mt('#040405'),SEAM=white?'#8b9292':'#060607',
  SIL=mt('#c4c8c9',{metalness:.85,roughness:.32}),NI=mt('#d8d3c4',{metalness:.7,roughness:.35}),STEEL=mt('#a9aeb0',{metalness:.8,roughness:.4}),GOLD=mt('#d9b45a',{metalness:.85,roughness:.3}),WH=mt('#f2f4f4',{roughness:.4}),MILK=mt('#f4f8f8',{roughness:.25,emissive:'#000000'}),RUB=mt('#26282a',{roughness:.95}),INK=white?'#2a2d2f':'#e9eceb';

 /* ---- shape tools ---- */
 /* average the normals where the surface runs on, keep the folds sharp */
 const soften=(g,lim=.9)=>{g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,h={},s=n.array.slice();for(let i=0;i<p.count;i++)(h[[p.getX(i),p.getY(i),p.getZ(i)].map(x=>Math.round(x*100)+0)]??=[]).push(i);
  for(const l of Object.values(h))for(const i of l){let x=0,y=0,z=0;for(const j of l){const d=s[3*i]*s[3*j]+s[3*i+1]*s[3*j+1]+s[3*i+2]*s[3*j+2];if(d>lim){x+=s[3*j];y+=s[3*j+1];z+=s[3*j+2]}}const w=Math.hypot(x,y,z)||1;n.setXYZ(i,x/w,y/w,z/w)}return g};
 const lay=g=>{const {position:p,normal:n}=g.attributes,u=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const a=Math.abs(n.getX(i)),c=Math.abs(n.getY(i)),e=Math.abs(n.getZ(i));u[2*i]=a>c&&a>e?p.getZ(i):p.getX(i);u[2*i+1]=c>=a&&c>e?p.getZ(i):p.getY(i)}g.setAttribute('uv',new T.Float32BufferAttribute(u,2));return g};
 const solid=(v,m,lim)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));soften(g,lim);lay(g);const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
 /* a surface through rows of points; every row has the same number of points */
 const skin=(rows,m,{ring=false,lim,flip=false}={})=>{const v=[],n=rows[0].length;for(let r=0;r<rows.length-1;r++)for(let i=0;i<(ring?n:n-1);i++){const j=(i+1)%n,a=rows[r][i],b=rows[r][j],c=rows[r+1][i],d=rows[r+1][j];flip?v.push(...a,...c,...b,...b,...c,...d):v.push(...a,...b,...c,...b,...d,...c)}return solid(v,m,lim)};
 const fan=(pts,c,m,flip)=>{const v=[];for(let i=0;i<pts.length-1;i++)flip?v.push(...c,...pts[i+1],...pts[i]):v.push(...c,...pts[i],...pts[i+1]);return solid(v,m)};
 const lathe=(p,m,a0=0,a1=Math.PI*2,n=96)=>{const rows=p.map(([r,y])=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return [Math.sin(a)*r,y,Math.cos(a)*r]}));return skin(rows,m,{lim:.93})};
 const rc=(pts,n=6)=>pts.flatMap((p,i)=>{const a=pts[(i+pts.length-1)%pts.length],b=pts[(i+1)%pts.length],r=p[2]||0;if(!r)return [[p[0],p[1]]];const to=t=>{const l=Math.hypot(t[0]-p[0],t[1]-p[1]),d=Math.min(r,l*.49)/l;return [p[0]+(t[0]-p[0])*d,p[1]+(t[1]-p[1])*d]},u=to(a),w=to(b);return Array.from({length:n+1},(_,j)=>{const t=j/n,s=1-t;return [0,1].map(c=>s*s*u[c]+2*s*t*p[c]+t*t*w[c])})});
 const plate=(pts,d,m,b=.3)=>k.ext(k.shape(rc(pts)),d,m,b),rb=(w,h,d,r,m,b=.2)=>k.rbox(w,h,d,r,m,b),rect=(w,h,d,m)=>k.put(new T.Group,k.box(w,h,d,m),0,0,d/2);
 const holed=(pts,holes,d,m)=>{const s=k.shape(rc(pts));for(const h of holes)s.holes.push(new T.Path(rc(h).map(p=>new T.Vector2(...p))));return k.mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:24}),m)};
 const tube=(pts,r,m,s=.1,n=80)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),false,'catmullrom',s),n,r,8),m);
 const G=(...o)=>{const g=new T.Group;for(const [x,a=0,b=0,c=0] of o)k.put(g,x,a,b,c);return g};
 const tx=(s,h,o={})=>k.text(s,{h,color:'#e9eceb',...o}),mix=(a,b,t)=>a+(b-a)*t,lerp=(t,a)=>{let i=1;while(i<a.length-1&&t>a[i][0])i++;const [p,u]=a[i-1],[r,w]=a[i];return mix(u,w,Math.max(0,Math.min(1,(t-p)/(r-p))))};
 const screw=(r,m=SIL,h=1.6)=>{const g=G([k.cyl(r,h,m,{top:r*.78})]);for(const a of [0,1]){const b=k.box(r*.95,r*.24,.12,'#26282a');b.rotation.z=a*Math.PI/2;k.put(g,b,0,0,h)}return g};

 /* connectors, modelled at their real size */
 const at0=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 const bnc=(dark,h=13)=>{const t=h-13,g=G([k.cyl(6.3,1,NI)],[k.cyl(6.3,1.4,NI,{seg:6}),0,0,.4],[k.cyl(5.1,3.4,NI),0,0,1.4],[k.ring(4.8,3.95,8.4+t,NI),0,0,4.8],[k.cyl(3.95,.4,'#efe9da'),0,0,4.9],[k.ring(3.3,2.5,6.6+t,NI),0,0,4.8],[k.cyl(2.5,5.6+t,dark?'#1a1b1d':WH),0,0,4.8],[k.cyl(.7,.9,GOLD),0,0,10.3+t]);for(const s of [-1,1]){const c=k.cyl(1,1.4,NI,{seg:16});c.rotation.y=s*Math.PI/2;at0(g,c,s*4.6,0,10.6+t)}return g};
 const hdmi=(w=16,h=6.6)=>{const a=w/2,b=h/2,o=[[-a,b,.6],[a,b,.6],[a,-b*.36,.6],[a*.74,-b,.8],[-a*.74,-b,.8],[-a,-b*.36,.6]],i=o.map(([x,y,r])=>[x*.9,y*.8,r]);return G([holed(o,[i],1.2,SIL)],[k.ext(k.shape(rc(i)),.1,DEEP,0)],[rect(w*.67,1.4,.9,'#26282a'),0,.4],[rect(w*.62,.25,1,GOLD),0,-.4])};
 const rj=(w,h,led)=>{const g=G([k.frame(w,h,1.2,.5,.4,SIL)],[rb(w-1,h-1,.2,.2,'#0b0c0d',0)],[rect(11.6,6,.35,DEEP),0,-1.2],[rect(5.6,3.2,.35,DEEP),0,3]);for(let i=0;i<8;i++)at0(g,rect(.55,4,.7,GOLD),(i-3.5)*1.15,-2.6,.1);if(led)for(const [x,c] of [[-6.4,'#d8a424'],[6.4,'#35c25a']])at0(g,rect(3.4,1.9,.9,c),x,h/2-2.4,.2);return g};
 const jack=(r=3.3)=>G([k.ring(r,r*.53,1.6,BLK)],[k.cyl(r*.53,.1,DEEP)]);
 const big=()=>G([k.ring(3.9,3.5,.15,'#3a3d40')],[screw(3.4)]);
 /* letters along a circle, reading clockwise, tops outward */
 const arcTx=(g,s,r,mid,h,z,o)=>{const w=[...s].map(c=>({c,w:({' ':.5,'/':.42,'-':.42,'.':.27,':':.27,'1':.42,'f':.38,'=':.6,'m':.9,'M':.82,'×':.6,'I':.3,'4':.62,'2':.62,'9':.62,'8':.62,'O':.82,'C':.74,'U':.76,'H':.76,'D':.76,'F':.66,'P':.7,'T':.66,'A':.72,'L':.62,'Z':.66}[c]||.6)*h*1.18})),tot=w.reduce((a,x)=>a+x.w,0);let p=-tot/2;for(const x of w){const a=mid*Math.PI/180-(p+x.w/2)/r;p+=x.w;if(x.c==' ')continue;const q=tx(x.c,h,o);at0(g,q,Math.cos(a)*r,Math.sin(a)*r,z);q.rotation.z=a-Math.PI/2}};
 /* turned part from [radius, z] pairs, along z */
 const lz=(p,m,lim=.9)=>{let g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(r,z)),96);g.rotateX(Math.PI/2);g=soften(g.toNonIndexed(),lim);const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
 return {T,rough,mt,BODY,PANEL,BLK,GLOSS,DEEP,SEAM,SIL,NI,STEEL,GOLD,WH,MILK,RUB,INK,soften,lay,solid,skin,fan,lathe,rc,plate,rb,rect,holed,tube,G,tx,mix,lerp,screw,bnc,hdmi,rj,jack,big,arcTx,lz};
};
