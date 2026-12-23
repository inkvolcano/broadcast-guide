/* Panasonic's wireless remote in 3D, for the AW-UE150 (AW-RM50G) and the AW-UE150A (AW-RM50AG). Size 53 x 200 mm from the AW-RM50AG drawing.
   Buttons: AW-UE150 manual p. 22 and AW-UE150A manual p. 27. Colours of the AW-RM50AG from Panasonic's product picture; those of the AW-RM50G are not known, so it is plain grey.
   S = units per mm, pos = place in the scene, ag = the newer remote. */
function UE150Remote(k,root,S,pos,ag){
 const T=k.T,A=Math.PI,P=HDParts(k,S),{u,put,rb,cy,bx,rg,pl}=P,part=(id,o,q)=>k.part(id,o,q),grp=(...o)=>{const g=new T.Group;o.forEach(x=>g.add(x));return g},GLOSS=k.mat('#060708',{roughness:.12,metalness:.3});
 const H=k.group(root,...pos);H.rotation.set(-.17,-.22,0,'YXZ');const g=k.group(H,0,0,0),X=x=>(x-1369.5)/5.79,Y=y=>(648.5-y)/5.74,CB=k.mat(ag?'#e6e8e8':'#8b9091',{roughness:.55}),CF=k.mat(ag?'#eff1f1':'#979c9d',{roughness:.6}),KEY=k.mat(ag?'#fafbfb':'#c9cdcd',{roughness:.5}),KD=KEY,GR=k.mat('#b9bdbe',{roughness:.7}),LN=k.mat(ag?'#8b9092':'#3b3f41'),INK=ag?'#3a3d3f':'#15181a';
  const pr=(w,h,r,b)=>{const s=[];for(let i=0;i<=16;i++){const x=w/2-r-(w-2*r)*i/16;s.push([x,h/2+b*(1-(2*x/w)**2)])}return P.shape([[w/2,-h/2+r],[w/2,h/2-r],[w/2-r*.3,h/2-r*.3],...s,[-w/2+r*.3,h/2-r*.3],[-w/2,h/2-r],[-w/2,-h/2+r],[-w/2+r*.3,-h/2+r*.3],...s.map(([x,y])=>[-x,-y]),[w/2-r*.3,-h/2+r*.3]])};
  put(g,k.ext(pr(53,197,6,1.5),u(14),CB,u(1.4)),0,0,-14);const bk=k.ext(pr(44,186,8,1.5),u(12.5),CB,u(3));put(g,bk,0,0,-25.5);put(g,k.ext(pr(47,190,5,1.4),u(.5),CF,u(.2)),0,0,-.2);
  const p=(o,x,y,z=.3)=>put(g,o,X(x),Y(y),z),tx=(t,x,y,h=2)=>p(P.text(t,h,{color:INK}),x,y,.36),box=(x0,y0,x1,y1,fill)=>p(ag&&fill?rb((x1-x0)/5.79,(y1-y0)/5.74,.1,1.2,GR,0):P.fr((x1-x0)/5.79,(y1-y0)/5.74,.08,.25,1.2,LN),(x0+x1)/2,(y0+y1)/2,.28);
  const key=(w,h,t,m=KEY,o={})=>{const q=new T.Group;q.add(rb(w,h,1.7,o.r||.9,m,.3));if(t)put(q,P.text(t,o.h||2.6,{color:'#15181a'}),0,0,1.74);return q},rnd=(r,m=KEY)=>grp(cy(r,1.7,m,{top:r*.92})),K=(id,o,x,y)=>part(id,p(o,x,y),{press:1,zoom:5});
  {const w=pl([[-5,-1.6],[5,-1.6],[4,1.8],[-4,1.8]],1,GLOSS);w.rotation.x=-A/2;put(g,part('rwin',w,{n:[0,0,1],zoom:6}),0,100.2,-7)}
  p(rg(4.1,3.5,.6,LN),1279,158);K('ron',rnd(3.2,ag?k.mat('#c8203c',{roughness:.45}):KEY),1279,158);if(ag){const q=new T.Group,at=(o,x,y)=>put(q,o,x,y),bar=(h,r)=>{const o=bx(.28,h,.06,LN);o.rotation.z=r||0;return o};const c=k.mesh(new T.TorusGeometry(u(1.1),u(.14),6,24,A*1.6),LN);c.rotation.z=A*.7;at(c,-1.9,0);at(bar(1.2),-1.9,.9);at(bar(2.6,-.3),.6,0);at(bar(2.4),2.2,0);p(q,1279,122,.4)}else tx('ON/STANDBY',1292,124);K('rmenu',rnd(3.1),1458,158);tx('MENU',1459,128);
  box(1246,185,1488,233,1);if(ag)tx('CAMERA',1367,184,1.8);[1276,1337,1397,1457].forEach((x,i)=>{K('rcam',key(6.2,3.5),x,217);tx(ag?String(i+1):'CAM'+(i+1),x-(ag?0:2),197);K('rgain',key(6.2,3.5),x,322);tx(['OFF','LOW','HI','AUTO'][i],x,297)});
  K('rset',key(6.2,3.5),1276,270);tx('SET',1276,246);K('rmode',key(6.2,3.5),1337,270);tx('MODE',1337,246);box(1371,235,1486,287);for(const x of[1397,1457])K('ropt',key(6.2,3.5,'',KD),x,270);tx('ON – OPT – OFF',1428,246);box(1251,288,1485,351);tx('GAIN',1367,341);
  box(1246,353,1488,569,1);if(ag)tx('PRESET MEMORY',1367,461,1.8);for(let i=0;i<12;i++)K('rcall',key(9.4,5.4,String(i+1)),[1287,1367,1446][i%3],[375,432,489,546][i/3|0]);
  box(1246,571,1322,645,1);K('rpreset',rnd(2.8),1274,611);tx('PRESET',1284,582);tx('LIMIT',1270,636);K('rhome',rnd(2.8),1464,611);tx('HOME',1464,582);
  {const q=new T.Group;q.add(rg(15.7,15,.7,CB));for(let i=0;i<4;i++){const a=i*A/2,s=new T.Shape;s.absarc(0,0,u(14.6),a-.62,a+.62);s.absarc(0,0,u(8),a+.56,a-.56,true);q.add(k.ext(s,u(1.8),KEY,.008));const t=pl([[-1.3,-1],[1.3,-1],[0,1.3]],.05,k.mat('#15181a'));t.rotation.z=a-A/2;put(q,t,11.2*Math.cos(a),11.2*Math.sin(a),1.82)}q.add(cy(6,1.9,KEY,{top:5.4}));if(!ag)put(q,P.text('M',3.4,{color:'#15181a'}),0,0,1.95);K('rpad',q,1369,678)}
  if(!ag){p(bx(43,.25,.06,LN),1368,767);p(bx(43,.25,.06,LN),1368,918)}tx('FOCUS',1288,778);tx('ZOOM',1450,778);
  for(const[x,a,b,id]of[[1288,'F','N','rfocus'],[1450,'T','W','rzoom']]){p(rb(10.6,20.8,.5,1.6,CB,.1),x,851);const q=new T.Group;for(const[t,y]of[[a,5.4],[b,-5.8]])put(q,key(9.2,8.8,t,KEY,{h:4.4,r:1.2}),0,y);K(id,q,x,851)}
  K('rfast',key(9.4,3.8),1367,822);tx('FAST',1367,798);K('rslow',key(9.4,3.8),1367,902);tx('SLOW',1367,877);
  if(ag){box(1251,926,1327,1046,1);box(1335,926,1486,1046,1);tx('FOCUS',1288,1034,1.8);tx('IRIS',1410,1034,1.8)}
  for(const[id,t,x,y]of[['raf','A/FOCUS',1287,955],['rai','A/IRIS',1367,955],['rip','IRIS+',1446,955],['rmf','M/FOCUS',1287,1010],['rmi','M/IRIS',1367,1010],['rim','IRIS–',1446,1010]]){K(id,key(9.4,3.8,'',id=='rip'||id=='rim'?KEY:KD),x,y);tx(ag?{raf:'AUTO',rai:'AUTO',rmf:'MANU',rmi:'MANU',rip:'+',rim:'–'}[id]:t,x,y-22)}
  /* back of the AW-RM50AG: screws, battery cover and label from its drawing */
  if(ag){const q=k.group(g,0,0,u(-25.6));q.rotation.y=A;for(const[x,y]of[[18.8,94.9],[-18.8,94.9],[20.5,-6.8],[-20.5,-6.8],[0,-95.7]])put(q,cy(1.4,.4,LN),x,y>90?88:y<-90?-89:y,.1);put(q,P.fr(29,47,.15,.25,1,LN),0,59,.1);put(q,P.fr(34,67,.4,.3,1.5,LN),0,-49,.1)}
  k.extra('remote',H)
}
