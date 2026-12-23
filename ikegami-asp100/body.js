/* Ikegami ASP-100 probe, from the front view on PDF page 6 and the side view and plug on PDF page 5. The manual gives no sizes, so only the proportions are right.
   s runs along the probe: 0 is the round end, 1 the cable end. Widths and heights are parts of its length; the round end follows an arc. */
window.ASP_BODY=k=>{
 const T=k.T,L=3.6,W=[[.157,.28],[.3,.319],[.435,.296],[.583,.231],[.76,.139],[.9,.06],[.96,.045],[1,.045]],H=[[.196,.317],[.293,.33],[.413,.311],[.55,.235],[.63,.154],[.696,.093],[.78,.065],[1,.063]];
 const curve=a=>s=>{let i=0;while(i<a.length-2&&s>a[i+1][0])i++;const p=j=>a[Math.max(0,Math.min(a.length-1,j))],[x0,y0]=p(i),[x1,y1]=p(i+1),t=(s-x0)/(x1-x0),d=j=>{const l=p(j-1),r=p(j+1);return (r[1]-l[1])/((r[0]-l[0])||1)*(x1-x0)},m0=i?d(i):(y1-y0)*1.4,m1=d(i+1),t2=t*t,t3=t2*t;return Math.max(0,(2*t3-3*t2+1)*y0+(t3-2*t2+t)*m0+(3*t2-2*t3)*y1+(t3-t2)*m1)};
 const w0=curve(W),h0=curve(H),w=s=>s<.3?.319*Math.sqrt(Math.max(0,1-((.3-s)/.3)**2)):w0(s),h=s=>s<.293?.33*Math.sqrt(Math.max(0,1-((.293-s)/.293)**2.6)):h0(s),white=k.mat('#e9eae7',{roughness:.45}),blk=k.mat('#141618',{roughness:.6}),red='#d5262c';
 /* point on the skin: a from 0 (one edge of the flat side) over the top to 1 */
 const P=(s,a,g=0)=>{const t=Math.PI*a,c=Math.cos(t),n=Math.sin(t);return new T.Vector3((w(s)*L+g)*c,(s-.5)*L,(h(s)*L+g)*Math.pow(n,.8))};
 const skin=(ss,as,g,m,p,pt=P)=>{const v=[],ix=[],n=as.length;ss.forEach(s=>as.forEach(a=>{const q=pt(s,a,g);v.push(q.x,q.y,q.z)}));for(let i=0;i<ss.length-1;i++)for(let j=0;j<n-1;j++){const a=i*n+j,b=a+n;ix.push(a,a+1,b,a+1,b+1,b)}const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.setIndex(ix);G.computeVertexNormals();const o=k.mesh(G,m.clone());o.material.side=T.DoubleSide;p.add(o);return o};
 const lin=(a,b,n)=>[...Array(n+1)].map((_,i)=>a+(b-a)*i/n),R=k.group(k.scene,0,.55,0),body=k.group(R,0,0,0);
 const ss=[...lin(0,.03,14).map(x=>x*x/.03),...lin(.03,1,70).slice(1)];skin(ss,lin(0,1,48),0,white,body);
 k.part('probe',body,{n:[0,0,1],zoom:8});
 // red line: across the width at .583 on the flat side, leaning back to .55 over the top, as in the side view
 {const g=k.group(R,0,0,0),pt=(a,d)=>{const f=Math.sin(Math.PI*a),s=.55+(1-f)*.033+d;return P(s,a,.012)},c=new T.CatmullRomCurve3(lin(0,1,40).map(a=>pt(a,0)));g.add(k.mesh(new T.TubeGeometry(c,80,.026,8),k.mat(red,{roughness:.5})));k.part('line',g,{n:[0,0,1],zoom:5})}
 k.put(R,k.text('Ikegami',{h:.24,color:'#26292b'}),0,(.32-.5)*L,h(.32)*L+.012);
 // flat side: outline closed, no opening drawn because the manual does not show it
 {const g=k.group(R,0,0,0),s=new T.Shape;ss.forEach((x,i)=>i?s.lineTo(-w(x)*L,(x-.5)*L):s.moveTo(0,-.5*L));[...ss].reverse().forEach(x=>s.lineTo(w(x)*L,(x-.5)*L));const o=k.mesh(new T.ShapeGeometry(s),white.clone());o.material.side=T.DoubleSide;g.add(o);k.part('face',g,{n:[0,0,-1],zoom:8,az:Math.PI})}
 // cable and USB plug
 {const y=.55+.5*L,g=new T.Group,z=.063*L/2;g.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[0,y-.05,z],[0,y+.35,z],[.25,y+.95,.05],[1.1,y+1.05,-.1],[2,y+.1,0],[2.5,y-1.6,.25],[2.55,y-2.4,.3]].map(p=>new T.Vector3(...p))),120,.055,12),blk));k.scene.add(g);k.part('cable',g,{n:[.4,.3,1],zoom:10});
  const u=new T.Group;u.add(k.rbox(.42,.72,.2,.04,white));const m=k.rbox(.3,.4,.12,.015,k.mat('#b9bfc0',{metalness:.8,roughness:.35}));k.put(u,m,0,-.54,0);for(const x of [-.07,.07])k.put(u,k.box(.06,.07,.01,'#1a1c1d'),x,-.6,.062);k.put(u,k.box(.24,.02,.05,'#1a1c1d'),0,-.74,-.02);u.position.set(2.55,y-2.7,.3);k.scene.add(u);k.part('usb',u,{n:[0,0,1],zoom:5})}
};
