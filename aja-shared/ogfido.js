// Edge connectors of the OG-FiDO cards: fiber module in its cage, and the BNC jacks. Sizes measured in AJA's photos of the cards. Loaded after ogcard.js.
// Parts: sfpm {id:'sfp', kind:'g'|'st'|'s'|'0' (empty), dir:[upper,lower] 'in'|'out'|0, f:[part ids]}, bnce {id, kind:'g'|'s'}. x = left end on the card, y = middle.
OGCard.more=({k,P,M,G,col})=>{const {put,cy,rg,rb,bx,pl,NI,NI2,GOLD,HOLE}=P,T=k.T,u=P.u,CER=P.dk('#e9e6dc',.4),CAST=P.paint('#85888a',.45),BLUE=P.dk('#0c1c86',.5),LBL=P.dk('#0f5fae',.6),DARK=P.dk('#1b1c1e',.4);
 // turns a group that points to +z so that it points to the back of the card, its top away from the board, its +x up
 const lay=(g,z)=>{const h=G();h.add(g);g.applyMatrix4(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));g.position.z=u(z);return h};
 const thread=(g,r,a,b)=>{for(let z=a;z<b-.3;z+=.75)put(g,rg(r,r-.6,.42,NI),0,0,z);put(g,rg(r-.35,r-1.6,b-a,NI),0,0,a)};
 const bay=(g,r,z0,z1)=>{put(g,rg(r,r-.75,z1-z0,NI),0,0,z0);put(g,cy(r-.75,.6,HOLE),0,0,z0);for(const e of [1,-1]){const h=G(),l=cy(.95,1.1,NI,{seg:14});l.rotation.y=e*Math.PI/2;h.add(l);put(g,h,e*(r-.2),0,z1-3.6)}};
 const hole=(g,x,y,z,r)=>put(g,cy(r,.05,HOLE,{seg:20}),x,y,z);
 return {
  sfpm(p){const g=G(),W=14.6,Ht=9.8,LEN=49,cage=G(),st=p.kind=='g'||p.kind=='st';
   // cage: folded steel box, open at the back, with the vent holes in three rows and the spring fingers at the mouth
   put(cage,bx(LEN,W,Ht,NI),LEN/2,0,Ht/2+.4);for(let i=0;i<4;i++)for(const q of [-1,1])hole(cage,4.9+i*7.9,q*4.1,Ht+.41,.85);for(let i=0;i<4;i++)hole(cage,8.9+i*7.9,0,Ht+.41,.85);
   for(const q of [-1,0,1])if(st)for(const d of [-.75,.75])put(cage,bx(5.2,.45,.06,HOLE),39.2,q*4.4+d,Ht+.42);else{put(cage,bx(5.4,2.6,.06,HOLE),43.5,q*4.6,Ht+.42);const f=bx(5.4,1.9,.3,NI2);f.rotation.y=.07;put(cage,f,43.6,q*4.6,Ht+.55)}
   for(let i=0;i<6;i++)for(const q of [-1,1])put(cage,cy(.55,.5,M.tin,{seg:12}),3+i*8,q*(W/2+.35),0);put(cage,bx(.1,W-1.2,Ht-1.2,HOLE),LEN+.02,0,Ht/2+.4);g.add(cage);
   if(p.kind=='0'){const o=G();o.add(cage);if(p.id)k.part(p.id,cage,{zoom:4});return o}/* empty cage */
   const m=G(),B=p.kind=='st'?CAST:st?NI:NI,D=st?7:6.6;put(m,rb(13.2,8.6,D,.3,B,.15),0,0,0);
   if(p.kind=='st'){for(const e of [-1,1]){const h=G();h.add(cy(1.3,.4,NI));put(h,bx(1.6,.32,.05,HOLE),0,0,.4);put(h,bx(.32,1.6,.05,HOLE),0,0,.4);h.rotation.x=-Math.PI/2;put(m,h,e*4.7,4.4,2.6)}put(m,rb(13.4,.5,2.2,.1,LBL,.05),0,4.5,4.6);put(m,rb(15,9.6,.8,.3,CAST,.1),0,-.2,7);const f=G();thread(f,4.7,7.8,10.6);bay(f,4.2,10.4,19);put(f,cy(1.25,7,CER),0,0,10.8);if(p.f?.[0])k.part(p.f[0],f,{zoom:4});m.add(f)}
   else{const face=G();for(const [i,e] of [[0,1],[1,-1]]){const h=G(),o=p.dir?.[i];if(o){put(h,bx(4.9,5.8,.1,HOLE),0,0,.03);put(h,cy(1.25,.5,CER),0,-.3,.04);put(h,rg(1.9,1.3,.12,NI2),0,-.3,.05);put(h,bx(2,1.3,.12,HOLE),0,3.3,.03)}else{put(h,rb(5.3,6.4,1,.3,CAST,.2),0,.1,0);put(h,bx(3.4,.5,.1,NI2),0,1.5,1)}put(m,h,e*3.15,-.2,D);if(o&&p.f?.[i])k.part(p.f[i],h,{zoom:3});
     if(st&&o){const t=P.flat(pl(o=='out'?[[-1.2,-.8],[1.2,-.8],[0,.9]]:[[-1.2,.8],[1.2,.8],[0,-.9]],.05,P.ink('#ffffff'))),q=G();t.rotation.x=Math.PI/2;q.add(t);put(m,q,e*4.2,5.0,6)}}
    if(st){put(m,rb(13.4,.55,2.2,.1,LBL,.05),0,4.5,4.9);for(const e of [-1,0,1])put(m,bx(1.7,.1,1.6,HOLE),e*4.3,4.32,3)}
    else{for(const e of [-1,1]){put(m,bx(.55,.55,8.6,NI2),e*6.5,4.4,.5);put(m,bx(.55,9,.55,NI2),e*6.5,0,8.9)}put(m,bx(13.4,.55,.55,NI2),0,-4.4,8.9);put(m,rb(8.4,1.1,1.7,.35,p.mm?M.blk:BLUE,.2),0,4.5,8.1);for(const e of [-1,1])put(m,bx(1.5,.1,2.2,HOLE),e*3.6,4.32,2.2)}}
   const h=lay(m,Ht/2+.4),o=G();o.add(h);put(g,o,LEN,0,0);if(p.id)k.part(p.id,cage,{zoom:4});return Object.assign(g,{userData:{}})},
  bnce(p){const g=G(),b=G(),z=p.kind=='g'?6.4:6.9;let end;
   if(p.kind=='g'){// jack that lies on the board: dark insulator, round metal body, thread, bayonet end
    put(b,cy(6.55,10.6,DARK),0,0,0);put(g,bx(10.6,13.1,6.4,DARK),5.3,0,3.2);put(b,rg(6.6,4,8.2,NI),0,0,10.4);put(b,rg(6.2,4,2.5,NI),0,0,18.6);thread(b,6.1,21,27);bay(b,4.8,26.8,35.4);put(b,cy(3.1,6.6,P.dk('#eceae2',.6)),0,0,27);put(b,rg(1.1,.5,1,GOLD),0,0,33.6);put(b,bx(1,.3,8.6,M.tin),0,6.5,5.6);
    for(const x of [.4,6.8])for(const q of [-1,1]){put(g,rg(1.25,.75,.08,GOLD),x,q*6,.02);put(g,cy(.75,.6,M.tin,{seg:14}),x,q*6,.02)}}
   else{// jack with a square zinc body behind the edge of the board, its pins lying on the board
    const B0=9,B1=22.6;put(b,rb(14.2,13.4,B1-B0,.4,NI,.2),0,0,B0);put(b,bx(12.2,.1,3.1,HOLE),0,6.72,B0+7.4);put(b,bx(12.2,.12,2.2,NI2),0,6.71,B0+10.8);const hex=Array.from({length:6},(_,i)=>[7.3*Math.cos(i*Math.PI/3),7.3*Math.sin(i*Math.PI/3)]);put(b,rg(7.1,4,.8,NI2),0,0,B1);put(b,pl(hex,2.6,NI,.35),0,0,B1+.8);thread(b,6.1,B1+3.4,B1+6.6);bay(b,4.8,B1+6.4,B1+15.6);put(b,cy(3.1,6.8,P.dk('#eceae2',.6)),0,0,B1+6.6);put(b,rg(1.1,.5,1,GOLD),0,0,B1+13.6);
    for(const q of [-1,1]){put(g,bx(7.4,2,1.6,M.tin),4.6,q*5.2,.9);put(g,cy(1.3,1.7,M.tin,{seg:16}),1.4,q*5.2,.1)}put(g,bx(5.4,1.2,.9,M.tin),5.6,0,.8);put(g,cy(.8,1.2,GOLD,{seg:14}),2.4,0,.1)}
   g.add(lay(b,z));return g}}};
// rear plate of the OG-FiDO cards (2 slots), measured in the photo of figure 9: a printed board with three openings that the connectors of the card stick through
OGCard.fidoRear={W:30.5,H:78.2,id:'rearm',gap:46,dy:1.15,dz:11,outline:[[0,0],[30.5,0],[30.5,78.2],[26.3,78.2],[25.9,77.4],[25,77.4],[24.6,78.2],[5.7,78.2],[5.3,77.4],[4.4,77.4],[4,78.2],[0,78.2]],
 holes:[[14.6,3.2,1.7,1],[12.3,8.6,1.85],[27.5,8.6,1.85],...[20.5,34.3,48.7].map(y=>[8.2,y,1.85]),...[27.8,41.8,56.3].map(y=>[3.7,y,1.85]),[12.5,67.7,1.85],[27.4,67.7,1.85],[20.3,38.4,6.6,1],[20.3,55.7,6.6,1]],
 cut:[[15,13.7,25.5,28.4]],gold:[[[0,0],[30.5,0],[30.5,7.4],[0,7.4]],[[0,75.8],[30.5,75.8],[30.5,78.2],[26.3,78.2],[25.9,77.4],[25,77.4],[24.6,78.2],[5.7,78.2],[5.3,77.4],[4.4,77.4],[4,78.2],[0,78.2]],[[12,11.6],[27.2,11.6],[27.2,61.5],[12,61.5]]],
 logo:[[2.7,15.3,12.4,90]],text:[['OG-FIBER-REAR',5.4,15.4,1.5,90],['J1',9.4,38.4,1.4,90],['J2',9.4,55.7,1.4,90]],items:[]};
