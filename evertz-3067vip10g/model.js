/* 3067VIP10G. Frames: ../evertz-shared/emx.js. Back plate after the drawing in the frame planner on evertz.com and the photo on p. 11. */
function VGModel(k,id){
 const s=.0235,P=AJAParts(k,s),{u,put,rb,cy,NI2}=P,T=k.T,G=()=>new T.Group,SL=k.mat('#b9c3c8',{metalness:.35,roughness:.5}),F=EMXFrame(k,P,{ru:{a:3,b:1,c:6}[id]});
 const pl=n=>{const g=F.slot(n,2),q=.4155,x=p=>(322.5-p)*q,y=p=>(50-p)*q,z=mm=>({zoom:u(mm)*2.2}),b=G();b.add(rb(268.4,41.5,1.6,.4,SL,.1));g.add(b);k.part('plate',b,z(280));
  const fr=G();fr.add(rb(100*q,72*q,.6,.8,P.paint('#a9b2b6',.5),.1));put(g,fr,x(322.5),y(49),1.6);
  for(const[i,a,c,r]of[['sfp1',295,31.5,1],['sfp2',295,66.5,0],['sfp3',352,31.5,1],['sfp4',352,66.5,0]]){const h=G(),f=P.sfp(15.4,13.4);if(r)f.rotation.z=Math.PI;h.add(f);put(g,h,x(a),y(c),2.3);k.part(i,h,z(40))}
  for(const c of[52,66])put(g,P.screw(2.6,.8,'#c4c9cc'),x(323.5),y(c),2.2);for(const c of[25,75])for(const a of[8,637])put(g,P.screw(1.6,.8,'#8d9396'),x(a),y(c),1.6);
  put(g,F.print(268,41,8,(c,tx)=>{const w=(t,a,b,h,f='700')=>tx(t,x(a),y(b),h,'#15181a',f,Math.PI/2);w('3067VIP10G-J2K-HW',28,50,3.1);w('SFP+',268,49,2.8);w('evertz',613,49,6.4,'italic 800');for(const[t,a,b]of[['1',295,8],['2',295,90],['3',349,8],['4',349,90]])w(t,a,b,2.6)}),0,0,1.75)};
 if(id=='c'){for(let i=0;i<7;i++)pl(1+2*i);F.plate(15,1,'blank','')}else pl(1);
 if(id=='a')for(const n of[3,4,5])F.plate(n,1,'blank','');
}
