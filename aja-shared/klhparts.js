/* Parts that the KONA LHe Plus and KONA LHi share: breakout cable (drawing on p. 10 of the KONA LH manual) and the breakout boxes KL-Box and KLHi-Box. Used after konacard.js. */
// yellow capacitor with an orange stripe, black one, and one solder end on each side. L = KONA_FILL; r = 1 stands upright, e = end with the stripe (-1 left or top, 1 right or bottom, 0 none)
const KLH_YEL=(L,x0,y0,x1,y1,{r=0,e=0,z=2.8,col='#94631a'}={})=>{const w=x1-x0,h=y1-y0,m='#a9abaa';L.p('box',x0,y0,x1,y1,{z,col});if(r){const a=w*.2;L.p('box',x0+a,y0-4,x1-a,y0,{z:z*.6,col:m,met:1});L.p('box',x0+a,y1,x1-a,y1+4,{z:z*.6,col:m,met:1});if(e)L.p('box',x0,e<0?y0:y1-h*.16,x1,e<0?y0+h*.16:y1,{z:z+.03,col:'#8f4417'})}else{const a=h*.2;L.p('box',x0-4,y0+a,x0,y1-a,{z:z*.6,col:m,met:1});L.p('box',x1,y0+a,x1+4,y1-a,{z:z*.6,col:m,met:1});if(e)L.p('box',e<0?x0:x1-w*.16,y0,e<0?x0+w*.16:x1,y1,{z:z+.03,col:'#8f4417'})}};
// XLR plug on a cable, pointing to +y, name on the grip
const KLH_XLR=(k,P,t,male)=>{const T=k.T,g=new T.Group,{put,rb,cy,bx,rg,NI,NI2,GOLD,HOLE}=P,B=P.dk('#17181a',.68),up=(o,y)=>{const h=new T.Group;h.add(o);h.rotation.x=-Math.PI/2;h.position.y=P.u(y);g.add(h);return h};
 if(male){up(rg(9.3,8.3,17,NI),6);up(cy(8.3,.6,B,{seg:40}),7);for(const a of [90,210,330]){const c=a*Math.PI/180;const h=up(cy(1.2,12,NI2,{seg:16}),7.6);h.children[0].position.set(P.u(3.6*Math.cos(c)),P.u(3.6*Math.sin(c)),0)}}
 else{up(cy(9.3,17,NI,{seg:44}),6);up(cy(7.6,.3,B,{seg:40}),23);for(const a of [90,210,330]){const c=a*Math.PI/180;const h=up(cy(1.4,.1,HOLE,{seg:16}),23.3);h.children[0].position.set(P.u(3.6*Math.cos(c)),P.u(3.6*Math.sin(c)),0)}put(g,rb(4.4,8,1.4,.8,NI2,.2),0,15,9)}
 up(cy(9.6,28,NI,{seg:44}),-22);up(rg(9.75,9.5,1,NI2),-1);up(rg(9.75,9.5,1,NI2),4.4);
 const pr=[[2.8,-50],[3.6,-49],[4.4,-40],[6.4,-33],[8.6,-27],[9.4,-22]].map(p=>new T.Vector2(P.u(p[0]),P.u(p[1])));const l=k.mesh(new T.LatheGeometry(pr,34),B);l.material.side=T.DoubleSide;g.add(l);
 t.forEach((s,i)=>{const o=P.flat(P.text(s,2.1,{color:'#1b1c1e',w:600}));o.rotation.z=Math.PI;put(g,o,0,-11+i*3.4,9.68)});return g};
/* cable, drawn short: one row of plugs below the card, order as in the drawing. C = result of KONA_CARD, Q = KONA_PART, O = KONA_PART4 */
const KLH_CABLE=(k,P,Q,O,C,{x0,y0,px,py,ref='Ref In',N:N0})=>{const T=k.T,G=()=>new T.Group,{put}=P,cb=G(),gr={};C.cd.add(cb);const h=G();put(cb,h,px,py,6);h.add(O.host());
 const g='#0a5546',b='#12357e',r='#8f1220',d='#1a1b1d',N=N0||[['rs422',d],['vin',g,'Y/CVBS','In'],['vin',b,'Pb/Y','In'],['vin',r,'Pr/C','In'],['vout',g,'Y/G','CVBS Out'],['vout',b,'Pb/B/Y','Out'],['vout',r,'Pr/R/C','Out'],['refin',d,...ref.split('|')],['aain',d,'Audio','Ch 1 In'],['aain',d,'Audio','Ch 2 In'],['aaout',d,'Audio','Ch 1 Out'],['aaout',d,'Audio','Ch 2 Out'],['aesin',d,'AES','1/2 In'],['aesout',d,'AES','1/2 Out']];
 let x=x0;N.forEach(([id,c,...t],i)=>{const rs=id=='rs422',xl=/^a/.test(id),o=rs?Q.d9():xl?KLH_XLR(k,P,t,/out/.test(id)):Q.plug(t,1);if(i==N.findIndex(n=>/^a/.test(n[0])))x+=5;if(!gr[id]){gr[id]=G();cb.add(gr[id])}const hd=G();hd.add(o);o.rotation.z=Math.PI;hd.position.set(P.u(x),P.u(y0+(xl?9:0)),0);gr[id].add(hd);
  const e=xl?y0+58:rs?y0+30:y0+17,hy=py+7-i*1.25,sx=px+38,sy=py+(6-i)*.95,z=5+(i%3)*2.2,top=Math.max(e+22,hy-10-Math.abs(x-sx)*.05);
  cb.add(Q.tube(x>sx+6?[[sx-3,sy,z],[sx+6,sy,z],[(sx+x)/2,Math.max(top,(sy+hy)/2),z*.6],[x-5,top-5,2],[x,e+8,0],[x,e,0]]:[[sx-3,sy,z],[sx+5,sy-1,z],[sx+7,sy-9,z],[(sx+x)/2+4,top-2,z*.7],[x+3,e+14,2],[x,e+7,0],[x,e,0]],rs?2.4:xl?1.9:1.35,c));x+=rs?25:xl?22:17});
 for(const id in gr)k.part(id,gr[id],{zoom:5,press:0})};
/* breakout box, 1 rack unit. X and Y in points of AJA's straight photo of the front (f points = 1 mm). build(H) draws the front with helpers */
const KLH_BOX=(k,P,root,{y,f,cx,cy:cy0,col,ear=[437.5,482.6],D=90,back},build)=>{const T=k.T,G=()=>new T.Group,{put,rb,cy,bx,rg,NI,NI2,HOLE}=P,X=x=>(x-cx)/f,Y=v=>(cy0-v)/f,H=43.6,W=ear[0],E=ear[1],B=k.group(root,0,y,0),sh=P.paint(col,.6),wh='#e9ecea',side=(z,ry)=>{const g=G();g.rotation.y=ry;g.position.z=P.u(z);B.add(g);return g},F=side(D/2,0),R=side(-D/2,Math.PI);
 const body=G();put(body,rb(W,H,D,.8,sh,.3),0,0,-D/2);B.add(body);k.part('kbox',body,{zoom:14,press:0});
 for(const e of [-1,1]){const w=(E-W)/2,al=k.mat('#9a9c9c',{metalness:.8,roughness:.42});put(B,P.holed(P.rr(w,H,2.5),[P.rr(9.4,6.4,3.2,e*2.6,15.9),P.rr(9.4,6.4,3.2,e*2.6,-15.9)],3,al,.2),e*(W/2+w/2),0,D/2-3)}
 const H1={X,Y,F,R,G,put,line:(x0,y0,x1,y1,g=F,fx=X,fy=Y)=>put(g,P.outline(Math.abs(fx(x1)-fx(x0)),Math.abs(fy(y0)-fy(y1)),2.6,0,0,.3),(fx(x0)+fx(x1))/2,(fy(y0)+fy(y1))/2,.06),
  tx:(t,x,v,h=1.75,g=F,fx=X,fy=Y)=>put(g,P.flat(P.text(t,h,{color:wh,w:500})),fx(x),fy(v),.08),
  bnc:(id,l,L=15.5)=>{const g=G();for(const [x,v] of l)put(g,P.bnc(L),X(x),Y(v),0);F.add(g);k.part(id,g,{zoom:4,press:0})},
  xlr:(id,l,male)=>{const g=G();for(const [x,v] of l)put(g,male?P.xlrm([[-4,1.4],[4,1.4],[0,-2.6]],0,[[-9.5,10],[9.5,-10]],1):P.xlrf([[-9.5,10],[9.5,-10]]),X(x),Y(v),0);F.add(g);k.part(id,g,{zoom:4,press:0})},
  ds:(id,x,v)=>{const g=G();put(g,rb(20,11.2,.3,.4,NI,.05),0,0,0);put(g,P.dsub(9,17,12.5),0,0,.2);put(F,g,X(x),Y(v),0);k.part(id,g,{zoom:4,press:0})},
  rca:(id,a,b,v)=>{const g=G();put(g,P.rca('#e6e6e2'),X(a),Y(v),0);put(g,P.rca('#6a0c14'),X(b),Y(v),0);F.add(g);k.part(id,g,{zoom:4,press:0})},
  led:(x,v)=>{const g=G();put(g,cy(1.9,.3,NI2,{seg:28}));put(g,cy(1.4,.6,k.mat('#3f7a5c',{roughness:.35}),{seg:28}));put(F,g,X(x),Y(v),0);k.part('k_led',g,{zoom:4,press:0})},
  logo:(x,v,w,g=F,fx=X,fy=Y)=>put(g,AJA_LOGO(k,P,w,{c:'#eef0ee'}),fx(x),fy(v),.06),part:(id,o)=>k.part(id,o,{zoom:4,press:0})};
 build(H1);return B};
// the whole KL-Box, front from AJA's straight photo
const KLH_KLBOX=(k,P,root)=>{
 // ---- KL-Box. Points of the photo enlarged two times; right half: x + 1500, y - 314
 KLH_BOX(k,P,root,{y:-16.4,f:6.108,cx:1500,cy:148,col:'#33353a',ear:[437.5,482.6]},H=>{const {X,Y,F,G,line,tx,bnc,xlr,ds,rca,led,logo}=H,R=x=>x+1500;
  line(225,31,832,258);tx('Analog Audio',752,61);xlr('k_ain',[[306,158],[456,158]]);xlr('k_aout',[[606,158],[755,158]],1);[['Ch. 1 In',304],['Ch. 2  In',454],['Ch. 1 Out',603],['Ch. 2 Out',752]].forEach(([s,x])=>tx(s,x,243));led(212,234);
  line(1119,31,R(102),258);tx('AES/EBU',1424,62);tx('Audio',1424,79);xlr('k_aesin',[[1199,158]]);xlr('k_aesout',[[1348,158]],1);bnc('k_aesb',[[R(24),86],[R(24),184]]);[['Ch. 1/2 In',1198],['Ch. 1/2 Out',1346],['Ch. 1/2',R(22)]].forEach(([s,x])=>tx(s,x,243));tx('In',R(77),120);tx('Out',R(77),140);
  logo(R(246),60,36.5);line(R(391),33,R(667),258);bnc('k_sdiin',[[R(465),92]]);bnc('k_sdiout',[[R(467),210],[R(597),210]]);tx('1',R(421),146);tx('2',R(635),146);tx('In',R(529),135);tx('Out',R(529),155);tx('SDI',R(528),244);
  line(R(668),33,R(772),258);bnc('k_ref',[[R(724),86],[R(722),186]]);tx('Ref Loop',R(719),244);
  line(R(774),33,R(1093),258);bnc('k_vin',[[R(830),86],[R(938),86],[R(1043),86]]);bnc('k_vout',[[R(830),186],[R(935),186],[R(1041),186]]);[['Y/CVBS',824],['Pb/Y',930],['Pr/C',1038]].forEach(([s,x])=>tx(s,R(x),236));for(const x of [878,985]){tx('In',R(x),120);tx('Out',R(x),140)}
  line(R(1095),33,R(1306),144);ds('k_rs',R(1199),88);tx('RS-422',R(1199),129);line(R(1095),147,R(1306),258);rca('k_rca',R(1156),R(1247),192);tx('Ch. 1(L)',R(1153),236);tx('Ch. 2(R)',R(1246),236)});};
