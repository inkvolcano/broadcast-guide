// Rear modules of the AJA OG-HA5 and OG-Hi5 cards, measured in AJA's photos (12G: cover of the OG-HA5-12G manual, 4K: product photo of the OG-HA5-4K). Loaded after ogcard.js.
// 3-pin audio connector for a screw terminal plug, lying on the board with its pins to the edge; rot turns it
OGCard.rear.weco=(P,k,p,{M,G})=>{const g=G(),{put,bx,rb,cy,NI,HOLE}=P,w=p.w||10.2,h=p.h||8.6;/* upright black shroud, three round pins, slots of the plug lock at the side */
 g.add(rb(h,w,8.4,.25,M.blk,.1));put(g,bx(h-2.6,w-1,.1,HOLE),-1.1,0,8.42);for(let i=-1;i<2;i++){put(g,cy(.55,9.6,NI,{seg:14}),-1.4,i*3.5,.4);put(g,cy(1,.3,NI,{seg:18}),-1.4,i*3.5,8.45);put(g,bx(1.9,1.5,1.6,M.blk),h/2-1,i*3.5,8.4)}return g};
// HDMI jack that stands up on the board; grey: plastic frame around the metal shell (4K module)
OGCard.rear.hdmis=(P,k,p,{M,G,col})=>{const g=G(),{put,rb,bx,rg,NI,HOLE,GOLD}=P,T=k.T,shape=(w,h)=>[[-w/2,h/2],[w/2,h/2],[w/2,-h/2+2.1],[w/2-2,-h/2],[-w/2+2,-h/2],[-w/2,-h/2+2.1]].reverse(),D=p.grey?10.6:8;
 if(p.grey)g.add(P.holed(P.rr(17.4,7.8,.3),[shape(14.6,5.4)],D-.4,col('#38383c',{roughness:.8}),.1));
 put(g,P.holed(shape(14.8,5.6),[shape(13.9,4.7)],D,NI,.05),0,0);put(g,bx(13.6,4.4,.3,HOLE),0,0,.6);put(g,bx(10.8,1,D-2.4,M.blk),0,.5,.6+(D-2.4)/2);
 for(const y of [-.12,1.12]){const l=new T.InstancedMesh(new T.BoxGeometry(P.u(.3),P.u(.1),P.u(4)),GOLD,10),q=new T.Matrix4;for(let i=0;i<10;i++){q.makeTranslation(P.u((i-4.5)*1),P.u(y<0?-.02:1.02),P.u(D-4.2));l.setMatrixAt(i,q)}g.add(l)}
 if(!p.grey)for(const x of [-7.7,7.7])put(g,rb(1.4,3.2,1.2,.3,NI,.1),x,-1.6,0);return g};
// screw that holds the card at the rear module
OGCard.rear.scr=(P,k,p,{G})=>{const g=G(),{put,cy,bx,NI,HOLE}=P;g.add(cy(3,1.3,NI,{seg:28,top:2.6}));for(const a of [0,1])put(g,a?bx(2.6,.5,.05,HOLE):bx(.5,2.6,.05,HOLE),0,0,1.32);return g};
const OGHR=(()=>{const F=[[30.5,72.1],[26,72.1],[25.7,71.3],[25,71.1],[24.6,71.6],[24.6,73.9],[5.8,73.9],[5.8,71.9],[5.5,71.2],[4.6,71],[3.8,71.8],[0,71.8]],B=OGCard.back({}),T=B.outline.slice(0,10),h=OGCard.back;
 const base={W:30.5,H:73.9,top:4.3,id:'rearm',outline:[...T,...F]},edge=[[...T,[30.5,2.8],[0,2.8]],[[0,69.9],[30.5,69.9],...F]],r=1.9;
 return {
 // items: [id for J1, J2], audio L, audio R, hdmi
 v12:{...base,gap:40,dy:-1,dz:12.2,gold:[...edge,[[14.3,2.8],[30.5,2.8],[30.5,19.1],[14.3,19.1]]],cut:[[16.1,4.1,25.4,18.4]],
  holes:[[15,-1.7,1.5,1],[2.7,4.9,r],[9.5,4.9,r],[2.7,17,r],[9.5,17,r],[2.7,31.6,r],[14.4,37,r],[2.7,46.1,r],[11.6,46,r],[12.2,65.8,r],[19.6,65.8,r],[26.9,65.9,r],[25.6,21.4,.7],[24.1,55.7,.6]],
  fid:[[15.6,68.2,1.35],[28.1,3.6,.7]],logo:[[5.7,10.8,12.2,90]],fill:[[22.4,37.3,5.8,17.4]],text:[['109335-R1',13.1,13.6,2.1,90],['J1',10.8,28,1.7],['J2',7.8,44.9,1.7],['J5',16.7,44.1,1.7],['J3',11.5,50.1,1.6],['J4',11.4,60.1,1.6],['MV-2',20.7,38.2,1.3,90],['94V-0',22,37.6,1.3,90],...[22.8,25.8,27.3,30.2].map((y,i)=>['R'+(i+1),25.5,y,1])],rect:[[14.9,45.8,6.3,16],[1.8,48.3,8,9.6],[1.8,58.9,8,9.6]],
  items:[{t:'bnc',id:'j1',x:4.6,y:24.4},{t:'bnc',id:'j2',x:4.6,y:39},{t:'weco',id:'al',x:4.6,y:53.2},{t:'weco',id:'ar',x:4.6,y:64},{t:'hdmis',id:'hdmi',x:18,y:55.1,rot:90},{t:'scr',id:'keep',x:14.4,y:37}]},
 v4:{...base,gap:34,dy:0,dz:-7.6,gold:edge,holes:[[15,-1.7,1.5,1],[27.9,4,r],[2.7,14,r],[2.7,28.4,r],[2.7,42.8,r],[2.7,57.4,r],[27.8,28.1,r],[27.8,46.8,r],[16.3,46.8,r],[14.8,67.2,r],[28.1,67.2,r]],
  fid:[[16.3,4,1.4],[10.5,68.1,1.35],[19.7,25,2.4]],logo:[[28.2,37.2,11.4,90]],text:[['J1',10.8,10.8,1.3],['J4',10.8,54.5,1.3],['J5',10.8,62.8,1.3]],
  items:[...[6.9,21.5,36.1,50.7,65.3].map((y,i)=>({t:'bnc',id:'j'+(i+1),x:4.7,y})),{t:'hdmis',id:'h1',x:22,y:12.9,rot:90,grey:1},{t:'hdmis',id:'h2',x:22,y:37.7,rot:90,grey:1},{t:'weco',id:'a1',x:21.6,y:53.4},{t:'weco',id:'a2',x:21.6,y:64.3}]}}})();

// DVI connector that stands up on the board (OG-ROI-DVI): 24 contacts, the flat blade with four contacts, two screw posts. Blade at +x
OGCard.rear.dvi=(P,k,p,{M,G,col})=>{const g=G(),{put,rb,bx,rg,cy,pl,NI,NI2,HOLE}=P,s=(w,h,c)=>[[-w/2+c,-h/2],[w/2-c,-h/2],[w/2,-h/2+c],[w/2,h/2-.7],[w/2-.7,h/2],[-w/2+.7,h/2],[-w/2,h/2-.7],[-w/2,-h/2+c]],W=col('#e2ddcf',{roughness:.6});
 g.add(rb(34.4,8.8,7,.3,NI,.12));put(g,P.holed(s(21.4,7.4,1.5),[s(20.7,6.7,1.3)],5,NI,.08),0,0,7);put(g,pl(s(20.6,6.6,1.3),4.4,W),0,0,7);
 for(let r=0;r<3;r++)for(let c=0;c<8;c++)put(g,bx(1.15,1.15,.05,HOLE),-8.75+c*1.75,1.75-r*1.75,11.42);
 put(g,bx(4.2,.5,.05,HOLE),7.7,0,11.42);put(g,bx(.4,4,.05,HOLE),7.7,0,11.42);for(const a of [-1,1])for(const b of [-1,1])put(g,bx(1,1,.05,HOLE),7.7+a*1.2,b*1.3,11.42);
 for(const e of [-1,1]){put(g,cy(2.5,2.2,NI2,{seg:6}),e*15,0,7);put(g,rg(2.1,1.35,.3,NI),e*15,0,9.2);put(g,cy(1.35,.06,HOLE),e*15,0,9.22)}return g};
