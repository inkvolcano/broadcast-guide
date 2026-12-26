/* EM 2050 and EM 2000 in the case of the 2000 series (../sennheiser-sr-2050-iem/model.js). The back is measured on the drawing in the manual, p. 8. */
function buildEM2(k,m){const twin=m!='one';
 return buildSR2(k,m,{stripe:'#050506',right:1,draw:em2Draw,name:'True Diversity Receiver '+(twin?'EM 2050':'EM 2000'),back:({k,N,r,B,bt,z})=>{const T=k.T;
  const led=(id,x,t)=>{const q=new T.Group;q.add(k.ring(2.5,2,.5,'#0d0e0e'));q.add(k.cyl(2,.7,'#c9a52c',{top:1.6}));B(id,q,x,10.4,{zoom:5});bt(t,x,15.6,2.1)},ln=(x0,x1,y)=>k.put(r,k.box(Math.abs(x1-x0),.3,.05,'#e6eae9'),(x0+x1)/2,y,z);
  const rx=(q,n,d)=>{B('j'+q,N.jack(5.6,{h:1.4}),-95+d,15.3);bt('TRANS-BAL',-96+d,30.6);bt('AF OUT '+n,-95+d,26.6);ln(-88+d,-79+d,28);bt('+18dBu MAX',-87+d,3.4);const o=new T.Group;o.add(N.xlrM());B('x'+q,o,-70+d,20);k.put(r,N.screw(1.9,'#8d9192'),-60.4+d,31,z);k.put(r,N.screw(1.9,'#8d9192'),-79.8+d,9.2,z);led('led'+q,-53+d,n);B('lan'+q,N.rj45(17,15),-39+d,15.6);bt('ETHERNET RJ-45',-41+d,3.4,1.7)};
  rx('b','B',0);if(twin)rx('a','A',214.4);
  for(const [id,x] of [['a2i',10],['a2o',37],['a1o',65],['a1i',92]])B(id,N.bnc({hex:8.6}),x,16);
  bt('RF IN',-3,23.8,1.8);bt('RF OUT',49.5,23.8,1.8);bt('RF IN',103,23.8,1.8);bt('ANT II',23.5,19,1.8);bt('ANT I',78.5,19,1.8);bt('DC OUT ⎓ 11V/250mA',10,3.2,1.8);bt('DC OUT ⎓ 11V/250mA',91,3.2,1.8);bt('50/60Hz 0.25A',-182.8,4.2,1.8);
  B('label',(()=>{const o=new T.Group;o.add(k.rbox(106,13.4,.1,.6,'#0d0e0e',.01));N.t(o,'TRUE DIVERSITY RECEIVER '+(twin?'EM 2050':'EM 2000'),0,3.4,.1,1.8,{color:'#e6eae9'});return o})(),46.5,34.6,{zoom:7})}})}
