/* 3D model of the larger yellobriks. LXQuad(k,{pre,z,top,name,url}) draws one four-channel module (OTX/ORX 1441, 1442, 1A41, 1A42) in mm.
   Outline and places come from the maker's straight-on pictures of the ends and the top, and from the slanted picture for the long side. */
const LXBox=1;
function LXQuad(k,b){
 const W=168.5,D=99.7,H1=21.5,H2=18.5,X0=40.5,X1=149,rx=b.pre;
 // the long side is one plate; both halves draw the same print, the lower one moved up
 const side=(dx,dy)=>(x,q)=>{x.save();x.translate(-dx*q,-dy*q);BrikWord(x,'y',43.6*q,7.2*q,51*q,51*.205*q,0);x.fillStyle=x.strokeStyle='#2f2d2e';x.lineWidth=.6*q;x.strokeRect(109.8*q,8*q,39.6*q,7.7*q);const t=(s,X,Y,h,w,m)=>{x.font=`${w} ${h*q}px Arial,Helvetica,sans-serif`;x.textAlign='center';x.textBaseline='alphabetic';x.fillText(s,X*q,Y*q,m*q)};t(b.name,129.6,14.2,6.6,900,37);t('Made in Germany',129,22,3.2,700,30);if(b.url)t('www.lynx-technik.com',104.6,27,3.4,700,35);x.restore()};
 const T=(x,q)=>(s,X,Y,h,a='center',w=700)=>{x.font=`${w} ${h*q}px Arial,Helvetica,sans-serif`;x.textAlign=a;x.textBaseline='middle';x.fillText(s,X*q,Y*q)};
 const tri=(x,q,X,Y,d)=>{x.beginPath();x.moveTo((X+d*3.6)*q,Y*q);x.lineTo(X*q,(Y-1.8)*q);x.lineTo(X*q,(Y+1.8)*q);x.fill()};
 const act=(x,q)=>{const t=T(x,q),B='#2f2d2e',Y='#fbd90f';for(const[y,l,r]of[[3.1,'3','1'],[8.8,'4','2'],[14.5]]){tri(x,q,4.9,y,-1);tri(x,q,41,y,1);if(l){x.fillStyle=B;x.fillRect(6.3*q,(y-1.85)*q,3.7*q,3.7*q);x.fillRect(35.8*q,(y-1.85)*q,3.7*q,3.7*q);x.fillStyle=Y;t(l,8.15,y+.1,3.2);t(r,37.65,y+.1,3.2);x.fillStyle=B}}t('Fiber Channel',23,4.3,3.3);t('Activity',23,8,3.3);x.fillRect(6.3*q,12.65*q,33.2*q,3.7*q);x.fillStyle=Y;t('Power',23,14.6,3.3);x.fillStyle=B};
 const fib=(x,q)=>{const t=T(x,q),B='#2f2d2e',Y='#fbd90f';t('LC',30.3,4,3,'right');t('Duplex Singlemode',30.3,7,2.1,'right',400);t('Fiber Connection',30.3,9.8,2.1,'right',400);x.fillRect(31.2*q,.6*q,13*q,11.9*q);x.lineWidth=.5*q;x.strokeRect(31.4*q,.8*q,25.4*q,11.5*q);const v=(s,X,d,c)=>{x.save();x.translate(X*q,6.6*q);x.rotate(d*Math.PI/2);x.fillStyle=c;t(s,0,0,3.4);x.restore()};v('COM',34.4,-1,Y);v('UPG',54.2,1,B);x.fillStyle=B;t('Warning',58.4,3.6,3,'left');t('Laser active',58.4,6,2,'left',400);t('whenever',58.4,7.9,2,'left',400);t('powered on!',58.4,9.8,2,'left',400);x.lineWidth=.45*q;x.beginPath();x.moveTo(76.2*q,3.2*q);x.lineTo(71.6*q,11.2*q);x.lineTo(80.8*q,11.2*q);x.closePath();x.stroke();for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?1.6:2.1;x.lineWidth=.2*q;x.beginPath();x.moveTo(76.2*q,8.5*q);x.lineTo((76.2+Math.cos(a)*r)*q,(8.5+Math.sin(a)*r)*q);x.stroke()}x.beginPath();x.arc(76.2*q,8.5*q,.75*q,0,7);x.fill()};
 const ch=[[14.3,1],[33.8,2],[67.6,3],[87.1,4]],y1=v=>H1-v,y2=v=>40-v,L=[['3',21.9,5.2],['4',21.9,11.2],['p2',21.9,17.2],['1',74.9,5.2],['2',74.9,11.2],['p1',74.9,17.2]];
 const up=Brik(k,{pre:rx,same:1,z:b.z,y:-1.5,top:b.top,name:b.name,W,D,H:H1,tie:0,px:3000,
  L:[...ch.map(([x,i])=>['bnc','s'+i,x,y1(14)]),['dc','dc',50.8,y1(12.9)],['loop','tie',50.8,y1(2.3)]],
  R:[['print','label',48.4,y1(11.1),{w:45.9,h:17.4,draw:act}],...L.map(([i,x,y])=>['led',i[0]=='p'?'pw':'l'+i,x,y1(y),{key:rx+(i[0]=='p'?'pw':'l'+i),c:'o',r:1.9}])],
  front:{only:side(0,0),s:[[20.1,y1(11.8)],[160,y1(11.8)]]}});
 Brik(k,{pre:rx,same:1,z:b.z,y:-20,x:(X0+X1)/2-W/2,name:b.name,W:X1-X0,D,H:H2,tie:0,
  L:[['keys','case',50.7,y2(32.2),{w:36.4,h:4.6,r:3.2,c:[-18.2+3.1-.1,-5,11.2-.0,18.2-3.1].map(v=>v)}]],
  R:[['print','label',49.4,y2(30.75),{w:89.8,h:12.7,px:2048,draw:fib}],['stud','case',10.7,y2(30.7)],['stud','case',87.5,y2(30.7)],['lc','com',46,y2(31),{n:1,L:7}],['lc','upg',52.4,y2(31),{n:1,L:7}]],
  front:{only:side(X0,H1),s:[[75.8-X0,y2(29.7)],[126.9-X0,y2(29.7)]],h:[[59-X0,y2(29.4)],[134.3-X0,y2(29.7)]]}});
 return up}
/* LXSlab(k,b): flat passive module with a row of double LC connectors in the front (OCM 184x, 189x, 1800, OSP 181x).
 b.ports [[middle in mm, name left, name right, id left, id right, small text left, small text right]], b.dark 'l' or 'r' = the half with the black print, b.y0 height of the connectors, b.print(x,q,h) = rest of the front print, b.F0 other parts of the front */
function LXSlab(k,b){
 const H=b.H,D=b.D||110,B='#2f2d2e',Y='#fbd90f',l=b.dark!='r',hw=b.hw||12.1;
 const tx=(x,q)=>(s,X,Yy,h,c,o={})=>{x.save();x.translate(X*q,Yy*q);if(o.up)x.rotate(-Math.PI/2);x.fillStyle=c;x.font=`${o.w||700} ${h*q}px Arial,Helvetica,sans-serif`;x.textAlign=o.a||'center';x.textBaseline='middle';x.fillText(s,0,0,o.m?o.m*q:undefined);x.restore()};
 const only=(x,q)=>{const t=tx(x,q),R=(X,Yy,w,h,c=B)=>{x.fillStyle=c;x.fillRect(X*q,Yy*q,w*q,h*q)};if(b.print)b.print(R,t,B,Y,x,q);
  for(const[c,n1,n2,,,s1,s2]of b.ports){const m=c-.1*(l?1:-1);R(l?m-hw:m,b.t0||1.5,hw,b.th||H-3);const y=b.ly||3.9,h=b.lh||2.7;if(n1)t(n1,c-(b.lx||6),y,h,l?Y:B,{m:hw-2});if(n2)t(n2,c+(b.lx||6),y,n2=='(n.c)'?h*.75:h,l?B:Y,{m:hw-2});
   if(s1)t(s1,c-(b.sx||8.9),b.sy||H-3.2,b.sh||2.4,l?Y:B,{up:b.sup,w:b.sw||400});if(s2)t(s2,c+(b.sx||8.9),b.sy||H-3.2,b.sh||2.4,l?B:Y,{up:b.sup,w:b.sw||400})}};
 const R0=Brik(k,{top:b.top,name:b.name,W:b.W,D,H,tie:0,px:3000,z:b.z,L:b.L,R:b.R,B:b.B,
  F:[...b.ports.flatMap(([c,,,i1,i2])=>[['lcf',i1,c,b.y0,{w:b.fw||16,h:9.9,bare:!b.fx,sx:b.fx}],['lc',i1,c-3.2,b.y0,{n:1,L:11}],['lc',i2,c+3.2,b.y0,{n:1,L:11}]]),...(b.F0||[])],front:{only}});
 // rack ears and the screws in the lid
 if(b.ears){const P=R0.P,{put}=P,E=P.paint('#d9dcde',.45),g=k.group(null,0,-H/20,0);for(const q of[-1,1]){const e=P.pl?new k.T.Group:0,hole=(x,y)=>P.rr(10,5.6,2.75).map(([a,c])=>[a+x,c+y]);e.add(P.holed(P.rr(21,H,1.5),[hole(0,5.6),hole(0,-5.6)],1.5,E,.1));const s0=P.bx(1.5,H-1,D*.86,E);k.part('mount',e,{zoom:9});put(g,e,q*(b.W/2+10.5),H/2,D/2-1.5);const e2=new k.T.Group;e2.add(s0);k.part('mount',e2,{zoom:9});put(g,e2,q*(b.W/2+.8),H/2,D/2-D*.43-1)}
  for(const[x,y]of b.lid||[]){const c=P.screw(2,.6,'#b9bcbe');k.part('case',c,{zoom:12});c.rotation.x=-Math.PI/2;put(g,c,x-b.W/2,H+.05,y-D/2)}}
 return R0}
