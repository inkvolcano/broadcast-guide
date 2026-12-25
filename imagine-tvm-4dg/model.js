/* TVM-4DG in mm. Front after figure 1-1 (1500 px = 8.50 in), back after figure 2-2, depth 17.75 in. Case shape between them: see `unsure`. */
function TVMModel(k){
 const s=.05,P=AJAParts(k,s),{u,put,rb,cy,bx,rg,fr,flat,NI,HOLE,BLK}=P,T=k.T,W=215.9,H=133.35,D=450.9,root=k.group(null,0,0,0);
 const PAN=P.paint('#6f7276',.75),RIM=P.paint('#5f6265',.7),CASE=P.paint('#7d8184',.7),SUR=P.dk('#5b5e61',.6),KEY=P.dk('#08080a',.45),WH=P.ink('#f3f4f3'),CRM=k.mat('#e9e5df',{roughness:.55,metalness:0}),BLU=P.paint('#0a3f86',.7);
 const f=k.face(root,'left',0,0,u(D/2-14)),r=k.face(root,'right',0,0,-u(D/2)),fx=(x,y)=>[(x-750)/6.948,(462.5-y)/6.948],rx=(x,y)=>[(x-921.5)/5.73,(500.5-y)/5.73];
 const body=rb(203,119,D-13,1.2,CASE,.4);put(root,body,0,0,-D/2);
 put(f,rb(W,H,14,3.7,RIM,.9),0,0,0);const g=k.group(f,0,0,u(14));put(g,rb(W-4,H-4,.35,2.3,PAN,.15));const g1=k.group(g,0,0,u(.36));
 const txt=(t,x,y,h,o)=>{const[a,b]=fx(x,y);put(g1,P.text(t,h,{color:'#ffffff',...o}),a,b,.06)};
 const lines=(x0,y0,x1,y1)=>{const[a,b]=fx((x0+x1)/2,(y0+y1)/2);put(g1,P.outline((x1-x0)/6.948,(y1-y0)/6.948,1.3,0,0,.42),a,b,.05)};
 for(const q of [[113,53,209,292],[115,418,209,821],[1201,53,1293,345],[1201,430,1293,645]])lines(...q);put(g1,flat(bx(11.1,.42,.02,WH)),...fx(163,200),.05);
 txt('INPUTS',162,124,2.1);txt('REF',162,276,2.1);txt('POWER',1424,50,2.1);txt('NAVIGATION',1311,670,2.1);
 /* names */
 const logo=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w*24;c.height=h*24;draw(c.getContext('2d'),c.width,c.height);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return flat(new T.Mesh(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false})))};
 put(g1,logo(30,9,(x,w,h)=>{x.fillStyle='#fff';x.font='400 84px "Barlow Semi Condensed",Barlow,Arial,sans-serif';const L=(t,y,W)=>{x.save();x.scale(W/x.measureText(t).width,1);x.fillText(t,0,y);x.restore()};L('VIDEOTEK',82,680);L('TVM-4DG',186,628)}),...fx(351,55),.06);
 put(g1,logo(28,8,(x,w,h)=>{x.fillStyle='#fff';x.save();x.transform(1,0,-.22,1,0,0);x.font='900 118px "Arial Black",Barlow,Arial,sans-serif';x.fillText('HARRIS',50,112,600);x.restore();x.beginPath();x.moveTo(75,60);x.lineTo(8,184);x.lineTo(122,100);x.fill()}),...fx(1071,871),.06);
 /* screen */
 {const[a,b]=fx(705.5,463);put(g1,fr(140,106.2,1.5,2.7,2.3,P.paint('#666b73',.7)),a,b);const c=k.screen(u(133.9),u(101.2),1280,(x,w,h,S)=>TVM.draw(x,w,h,S&&S.v?S:null));k.part('screen',put(g1,c,...fx(705,462),.12)&&c)}
 /* buttons */
 const key=(id,x,y,t)=>{const o=new T.Group,[a,b]=fx(x,y),R=fr(8.9,6.2,.7,.85,3,SUR);put(g1,R,a,b);put(o,rb(7,4.3,1.1,2.1,KEY,.25));put(o,flat(P.fr(6.5,3.8,.05,.32,1.85,WH)),0,0,1.1);const l=P.text(t,t.length>4?1.25:t.length>3?1.5:t.length>2?1.75:2.05,{color:'#fff',w:700});put(o,l,0,0,1.2);k.part(id,put(g1,o,a,b,.1)&&o,{press:u(.6)})};
 [['a',162,86,'A'],['b',162,161,'B'],['ext',162,236,'EXT'],['hv',162,450,'H/V'],['mag',162,526,'MAG'],['comp',162,601,'COMP'],['gain',162,713,'GAIN'],['zoom',162,788,'ZOOM'],['wfm',1247,86,'WFM'],['vec',1247,161,'VEC'],['time',1247,236,'TIME'],['pict',1247,311,'PICT'],['line',1247,462,'LINE'],['setup',1247,538,'SETUP'],['exit',1247,613,'EXIT'],['pow',1424,86,'O|I']].forEach(q=>key(...q));
 /* knobs */
 for(const[id,y] of [['kc',341],['kv',491],['kh',642]]){const[a,b]=fx(1418,y),o=new T.Group;put(g1,fr(12.8,12.8,.6,1,6.4,SUR),a,b);put(o,cy(5.1,11,CRM,{top:4.8}));for(let i=0;i<30;i++){const t=i*Math.PI/15,q=bx(.35,.5,8.5,CRM);q.rotation.z=t;put(o,q,Math.cos(t)*5.05,Math.sin(t)*5.05,4.6)}k.part(id,put(g1,o,a,b,.1)&&o,{turn:1})}
 const poly=(pts)=>put(g1,flat(P.pl(pts.map(([x,y])=>fx(x,y)).reverse(),.02,WH)),0,0,.05),tri=(x,y,d,n)=>{const q=[[x,y+d*n],[x-6.5,y-d*n],[x+6.5,y-d*n]];poly(d>0?q.reverse():q)};
 tri(1347,475,-1,7);tri(1347,509,1,7);put(g1,flat(bx(.6,4,.02,WH)),...fx(1347,492),.05);{const h=(x,d)=>{const q=[[x+d*8,617],[x-d*5,611],[x-d*5,623]];poly(d>0?q.reverse():q)};h(1360,1);h(1335,-1);put(g1,flat(bx(3.6,.6,.02,WH)),...fx(1347,617),.05)}
 {const m=k.mesh(new T.RingGeometry(u(4.6),u(5.3),24,1,Math.PI-.62,1.24),WH);flat(m);put(g1,m,...fx(1373,340),.06);tri(1349,321,-1,6);tri(1349,360,1,6)}
 /* navigation pad */
 {const[a,b]=fx(1311,787);put(g1,cy(15,.8,BLU,{top:14.6,seg:64}),a,b);const seg=(r0,r1,t,d,z,m)=>{const S=new T.Shape;S.absarc(0,0,u(r1),t-d,t+d,false);S.absarc(0,0,u(r0),t+d,t-d,true);return k.ext(S,u(z),m,u(.15))};
  [['up',Math.PI/2,0],['left',Math.PI,Math.PI/2],['right',0,-Math.PI/2],['down',-Math.PI/2,Math.PI]].forEach(([id,t,r])=>{const o=new T.Group;put(o,seg(8.7,13.3,t,.5,.8,WH));put(o,seg(9.2,12.8,t,.455,1,KEY));const q=flat(P.pl([[-1.3,-1],[1.3,-1],[0,1.4]],.02,P.ink('#a9b8e6')));q.rotation.z=r;put(o,q,11*Math.cos(t),11*Math.sin(t),1.08);k.part('nav',put(g1,o,a,b,.8)&&o,{press:u(.5)})});
  const o=new T.Group;put(o,cy(3.9,.9,WH));put(o,cy(3.45,1.05,BLU));put(o,P.text('ENT',2,{color:'#fff',w:700}),0,0,1.1);k.part('ent',put(g1,o,a,b,.8)&&o,{press:u(.5)})}
 /* back */
 const G=k.group(r,0,0,0),DK=P.ink('#17191a'),rt=(t,x,y,h=2,o)=>put(G,P.text(t,h,{color:'#17191a',w:700,...o}),...rx(x,y),.08),R=(id,o,x,y,z=0)=>k.part(id,put(G,o,...rx(x,y),z)&&o);
 {const m=rb(202.6,118.6,.4,.8,P.paint('#a4a8aa',.75),.1);put(G,m,0,0,-.4);m.receiveShadow=body.receiveShadow=false};
 {const h=[];for(let i=0;i<28;i++)for(let j=0;j<4;j++)h.push(rx(476+i*27.5,247+j*27.6));put(G,P.holes(h,1.65),0,0,.05)}
 {const[x,y]=rx(1413.5,459);put(G,rb(30.8,73.8,.5,.4,P.paint('#a9adaf',.75),.1),x,y,0)}
 for(const[x,y]of[[1281,309],[1281,602]])put(G,P.screw(3.3,1.4,'#b9bdbe'),...rx(x,y));put(G,flat(cy(2.8,.05,HOLE)),...rx(1425,211),.03);
 {const n=cy(3.9,2.2,NI,{seg:6}),[x,y]=rx(416,211);put(G,n,x,y);put(G,cy(1.9,3.4,NI),x,y);const[a,b]=rx(372,569);put(G,cy(1.9,1.4,NI),a,b);put(G,rg(2.8,2.55,.05,DK),...rx(372,615))}
 /* mains inlet and switch: turned upright, as in the drawing */
 {const o=new T.Group;put(o,rb(23,30.4,2.2,2.2,BLK,.4));const hole=[[-8.8,12.4],[4.5,12.4],[8.8,7.6],[8.8,-7.6],[4.5,-12.4],[-8.8,-12.4]].reverse();put(o,flat(P.pl(hole,.05,HOLE)),0,0,2.2);for(const[x,y]of[[-2.4,7],[1.6,0],[-2.4,-7]])put(o,bx(4,1.6,1.4,NI),x,y,2.2);R('ac',o,1408,361,.5);
  const w=new T.Group;put(w,rb(21,14.6,1.8,1,BLK,.3));put(w,rb(16,10.4,.4,.6,HOLE),0,0,1.8);const q=rb(15.4,9.8,2.4,.7,P.dk('#141516',.4),.3);q.rotation.y=.13;put(w,q,0,0,1.6);put(w,P.text('O',3,{color:'#fff'}),-1.9,0,4.4);put(w,P.text('I',3,{color:'#fff'}),4,0,4.1);R('sw',w,1410,591,.5)}
 const by=758;[['ref',443],['ref',538],['mon',641],['sdib',736],['sdib',839],['sdia',934],['sdia',1037]].forEach(([id,x])=>{const o=P.bnc(14);o.scale.set(.86,.86,.9);R(id,o,x,by);put(G,P.screw(2.4,1.1,'#b9bdbe'),...rx(x+40.5,735))});
 for(const[a,b]of[[476,505],[769,806],[967,1004]])put(G,flat(bx((b-a)/5.73,.5,.03,DK)),...rx((a+b)/2,by),.04);
 R('gpi',P.dsub(15,20.6,12.6),1214.5,749);{const o=P.rj45(17,14.8,'#3aa53a','#cdb75a');o.rotation.z=0;R('net',o,1386,746)}
 rt('REF',490,707,2.2);rt('MON',642,707,2.2);rt('B',788,707,2.2);rt('A',986,707,2.2);rt('SDI INPUTS',886,691,2.2);rt('GPI',1214,691,2.2);rt('VFLASH',1386,691,2.2);
 const ln=(x0,y0,x1,y1)=>put(G,flat(bx(Math.max(.55,(x1-x0)/5.73),Math.max(.55,(y1-y0)/5.73),.03,DK)),...rx((x0+x1)/2,(y0+y1)/2),.04);ln(703,691,840,691);ln(932,691,1071,691);ln(703,691,703,710);ln(1071,691,1071,710);
 rt('This device complies with part 15 of the FCC Rules. Operation is\nsubject to the following two conditions: (1) this device may not cause\nharmful interference, and (2) this device must accept any interference\nreceived, including interference that may cause undesired operation.',737,419,1.95,{align:'center',w:500});
 rt('Manufactured under license granted by Technology\nLicensing Corporation, under one or more of\nU.S. Patent Nos. 5,486,869; 5,550,594; 5,754,250.',661,505,1.95,{w:500});rt('This product is covered under one or more\nof the following US patents: 6,069,607; 6,532,024;\n5,166,791; 6,828,981; and others pending.',656,576,1.95,{w:500});
 rt('INPUT:\n115-230V ~\n50-60Hz\n25W MAX\n2.5A MAX',1105,596,1.9);rt('RoHS\nCompliant',941,536,2.5);{const m=k.mesh(new T.RingGeometry(u(6.1),u(6.6),40),DK);flat(m);m.scale.x=1.5;put(G,m,...rx(942,540),.05)}
 rt('AUDIO\nVIDEO\nAPPARATUS\n3JUX',1231,421,1.6);rt('LISTED',1146,440,2.3);{const m=k.mesh(new T.RingGeometry(u(4.2),u(4.8),36),DK);flat(m);put(G,m,...rx(1145,402),.05);rt('UL',1145,401,3.4);rt('C',1110,411,2.4);rt('US',1187,410,2.4);rt('CE',1227,510,4.6,{w:500})}
 {const o=k.mesh(new T.RingGeometry(u(4.9),u(5.6),3),DK);flat(o);o.rotation.z=Math.PI/2;put(G,o,...rx(1104,516),.05);rt('!',1104,513,4)}
}
