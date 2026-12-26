/* SKM 825-XSW, 835-XSW and 865-XSW. Length 260 mm and 50 mm across from the manual 05/2026 p. 87; the other sizes measured in the drawing on p. 58 and Sennheiser's photos.
   Millimetres. y = 0 at the tip of the antenna, microphone head on top, display to the front (+z). */
function buildSKMX(k){const U=.04,N=SN(k,U),T=k.T,r=k.group(null,0,-130*U,0);r.scale.setScalar(U);const m=(c,o={})=>k.mat(c,{roughness:.65,metalness:.05,envMapIntensity:.32,...o}),gy=m('#353f46'),pl=m('#121415'),dk=m('#0a0b0c'),grille=k.mat('#151617',{roughness:.9,metalness:.2}),wire=k.mat('#2c2e2f',{roughness:.7,metalness:.35}),INK='#dfe4e5';
 const F=N_face(k,0);r.add(F);
 /* upper body with the window */
 const zw=15.6,prof=[[111.4,16],[111.4,17.8],[150,18.6],[170,19],[182,19.6],[191,20.6],[198,21.4],[198,19]];r.add(txTurn(k,prof,gy,[{s:1,y0:128.6,y1:172.4,hw:8.2,z:()=>zw}]));r.add(txTurn(k,[[110.7,16.4],[111.6,16.4]],dk));
 {const g=k.group(F,0,150.5,zw+.05);const p=k.mat('#060708',{roughness:.35,envMapIntensity:.45});g.add(k.rbox(16.4,43.6,.4,2.6,p,.05));for(const s of [1,-1]){/* window curves down to the round body */const q=k.box(.5,43,2.4,p);k.put(g,q,s*8.2,0,1)}
  const d=new T.Group;d.add(k.rbox(13.6,16.6,.12,1,'#1c2226',.02));k.put(d,k.screen(13,14.35,1000,(c,W)=>xsLcd(c,W/145)),0,0,.16);k.put(g,d,0,10.2,.42);k.part('display',d,{zoom:3.6,n:[0,0,1]});
  const s=new T.Group;s.add(k.rbox(6.6,13.4,.15,1.2,'#1b1e20',.02));const gr=k.rbox(5.6,5.6,.12,.5,'#0f8a5e',.02);k.put(s,gr,0,-3.4,.12);const i=xsMic(k,.95);k.put(s,i,0,-3.8,.3);const n=k.group(s,0,2.7,.2);n.add(k.box(5.8,7,1.4,'#1b1d1e'));for(let j=-3;j<4;j++)k.put(n,k.box(5.7,.45,.5,'#3a3e40'),0,j*.95,.8);k.put(g,s,0,-9.2,.42);k.part('mute',s,{zoom:3.6,n:[0,0,1]})}
 /* tube under the sleeve */
 const tube=new T.Group;r.add(tube);{const t1=m('#2c3033');tube.add(txTurn(k,[[111,0],[111,16.2],[107,16.2],[107,14.6],[50,14.6],[50,15.6],[44,15.6],[44,0]].reverse(),t1,[{s:-1,y0:53,y1:103,hw:14,z:()=>2}]));for(let i=0;i<3;i++)tube.add(txTurn(k,[[108+i,16.1],[108.4+i,16.6],[108.8+i,16.1]],t1));
  const s=new T.Group;s.add(k.rbox(15,15.5,.8,.6,m('#4d5356'),.1));k.put(s,k.box(8.6,2.6,.4,'#070808'),0,3.6,.9);const kn=k.group(s,-1.3,3.6,1.1);kn.add(k.box(2,2.4,1,'#d8dcdc'));for(let i=0;i<4;i++){const x=-3.9+i*2.6,t=N.t(s,['0 dB','- 10','- 20','- 30'][i],x*1.3,-3.6,.86,1.6,{color:'#0c0d0e',w:600});t.rotation.z=Math.PI/2;k.put(s,k.box(.2,2.4,.05,'#0c0d0e'),x,.6,.85)}k.put(tube,s,0,94,14.3);k.part('sens',s,{zoom:3.4,n:[0,0,1]});
  const b=N_face(k,Math.PI);tube.add(b);const g=new T.Group;for(const y of [54,0])for(const x of [0]){}const cell=(x,f)=>{const h=new T.Group;h.add(k.cyl(6.9,49,m('#4b5053',{roughness:.5})));k.put(h,k.cyl(6.95,9,m('#8a8e8c',{roughness:.5})),0,0,40);k.put(h,k.cyl(2.7,1.3,N.met('#b9bdbe')),0,0,49);h.rotation.x=f*Math.PI/2;h.position.set(x,78+f*24.6,6.6);return h};g.add(cell(-7,1),cell(7,-1));b.add(g);k.part('batt',g,{zoom:6,n:[0,0,1],y:78})}
 k.extra('open',tube);
 /* sleeve, antenna and the ON/OFF button */
 const ant=k.group(r,0,0,0);{const P=[[2,-7.6],[0,-5.6],[0,3.6],[1.4,5],[34,8.6],[45,9.4],[45,-10.4],[34,-10],[8,-8.6]],e=k.ext(k.shape(P),15.6,pl,1.5),g=new T.Group;e.applyMatrix4(new T.Matrix4().set(0,0,1,-7.8,1,0,0,0,0,1,0,0,0,0,0,1));g.add(e);ant.add(g);k.part('ant',g,{zoom:6,n:[0,0,1],az:.5});
  const u=k.face(null,'bottom',0,0,0);ant.add(u);const s=new T.Group;s.add(k.rbox(4.6,3,.7,.6,'#383c3e',.15));k.put(u,s,0,-2.6,-.05);k.part('sync',s,{zoom:3.6,n:[0,.25,.97],press:.4});N.t(u,'SYNC',0,1.1,.1,1.6,{color:INK,w:600});
  const p=new T.Group;p.add(k.rbox(9,8.4,.5,1.8,'#050606',.1));const l=new T.Group,lm=k.rbox(6.6,2.6,.9,.6,'#19b434',.2);lm.material=new T.MeshBasicMaterial({color:'#17a631'});l.add(lm);k.put(p,l,0,2.4,.2);N.power(p,0,-1.9,.56,1.3,'#aab0b2');k.put(ant,p,0,37.6,8.75);p.rotation.x=-.12;k.part('onoff',p,{zoom:4,n:[0,0,1],press:.4});k.part('led',l,{zoom:4,n:[0,0,1]})}
 const sleeve=()=>{const g=new T.Group;g.add(txTurn(k,[[42.4,0],[42.4,14],[42.8,14.6],[42,15],[42.2,15.6],[43.6,16.2],[111,17.7],[111,16]].map((p,i)=>i==3?[42.8,15]:i==4?[43,15.6]:p),gy));return g};
 const s1=sleeve();r.add(s1);k.part('cover',s1,{zoom:7,n:[0,0,1],y:78});k.extra('open',s1,true);const s2=sleeve();s2.position.y=-112;r.add(s2);k.part('cover',s2,{zoom:9,n:[0,0,1],y:-30});k.extra('open',s2);
 /* microphone head */
 {const h=new T.Group;h.add(txTurn(k,[[197.8,19],[197.8,21.6],[198.4,22],[203.4,22.4],[204,22],[204,19]],pl));const G=[[204,20.6],[204,22],[212,23.2],[219.6,24]],D=[[227.6,24.3],[234,23.9],[240,22.8],[245.4,21.2],[250,19],[254,16],[257,12.4],[259,8],[259.8,4],[260,0]];h.add(txTurn(k,G,grille),txTurn(k,D,grille),txTurn(k,[[219.4,23.4],[219.6,24.7],[220.4,25],[227,25],[227.6,24.7],[227.8,23.4]],pl));
  const R=(P,y)=>{for(let i=1;i<P.length;i++)if(y<=P[i][0]){const [a,c]=[P[i-1],P[i]];return a[1]+(c[1]-a[1])*(y-a[0])/((c[0]-a[0])||1)}return 0};
  for(const [P,a,z] of [[G,205,219.2],[D,228.4,258.6]])for(let y=a;y<z;y+=1.75){const t=new T.Mesh(new T.TorusGeometry(R(P,y)+.04,.3,5,80),wire);t.rotation.x=Math.PI/2;t.position.y=y;h.add(t)}
  for(const [P,a,z] of [[G,204.4,219.4],[D,228,257.8]])for(let i=0;i<72;i++){const v=[],n=9;for(let j=0;j<=n;j++){const y=a+(z-a)*j/n,q=R(P,y)+.12,t=i/72*2*Math.PI;v.push([q*Math.cos(t),y,q*Math.sin(t)])}h.add(k.cable(v,.26,wire))}
  r.add(h);k.part('head',h,{zoom:7,n:[0,0,1],y:230})}
 return r}
