/* Evertz 7867VIPX display cards with rear plate 7867VIPX-RP2 in a 7800FR frame, in mm.
   Rear plate after the photo in figures 2-14 and 3-4 of the VIP-X manual (sizes from Evertz' layout drawing, 250 x 316 px, 1 px = .4103 mm); card edge after figure 8-1. */
function VIPXModel(k,id){
 const w32=id=='v32',plates=w32?[1,6,11]:[1,11],used=plates.flatMap(s=>[0,1,2,3,4].map(i=>s+i));
 E78Model(k,'fr',{used,draw(c){
  const{P,f,r,G,part,scr,sx,Y,print,F,vt,LOGO,rg,z,board,ejector,dled,bnc,IC,EJ,WH,R0,G1,T}=c,{u,put,rb,cy,bx,flat,NI,NI2,HOLE,GOLD}=P,BP=P.dk('#0b0c0d',.7),WT='#e9ebe8';
  /* ---- card ---- */
  const card=t=>{const g=G(),b=board();k.part('card',b,{zoom:z(200),az:.7});g.add(b);
   const tg=G();put(tg,rb(8,6,9,.6,NI2,.2),5,0,-9);put(tg,cy(2.6,2,NI,{seg:20}),5,0,0);const lv=cy(1,9,NI,{seg:14});lv.rotation.x=.38;put(tg,lv,5,0,1);part('tog',g,tg,0,45,0,{zoom:z(60)});
   part('lf',g,dled(G1,1.9),4,38.4,-.6,{zoom:z(60)});
   const ds=G();put(ds,rb(8.6,18.4,7,.4,IC,.1),5.3,0,-7);put(ds,k.screen(u(7),u(16.6),84,(x,w,h)=>{x.fillStyle='#050805';x.fillRect(0,0,w,h);x.save();x.translate(w/2,h/2);x.rotate(Math.PI/2);x.fillStyle='#7dff4a';x.font='700 58px "Courier New",monospace';x.textAlign='center';x.textBaseline='middle';x.fillText('NET',0,4);x.restore()}),5.3,0,.15);part('disp',g,ds,0,25,0,{zoom:z(60)});
   const pb=G();put(pb,rb(8,8.6,9,.5,NI2,.2),5,0,-9);put(pb,cy(1.5,6.4,EJ,{seg:20}),5,0,0);part('push',g,pb,0,11,0,{zoom:z(60)});
   const hd=G();put(hd,rb(6.4,8.4,6,.3,IC,.1),4.6,0,-9);for(let i=0;i<3;i++)for(const e of[0,1])if(!(i!=1&&e))put(hd,cy(.45,7,GOLD,{seg:8}),3.4+e*2.5,(1-i)*2.54,-3);part('ser',g,hd,0,-10,0,{zoom:z(50)});
   part('eject',g,ejector(),0,-35.5,-2,{zoom:z(70)});
   const at=(o,d,y,i,Z)=>{const w=G();w.add(o);w.rotation.y=Math.PI/2;if(i)part(i,g,w,.8,y,-d,{zoom:z(Z),az:1.1});else put(g,w,.8,y,-d)},lb=(o,W,H,d)=>put(o,print(W,H,10,x=>{x.fillStyle=WT;F(x,2.2);d(x)}),0,0,.1);
   const dip=G();dip.add(rb(7.6,12.6,3,.3,P.paint('#1d3f8a',.5),.1));for(let i=0;i<4;i++){put(dip,bx(4.6,2,.2,HOLE),0,4.4-i*2.9,3);put(dip,rb(1.8,1.6,1,.2,WH,.1),-1.3,4.4-i*2.9,3)}lb(dip,16,16,x=>{for(let i=0;i<4;i++)x.fillText(i+1,2.6,3.6+i*2.9)});at(dip,17,22,'dip',95);
   const jp=G();jp.add(bx(3.4,9,2.4,IC));for(let i=-1;i<2;i++)put(jp,cy(.4,6,GOLD,{seg:8}),0,i*2.54,0);put(jp,rb(3,5.2,6,.3,P.paint('#a02018',.5),.1),0,1.27,1);lb(jp,22,18,x=>{x.textAlign='left';x.fillText('RUN',15.6,5);x.fillText('UPGD',15.6,14)});at(jp,49,22,'jup',95);
   for(const[a,b2,d,h]of[[34,34,105,8],[34,34,160,8],[16,16,78,-26],[16,16,205,30],[16,16,205,6],[16,16,205,-18],[12,20,240,20]])at(bx(a,b2,3,IC),d,h);
   const l=G();l.add(P.text(t,3.6,{color:'#e8eae6'}));l.rotation.y=Math.PI/2;put(g,l,.9,-44,-60);return g};
  const nm=w32?'7867VIPX-32x2':id=='v16'?'7867VIPX16x2':'7867VIPX8x2';
  plates.forEach((s,i)=>(w32?[0]:[0,2]).forEach(j=>{const a=card(nm);put(f,a,sx(s+j),2,-6);if(!i&&!j){const b=card(nm);put(f,b,sx(s),2,190);k.extra('out',b);k.extra('out',a,true)}}));
  /* ---- rear plate ---- */
  const q=p=>(p-125)*.4103;
  const pins=G=>{for(let a=0;a<3;a++)for(let b=0;b<8;b++)put(G,bx(1,1,.1,HOLE),-2+a*2,3.2-b*2,5.05);for(const[a,b]of[[-1.3,9],[1.3,9],[-1.3,6.4],[1.3,6.4]])put(G,bx(1.1,1.1,.1,HOLE),a,b,5.05);put(G,bx(5.4,.4,.1,HOLE),0,7.7,5.05);put(G,bx(.4,5.4,.1,HOLE),0,7.7,5.05)};
  const dvi=()=>{const g=G();g.add(rb(10.4,37.9,1,.6,NI,.2));const o=[[-4.3,12.2],[2.6,12.2],[4.4,10.4],[4.4,-10.4],[2.6,-12.2],[-4.3,-12.2]].reverse(),n=o.map(([a,b])=>[a*.88,b*.95]);g.add(P.holed(o,[n],5.4,NI,.2));put(g,P.pl(n,5,P.dk('#151617',.6)));pins(g);for(const e of[-1,1]){const p=G();p.add(cy(2.9,5,NI2,{seg:6}));put(p,cy(1.4,.1,HOLE,{seg:16}),0,0,5);put(g,p,0,e*16.4,.8)}return g};
  const xl=()=>{const g=G(),B=P.dk('#101112',.6);g.add(rb(7.4,49.5,3.4,.6,B,.2));for(const e of[-1,1]){put(g,bx(4,22.6,3,B),0,e*11.8,4);put(g,bx(1.5,21.4,.1,HOLE),0,e*11.8,5.55);for(let i=0;i<20;i++)for(const s of[-1,1])put(g,bx(.5,.45,.1,GOLD),s*.55,e*11.8-10+i*1.05,5.6)}return g};
  const turn=o=>{o.rotation.z=-Math.PI/2;return o};
  plates.forEach((s,pi)=>{const g=G();put(r,g,(879.7-(s+1)*50.05-532.5)*.4103,0,.2);
   g.add(P.pl([[15,1],[249,1],[249,315],[1,315],[1,16]].map(([a,b])=>[q(a),Y(b)]).reverse(),1.4,BP));k.part('vplate',g.children[0],{zoom:z(230)});
   put(g,print(102.6,130,10,x=>{x.save();x.scale(.4103,.4103);x.fillStyle=WT;x.strokeStyle=WT;const t=(s,X,Y,h=7)=>{F(x,h,600);x.fillText(s,X,Y)},v=(s,X,Y,h=7)=>{F(x,h,600);vt(x,s,X,Y)};
    x.lineWidth=1.6;x.strokeRect(41,14,58,18);LOGO(x,70,23.5,17);x.strokeRect(146,14,46,18);F(x,15,800);x.fillText('VIPX',169,23.6);
    for(const[d,X]of[['B',0],['A',100]]){v('DVI-D OUT1'+d,39.5+X,52,6.2);v('DVI-D OUT2'+d,39.5+X,150,6.2);v('ENET2'+d,89+X,59.5);v('ENET1'+d,89+X,107);v('GLINK',89+X,152);v('IN '+d,97+X,152);v('GLINK',89+X,193);v('OUT '+d,97+X,193);v('HD/SDI',89+X,234.5);v('OUT1'+d,97+X,234.5);v('HD/SDI',89+X,275.5);v('OUT2'+d,97+X,275.5);v('GPIO/LTC/SER '+d,43+X,262,6.2);t('7867VIPX '+d,72+X,304,6.6)}
    v('X-LINK IN1',214,79);v('X-LINK IN2',214,238);x.restore()}),0,0,1.5);
   const A=(o,x,y,i,Z=80)=>part(i,g,o,q(x),Y(y),1.4,{zoom:z(Z)});
   for(const[d,X]of[['b',0],['a',100]]){A(dvi(),23.5+X,63,'dvi1'+d,110);A(dvi(),23.5+X,168,'dvi2'+d,110);A(turn(P.rj45(16.4,14)),67.5+X,59.5,'enet2'+d);A(turn(P.rj45(16.4,14)),67.5+X,107,'enet1'+d);A(bnc(),68.5+X,152,'glin'+d);A(bnc(),68.5+X,193,'glout'+d);A(bnc(),68.5+X,234.5,'sdi1'+d);A(bnc(),68.5+X,275.5,'sdi2'+d);const h=G();h.add(rb(13,31,.9,1.4,NI,.2));put(h,turn(P.dsub(15,17.4,12.4)),0,0,.8);A(h,24+X,262,'gpio'+d,90)}
   A(xl(),230,79,'xl1',120);A(xl(),230,238,'xl2',120);
   for(const y of[13,146,171,304]){const o=G();o.add(cy(2.6,3,NI2,{seg:6}));put(o,cy(1.3,.1,HOLE,{seg:16}),0,0,3);put(g,o,q(230),Y(y),1.4)}
   for(const[a,b]of[[24,8],[74,8],[124,8],[174,8],[24,309],[74,309],[124,309],[174,309]])put(g,flat(cy(1.9,.1,P.ink('#c9ccce'),{seg:18})),q(a),Y(b),1.4);for(const[a,b]of[[50,9],[190,9],[50,308],[190,308],[4,80],[4,238],[245,80],[245,238]])put(g,scr(1.7,.7),q(a),Y(b),1.4);
   /* X-LINK cable XLINK-BHP-5: black plug with two thumbscrews, figure 2-10 and 3-3 */
   if(!pi){const c=G();c.add(rb(12,58,20,2,EJ,.5));put(c,rb(10,44,5,1,EJ,.5),0,0,20);const l=P.text('X-LINK',5,{color:'#e8eae6',weight:700});l.rotation.y=Math.PI/2;l.rotation.x=0;const lw=G();l.rotation.set(0,0,Math.PI/2);lw.add(l);lw.rotation.y=Math.PI/2;put(c,lw,6.1,0,10);for(const e of[-1,1]){put(c,cy(2.4,24,NI2,{seg:20}),0,e*25.5+0,1);put(c,cy(3,8,NI,{seg:20}),0,e*25.5,20)}
    const pts=[[0,0,24],[0,-2,48],[0,-30,70],[0,-70,66]].map(p=>new T.Vector3(...p.map(u))),tb=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,u(5.6),16),P.dk('#141516',.9));c.add(tb);part('cable',g,c,q(230),Y(79),6.4,{zoom:z(200)});k.extra('cab',c)}
  });
 }})}
