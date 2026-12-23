// AJA ADA4, 3D model. Positions in mm, measured in AJA's product photo. The box itself is in aja-shared/mini.js.
const ADA_BUILD=k=>{const s=.075,D0=AJAParts(k,s),M=AJAMini(k,{kind:'fold',W:116.84,D:78.74,H:25.4,S:[3.3,113.9,3.2,76.1],
 T:[['SYNC INPUT',19.4,35.7,20.4,1.9],['PASSIVE LOOP',18,37.3,23.2,1.9],['LOCK',6.6,12.6,37.7,1.8],['AES/EBU SYNC',14.4,34.2,45.6,1.9],['OUT',21.5,27.1,48.3,1.9],['POWER',7,17,60.6,1.9],['5-18VDC',6.4,17.6,63.3,1.9],['AUDIO I/O',89.2,103.5,37.7,1.9],['ADA4',50.7,64.4,52.6,3.1],['4 CHANNEL AES, EBU A/D, D/A CONVERTER',25,90.2,56.2,2.2]],
 A:[[6.4,13.4,1],[6.4,29.8,-1],[6.4,46.9,-1],[105.2,37.6,1]],
 K:{dsub(){const g=D0.dsub(0,25,16.66),o=new k.T.Group;g.rotation.z=-Math.PI/2;o.add(g);const w=new k.T.Group;o.position.z=1.9*s;w.add(o);return w}},
 l:[['bnc','sync1',13.7,11.8],['bnc','sync2',31.5,11.8],['lens','lock',39,19.2,'l1'],['bnc','aes',48.1,11.8],['pwr','power',64.4,11.8]],
 r:[['dsub','audio',39,12]]}),{T,P,put,rb,bx,part,wid,B,F,X,Y,INK}=M;
 // line that joins the two sync connectors
 for(const [x,z,w,h] of [[15.1,13.35,2.8,.35],[15.1,29.8,2.8,.35],[16.35,21.6,.35,16.8]])put(F,bx(w,h,.04,P.ink(INK)),X(x),Y(z),.18);
 // place of the switches on the back is not shown in the manual; label: figure 5, p. 10
 const d=M.dips([1,2,3,4],-20,0),g=new T.Group,t=(q,x,y,h=1.5)=>put(g,P.flat(P.text(q,h,{color:'#e3e5e7',w:700})),x,y,.18);
 put(g,rb(30,17,.12,1.2,P.paint('#2a2c2f',.75),0),0,0,.03);ADA_LAB.forEach((r,i)=>r.forEach((q,j)=>t(q,(j-1)*9.4,6-i*2.54,1.35)));put(g,rb(27,.18,.05,.05,P.ink('#e3e5e7'),0),0,-3.8,.17);t('MODEL ADA4',0,-6,1.6);
 put(B,g,4,-1.6,0);part('dip',g,{zoom:6});
 M.follow((st,u)=>(st.dip||[]).forEach((x,i)=>{if(d.kn[i])d.kn[i].position.x=u(x?.4:-1.6)}))};
