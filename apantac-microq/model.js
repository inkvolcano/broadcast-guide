/* Apantac Crescent MicroQ, in mm. Front after figure 4-1, back after figure 4-2, top print and side holes after the photos on PDF p. 8 and 10.
   In the photos the case is 3.14 times as wide as high. With the given height of 44.45 mm that is 140 mm; the given 171 x 120 mm fits only with the mounting plate and the connectors. */
function MicroQModel(k){
 const s=.1,P=AJAParts(k,s),{u,put,rb,cy,bx,rg,flat,NI,NI2,HOLE,GOLD}=P,T=k.T,G=()=>new T.Group,z=v=>({zoom:u(v)}),W=140,H=44.45,D=104,AL=P.paint('#8d9092',.5),AL2=P.paint('#75787a',.55),BK=P.paint('#141516',.8),part=(i,g,o,x,y,Z,o2)=>{k.part(i,o,o2);put(g,o,x,y,Z);return o};
 const root=k.group(null,0,u(-22),0);
 const shell=()=>{const g=G();put(g,bx(W-1.5,4.4,D-1.5,BK),0,2.2,0);put(g,rb(W,H-4.4,D,.8,AL,.3),0,4.4+(H-4.4)/2,-D/2);return g};
 {const g=shell();k.part('case',g,z(260));root.add(g)}
 /* top print, read from the back */
 {const BL='#3a2a9c',IK='#3b3f45',top=k.screen(u(W),u(D),2100,(x,w,h)=>{const q=w/1400;x.setTransform(q,0,0,q,0,0);x.fillStyle='#d3d5d5';x.fillRect(0,0,1400,1040);const box=(a,b,c,d,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+c,b,a+c,b+d,r);x.arcTo(a+c,b+d,a,b+d,r);x.arcTo(a,b+d,a,b,r);x.arcTo(a,b,a+c,b,r);x.closePath()};box(52,56,1290,950,16);x.fillStyle='#e6e7e6';x.fill();x.strokeStyle='#aeb1b2';x.lineWidth=3;x.stroke();
  const t=(v,X,Y,hh,o={})=>{x.save();x.translate(X,Y);if(o.r)x.rotate(-Math.PI/2);x.font=`${o.w||600} ${hh}px Arial,Helvetica,sans-serif`;if(o.m)x.scale(o.m/x.measureText(v).width,1);x.fillStyle=o.c||IK;x.textAlign='center';x.textBaseline='middle';x.fillText(v,0,0);x.restore()};
  for(const[v,X]of[['PWR',160],['4',272],['3',384],['2',496],['1',609],['LED 4',718],['LED 3',800],['LED 2',881],['LED 1',962]])t(v,X,v.length>1?116:100,27,{r:1});
  t('5V DC',212,943,27,{r:1});for(let i=0;i<4;i++){const X=338+i*191.5;t('IN '+(i+1),X,900,27,{r:1});x.fillStyle=BL;x.beginPath();x.moveTo(X-15,976);x.lineTo(X+15,976);x.lineTo(X,942);x.fill()}for(const[v,X]of[['AA OUT',1107],['SDI OUT',1229]]){t(v,X,866,27,{r:1});x.fillStyle=BL;x.beginPath();x.moveTo(X-15,924);x.lineTo(X+15,924);x.lineTo(X,958);x.fill()}
  const g=x.createLinearGradient(355,0,160,0);g.addColorStop(0,BL);g.addColorStop(.35,'#6a5cc0');g.addColorStop(1,'#e6e7e6');x.fillStyle=g;x.beginPath();x.moveTo(355,361);x.lineTo(320,361);x.quadraticCurveTo(290,500,156,578);x.quadraticCurveTo(240,638,355,638);x.fill();t('CRESCENT',259,689,32,{m:205});
  x.strokeStyle=BL;x.lineWidth=23;x.lineJoin='round';const y0=432,y1=498,ym=471,L=[X=>[[X,508],[X,y0],[X+88,y0],[X+88,508],0,[X,ym],[X+88,ym]],X=>[[X,508],[X,y0],[X+90,y0],[X+90,ym+4],[X,ym+4]],X=>[[X,508],[X,y0],[X+88,y0],[X+88,508],0,[X,ym],[X+88,ym]],X=>[[X,508],[X,y0],[X+90,y0],[X+90,508]],X=>[[X-14,y0],[X+104,y0],0,[X+45,y0],[X+45,508]],X=>[[X,508],[X,y0],[X+88,y0],[X+88,508],0,[X,ym],[X+88,ym]],X=>[[X+100,y0],[X,y0],[X,y1],[X+100,y1]]];
  L.forEach((f,i)=>{x.beginPath();let m=1;for(const p of f(416+i*128.5)){if(!p){m=1;continue}m?x.moveTo(...p):x.lineTo(...p);m=0}x.stroke()});
  t('3G/HD/SD-SDI/CV FIXED QUAD',855,570,42,{m:710});t('MICRO-Q',858,635,46,{m:365,c:BL,w:800})});
  const g=G();g.rotation.set(-Math.PI/2,0,Math.PI);g.add(top);k.part('print',g,{...z(200),az:Math.PI});put(root,g,0,H+.42,0)}
 /* front */
 const f=G();put(root,f,0,0,D/2+.4);const ins=(m,r=1.35)=>{const g=G();g.add(flat(cy(r,.6,P.ink(m),{seg:24,top:r*.75})));put(g,rg(r+.45,r,.2,P.PLB),0,0,0);return g};
 [-25.9,-17.9,-9.9,-2].forEach((x,i)=>part('led',f,ins('#5f8a4c'),x,16,0,z(75)));part('pwr',f,ins('#5f8a4c'),53,16,0,z(60));
 [9.1,20.1,31.2,42.1].forEach((x,i)=>{const g=G();g.add(cy(2.6,2.6,P.PLB,{seg:32,top:2.35}));part('b'+(i+1),f,g,x,15,0,z(60))});
 /* back */
 const b=G();b.rotation.y=Math.PI;put(root,b,0,0,-D/2-.4);const pr=(t,h,x,y)=>put(b,P.text(t,h,{color:'#3a3d40'}),x,y,.06);
 [-38.6,-19.1,-.1,19].forEach((x,i)=>part('in'+(i+1),b,P.bnc(15.5),x,34.2,0,z(80)));part('sdi',b,P.bnc(15.5),50.8,12.2,0,z(80));
 {const j=G();j.add(rg(3.4,1.9,.9,NI));put(j,cy(1.9,.1,HOLE),0,0,.03);part('aa',b,j,38,37,0,z(60));const d=G();d.add(rg(3.2,2.1,.8,P.PLB));put(d,cy(2.1,.1,HOLE),0,0,.03);put(d,cy(.7,1,NI,{seg:16}),0,0,.05);part('dc',b,d,-50.4,17.7,0,z(60))}
 part('ip',b,P.rj45(17,14),-29.1,18.5,0,z(75));part('gpi',b,P.rj45(17,14,'#8b8d8f','#8b8d8f'),-3.2,18.5,0,z(75));part('hdmi',b,P.hdmi(),21.6,14.8,0,z(65));
 pr('AA OUT',2.1,38,31.4);pr('IP',2.1,-29.1,8.7);pr('GPI',2.1,-3.2,8.7);pr('HDMI',2.1,21.6,8.7);
 /* holes in the sides */
 for(const q of[-1,1]){const a=G();a.rotation.y=q*Math.PI/2;put(root,a,q*(W/2+.42),0,0);const v=G();for(let r=0;r<3;r++)for(let i=0;i<13;i++)put(v,bx(2.4,2.4,.05,HOLE),(i-6)*5.9,18+r*7,0);k.part('vent',v,z(150));a.add(v)}
 /* magnetic plate of the box, lying in front */
 {const g=G(),o=[],hw=62,hd=43;const arc=(sx)=>{for(let i=0;i<=16;i++){const t=(-1+i/8)*.95;o.push([sx*(hw-4+27*Math.cos(t*Math.PI/2)),sx*34*Math.sin(t*Math.PI/2)])}};o.push([hw,-hd]);arc(1);o.push([hw,hd],[-hw,hd]);arc(-1);o.push([-hw,-hd]);const m=P.holed(o,[P.rr(4.6,4.6,2.3,hw+15,0),P.rr(4.6,4.6,2.3,-hw-15,0)],1.5,AL2,.1);m.rotation.x=-Math.PI/2;g.add(m);for(const q of[-1,1])put(g,rb(2*hw,9,1.5,.2,AL2,.1),0,5,q*hd-.7);k.part('plate',g,{...z(300),az:.4});put(root,g,0,0,130);k.extra('plate',g)}
 /* VESA plate, scale from its 75 mm hole pattern; the MicroQ stands on it */
 {const g=G(),o=[[-76,-64],[78,-64],[134,-64],[146,-54],[197,-54],[208,-64],[228,-64],[234,-58],[234,-30],[217,-14],[217,14],[234,30],[234,58],[228,64],[208,64],[197,54],[146,54],[134,64],[-70,64],[-76,58]],hs=[];for(const a of[75,100])for(const p of[-1,1])for(const q of[-1,1])hs.push(P.rr(4.6,4.6,2.3,168+p*a/2,q*a/2));const m=P.holed(o,hs,1.6,P.paint('#85878a',.55),.1);m.rotation.x=-Math.PI/2;g.add(m);for(const q of[-1,1])put(g,rb(92,8,1.4,.2,AL2,.1),4,4,q*56-.7);k.part('vesa',g,{...z(430),az:.5});put(root,g,0,-2,0);k.extra('vesa',g)}
 /* rack tray with a second unit */
 {const g=G();put(g,bx(432,1.4,D,AL2),0,-.8,0);for(const q of[-1,1]){const e=P.holed(P.rr(26,43.7,1),[P.rr(11,6.6,3.2,q*3,15.8),P.rr(11,6.6,3.2,q*3,-15.8)],2,AL,.2);put(g,e,q*228,21.5,D/2-1)}const t=shell();put(g,t,105,0,0);[-25.9,-17.9,-9.9,-2,53].forEach(x=>put(g,ins('#5f8a4c'),105+x,16,D/2+.4));[9.1,20.1,31.2,42.1].forEach(x=>put(g,cy(2.6,2.6,P.PLB,{seg:32}),105+x,15,D/2+.4));k.part('rack',g,z(640));put(root,g,105,0,0);k.extra('rack',g);}
}
