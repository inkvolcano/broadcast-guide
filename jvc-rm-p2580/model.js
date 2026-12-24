/* 3D model of the JVC RM-P2580. Scale: 1 unit = 30 mm. Sizes from pages 5, 8 and 34 of the instructions: 300 x 203 mm, 73 mm high plus 3 mm feet.
   v = distance from the front edge, h = height above the table, x from the middle. */
const U=1/30;
function buildRm(k,id){
 const T=k.T,PI=Math.PI,M=(c,r=.55,e=.45,m=0)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:m});
 const cas=M(PC.case,.62,.35),hood=M(PC.hood,.62,.35),bar=M(PC.front,.55,.4),low=M('#24282a',.65,.3),blk=M('#070809',.6,.3),dark=M('#1b1e20',.55,.4),key=M(PC.key,.5,.4),met=M('#b9bfc0',.32,1,.8),gold=k.mat('#d9b45a',{metalness:.85,roughness:.3}),W='#eef1f1';
 const root=k.group(null,0,-1.27,0),put=(p,o,x,y,z)=>k.put(p,o,x*U,y*U,z*U),P=(i,o,x)=>k.part(i,o,x);
 const box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m),rbox=(w,h,d,r,m,b=.3)=>k.rbox(w*U,h*U,d*U,r*U,m,b*U),cyl=(r,h,m,o={})=>k.cyl(r*U,h*U,m,{...o,...(o.top!=null?{top:o.top*U}:{})}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),frame=(w,h,d,t,r,m)=>k.frame(w*U,h*U,d*U,t*U,r*U,m);
 const topOf=o=>{o.updateMatrixWorld(true);return new T.Box3().setFromObject(o).max.z};
 /* a side profile [v, h] pulled across the width from x0 to x1 */
 const side=(pts,x0,x1,m,b=0)=>{const s=new T.Shape(pts.map(([v,h])=>new T.Vector2(v*U,h*U))),o=k.mesh(new T.ExtrudeGeometry(s,{depth:(x1-x0-2*b)*U,bevelEnabled:b>0,bevelSize:0,bevelThickness:b*U,bevelSegments:2,curveSegments:4}),m),g=new T.Group;o.position.set(0,0,b*U);g.add(o);g.rotation.y=PI/2;g.position.set(x0*U,0,100*U);return g};
 const arc=(cx,cy,r,a,b,n=8)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return [cx+r*Math.cos(t),cy+r*Math.sin(t)]});
 const lidH=v=>34.1+(v-24.2)*.1761,hoodH=v=>66.4+(v-135.4)*.1835;
 /* the print follows the surface; the picture is the panel seen from above */
 const map=(()=>{const c=document.createElement('canvas');c.width=1911*2;c.height=1322*2;const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=16;const dr=()=>{const g=c.getContext('2d');g.setTransform(2,0,0,2,0,0);pPrint(g);for(const n in K9)pCap(g,n);t.needsUpdate=true};dr();document.fonts?.load?.('600 34px "Barlow Semi Condensed"').then(dr);return t})();
 const mapM=k.mat('#e6e6e6',{map,roughness:.6,envMapIntensity:.25}),uv=(x,v)=>[(950.5+x*PX)/1911,1-(1296-v*PX)/1322];
 const ribbon=(pts,x0,x1)=>{const g=new T.BufferGeometry,p=[],q=[],ix=[];pts.forEach(([v,h],i)=>{for(const x of [x0,x1]){p.push(x*U,h*U,(100-v)*U);q.push(...uv(x,v))}if(i){const a=2*i-2;ix.push(a,a+1,a+3,a,a+3,a+2)}});g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(q,2));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,mapM)};
 const screw=(r=2.6,m=met)=>{const g=new T.Group;g.add(cyl(r,1,m,{top:r*.75}));for(const a of [0,PI/2]){const b=box(r*1.15,r*.3,.1,blk);b.rotation.z=a;put(g,b,0,0,1)}return g};
 const lits=[],glow=()=>k.mat('#23272a',{roughness:.45,envMapIntensity:.4,emissive:'#000000'}),shine=(o,on,off='#2c3134')=>o.traverse(q=>{if(q.isMesh){q.material.color.set(on?PC.on:off).convertSRGBToLinear();q.material.emissive.set(on?'#ffe9a0':'#000000').convertSRGBToLinear();q.material.emissiveIntensity=on?.7:0}});

 /* ---------- lid, front edge, hood ---------- */
 {const g=new T.Group,mid=[[24.6,34.1],[24.6,21.2],[193.8,37],[193.8,64],[186,62.6]],end=[[24.6,34.1],[24.6,21.2],[188.7,36.5],...arc(187.2,49.4,12.9,-83,96,14)];
  g.add(side(mid,-141.7,141.7,cas));for(const x of [-150,141.7])g.add(side(end,x,x+8.3,cas));root.add(g);
  const r=ribbon([[24.6,34.32],[122.4,lidH(122.4)+.15]],-150,150);r.material.side=T.DoubleSide;g.add(r);P('lid',g,{at:[-125*U,lidH(30)*U,70*U],n:[0,1,.3],zoom:13});
  const b=new T.Group;b.add(side([[24.1,33.9],[5.6,30.9],...arc(6.2,25,6,95,262,12),[24.1,21.3]],-150,150,bar));root.add(b);P('frontbar',b,{at:[60*U,31*U,95*U],n:[0,.6,1],zoom:12})}
 {const g=new T.Group,front=[[122.4,50],[122.4,54],[126,58.2],[132.6,64.9],[135.4,66.4]],back=[[189.9,76.4],[193.4,75.9],[196.4,73.4],[198.6,68.5],[200,60],[200,50]];
  g.add(side([...front,[189.9,76.4],[193.8,75.7],[193.8,50]],-140.5,140.5,hood));for(const x of [-140.5,136.6])g.add(side([...front,...back],x,x+3.9,hood));g.add(side([[193.6,71],[193.6,75.8],[196.4,73.4],[197.6,71]],-136.6,136.6,hood));
  g.add(ribbon([...front.slice(1),[150,hoodH(150)],[170,hoodH(170)],[189.9,76.4],[193.4,75.9]].map(([v,h])=>[v,h+.12]),-140.4,140.4));root.add(g);P('hood',g,{at:[-60*U,hoodH(150)*U,-50*U],n:[0,1,.3],zoom:13})}
 /* ---------- case, side lugs, feet ---------- */
 {const g=new T.Group;g.add(side([[7.6,19.4],[7.6,4.4],[8.3,3.7],[193.1,3.7],[193.8,4.4],[193.8,60],[180,60],[180,35.6],[24,21]],-141.75,141.75,low));root.add(g);P('case',g,{at:[141*U,12*U,20*U],n:[1,.2,0],zoom:14});
  for(const s of [-1,1])for(const [v,h] of [[171.3,25.2],[61.3,14.1]]){const top=21.2+(v-24.6)*.0928+1.5,l=new T.Group,sh=side([[v-6.6,top],...arc(v,h,6.6,180,360,14),[v+6.6,top]],0,2.4,low);l.add(sh);const q=screw(4.3);q.rotation.y=PI/2;put(l,q,2.4,h,100-v);const c=k.group(null,0,0,0);c.add(l);l.position.x=0;c.position.x=s>0?141.7*U:-141.7*U;if(s<0){sh.position.x=-2.4*U;q.rotation.y=-PI/2;q.position.x=-2.4*U}root.add(c);P('lugs',c,{at:[s*3*U,h*U,(100-v)*U],n:[s,0,0],zoom:6})}
  for(const x of [-120,120])for(const v of [28.5,168.8]){const f=new T.Group,q=cyl(10.3,1,M('#141617',.8,.2),{top:9});f.add(q);put(f,cyl(8.6,2.7,M('#141617',.8,.2)),0,0,1);f.rotation.x=PI/2;const w=new T.Group;w.add(f);k.put(root,w,x*U,3.75*U,(100-v)*U);P('feet',w,{at:[0,-2*U,8*U],n:[0,-.6,1],zoom:6})}}

 /* ---------- surfaces that carry the controls: x and y as on the surface, z out of it ---------- */
 const surf=(v0,h0,sl)=>{const g=new T.Group;g.position.set(0,h0*U,(100-v0)*U);g.rotation.x=-(PI/2-Math.atan(sl));root.add(g);const c=Math.cos(Math.atan(sl));return (o,px,py,z=0)=>{const v=(1296-py)/PX;return put(g,o,(px-950.5)/PX,(v-v0)/c,z)}};
 const L=surf(24.2,34.4,.1761),H=surf(135.4,66.55,.1835);
 const bid={menu:'menu',set:'set',auto:'auto',f1:'fkeys',f2:'fkeys',f3:'fkeys',speed:'speed',close:'iris',open:'iris',near:'focus',far:'focus',wide:'zoom',tele:'zoom',clear:'clear',enter:'enter',camera:'camera',position:'position',opt1:'option',opt2:'option',pan:'pan',patrol:'patrol',minus:'plusminus',plus:'plusminus'};
 const kw=KW/PX,kh=KH/PX,tri=()=>{const s=new T.Shape([[-42,39],[-15,39],[-42,13]].map(([a,b])=>new T.Vector2(a/PX*U,b/PX*U)));return k.mesh(new T.ShapeGeometry(s),glow())};
 for(const n in K9){const [px,py,,t]=K9[n],g=new T.Group;g.add(frame(kw,kh,.5,.65,1.2,blk));put(g,rbox(kw-1,kh-1,.1,.8,blk,.05),0,0,-.05);const c=rbox(kw-1.7,kh-1.7,1.7,.9,key,.4);g.add(c);const z=topOf(c),w=kw-2.6,h=kh-2.6,p=new T.PlaneGeometry(w*U,h*U),a=p.attributes.uv;for(let i=0;i<4;i++){const x=(px+(i%2?1:-1)*w*PX/2)/1911,y=1-(py+(i<2?-1:1)*h*PX/2)/1322;a.setXY(i,x,y)}
  const f=k.mesh(p,mapM);f.position.z=z+.0006;g.add(f);if(t){const q=tri();q.position.z=z+.002;g.add(q);lits.push(s=>shine(q,rmLit(s,n)))}(py<400?H:L)(g,px,py);P(bid[n]||'numbers',g,{press:1,zoom:5.5})}
 /* indicators, speed lights, displays */
 for(const n in LED){const g=new T.Group,c=rbox(34/PX,16/PX,.7,1.25,glow(),.15);g.add(c);H(g,...LED[n]);P(n=='power'?'powerled':n=='lock'?'lockled':'alarmled',g,{zoom:4.5});lits.push((s,b)=>shine(c,rmLit(s,n)&&!(n=='alarm'&&b),'#3a4044'))}
 SPD.forEach((q,i)=>{const g=new T.Group,c=rbox(32/PX,14/PX,.7,1.1,glow(),.15);g.add(c);L(g,...q);P('speedled',g,{zoom:4.5});lits.push(s=>shine(c,rmLit(s,'sp'+(i+1)),'#3a4044'))});
 WIN.forEach(([x,y,w,h],i)=>{const g=new T.Group;put(g,k.screen((w-5)/PX*U,(h-5)/PX*U,w*3,(q,a,b,s)=>{const z=a/(w-5);q.setTransform(z,0,0,z,-(x+2.5)*z,-(y+2.5)*z);q.fillStyle='#08090a';q.fillRect(x,y,w,h);pWin(q,i,s.rm||rmStart());q.setTransform(1,0,0,1,0,0)}),0,0,.12);H(g,x+w/2,y+h/2);P(i?'posdisp':'camdisp',g,{zoom:5})});
 /* the lever */
 {const g=new T.Group,V=p=>p.map(([r,z])=>new T.Vector2(r*U,z*U)),lathe=(p,m)=>{const o=k.mesh(new T.LatheGeometry(V(p),56),m);o.rotation.x=PI/2;const w=new T.Group;w.add(o);return w};
  g.add(lathe([[23.7,0],[23.7,.5],[22.8,1.1],[17.8,2.6],[17.4,2.4],[11.9,2.2],[11.5,2.5],[0,2.7]],dark));const q=new T.Group;put(g,q,0,0,2.4);q.add(lathe([[11.6,.2],[9,.9],[5,1.4],[3.1,1.6],[3.1,3.2],[7,8.6],[7,10],[5.7,25.2],[5.1,26.9],[3.6,27.4],[0,27.5]],key));q.add(lathe([[11.6,.15],[9,.85],[5,1.5],[3.4,1.8]],blk));L(g,JOY[0],JOY[1]);P('lever',g,{at:[0,0,22*U],n:[0,.4,1],zoom:7});
  lits.push(s=>{q.rotation.set(({u:-1,d:1}[s.joy]||0)*.22,({l:-1,r:1}[s.joy]||0)*.22,0)})}

 /* ---------- rear, x and y read from the drawing on page 8 ---------- */
 const B=new T.Group;root.add(B);B.position.set(0,0,-93.85*U);B.rotation.y=PI;const S=6.39,C=(x,y)=>[(x-971)/S,3.7+(502-y)/6.55],bk=(o,x,y,z=0)=>{const c=C(x,y);return put(B,o,c[0],c[1],z)};
 const ink=(s,x,y,h,w)=>{const t=k.text(s,{h:h*1.3*U,color:W});if(w){t.updateMatrixWorld(true);const b=new T.Box3().setFromObject(t);t.scale.x*=w/S*U/(b.max.x-b.min.x)}bk(t,x,y,.36);t.traverse(q=>q.userData.ink=1)},wl=M(W,.7,.2),ln=(...p)=>{for(let i=2;i<p.length;i+=2){const a=C(p[i-2],p[i-1]),b=C(p[i],p[i+1]);put(B,box(Math.abs(a[0]-b[0])+.3,Math.abs(a[1]-b[1])+.3,.05,wl),(a[0]+b[0])/2,(a[1]+b[1])/2,.36)}};
 {const g=new T.Group,w=1742/S,h=403/6.55;g.add(rbox(w,h,.2,3,dark,.05));bk(g,971,263.5);P('rear',g,{at:[118*U,-22*U,.5*U],n:[0,0,1],zoom:13});for(const [x,y] of [[426,237],[586,237],[1637,236],[1689,330],...[733,848,962,1078,1194,1311,1427,1544].map(x=>[x,325])])bk(screw(2.8),x,y,.3)}
 /* mains switch */
 {const g=new T.Group;bk(g,236,192,.2);g.add(rbox(27.5,21,1.4,2.4,blk,.4));put(g,frame(22,16.6,.8,1.6,1.2,dark),0,0,1.6);const q=new T.Group;put(g,q,0,0,1.6);const m=M('#24282b',.4,.5);for(const s of [-1,1]){const e=rbox(8.7,11.4,3,.4,m,.2);e.rotation.y=s*.12;put(q,e,s*4.3,0,0)}put(q,ring(.9,.6,.12,wl),-5.8,0,3.5);P('power',g,{zoom:5,at:[0,0,4*U]});lits.push(s=>{q.rotation.y=s.pw?-.09:.09});
  ink('POWER',236,107,2.6,97);ink('ON',129,181,2.2,29);ink('OFF',350,180,2.2,39);bk(box(1,2.8,.06,wl),129,213,.36);bk(ring(1.9,1.2,.06,wl),347,213,.36)}
 /* mains inlet */
 {const g=new T.Group;bk(g,268,374.5,.2);const V=p=>p.map(([a,b])=>new T.Vector2(a*U,b*U));g.add(k.ext(new T.Shape(V([[-13,12.2],[13,12.2],[24.8,1.6],[24.8,-1.6],[13,-12.2],[-13,-12.2],[-24.8,-1.6],[-24.8,1.6]])),1.4*U,blk,.3*U));put(g,rbox(30.4,20.8,2.6,1.4,blk,.3),0,0,1.4);
  put(g,k.mesh(new T.ShapeGeometry(new T.Shape(V([[-12.2,8],[12.2,8],[12.2,-4.4],[8,-8],[-8,-8],[-12.2,-4.4]]))),M('#020303',.9,.1)),0,0,4.65);for(const [x,y] of [[-6.9,1.5],[6.9,1.5],[-.2,-2]])put(g,box(1.7,4,.8,met),x,y,4.8);for(const x of [-20.8,20.9])put(g,screw(2.8),x,0,1.6);P('acin',g,{zoom:5,at:[0,0,5*U]});ink('AC ~ INPUT',264,280,2.8,161)}
 /* push terminals */
 const term=(i,x0,x1,n)=>{const w=(x1-x0)/S,g=new T.Group;bk(g,(x0+x1)/2,141.5,.2);g.add(box(w,14,6,blk));g.children[0].position.z=3*U;const a=x0+4,p=(x1-x0-13)/n/S;for(let j=0;j<n;j++){const x=(a-(x0+x1)/2)/S+p*(j+.5);put(g,rbox(p*.74,5.2,2.6,.4,key,.2),x,3.6,5.6);put(g,box(p*.8,.5,.3,key),x,-1,6.05);put(g,box(p*.5,1.9,.1,'#000000'),x,-4.6,6.06);put(g,box(.35,13.4,.2,key),x+p/2,0,6.05)}P(i,g,{zoom:6,at:[0,0,7*U]})};
 term('tocam',393,548,4);term('dataio',566,1353,24);
 ink('TO CAMERA',469,72,2,117);['RX+','RX-','TX+','TX-'].forEach((t,i)=>ink(t,413+i*34,88,1.4,28));'ABCD'.split('').forEach((t,i)=>ink(t,414+i*34,208,1.5));ln(398,200,533,200,533,215,398,215,398,200);
 ink('DATA I/O',969,72,2,96);['COM','1','2','3','4','5','6','7','8','COM','9/1','10/2','11/3','12/4','13/5','14/6','15/7','16/8','COM','AUTO','UNIT\nALARM','COM','CAMERA\nSW','COM'].forEach((t,i)=>{const x=586+i*31.8;if(t.includes('\n')){const [a,b]=t.split('\n');ink(a,x,77,1.15,t[0]=='C'?42:22);ink(b,x,88,1.3,t[0]=='C'?20:30)}else ink(t,x,88,1.35,t.length>1?t.length*6.4:0)});
 /* D-sub 9-pin, male */
 for(const [i,x,t] of [['serial1',1478,'SERIAL-1'],['serial2',1721.5,'SERIAL-2']]){const g=new T.Group;bk(g,x,135.5,.2);g.add(rbox(31.3,12.1,.7,.8,met,.15));const V=(w1,w2,h)=>new T.Shape([[-w1/2,h/2],[w1/2,h/2],[w2/2,-h/2],[-w2/2,-h/2]].map(([a,b])=>new T.Vector2(a*U,b*U)));const o=V(17.2,14.6,8.6);o.holes.push(new T.Path(V(15.8,13.2,7.4).getPoints()));put(g,k.ext(o,5*U,met,.15*U),0,0,.9);put(g,k.ext(V(15.8,13.2,7.4),.4*U,blk,.05*U),0,0,.9);
  for(let j=0;j<9;j++)put(g,cyl(.5,3.4,gold),j<5?(j-2)*2.76:(j-6.5)*2.76,j<5?1.5:-1.5,1.2);for(const s of [-1,1]){put(g,k.ext(new T.Shape(Array.from({length:6},(_,q)=>new T.Vector2(3*U*Math.sin(q*PI/3),3*U*Math.cos(q*PI/3)))),3.6*U,met,.1*U),s*12.2,0,.9);put(g,cyl(1.4,.1,'#000000'),s*12.2,0,4.75)}P(i,g,{zoom:5,at:[0,0,6*U]});ink(t,x,83,2.3,107)}
 /* DIP switch: all OFF from the factory, that is up */
 {const g=new T.Group;bk(g,526,400.5,.2);g.add(box(23.8,7.6,2,M('#101214',.5,.4)));for(let j=0;j<8;j++){const x=(470+j*16-526)/S;put(g,box(1.6,2.9,.1,'#000000'),x,.2,1.05);const q=box(1.4,1.3,.8,M(W,.5,.3));put(g,q,x,.9,1.3);if(!j)lits.push(s=>{q.position.y=(s.mode=='B'?-.5:.9)*U})}P('dip',g,{zoom:5,at:[0,0,2*U]});for(let j=0;j<8;j++)ink(String(j+1),471+j*15.6,369,1.4);ink('ON',434,423,2,26);bk(box(.8,2,.06,wl),435,389,.36);const a=k.mesh(new T.ShapeGeometry(new T.Shape([[-1.2,.4],[1.2,.4],[0,-1.4]].map(([x,y])=>new T.Vector2(x*U,y*U)))),wl);bk(a,435,402,.36)}
 /* BNC connectors */
 const bnc=()=>{const g=new T.Group;g.add(cyl(6.3,.7,met));put(g,cyl(4.75,8.2,met),0,0,.7);for(const s of [-1,1])put(g,box(1.4,2,1.6,met),s*5.2,0,5);put(g,cyl(4.1,.1,blk),0,0,8.9);put(g,ring(2.6,1.7,.4,M('#e8eaea',.6,.3)),0,0,8.8);put(g,cyl(.8,.5,gold),0,0,8.8);return g},bn=(i,x,y)=>{const g=bnc();bk(g,x,y,.2);P(i,g,{zoom:5,at:[0,0,9*U]})};
 [689,803,919,1033,1147,1264,1379,1497].forEach((x,i)=>{bn('vin',x,270);bn('vout',x,381);ink(String(i+1),x-48,238,2.2);ink(String(i+1),x-48,412,2.2)});bn('mon1',1635,381);bn('mon2',1747,381);
 ink('VIDEO INPUT',1099,212,2.3,146);ink('VIDEO OUTPUT',1099,436,2.3,150);for(const [a,b] of [[212,316],[436,332]]){ln(1017,a,618,a,618,b);ln(1181,a,1578,a,1578,b)}for(const x of [676,790,906,1020,1136,1253,1369,1486])ln(x-16,325,x+34,325);
 for(const [x,n] of [[1636,'1'],[1747,'2']]){ink('MONITOR',x,275,1.9,98);ink('OUTPUT',x,297,1.9,86);ink(n,x-(n=='1'?5:0),325,2.2)}
 let bl=0,cur=null;const all=()=>{const s=cur||rmStart();lits.forEach(f=>f(s,bl))};setInterval(()=>{if(cur?.alarm){bl^=1;all()}else bl=0},500);
 k.screens.push(q=>{if(q&&q.rm){cur=q.rm;all()}});all();
}
