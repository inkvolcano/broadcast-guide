/* Building blocks for Panasonic's remote operation panels (AK-HRP1010, AK-HRP1015, AK-HRP250). Millimetres; x right, y up along the panel, z out of the front.
   ROP_TOOLS(k) returns finishes and parts. Shapes come from the maker's drawings, colours from its product photos. */
window.ROP_TOOLS=k=>{const t=PAN_TOOLS(k,false),{T,mt,rough,DEEP,NI,STEEL,GOLD,rc,plate,rb,rect,holed,G,screw,lz,tx:_}=t,PI=Math.PI;
 const dull=(c,o)=>mt(c,{roughness:.85,metalness:0,envMapIntensity:.25,...o});
 const m={BODY:rough('#15171b','ropbody',{roughness:.7,metalness:.2,envMapIntensity:.35}),DARK:dull('#111215',{roughness:.6,envMapIntensity:.3}),GREY:dull('#3d3c41',{roughness:.6,envMapIntensity:.35}),STRIP:dull('#7d7f85',{roughness:.5,envMapIntensity:.4}),KN:dull('#0b0c0e'),RIM:dull('#050506',{envMapIntensity:.15}),EDGE:dull('#1b1d20'),HOLE:mt('#000000',{roughness:1}),WHT:dull('#c9ccce'),MINT:dull('#6fb8a4'),GLASS:mt('#050607',{roughness:.18,metalness:.1,envMapIntensity:.5}),WIN:mt('#070606',{roughness:.3,metalness:0,envMapIntensity:.35}),BLKS:mt('#1a1b1d',{metalness:.5,roughness:.5,envMapIntensity:.4})};
 m.BODY.bumpScale=.002;
 const CAP={};for(const [i,c] of Object.entries({white:'#c3c7cf',green:'#1f9a58',amber:'#e08a06',red:'#c21f2b',off:'#c3c7cf'}))CAP[i]=mt(c,{roughness:.4,metalness:0,envMapIntensity:.35});
 const NK=mt('#8d9194',{metalness:.75,roughness:.35,envMapIntensity:.55});
 const put=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z),geo={},same=(q,f,mm)=>k.mesh((geo[q]??=f().geometry),mm);
 const ink={},tx=(s,h,o={})=>{const q=s+'|'+h+'|'+(o.color||'')+(o.w||'')+(o.align||'');const c=(ink[q]??=k.text(s,{h,color:'#dfe2e4',w:500,...o})).clone();c.userData={ink:1};return c};
 const sq=(w,h,r)=>k.shape(rc([[-w/2,-h/2,r],[w/2,-h/2,r],[w/2,h/2,r],[-w/2,h/2,r]],4));
 /* push button: black rim, lit cap; guard = the two ribs that stop you pressing it by accident */
 const btn=(c='white',{guard=false,w=7.6,h=4.1,r=1.2,rim=2,z=1.9,rz=1}={})=>{const g=new T.Group,q=w+'_'+h+'_'+rim;g.add(same('br'+q,()=>k.ext(sq(w+rim,h+rim,r+rim/2),rz,m.RIM,.25),m.RIM));put(g,same('bc'+q+z,()=>k.ext(sq(w,h,r),z-.2,CAP.white,.55),CAP[c]),0,0,.2);
  if(guard)for(const s of [-1,1]){put(g,rb(1.6,h+1.6,z+.4,.5,m.KN,.3),s*(w/2+1.75),0,0);put(g,rb(1.1,h+.8,z+.9,.4,m.KN,.3),s*(w/2+1.65),0,0)}return g};
 /* the up and down buttons: narrow end up, or down */
 const trap=(d=1,{a=2.3,b=3.8,h=7.2,z=1.9}={})=>{const s=e=>k.shape(rc([[-b-e,-d*(h/2+e),1.1],[-a-e,d*(h/2+e),1.1],[a+e,d*(h/2+e),1.1],[b+e,-d*(h/2+e),1.1]][d>0?'slice':'reverse']().map(p=>[...p]),4)),g=new T.Group;g.add(same('tr'+d+h,()=>k.ext(s(.8),1,m.RIM,.25),m.RIM));put(g,same('tc'+d+h,()=>k.ext(s(-.1),z-.2,CAP.white,.55),CAP.white),0,0,.2);return g};
 /* turned knob with fine ribs. r0 at the panel, r1 at the end */
 const dial=(r0,r1,h,{n=48,cap,mark}={})=>{const g=G([k.cyl(r0-.25,h-.4,m.KN,{top:r1-.25}),0,0,0],[lz([[r1-.15,h-.9],[r1-.35,h-.25],[r1-.9,h],[.001,h]],m.KN,.8)]);const I=new T.InstancedMesh(new T.BoxGeometry(.55,.32,h-1.2),m.KN,n),M=new T.Matrix4,Q=new T.Quaternion,E=new T.Euler,v=new T.Vector3;for(let i=0;i<n;i++){const a=i/n*2*PI,r=(r0+r1)/2-.18;E.set(0,0,a);Q.setFromEuler(E);const tilt=new T.Quaternion().setFromAxisAngle(new T.Vector3(-Math.sin(a),Math.cos(a),0),-Math.atan((r0-r1)/h));M.compose(v.set(Math.cos(a)*r,Math.sin(a)*r,(h-1.2)/2+.4),tilt.multiply(Q),new T.Vector3(1,1,1));I.setMatrixAt(i,M)}g.add(I);
  if(mark=='tri')put(g,k.ext(k.shape([[-1.9,-2.6],[1.9,-2.6],[0,3.2]]),.12,m.WHT,.02),0,0,h);if(mark=='line')put(g,rect(.45,r1*.75,.1,m.WHT),0,r1*.55,h);return g};
 /* round scale of a paint knob: coloured ring and three dots */
 const scale=(r,col)=>{const g=G([k.ring(r,r-1.9,.12,dull(col,{roughness:.6,envMapIntensity:.3}))]);for(const [x,y] of [[0,7.5],[-3.9,-6.8],[3.9,-6.8]])put(g,k.cyl(.38,.1,m.WHT,{seg:16}),x,y,0);return g};
 /* display window with figures of seven segments that are off, as in the photos */
 const SEG=[[0,1,.62,.12],[0,0,.62,.12],[0,-1,.62,.12],[-.41,.5,.12,.8],[.41,.5,.12,.8],[-.41,-.5,.12,.8],[.41,-.5,.12,.8]],LED=dull('#1b1413',{envMapIntensity:.1});
 const seven=(w,h,n,{s=4.1,p=7.2,dp=false,x0=0}={})=>{const g=G([k.ext(sq(w,h,.5),.25,m.WIN,.05)]),l=[];for(let i=0;i<n;i++){const cx=x0+(i-(n-1)/2)*p;for(const [a,b,c,d] of SEG)l.push([cx+a*s+b*s*.1,b*s,c*s,d*s]);if(dp)l.push([cx+s*.72,-s,.6,.6])}const I=new T.InstancedMesh(new T.PlaneGeometry(1,1),LED,l.length),M=new T.Matrix4;l.forEach(([x,y,a,b],i)=>{M.makeScale(a,b,1);M.setPosition(x,y,.27);I.setMatrixAt(i,M)});g.add(I);return g};
 const matrix=(w,h,n)=>{const g=G([k.ext(sq(w,h,.5),.25,m.WIN,.05)]),I=new T.InstancedMesh(new T.CircleGeometry(.95,18),LED,n*n),M=new T.Matrix4;for(let i=0;i<n*n;i++){M.makeTranslation((i%n-(n-1)/2)*2.45,((i/n|0)-(n-1)/2)*2.45,.27);I.setMatrixAt(i,M)}g.add(I);return g};
 /* small lamp with its name, white plate with dark letters */
 const lamp=(s,w,h=3)=>G([k.ext(sq(w,h,.6),.15,m.WHT,.03)],[tx(s,2.6,{color:'#15171a',w:600}),0,-.05,.17]);
 const line=(w,x0,y0,x1,y1)=>rect(Math.max(w,Math.abs(x1-x0)),Math.max(w,Math.abs(y1-y0)),.05,m.WHT);
 /* iris lever: back to front: shaft, skirt, cone with a dotted ring and the centre cap */
 const RINGM=dull('#4a4c50',{roughness:.5,envMapIntensity:.4});
 /* connectors */
 const ccu=()=>{const g=G([k.ring(7,5.6,2.2,NK)],[k.ring(5.4,4.7,5.8,NK)],[k.cyl(4.6,1.2,m.KN)]);[[-1,2.5],[1,2.5],[-2.6,1.1],[2.6,1.1],[-1,0],[1,0],[-2.6,-1.2],[2.6,-1.2],[-1,-2.6],[1,-2.6]].forEach(([x,y])=>put(g,k.cyl(.42,4.4,GOLD,{seg:16}),x,y,.8));return g};
 const dsub9=()=>{const q=(a,b,r)=>[[-a,b,r],[-a+1.2,-b,r],[a-1.2,-b,r],[a,b,r]],g=G([k.ext(k.shape(rc(q(8.9,4.7,1.8).reverse(),5)),1.2,NK,.2)],[k.ext(k.shape(rc(q(8,3.9,1.5).reverse(),5)),5.6,NK,.3)],[k.ext(k.shape(rc(q(7.4,3.4,1.3).reverse(),5)),.3,m.KN,.05),0,0,5.5]);for(let i=0;i<9;i++)put(g,k.cyl(.62,.05,m.HOLE,{seg:16}),i<5?(i-2)*2.76:(i-6.5)*2.76,i<5?1.4:-1.4,5.85);for(const s of [-1,1])put(g,G([k.cyl(2.8,4.6,NK,{seg:6})],[k.cyl(1.4,.05,m.HOLE),0,0,4.6]),s*12.5,0,0);return g};
 return {...t,NI:NK,m,CAP,put,same,tx,sq,btn,trap,dial,scale,seven,matrix,lamp,line,RINGM,ccu,dsub9,dull,PI}};
