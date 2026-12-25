/* EMR routers. Frames: ../evertz-shared/emx.js. Card edge after the photo on p. 12, the drawing on p. 14 and the photo of the underside on p. 13. */
function EMRModel(k,id){
 const s=.0235,P=AJAParts(k,s),{u,put,rb,cy,rg,flat,NI,NI2,HOLE,BLK}=P,T=k.T,bx=(w,h,d,m)=>{const b=P.bx(w,h,d,m);b.geometry.translate(0,0,u(d)/2);return b},G=()=>new T.Group,z=mm=>({zoom:u(mm)*2.2}),st=v=>v&&v.l?v:EMR.start,col=(v,i)=>EMR.C[st(v).l[i]||'_'];
 const led=(i,r,c,h)=>{const g=G(),m=k.screen(u(2*r),u(2*r),20,(x,w,hh,v)=>{x.fillStyle=col(v,i);x.fillRect(0,0,w,hh)});m.geometry=new T.CircleGeometry(u(r),20);put(g,m,0,0,h);return g};
 const card=root=>{const q=.113,X=p=>(950-p)*q,PC=P.paint('#07402a',.6),GO=k.mat('#d6a24a',{metalness:.6,roughness:.4}),W=215,D=300,top=G(),bot=G(),Z=p=>-(p-560)*q;
  /* top: y up is z of the group */
  const b=G();b.add(rb(W,D,1.6,2,PC,.1));b.rotation.x=-Math.PI/2;put(root,b,0,0,-D/2);k.part('board',b,z(260));top.position.y=u(1.6);root.add(top);top.rotation.x=-Math.PI/2;root.add(bot);bot.rotation.x=Math.PI/2;
  const on=(g,x,zz,y=0)=>put(top,g,x,-zz,y),part=(i,g,x,zz,e,y)=>{on(g,x,zz,y);k.part(i,g,e)};
  on(rb(44,44,.1,.5,GO),-78,-62,.02);on(rb(70,24,.1,.5,GO),-30,-62,.02);
  for(const[i,p,big]of EMR.LED){const g=G(),w=big?4.4:2;g.add(bx(w,big?2:1.4,.8,P.paint('#e9e6d2',.6)));put(g,k.screen(u(big?2.6:1.5),u(big?1.6:1),14,(x,a,h,v)=>{x.fillStyle=col(v,i);x.fillRect(0,0,a,h)}),0,0,.85);part(i,g,X(p),-2.6,z(26))}
  {const g=G();g.add(rb(15,16,1.6,.4,NI2,.15));put(g,rb(12.6,11,.3,.6,P.dk('#17191b',.5),.05),0,-4,1.6);put(g,rb(12,2,.8,.4,P.dk('#26282b',.5),.1),0,-8,.6);part('sd',g,X(252),-10,z(50))}
  {const g=G();g.add(bx(16,21,13.4,NI));const f=P.rj45(16.4,13.6,'#6b7f2a','#8a5a1c');f.rotation.x=Math.PI/2;put(g,f,0,-10.4,6.8);part('rj',g,X(970),-11,z(60))}
  {const g=G();g.add(bx(7.4,9,8,P.dk('#3a3d40',.5)));const t=G();t.add(cy(3,5,NI2));put(t,cy(1.4,9,NI,{top:1.8}),0,0,5);t.rotation.x=Math.PI/2;put(g,t,0,-4.5,4);part('s3',g,X(1128),-6,z(46))}
  {const g=G();g.add(bx(7.4,9,8,P.dk('#2c2f32',.5)));const t=G();t.add(cy(3,3.4,BLK));put(t,cy(1.8,6,P.paint('#e8e8e4',.5)),0,0,3.4);t.rotation.x=Math.PI/2;put(g,t,0,-4.5,4);part('s2',g,X(1213),-6,z(46))}
  {const g=G();for(let i=0;i<5;i++)put(g,rg(.8,.4,.1,k.mat('#d8d4bc')),(i-2)*2.54,0,0);on(g,X(1350),-8.4,.03)}
  {const g=G();g.add(bx(5,8,12,BLK));for(const[n,i,c]of[[9,'ok','g'],[4,'f','r']]){const l=led(i,1.7,c,1.6),h=G();h.add(cy(1.7,1.5,P.paint(c=='g'?'#2f6b3a':'#7a1f1a',.5)));h.add(l);h.rotation.x=Math.PI/2;put(g,h,0,-4,n)}part('ld34',g,X(1470),-5,z(46))}
  const hdr=(n,rows,jp)=>{const g=G();for(let r=0;r<rows;r++)for(let i=0;i<n;i++){put(g,bx(2.5,2.5,2.5,BLK),(i-(n-1)/2)*2.54,(r-(rows-1)/2)*2.54,0);put(g,bx(.6,.6,8,P.GOLD),(i-(n-1)/2)*2.54,(r-(rows-1)/2)*2.54,0)}if(jp)put(g,bx(5,2.4,5.5,P.dk('#0c0d0e',.5)),(jp-1.5)*2.54-1.27+1.27,0,2.8);return g};
  part('ser',hdr(3,2),X(1533),-5,z(46));{const a=hdr(3,1,1);a.rotation.z=Math.PI/2;part('j48',a,X(1608),-16.5,z(46));const c=hdr(3,1,2);c.rotation.z=Math.PI/2;part('j53',c,X(1608),-26,z(46))}
  {const g=G();g.add(bx(4,10,1.6,BLK));for(const e of[-1,1])for(let i=0;i<8;i++)put(g,bx(1.4,.5,.3,NI),e*2.6,(i-3.5)*1.27,0);on(g,X(1695),-18)}
  {const g=G();g.add(bx(6.2,6.2,3,P.paint('#6b6f72',.5)));put(g,cy(1.7,1.8,P.paint('#f0efe6',.5)),0,0,3);part('s1',g,X(107),-19,z(46))}
  {const g=G();g.add(bx(12,10,6,P.paint('#ecead8',.6)));for(let i=0;i<4;i++)put(g,bx(1.6,3,1.6,P.paint('#fbfaf0',.5)),(i-1.5)*2.54,-4,5);part('s4',g,X(250),-31,z(56))}
  for(const p of[318,364,410])on(cy(1.4,4,P.paint('#f2c522',.5)),X(p),-24);{const g=cy(1.4,4,P.paint('#f2c522',.5));on(g,X(160),-14)}
  {const g=G();g.add(cy(26,3,BLK));put(g,cy(24,8,P.dk('#101113',.6)),0,0,3);put(g,cy(10,1,P.dk('#1b1d20',.5)),0,0,11);for(let i=0;i<9;i++){const h=G(),l=bx(5,13,1,P.dk('#17191b',.6));h.add(l);l.position.y=u(16.5);l.rotation.y=.4;h.rotation.z=i*Math.PI*2/9;put(g,h,0,0,11)}part('cfan',g,X(1010),-52,z(100))}
  {const g=G(),w=P.paint('#ecebe0',.55);const a=P.pl([[0,0],[10,-3],[21,-19],[15,-24],[6,-12],[-7,-8]],5,w);g.add(a);part('eject',g,W/2-11,1,z(80),-1.6)}{const g=G(),a=P.pl([[0,0],[-24,14],[-27,9],[-8,-7],[-4,-19],[3,-19],[7,-6]].reverse(),5,P.dk('#141517',.5));g.add(a);part('lever',g,-W/2+13,-1,z(80),-1.6)}
  {const g=G(),L=147/64;const m=k.screen(u(147),u(1.7),1536,(x,w,h,v)=>{x.fillStyle='#0b4f33';x.fillRect(0,0,w,h);const n=st(v).s;for(let i=0;i<64;i++){x.fillStyle=n[i]=='1'?EMR.C.g:n[i]=='0'?EMR.C.w:'#0b4f33';x.fillRect((i+.18)*w/64,h*.05,w/64*.64,h*.9)}});put(g,m,0,0,.1);put(bot,g,19.5,-2.6,0);k.part('sig',g,z(170))}
  return{W}};
 if(id=='e'){const root=k.group(null,0,0,0),g=G();root.add(g);g.position.set(0,u(24),u(110));card(g);return}
 const F=EMXFrame(k,P,{ru:{a:3,b:3,c:1,d:6}[id],open:id=='b',led:(i,r,c,h)=>led(i,r,c,h)});
 if(id=='a'||id=='b'){F.plate(1,4,'C','EMR-RP4-64C');F.plate(5,1,'blank','')}
 if(id=='c')F.plate(1,2,'C','EMR-RP2-32C');
 if(id=='d'){F.plate(1,4,'F','EMR-RP4-64F');F.plate(5,4,'CF','EMR-RP4-32C-32F');F.plate(9,2,'CF','EMR-RP2-16C-16F');F.plate(11,2,'F','EMR-RP2-32F');for(const n of[13,14,15])F.plate(n,1,'blank','')}
 if(id=='b'){const g=G();F.root.add(g);g.position.set(0,u(-10),u(F.D/2-34));card(g)}
}
