// AJA GEN10, 3D model. Positions in mm, measured in AJA's product photo. The box itself is in aja-shared/mini.js.
const GEN_BUILD=k=>{const M=AJAMini(k,{kind:'fold',W:116.84,D:78.74,H:25.4,S:[3.3,114,6.3,69.5],
 T:[['OUTPUT',13.7,24.5,12.2,1.9],['5',18.4,19.8,15,1.9],['OUTPUT',13.7,24.5,28.5,1.9],['6',18.4,19.9,31.2,1.9],['PWR',7.1,12.5,37.6,1.8],['AES-11',14.6,23.2,46.5,1.9],['POWER',10.4,20.4,60.5,1.9],['5-18V',11.4,19.5,63.3,1.9],
  ['OUTPUT',92.8,103.5,11.5,1.9],['1',97.6,98.6,14.1,1.9],['OUTPUT',92.8,103.5,28,1.9],['2',97.4,98.9,30.7,1.9],['OUTPUT',92.8,103.5,44.4,1.9],['3',97.4,98.9,47.1,1.9],['OUTPUT',92.8,103.5,60.8,1.9],['4',97.4,98.9,63.5,1.9],
  ['HDTV',46.8,71.5,20.7,4.6,1],['GEN10',53.1,63.7,50.9,2.3],['HD/SD SYNC GENERATOR',38.4,78.3,54.2,2.2]],
 A:[[6.4,13.2,-1],[6.4,29.7,-1],[6.4,46.8,-1],[105.8,12.6,1],[105.5,29,1],[105.5,45.4,1],[105,62,1]],
 l:[['bnc','out5',13.9,11.8],['bnc','out6',31.6,11.8],['lens','pwr',40,19.2,'pw'],['bnc','aes',48.1,11.8],['pwr','power',64.3,11.8]],
 r:[['bnc','out1',13.7,11.8],['bnc','out2',31.6,11.8],['bnc','out3',49.4,11.8],['bnc','out4',66,11.8]]}),{T,P,put,rb,part,wid,B}=M;
 // place of the switches: sketch on p. 7, about 40 mm from the edge and 31 mm from the top; label: figure 2, p. 8
 const d=M.dips([1,2,3,4,5,6,7,8],-18.4,7.9),g=new T.Group,t=(s,x,y,h=1.5,mw)=>{const o=P.text(s,h,{color:'#e3e5e7',w:700}),b=new T.Group,w=wid(o);if(mw&&w>mw)o.scale.x*=mw/w;b.add(o);put(g,P.flat(b),x,y,.18)};
 put(g,rb(30,28,.12,1.2,P.paint('#2a2c2f',.75),0),0,0,.03);GEN_LAB.forEach((r,i)=>r.forEach((s,j)=>t(s,(j-1)*9.6,11.4-i*2.54,1.35,j==1?9:7)));put(g,rb(27,.18,.05,.05,P.ink('#e3e5e7'),0),0,-9,.17);t('MODEL GEN10',0,-11.2,1.6);
 put(B,g,6,5.4,0);part('dip',g,{zoom:6});
 M.follow((st,u)=>(st.dip||[]).forEach((x,i)=>{if(d.kn[i])d.kn[i].position.x=u(x?.4:-1.6)}))};
