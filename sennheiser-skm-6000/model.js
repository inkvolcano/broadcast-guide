/* SKM 6000. Sizes in mm from the dimension drawing in Sennheiser's product specification SP 1194 v11.0, with the ME 9002 head of that drawing.
   y = 0 is the end of the battery pack, microphone head on top, display to the front (+z). */
/* o: draw = other display, name = other name on the ring, com = with the COMMAND button (both for the SKM 9000) */
function buildSKM6(k,o={}){
 const U=.04,N=SN(k,U),T=k.T,r=k.group(null,0,-134.6*U,0);r.scale.setScalar(U);
 const body=k.mat('#1a1d20',{roughness:.62,metalness:.2,envMapIntensity:.4}),blk=k.mat('#0d0e0f',{roughness:.6,metalness:.05,envMapIntensity:.32}),pl=k.mat('#121314',{roughness:.8,metalness:0,envMapIntensity:.28}),dk=k.mat('#070808',{roughness:.85,metalness:0,envMapIntensity:.2}),grille=k.mat('#131415',{roughness:.9,metalness:.25});
 const F=N_face(k,0),B=N_face(k,Math.PI);r.add(F,B);
 /* tube, with the flat for the display and the slope for the buttons */
 const SL=[[50,9.4],[54,10.6],[58,12.2],[62,13.1],[71.8,13.7]],zk=y=>{for(let i=1;i<SL.length;i++)if(y<=SL[i][0]){const [a,b]=[SL[i-1],SL[i]];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0])}return 13.7},tl=.0268,rb=y=>15.4+(y-66.3)*tl;
 const zd=y=>rb(y)-.9;
 r.add(txTurn(k,[[50.8,0],[50.8,11],[52.4,12.6],[55,13.7],[59,14.7],[62.8,15.2],[66.3,15.4],[190,rb(190)]],body,[{s:1,y0:50.9,y1:71.8,hw:9.7,z:zk},{s:1,y0:147.7,y1:185,hw:9.4,z:zd}]));
 /* neck with the curved lower edge */
 r.add(txTurn(k,[[189.4,rb(190)-.4],[189.5,rb(190)+.12],[194.6,18.9],[200,19.2],[203.5,19.6],[205.2,19.82],[205.2,17]],blk));r.add(txTurn(k,[[205,18],[205,19.3],[206.2,19.3],[206.2,18]],dk));
 /* side strips with the U shape */
 const strip=(w0,w1,y0,yt,yc,dz,wt,mat)=>{const v=[],ix=[],ys=[],m=22,W=y=>{if(y<yc)return Math.sqrt(Math.max(0,w0*w0-(yc-y)**2));const w=w0+(w1-w0)*(y-yc)/(yt-yc);if(y>yt-5){const t=(y-yt+5)/5;return w-(w1-wt)*(1-Math.cos(t*Math.PI/2))}return w};
  for(let q=0;q<=14;q++)ys.push(yc-w0*Math.cos(q/14*Math.PI/2));for(let q=1;q<=20;q++)ys.push(yc+(yt-5-yc)*q/20);for(let q=1;q<=8;q++)ys.push(yt-5+5*q/8);
  const P=(x,y,e)=>v.push(x,y,rb(y)+dz-(26-Math.sqrt(26*26-x*x))-e);
  for(const y of ys){const w=W(y);P(-w-.01,y,3);P(-w,y,.7);for(let a=0;a<=m;a++)P((w-.5)*(a/m*2-1)*(w>.6?1:0),y,0);P(w,y,.7);P(w+.01,y,3)}const n=m+5;for(let a=0;a<ys.length-1;a++)for(let b=0;b<n-1;b++){const p=a*n+b;ix.push(p,p+1,p+n+1,p,p+n+1,p+n)}
  const end=(a,y,d)=>{const p=v.length/3;for(let b=0;b<n;b++)v.push(v[(a*n+b)*3],y+d,v[(a*n+b)*3+2]-3);for(let b=0;b<n-1;b++)d>0?ix.push(a*n+b,a*n+b+1,p+b+1,a*n+b,p+b+1,p+b):ix.push(a*n+b,p+b+1,a*n+b+1,a*n+b,p+b,p+b+1)};end(ys.length-1,yt,.01);
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,mat)};
 const b2=blk.clone(),p2=pl.clone();b2.side=p2.side=2;
 for(const e of [1,-1]){const G=new T.Group;G.rotation.y=e*Math.PI/2;G.add(strip(12.5,12.8,50.6,200.4,63.1,.05,8.8,b2),strip(8.4,10.3,53.6,196.4,62,.22,8.6,p2));
  const el=k.cyl(1,.5,dk);el.scale.set(5.3,4.1,1);k.put(G,el,0,61.6,rb(61.6)-.35);const e2=k.cyl(1,.5,pl);e2.scale.set(4.5,3.3,1);k.put(G,e2,0,61.6,rb(61.6)-.2);r.add(G)}
 /* display */
 {const g=new T.Group;g.add(k.rbox(18.6,37.1,.7,2.2,k.mat('#040505',{roughness:.25,envMapIntensity:.45}),.15));const s=k.screen(27.2,12.8,1100,o.draw||((c,w,h,st)=>t6Draw(c,w/T6W,st.v?st:{on:true,k:'home',v:{fr:637250,lock:true,display:'Frequency'}},h/T6H)));s.rotation.z=-Math.PI/2;k.put(g,s,0,2.4,.74);g.rotation.x=tl;k.put(F,g,0,166.35,zd(166.35)-.1);k.part('display',g,{zoom:4.4,n:[0,0,1],az:-.12});
  const w=new T.Group;w.add(k.rbox(10,4.4,.1,.6,'#0c0607',.02));k.put(g,w,0,-14.8,.68);k.part('ir',w,{zoom:4.4,n:[0,0,1]})}
 /* buttons */
 {const key=(id,x,y,s)=>{const g=new T.Group;g.add(k.rbox(8.5,4.5,.35,2.2,dk,.12));k.put(g,k.rbox(6.3,2.7,1.1,1.1,k.mat('#26282a',{roughness:.7,envMapIntensity:.3}),.3),0,0,.1);if(s=='o')k.put(g,k.cyl(.65,.15,'#8b8f91'),0,0,1.2);else{const t=txIcon4(k,'u',1.5,'#8b8f91');t.rotation.z=s*-Math.PI/2;k.put(g,t,0,0,1.24)}g.rotation.x=.06;k.put(F,g,x,y,zk(y)-.05);k.part(id,g,{zoom:3.4,n:[0,0,1],press:.3})};
  key('up',4.6,68.6,1);key('down',-4.4,68.6,-1);key('set',0,63,'o');
  const g=new T.Group;g.add(k.rbox(8.6,5.6,1,1.2,pl,.3));const m=k.rbox(6.4,4,.3,.6,'#1c2a3a',.05);m.material=new T.MeshBasicMaterial({color:'#4d9bff'});k.screens.push(s=>m.material.color.set(s.led&&!s.led.on?'#1b2430':'#4d9bff').convertSRGBToLinear());k.put(g,m,0,0,.95);g.rotation.x=.36;k.put(F,g,0,54.2,10.2);k.part('power',g,{zoom:3.4,n:[0,0,1],press:.3})}
 /* antenna of the transmitter */
 {const s=k.shape([[50.8,11],[12.5,9.7],[11.5,8.8],[11.5,4.6],[12.6,3.7],[50.8,3.7]]),m=k.ext(s,11.6,pl,1),g=new T.Group;g.add(m);m.applyMatrix4(new T.Matrix4().set(0,0,1,-5.8, 1,0,0,0, 0,1,0,0, 0,0,0,1));r.add(g);k.part('ant',g,{zoom:6,n:[0,0,1],az:.6})}
 /* battery pack: tail with the slanted end, and the bar that goes into the tube */
 const pack=()=>{const g=new T.Group,M=q=>{q.applyMatrix4(new T.Matrix4().set(0,0,1,0, 1,0,0,0, 0,1,0,0, 0,0,0,1));return q};const t=M(k.ext(k.shape([[0,-9.4],[0,-2.1],[11.4,9.55],[11.6,3.6],[50,3.6],[53,3.6],[53,-11.2],[50,-11.05]]),12.6,pl,1.1));t.position.x=-6.3;g.add(t);
  for(const e of [1,-1]){const s=M(k.ext(k.shape([[1.5,-3],[11.6,7.4],[12.2,9.5],[50,10.9],[50,3],[12,2.6]]),.5,pl,.1));s.position.x=e*6.05-.25;g.add(s)}
  const c=M(k.ext(k.shape([[50.6,-11.2],[53.5,-13],[57.5,-14.4],[61.6,-15.1],[61.6,-6],[50.6,-6]]),15,pl,.8));c.position.x=-7.5;g.add(c);return g};
 {const g=pack(),b=new T.Group;b.add(g);r.add(b);k.extra('open',b,true);
  const o=pack();o.position.y=-70;const bar=k.rbox(18.6,134,16,2,k.mat('#34373a',{roughness:.7,envMapIntensity:.3}),.8);k.put(o,bar,0,128,-10);k.put(o,k.rbox(9,108,.4,.8,'#25282a',.1),0,132,6);for(const e of [1,-1]){k.put(o,k.rbox(2.2,9,7,.8,'#a9aeb0',.4),e*7.6,54,-6);for(let i=0;i<5;i++)k.put(o,k.box(.7,11,5,'#25282a'),e*9.4,78+i*25,-2)}for(let i=0;i<4;i++)k.put(o,k.box(2.6,.4,5,'#d9b45a'),-5.4+i*3.6,195.1,1);r.add(o);k.extra('open',o);k.part('batt',o,{zoom:17,n:[0,0,1],y:65,az:.7})}
 {const t=k.text(o.name||'DIGITAL 6000',{h:2.4,w:600,color:'#b9bec0'});if(o.name)k.put(B,t,0,57,14.45);else{t.rotation.z=Math.PI/2;k.put(B,t,0,103,rb(103)+.12)}}
 if(o.com){const g=new T.Group,v=(w1,w0,h,z,mat)=>{const V=[],X=[],n=24,row=(y,w,e)=>{for(let i=0;i<=n;i++){const x=w*(i/n*2-1);V.push(x,y,Math.sqrt(19.6**2-x*x)-19.6+e)}};row(h,w1,-1.5);row(h-.35,w1-.35,z);row(-h+.35,w0-.35,z);row(-h,w0,-1.5);for(let r=0;r<3;r++)for(let i=0;i<n;i++){const a=r*(n+1)+i,b=a+n+1;X.push(a,b,b+1,a,b+1,a+1)}for(const e of [0,n]){const a=e,b=a+n+1,c=b+n+1,d=c+n+1;X.push(a,b,c,a,c,d)}const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(V,3));G.setIndex(X);G.computeVertexNormals();const m=mat.clone();m.side=2;return k.mesh(G,m)};
  g.add(v(10,8.6,4.6,.12,dk),v(9.4,8,4,.75,k.mat('#26282a',{roughness:.7,envMapIntensity:.3})));g.rotation.x=.05;k.put(F,g,0,195.5,19.15);k.part('com',g,{zoom:4.4,n:[0,0,1],press:.3})}
 /* microphone head */
 const hd=new T.Group;r.add(hd);const G=[[205.6,18],[206,20],[207.2,20.9],[209.7,21.3],[218.5,22.4],[227.4,22.85]],D=[[234,22.8],[243.3,22.5],[255,21.2],[262,20.2],[264.6,19.6],[266.6,18],[267.9,15.6],[268.8,10],[269.2,5],[269.3,0]];
 hd.add(txTurn(k,G,grille),txTurn(k,D,grille),txTurn(k,[[227,22],[227.2,23.3],[227.6,23.5],[230.1,23.5],[230.5,23.2],[230.8,23.2],[231.1,23.5],[234,23.5],[234.3,23.2],[234.4,22]],blk),txTurn(k,[[205.4,18],[205.4,20.8],[207.2,20.9],[207.3,20]],dk));
 {const v=[],ix=[],n=30;for(let i=0;i<=n;i++){const a=-1.1+2.2*i/n,e=Math.max(0,Math.min(1,(1.1-Math.abs(a))/.16)),y1=234+2.7*e;for(const [y,q] of [[233.6,23.5],[y1,23.35],[y1,22.4]])v.push(Math.sin(a)*q,y,Math.cos(a)*q)}for(let i=0;i<n;i++)for(let j=0;j<2;j++){const p=i*3+j;ix.push(p,p+3,p+4,p,p+4,p+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const m=k.mat('#0d0e0f',{roughness:.6,envMapIntensity:.32,side:2});hd.add(k.mesh(g,m))}
 const R=(P,y)=>{for(let i=1;i<P.length;i++)if(y<=P[i][0]){const [a,c]=[P[i-1],P[i]];return a[1]+(c[1]-a[1])*(y-a[0])/(c[0]-a[0])}return 0},wire=k.mat('#2b2d2e',{roughness:.75,metalness:.35});
 for(const [P,a,z] of [[G,208.4,226.8],[D,235.2,268]])for(let y=a;y<z;y+=1.7){const t=new T.Mesh(new T.TorusGeometry(R(P,y)+.03,.24,5,80),wire);t.rotation.x=Math.PI/2;t.position.y=y;hd.add(t)}
 for(const [P,a,z] of [[G,208,227],[D,234.6,267]])for(let i=0;i<64;i++){const v=[];for(let j=0;j<=10;j++){const y=a+(z-a)*j/10,q=R(P,y)+.05,t=i/64*2*Math.PI;v.push([q*Math.cos(t),y,q*Math.sin(t)])}hd.add(k.cable(v,.2,wire))}
 k.part('head',hd,{zoom:7,n:[0,0,1],y:236});return r}
