/* AC 3200-II. Outside size in mm from the specifications (436 x 215 x 44). The front and back are measured on the drawings in the manual and the photo of Sennheiser. */
function buildAC32(k){
 const U=.028,N=SN(k,U),T=k.T,W=436,H=43.6,D=205,zf=D/2,g=k.group(null,0,-H/2*U,0);g.scale.setScalar(U);
 const m=(c,r=.8)=>k.mat(c,{roughness:r,metalness:.05,envMapIntensity:.25}),blk=N.paint('#1b1c1d'),INK='#e4e8e7';
 k.put(g,k.rbox(W,H-1,D-4,1.2,blk,.4),0,H/2,-zf);k.put(g,k.rbox(W,H,4,1,m('#1c1d1e'),.5),0,H/2,zf-4);
 for(const s of [-1,1]){const v=k.box(.2,28,150,m('#101112',.95));k.put(g,v,s*(W/2+.05),H/2,-10);if(s>0)k.part('vents',v,{zoom:9,n:[1,0,0]})}
 const f=k.face(null,'left',0,0,zf),r=k.face(null,'right',0,0,-zf);g.add(f,r);
 const t=(p,s,x,y,h,q={})=>N.t(p,s,x,y,.14,h,{color:INK,...q});
 /* front panel and strip */
 k.put(f,k.box(407,33.8,.1,m('#0a0a0b',.6)),0,23.1,.02);k.put(f,k.box(388.5,5.7,.06,m('#6b6158',.75)),-.4,11.6,.08);
 t(f,'ACTIVE TRANSMITTER COMBINER',-159.3,33.1,2.9,{w:600});t(f,'AC 3200-II',-183.3,28.1,2.9,{w:600});t(f,'RF INPUT',116,27.5,2.1,{w:600});
 const L=new T.Group;for(let i=0;i<8;i++){k.put(L,k.cyl(1.6,.9,'#2f4a16',{top:1.3}),98.1+5.09*i,20.3,0);t(f,''+(i+1),98.1+5.09*i,11.8,1.9,{color:'#f2f4f3'})}k.put(f,L,0,0,.1);k.part('leds',L,{zoom:6,n:[0,0,1]});
 const pl=k.cyl(1.3,.8,'#4a1414',{top:1.1});k.put(f,pl,181.6,20.3,.1);k.part('led',pl,{zoom:5,n:[0,0,1]});{const q=k.group(f,184.7,11.9,.14),mt=new T.MeshBasicMaterial({color:'#f4f7f6'});q.add(new T.Mesh(new T.RingGeometry(1.4,1.8,28,1,Math.PI*.68,Math.PI*1.64),mt));k.put(q,k.box(.4,1.9,.05,'#f4f7f6'),0,1.2,0)}
 const b=k.cyl(5.2,7,m('#a52a22',.55),{top:4.9});k.put(f,b,192.8,17.2,.1);k.part('power',b,{zoom:5,n:[0,0,1],press:2});
 {const on=new T.Group,gl=(c,R,x,y,z)=>{const o=k.cyl(R,.2,c);o.material=new T.MeshBasicMaterial({color:c});k.put(on,o,x,y,z)};for(let i=0;i<8;i++)gl('#a8e01c',1.4,98.1+5.09*i,20.3,1.05);gl('#ff2a22',1.2,181.6,20.3,.95);f.add(on);k.extra('on',on)}
 /* rack ears with grips */
 for(const s of [1,-1]){const e=new T.Group,sh=k.shape([[0,0],[31,0],[31,43.4],[0,43.4]]);const hole=(x,y)=>{const p=new T.Path,q=3.2,a=1.5;p.absarc(x+a,y,q,-Math.PI/2,Math.PI/2,false);p.absarc(x-a,y,q,Math.PI/2,Math.PI*1.5,false);p.closePath();sh.holes.push(p)};hole(7.9,38.2);hole(7.9,6.6);const c=new T.Path;c.absarc(22.5,23,3.4,0,Math.PI*2,true);sh.holes.push(c);
  const mt=k.mat('#1c1d1e',{roughness:.8,metalness:.05,envMapIntensity:.25,side:2});e.add(k.ext(sh,3,mt,.4));
  const pr=k.shape([[0,0],[43.4,0],[43.4,6],[39,13],[33,16],[10,16],[4,13],[0,6]]),gr=k.ext(pr,12,mt,1.2);gr.rotation.set(0,-Math.PI/2,Math.PI/2,'ZYX');
  const h=new T.Group;for(const [y,q] of [[2.6,5.2],[40.8,5.2]])k.put(h,k.rbox(13,q,18,2,mt,.6),0,y,0);k.put(h,k.rbox(13,43.4,5,2.4,mt,1),0,21.7,14);k.put(e,h,31.8,0,-1);if(s>0)e.scale.x=-1;k.put(f,e,s*241.3,0,-2);if(s<0)k.part('ears',e,{zoom:9,n:[0,0,1]})}
 /* back */
 const z=.02,B=(id,o,x,y,q={})=>{k.put(r,o,x,y,z);k.part(id,o,{zoom:6,n:[0,0,1],...q})},bt=(s,x,y,h=2)=>N.t(r,s,x,y,.12,h,{color:'#e6eae9'}),sc=(x,y,R=2.6)=>k.put(r,N.screw(R,'#8d9192'),x,y,z),ln=(x0,x1,y)=>k.put(r,k.box(x1-x0,.3,.05,'#c9cecd'),(x0+x1)/2,y,z+.06),lv=(x,a,b)=>k.put(r,k.box(.3,b-a,.05,'#c9cecd'),x,(a+b)/2,z+.06);
 for(const s of [-1,1])k.put(r,(()=>{const c=k.cyl(4,40,blk);c.rotation.x=-Math.PI/2;return c})(),s*213.6,2,1);
 {const o=new T.Group;o.add(k.rbox(33.4,29,1.6,1.2,m('#17181a'),.3));for(const [x,y] of [[13.3,10.6],[-12.7,-10.6]])k.put(o,N.screw(2.2,'#8d9192'),x,y,1.6);k.put(o,k.ring(12,9,3.4,m('#1c1d1e',.6)),0,0,1.4);k.put(o,k.cyl(9,.3,'#0b0b0c'),0,0,1.5);k.put(o,k.ring(6.8,6,3,N.met('#aeb2b3')),0,0,1.5);for(const [x,y] of [[-2.6,2.6],[2.6,2.6],[-2.6,-2.6],[2.6,-2.6]])k.put(o,k.cyl(1,2.4,N.met('#d3d6d7',.85,.25)),x,y,1.6);B('dc',o,-163.8,23.8)}
 bt('DC IN',-129.6,12.2,2);bt('⎓ 12V/7,5A',-129.6,8.6,2);for(const [x,y,R] of [[-200,25],[-188,23.2],[-142,23.2],[200,25],[192.5,37.5,2.2]])sc(x,y,R);
 [-114.4,-75.4,-34.3,12.7,69,106.4,145.9,178.5].forEach((x,i)=>{B('in'+(i+1),N.bnc({hex:9.2}),x,21.7);bt('RF IN '+(i+1),x-1,34.4)});B('ant',N.bnc({hex:9.2}),40.9,21.7);bt('ANT.',40.6,34.6);ln(31.4,36,34.6);ln(45.4,50,34.6);lv(31.4,22,34.6);lv(50,22,34.6);
 return g}
