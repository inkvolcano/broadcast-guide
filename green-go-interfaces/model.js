/* Green-GO rack interfaces, 44 x 483 x 165 mm. Shape and places: Green-GO's technical drawings PRO-GGO-INTERFACEX, -Q4WR, -BRIDGEX and -DANTEX (read from the lines in the PDF, in mm). Colours and printing: photos and pictures in the online manual. 1 unit = 20 mm. */
function buildIF(k,id){
 const H=HL(k,1/20),P=GGP(k,H),m=H.m,root=H.group(null),z0=82.5,br=/bridgex|dntx/.test(id);
 P.rack(root,165,151,[[8,16],[8,-16],[43,16],[43,-16],[133,16],[133,0],[133,-16]].map(([a,y])=>[a+15,y]),'ears');
 const f=H.group(root,0,0,z0);
 {const g=P.badge(f,-179.7,0,{interfacex:'Audio Interface',q4wr:'Quad 4-wire',bridgex:'Bridge Interface',dntx:'Dante / AES67'}[id]);k.part('logo',g,{zoom:6,n:[0,0,1]})}
 {const g=H.group(f,145,0,0);g.add(H.box(44,33,.35,2,k.mat('#020303',{roughness:.12}),.1));H.put(g,k.screen(m(42.6),m(31.6),640,(c,W,HH,st)=>ifDraw(c,W,HH,st&&st[id]||IF0(id))),0,0,.4);k.part('lcd',g,{zoom:4.6,n:[0,0,1]})}
 P.knob(f,189.3,0);for(const x of [113,198])for(const y of [15,-15])P.flush(f,x,y);
 const B=H.face(root,'right',0,0,z0-4-151),c='#c9cfd1',lab=(t,x,y,h=2.1)=>P.lab(B,t,x,y,c,h);
 const sep=x=>H.put(B,H.box(.35,37,.04,.1,c,.01),x,0,0);
 for(const x of [90,-89])H.put(B,P.phil(2.8,1.2),x,16.8,0);
 {const g=H.group(B,-205.1,10,0);P.dc(g);k.part('dc',g,{zoom:4,n:[0,0,1]});lab('12V DC',-205.1,1.6)}
 const e=(x,p,t)=>{P.D(B,x,0,p,P.eth);lab(t,x,-14.6)};
 if(br){e(-152,'lan1','LAN 1');e(-127,'lan2','LAN 2');e(-102,'ext1','LAN 1');e(-77,'ext2','LAN 2');sep(-114.5);lab('INTERNAL',-180,-8.4);lab('NETWORK',-180,-14.6);lab('EXTERNAL',-49,-8.4);lab('NETWORK',-49,-14.6)}
 else{e(-180,'lan1','LAN 1');e(-155,'lan2','LAN 2');sep(-141.5);lab('4-Wire',-100,16.4);
  const g2=(x,a,b)=>[[9.9,a],[-6,b]].forEach(([y,n])=>{const g=H.group(B,x,y,0);P.dsub(g);k.part('gpio'+n,g,{zoom:3.6,n:[0,0,1]});lab('GPIO '+n,x,y-8,1.9)});
  const wires=(x,n)=>{for(const [d,q] of [[0,n],[50,n-1]]){P.D(B,x+d,0,'out'+q,P.xm(P.P3));lab('Output '+q,x+d,-14.6);P.D(B,x+d+25,0,'in'+q,P.xf());lab('Input '+q,x+d+25,-14.6)}};
  if(id=='q4wr'){g2(-125,3,4);wires(-95,4);g2(11,1,2);wires(41,2)}
  else{g2(-125,1,2);wires(-95,2);sep(-3);lab('2-Wire',12,16.4);const t=H.group(B,8,-7.6,0);t.add(H.box(6.6,6.6,.5,.3,k.mat('#101213'),.1));H.put(t,H.box(5,5,3.6,.3,k.mat('#040505',{roughness:.5}),.2),0,0,.4);k.part('term',t,{press:.05,zoom:3.6,n:[0,0,1]});lab('Term.',8,-14.6);P.D(B,25,0,'line2',P.xf());lab('Line',25,-14.6)}}
 return root}
