/* Rear of the older Intinor Direkt receiver SDI. Measured in the labelled photo in Intinor's data sheet of August 2015 (page 2),
   straightened to 1700 x 178 pixels: 4 px = 1 mm. R is the rear face, H and W the size in mm. */
window.IO_REAR=(k,R,W,H,D,m)=>{
 const T=THREE,mm=11/482.6,b=BM(k,11/1324),px=1324/482.6,{put,box,rb,plate,rect,circ,dim,steel,chrome,dark,blk,paper,pan}=m;
 const N=(x,y)=>[(x-850)/4,(89-y)/4],hs=[],hole=(x,y,w,h)=>hs.push(rect(...N(x,y),w/4,h/4));
 for(const [i,x] of [371,402,436].entries())for(const [j,y] of [35,67,105,143].entries())if(j||i<2)hole(x,y,22,j?27:18);
 for(let c=0;c<8;c++)for(const y of [26,55,84])hole(641+27.6*c,y,19,20);
 for(let i=0;i<7;i++)hole(859+28*i,24,18,9);
 for(const y of [28,55,85,113,142])hole(1054,y,18,19);
 for(const [x,y,w,h] of [[1112,35,25,26],[1102,71,43,28],[1102,109,43,28],[1099,147,37,28],[1139,35,10,24],[1139,70,10,28],[1139,108,10,28],[1193,112,62,20],[1237,112,8,20],[1141,147,20,28],[1175,147,26,28],[1210,147,24,28],[1246,147,24,20],[1282,147,26,20],[1319,147,26,20],[1356,147,26,20],[1451,147,75,6],[1534,147,80,8],[1661,132,48,12],[1639,157,22,22],[1672,157,22,22]])hole(x,y,w,h);
 const fan=N(136,93);hs.push(circ(...fan,19.4,48));for(const y of [101,136])hole(567,y,54,25);hole(567,51,56,46);for(const x of [914,989])hole(x,122,52,44);
 {const p=plate(W,H,1.4,steel,hs,.12);put(R,p,[0,0]);k.part('rvents',p,{zoom:12})}
 put(R,box(W-6,H-4,.5,dark),[0,0],-22);
 put(R,box(W-8,4,14,dark),[0,-H/2+3.6],-9);put(R,box(22,12,14,dark),N(1656,140),-9);
 const con=(i,o,p,zoom=5,z=1.3)=>{put(R,o,p,z);k.part(i,o,{zoom})};
 /* fan: white hub, six spokes */
 {const g=new T.Group,bl=[];for(let i=0;i<7;i++){const s=k.shape([[11,-3],[17.8,-7.5],[18.6,0],[17.6,6.2],[11,3.6]].map(p=>p.map(v=>v*mm))),e=new T.ExtrudeGeometry(s,{depth:.8*mm,bevelEnabled:false});e.rotateX(.35);e.rotateZ(i/7*Math.PI*2);bl.push([e,0,0,-6*mm])}g.add(b.merge(bl,b.body('#0e0f10',{roughness:.5})));put(g,k.cyl(11.6*mm,5*mm,dark),[0,0],-5);put(g,k.cyl(11.5*mm,.5*mm,paper),[0,0],.3);
  for(let i=0;i<6;i++){const a=(i*60+27)*Math.PI/180,s=box(9,1.6,1,steel);s.rotation.z=a;put(g,s,[Math.cos(a)*15.3,Math.sin(a)*15.3],0)}put(R,g,fan,.4);k.part('fan',g,{zoom:7,el:.05})}
 for(const p of [[66,15],[200,18],[71,156],[202,156],[37,88],[342,90]])put(R,pan(2.8),N(...p),1.3);for(const p of [[36,31],[35,160]])put(R,k.cyl(1.1*mm,.1*mm,dark),N(...p),1.4);
 /* the earth pin sits on the left in the photo */
 {const g=b.iec(24.8*px,33.4*px);g.children[0].material=k.mat('#0d0e10',{roughness:.6,envMapIntensity:.25});g.rotation.z=Math.PI;con('mains',g,N(272,90),6)}
 for(const p of [[443,30],[1080,29]])put(R,pan(1.7),N(...p),1.3);
 /* two round mini-DIN sockets, green and purple */
 for(const [x,y,c] of [[498,58,'#1c9a72'],[496,122,'#6a5bb5']]){const g=new T.Group,q=k.mat(dim(c,.5),{roughness:.5,envMapIntensity:.2});g.add(k.mesh(b.lathe([[5.6,0],[5.6,1],[5.1,1.6],[4.2,1.6],[4.2,.6],[0,.6]].map(p=>p.map(v=>v*px)),36),q));for(const a of [30,75,150,210,285,330]){const t=a*Math.PI/180;put(g,k.cyl(.55*mm,.12*mm,dark),[Math.cos(t)*2.7,Math.sin(t)*2.7],.62)}put(g,box(1.4,2.4,.15,dark),[0,0],.62);con('ps2',g,N(x,y),4.4,1.2)}
 const rj=(w,h)=>{const g=new T.Group;g.add(b.rj45(w*px,h*px));return g},usb=()=>{const g=new T.Group;g.add(k.frame(14*mm,6.4*mm,2.4*mm,.55*mm,.4*mm,chrome));put(g,box(12.6,5.2,.4,dark),[0,0],-4);put(g,box(11.2,1.9,5,b.body('#0d0e0f')),[0,.8],-3.6);const l=[];for(let i=-1.5;i<2;i++)l.push([b.bx(1.1*px,.3*px,4*px),i*2.3*mm,-.35*mm,-3.4*mm]);g.add(b.merge(l,k.mat('#d9b45a',{metalness:.8,roughness:.3})));return g};
 con('ipmi',rj(14.6,12),N(567,51));for(const y of [101,136])con('usb',usb(),N(567,y),4.4,.4);
 con('ip1',rj(13.4,11.4),N(914,122));con('ip2',rj(13.4,11.4),N(989,122));
 {const g=rb(37,13.4,.25,.5,paper,0);put(R,g,N(959.5,72),1.45);for(const [t,x] of [['IP1',915],['IP2',993]])put(R,k.text(t,{h:4.6*mm,color:'#33383b',w:600}),N(x,70),1.85)}
 const post=()=>{const g=new T.Group,n=new T.CylinderGeometry(2.7*mm,2.7*mm,4*mm,6);n.rotateX(Math.PI/2);put(g,k.mesh(n,chrome),[0,0],2);put(g,k.cyl(1.4*mm,4.1*mm,dark),[0,0]);return g};
 const dee=(w,h,rows,c,male)=>{const g=new T.Group,q=[[-w/2,h*.5],[w/2,h*.5],[w*.44,-h*.5],[-w*.44,-h*.5]].reverse(),S=z=>k.shape(q.map(p=>p.map(v=>v*z*mm)));put(g,rb(w+15,h+3.4,1,1,chrome),[0,0]);g.add(k.ext(S(1),6*mm,chrome,.5*mm));put(g,k.ext(S(.9),.6*mm,k.mat(dim(c,.42),{roughness:.6,envMapIntensity:.15}),0),[0,0],5.7);const l=[];rows.forEach((n,r)=>{for(let i=0;i<n;i++){const e=new T.CylinderGeometry(.5*mm,.5*mm,(male?1.8:.3)*mm,10);e.rotateX(Math.PI/2);l.push([e,(i-(n-1)/2+(rows.length==3&&r==1?-.35:0))*w*.155*mm,((rows.length-1)/2-r)*h*.26*mm,(male?6.6:6.35)*mm])}});g.add(b.merge(l,male?k.mat('#d9b45a',{metalness:.8,roughness:.3}):dark));for(const x of [-1,1])put(g,post(),[x*(w/2+4.1),0],.8);return g};
 con('serial',dee(17,8.4,[5,4],'#0f7a6a',1),N(669,131));con('vga',dee(16,8.2,[5,5,5],'#1f5fd6'),N(813,131));
 /* video card: metal bracket, three BNC sockets, white label strip */
 put(R,rb(96,14.6,1,.4,k.mat(dim('#c4bfb6',.5),{metalness:.6,roughness:.45,envMapIntensity:.6})),N(1402,62),1.35);
 for(const x of [1236,1349,1479])put(R,rb(11.4,12,.2,.3,k.mat(dim('#b5afa6',.5),{metalness:.4,roughness:.6,envMapIntensity:.4}),0),N(x,63),2.4);
 put(R,rb(84.5,10,.25,.4,paper,0),N(1410,120),1.45);
 for(const [i,t,x,l] of [['sdi2','SDI2',1279,1289],['sdi1','SDI1',1402,1410],['bbin','BBin',1529,1534]]){con(i,b.bncs([[0,0]],.8),N(x,58),4.6,2.3);put(R,k.text(t,{h:4*mm,color:'#33383b',w:600}),N(l,120),1.85)}
 put(R,k.frame(2.6*mm,13*mm,.5*mm,.6*mm,.3*mm,steel),N(1159,62),1.3);
 /* black clip that holds the card */
 {const g=new T.Group;g.add(rb(17,27,7,2.4,blk,.6));put(g,rb(8,19,3,1,b.body('#1c1e20',{roughness:.45})),[-4,1.4],6.4);put(R,g,N(1650,64),1.3)}
};
