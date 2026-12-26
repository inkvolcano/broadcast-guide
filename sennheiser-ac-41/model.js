/* AC 41. Sizes in mm from Sennheiser's outline drawing 578130 and the front and back photos. */
function buildAC41(k){
 const F=G4case(k,{front:'#1f272c'}),{N,f,r,t,bt}=F,T=k.T,W='#e6eaec',dk=k.mat('#050606',{roughness:.9,envMapIntensity:.1});
 const slot=(p,x,y0,y1,z)=>k.put(p,k.rbox(3.2,y1-y0,.15,1.6,dk,.01),x,(y0+y1)/2,z);
 const vf=new T.Group;for(let i=0;i<12;i++)slot(vf,-61.2+7.77*i,5.4,34.4,0);k.put(f,vf,0,0,.02);k.part('vent',vf,{zoom:7,n:[0,0,1]});
 const q={color:W};t('DC',70,35.8,2.3,q);t('AC 41',74.3,4.6,2.2,q);
 const lamps=new T.Group;[31.4,24.2,17,9.8].forEach((y,i)=>{t(''+(i+1),66.1,y,2.3,q);k.put(lamps,k.cyl(1.8,1,'#8a5a14',{top:1.5}),70,y,0)});k.put(f,lamps,0,0,.05);k.part('dcled',lamps,{zoom:6,n:[0,0,1]});
 const b=new T.Group;b.add(k.cyl(4.3,2.2,'#141516',{top:4.1}));N.power(b,0,-.2,2.26,1.9,'#e0222b');F.P('power',b,91.1,20.4,{press:1});
 F.P('led',k.cyl(1.8,1,'#1d5a26',{top:1.5}),90.7,9.8,{zoom:5,z:.05});
 const on=new T.Group,glow=c=>new T.MeshBasicMaterial({color:c});for(const y of [31.4,24.2,17,9.8]){const c=k.cyl(1.6,.2,'#ff9d14');c.material=glow('#ff9d14');k.put(on,c,70,y,1.05)}{const c=k.cyl(1.6,.2,'#22e04a');c.material=glow('#22e04a');k.put(on,c,90.7,9.8,1.05)}f.add(on);k.extra('on',on);
 /* back */
 const vb=new T.Group;for(let i=0;i<9;i++)slot(vb,-56.4+6*i,2.4,35.3,0);slot(vb,-62.3,2.4,15.4,0);slot(vb,-2.4,2.4,30.4,0);slot(vb,3.7,2.4,15.4,0);k.put(r,vb,0,0,F.z-.05);k.part('fan',vb,{zoom:7,n:[0,0,1]});
 F.B('ant',N.bnc({hex:7.9}),-67.4,22.6);bt('ANT',-67.4,32.3,2.1);bt('RF OUT',-68,12.2,2.1);
 [9.65,29.72,49.78,69.85].forEach((x,i)=>{F.B('in'+(i+1),N.bnc({hex:7.9}),x,22.6);bt('RF IN '+(i+1),x,32.3,2.1);F.bv(x,13.4,15)});F.bl(9.65,69.85,13.4,.35);bt('DC OUT',29.6,10.4,2.1);F.ds(38.2,10.4,3);bt('12V/350mA',47,10.4,2.1);
 F.pol(88.65,32.8);F.dc(88.65,26.3);F.relief(91.8,11.5,1);bt('USE NT 3-1 ONLY',74.6,7,2);bt('DC IN',68.4,4,2);F.ds(74.6,4,3);bt('13,8V/3,4A',82.4,4,2);
 return F.g}
