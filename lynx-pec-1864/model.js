/* LYNX Technik yellobrik PEC 1864, in mm. Traced from the drawing on p. 7 of the manual (1 mm = 9.52 px of the 260 dpi page): input side and printed top.
   Body 106.7 x 90 x 22; the manual gives 138 x 90 x 22 with connectors. Heights of the parts on the output side are not drawn. */
function PECModel(k){
 const s=.1,P=AJAParts(k,s),{u,put,rb,cy,bx,rg,flat,NI,NI2,HOLE,GOLD}=P,T=k.T,G=()=>new T.Group,z=v=>({zoom:u(v)}),YL=P.paint('#e39c00',.6),W=106.7,D=90,H=22,part=(i,g,o,x,y,Z,o2)=>{k.part(i,o,o2);put(g,o,x,y,Z);return o};
 const root=k.group(null,0,u(-11),0);
 /* body: folded metal case with a flat lid line */
 {const b=G(),m=P.pl(P.rr(W,D,1.6),H,YL,.4);m.rotation.x=-Math.PI/2;b.add(m);k.part('body',b,z(220));root.add(b)}
 /* printed top */
 {const f=k.screen(u(W),u(D),2032,(x,w,h)=>{const q=w/1016;x.setTransform(q,0,0,q,0,0);x.fillStyle='#f8c92d';x.fillRect(0,0,1016,857);
  const B='#1b181b',Y='#f8c92d',F=(t,X,Y0,o)=>{x.save();x.translate(X,Y0);if(o.r)x.rotate(o.r*Math.PI/2);x.font=`${o.i?'italic ':''}${o.w||700} ${o.h}px Arial,Helvetica,sans-serif`;x.fillStyle=o.c||B;x.textAlign=o.a||'left';x.textBaseline='alphabetic';x.fillText(t,0,0,o.m);x.restore()},RR=(X,Y0,W0,H0,r,c=B)=>{x.fillStyle=c;x.beginPath();x.moveTo(X+r,Y0);x.arcTo(X+W0,Y0,X+W0,Y0+H0,r);x.arcTo(X+W0,Y0+H0,X,Y0+H0,r);x.arcTo(X,Y0+H0,X,Y0,r);x.arcTo(X,Y0,X+W0,Y0,r);x.fill()},R=(a,b,c,d,e=B)=>{x.fillStyle=e;x.fillRect(a,b,c,d)},A=(...p)=>{x.fillStyle=B;x.beginPath();p.forEach(a=>x.lineTo(...a));x.fill()};
  R(96,17,824,107);RR(96,100,83,164,26);R(96,100,40,164);RR(96,266,83,373,26);R(96,266,40,373);R(16,262,130,7);R(16,633,130,7);RR(16,600,60,170,16);R(16,633,40,40);
  R(837,17,83,300);RR(837,300,83,64,26);R(880,300,40,64);RR(837,366,83,473,26);R(880,366,40,473);R(900,361,98,9);R(900,831,98,9);
  RR(309,252,402,90,34);R(309,316,402,524);R(316,315,389,211,Y);
  A([19,71],[56,38],[56,104]);A([58,71],[95,38],[95,104]);A([19,170],[56,204],[19,237]);A([58,170],[95,204],[58,237]);A([19,280],[93,347],[19,415]);A([19,489],[93,556],[19,624]);R(30,450,66,2);A([19,451],[32,445],[32,457]);
  A([920,156],[957,190],[920,224]);A([996,156],[958,190],[996,224]);A([920,598],[957,632],[920,665]);A([996,598],[958,632],[996,665]);
  R(179,443,75,17);A([251,419],[307,451],[251,484]);R(711,447,70,17);A([778,423],[834,456],[778,488]);
  {let X=192;for(const[v,c,g,W0]of[['LYNX','#fff',900,226],['Technik','#fff',400,258],['AG','#e3001b',900,118]]){x.save();x.font=`${g} 73px Arial,Helvetica,sans-serif`;x.translate(X,96);x.scale(W0/x.measureText(v).width,1);x.fillStyle=c;x.textAlign='left';x.textBaseline='alphabetic';x.fillText(v,0,0);x.restore();X+=W0+(v=='Technik'?28:2)}}
  F('3G/HD/SD SDI and HDMI',507,171,{h:41,w:900,a:'center',m:562});F('H.264 Encoder',507,231,{h:45,w:900,a:'center',m:402});F('Processing',510,295,{h:37,c:Y,a:'center'});
  for(const[a,b,y]of[['Stream and Record','Independent Encoders',354],['Streaming Formats','TS, RTSP, HLS and RTMP',417],['Image Converter','Up/Down/Cross and Region of Interest',483]]){F(a,510,y,{h:29,a:'center'});F(b,510,y+20,{h:18,a:'center',m:345})}
  F('Record to Micro SD',510,571,{h:33,c:Y,a:'center'});F('or Mini-USB',510,612,{h:33,c:Y,a:'center'});
  [['• Start/Stop recording with the record button',324,640],['(push button between audio I/O)',336,663],['• Record Status LED above record button',324,694],['• Attention: insert Micro SD top side down',324,818]].forEach(([t,X,y])=>F(t,X,y,{h:17,c:Y,m:372}));
  [['Red','Recording'],['Green','Ready for recording'],['Yellow','Storage full or incorrectly formatted'],['Off','No Micro SD or Mini-USB detected']].forEach(([a,b],i)=>{F(a,338,718+i*23,{h:17,c:Y,i:1});F(b,402,718+i*23,{h:17,c:Y,i:1,m:292})});
  F('Audio',124,72,{h:40,c:Y,r:1});F('SDI',132,312,{h:40,c:Y,r:1});F('Top',109,335,{h:17,c:Y,r:1});F('HDMI',132,500,{h:40,c:Y,r:1});F('Bottom',109,526,{h:17,c:Y,r:1});F('Status LED',109,408,{h:17,c:Y,r:1,m:92});
  F('Micro SD',46,655,{h:23,c:Y,r:1,m:102});F('Below HDMI',26,658,{h:15,c:Y,r:1,m:98});F('Mini-USB',889,266,{h:34,c:Y,r:-1});F('Ethernet - 10/100/1000',892,784,{h:34,c:Y,r:-1,m:354});
  F('+12V',137,675,{h:19});F('0V',253,675,{h:19});x.strokeStyle=B;x.lineWidth=4;x.beginPath();x.moveTo(186,669);x.lineTo(218,669);x.moveTo(232,669);x.lineTo(250,669);x.stroke();x.beginPath();x.arc(218,669,12,.5,5.8);x.stroke();x.fillStyle=B;x.beginPath();x.arc(218,669,6,0,7);x.fill();
  F('Power LED Status',85,707,{h:17,m:172});[['Green','Power ok',732],['','System ok',748],['Red','Power ok',780],['','System booting',797],['','or system error',814]].forEach(([a,b,y])=>{F(a,85,y,{h:16,i:1});F(b,153,y,{h:16,i:1,m:132})})});
  const g=G();g.rotation.x=-Math.PI/2;g.add(f);k.part('label',g,{...z(150),az:0});put(root,g,0,H+.06,0);
  /* power light and hole for the cable tie */
  const t=G();t.rotation.x=-Math.PI/2;put(root,t,0,H+.1,0);const lg=G();lg.add(P.flat(cy(1.75,.35,P.ink('#1f9a48'),{seg:28})));put(lg,rg(2,1.7,.2,HOLE),0,0,0);part('pled',t,lg,-42.4,-25.2,0,z(70));
  const h=G();h.add(cy(1.6,.12,HOLE,{seg:28}));put(h,rg(2,1.55,.16,NI2),0,0,0);part('tie',t,h,-50.2,-39.2,0,z(70))}
 /* input side: local x runs from the audio end to the DC end, y is up */
 const a=G();a.rotation.y=-Math.PI/2;put(root,a,-W/2-.4,0,0);
 {const ln=P.flat(rg(1,1,.01,HOLE));
  const jack=c=>{const g=G();g.add(rg(2.9,1.8,.7,c));put(g,rg(2.3,1.75,1.3,P.PLB),0,0,0);put(g,cy(1.75,.1,HOLE),0,0,.02);return g};
  part('nu',a,jack(P.paint('#6fae2a',.5)),-37.5,9.9,0,z(60));part('line',a,jack(P.PLB),-23.6,9.9,0,z(60));
  const rb2=G();rb2.add(rb(6.2,5.2,.2,.5,NI2,.05));put(rb2,cy(1.8,3.2,P.PLB,{seg:30}),.1,.6,0);part('recb',a,rb2,-30.6,3.3,0,z(55));
  const led=(i,x,y,c,r=1.6)=>{const g=G(),m=P.ink(c),d=flat(cy(r,.7,m,{seg:26,top:r*.8}));g.add(d);put(g,rg(r+.3,r,.25,HOLE),0,0,0);part(i,a,g,x,y,0,z(55));return m};
  led('recl',-30.5,8.6,'#143d20',1.15);
  const on=(id,c,h=.85)=>{const d=flat(cy(1.18,h,P.ink(c),{seg:26,top:.95}));k.part('recl',d,z(55));put(a,d,-30.5,8.6,0);k.extra(id,d)};on('sd','#34d058');on('rec','#ff3326',1);
  const pc=G();pc.add(cy(.65,.12,HOLE,{seg:20}));put(pc,rg(.95,.62,.12,YL),0,0,0);part('pcy',a,pc,-17.8,5.5,0,z(45));
  part('sdi',a,P.bnc(17),-8.4,13.7,0,z(80));led('hl',1,9.9,'#1f9a48');led('sl',1,15.1,'#1f9a48');
  const ms=G();ms.add(P.holed(P.rr(13.3,2.4,.4),[P.rr(12.2,1.5,.2)],.3,NI2,.05));put(ms,bx(12.2,1.5,.1,HOLE),0,0,.02);part('msd',a,ms,13.1,3.4,0,z(60));
  part('hdmi',a,P.hdmi(),13.5,11,0,z(60));
  const dc=G();dc.add(rg(4.8,3,1.1,P.PLB));put(dc,cy(3,.1,HOLE),0,0,.05);put(dc,cy(1,1.4,NI,{seg:16}),0,0,.1);part('dc',a,dc,35.3,13.9,0,z(65));
  /* micro SD card, contacts up */
  const c=G();c.add(P.pl([[-5.5,-9],[5.5,-9],[5.5,6],[-5.5,6]],.9,P.PLB,.1));const C=G();c.rotation.x=-Math.PI/2;C.add(c);for(let i=0;i<8;i++)put(C,bx(.75,.06,2.4,GOLD),-3.9+i*1.1,.98,4.6);k.part('card',C,z(60));put(a,C,13.1,3,0);k.extra('sd',C)}
 /* output side */
 const b=G();b.rotation.y=Math.PI/2;put(root,b,W/2+.4,0,0);
 {const o=[[-3.4,1.5],[-3.4,-.2],[-2.4,-1.5],[2.4,-1.5],[3.4,-.2],[3.4,1.5]],i=o.map(([x,y])=>[x*.86,y*.72]),g=G();g.add(P.holed(o,[i],.8,NI,.06));g.add(P.pl(i,.1,HOLE));put(g,bx(3.6,.7,.7,P.PLB),0,.1,.05);for(let n=0;n<5;n++)put(g,bx(.3,.08,.6,GOLD),-1.4+n*.7,-.3,.1);part('usb',b,g,25.1,9,0,z(55));
  part('lan',b,P.rj45(16,13.4),-21.4,11,0,z(75));
  /* host adapter with a USB stick */
  const h=G();put(h,rb(10,7,17,1.5,P.PLB,.4),0,0,.6);const cb=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[0,0,17],[0,-1,30],[0,-4.6,44],[0,-4.8,56]].map(p=>new T.Vector3(...p.map(u)))),30,u(1.7),12),P.PLB);h.add(cb);const sk=G();put(sk,rb(16.4,8.4,24,1.6,P.PLB,.4),0,0,0);put(sk,P.stick(24),0,0,24);put(h,sk,0,-4.8,55);k.part('otg',h,{...z(150),az:.5});put(b,h,25.1,9,0);k.extra('usb',h)}
}
