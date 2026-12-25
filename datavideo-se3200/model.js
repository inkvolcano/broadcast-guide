/* Datavideo SE-3200 in 3D: keyboard and main unit. The two cases are in case.js. Panel: drawing on page 13; rear: drawing on page 12 and a photo of the rear; keyboard rear: page 14; sizes: page 121. */
function buildSE3200(k){
 const X=p=>(p-996)/4.586,D=p=>311.7-p/4.586;
 const C=SECase(k,{lines:[[-202,D(331),202,D(331)],[-202,D(633),202,D(633)],[-202,75.7,202,75.7],[X(1279),75.7,X(1279),D(633)]]}),{T,u,put,rb,cy,bx,rg,pl,kb,kr,re,tp,krp,rp,on,col,HOLE,BLK,UNIT,STEEL,CHR,tx,sheet,group,button,kx,ky,rx,ry,D0}=C,P=C,L=id=>S=>S.L?.[id]?(id=='bg'?'r':'n'):0;
 const A=439,B=545,up=(id,part,t,a,b,q={})=>button(tp,id,part,t,X(a),D(b),15.4,15.4,L(id),{hs:1.75,...q});
 up('u1','user','USER\n1',156,A);up('u2','user','USER\n2',156,B);up('shift','shift','SHIFT',340,A,{hs:2});up('fs','fs','FS',340,B,{hs:2.3});
 up('menu','menu','MENU',455,A);up('up','arrows','au',547,A,{icon:1});up('enter','enter','ENTER',638,A);up('lt','arrows','al',455,B,{icon:1});up('dn','arrows','ad',547,B,{icon:1});up('rt','arrows','ar',638,B,{icon:1});
 [753,845,937,1029].forEach((a,i)=>{up('g'+(i+1),'keypgm','KEY '+(i+1)+'\nPGM',a,A);up('v'+(i+1),'keypvw','KEY '+(i+1)+'\nPVW',a,B)});[1,2].forEach((n,i)=>up('l'+n,'logo','LOGO\n'+n,1120,[A,B][i]));
 [1235,1327].forEach((a,i)=>{up('g'+(i+5),'dsk','DSK '+(i+1)+'\nPGM',a,A);up('v'+(i+5),'dsk','DSK '+(i+1)+'\nPVW',a,B)});
 up('bg','bg','TRANS\nBG',1561,A);up('rev','rev','REV',1561,B,{hs:2.1});[1653,1745,1837].forEach((a,i)=>{up('e10'+i,'dve','DVE\n'+(i+1),a,A);up(['w1','w2','w32'][i],'wsel',['h1','v1','heart'][i],a,B,{icon:1})});
 const T0=['BLK\nMATTE','1/\nSTILL 1','2/\nSTILL 2','3/\nFLEX'];for(const [r,b,part,q] of [['p',742,'pgm','P'],['q',916,'pvw','Q']])for(let i=0;i<13;i++)button(tp,r+i,part,i<4?T0[i]:String(i),X(156+86.4*i),D(b),16.4,16.4,S=>S[q]?S[q][i]||0:0,{hs:i<4?1.7:2.9});
 for(const [id,t,a,b,part] of [['clip','CLIP',1653,710,'clip'],['mix','MIX',1745,710,'mix'],['wipe','WIPE\nDVE',1837,710,'wipe']])button(tp,id,part,t,X(a),D(b),14.4,14.4,L(id),{hs:t.length>4?1.7:2.1});
 for(const [id,t,a,b] of [['ftb','FTB',1745,808],['cut','CUT',1653,916],['auto','AUTO',1837,916]])button(tp,id,id,t,X(a),D(b),16.4,16.4,L(id),{hs:2.4});
 for(const [b,hi] of [[772,1],[942,0]]){const m=new T.MeshBasicMaterial({color:'#123'}),e=P.flat(rb(5,2.8,.3,.4,m));tp(rb(7,4.4,.1,.6,HOLE),X(1565),D(b),.02);tp(e,X(1565),D(b),.1);k.part('barled',e);on.push(()=>{});on.push(S=>e.material.color.copy(col(S.bar>0&&S.bar<1&&(hi?S.dir>0:!(S.dir>0))?'#f2f4f6':'#33363c')))}

 /* printing on the panel */
 {const x0=-202,d0=70,w=404,h=172;sheet(kb,w,h,.1,0,d0+h/2-D0,g=>{const x=a=>X(a)-x0,y=b=>h-(D(b)-d0),G=(a,b,c,e,n,q)=>group(g,x(a),y(b),x(c)-x(a),y(e)-y(b),n,q),ln=(a,b,c,e)=>{g.beginPath();g.moveTo(x(a),y(b));g.lineTo(x(c),y(e));g.stroke()};
  G(101,378,211,603,'USER',8.4);ln(211,A,340-42,A);G(402,378,692,603,'MENU',9);G(702,378,1175,603,'KEYER',10.4);ln(1076,378,1076,603);g.clearRect(x(1120)-6.6,y(378)-1.4,13.2,2.8);tx(g,'LOGO',x(1120),y(378),1.75,{w:9});G(1184,378,1384,603,'DSK',7);G(1509,378,1895,603,'TRANS EFFECT',24);
  G(100,658,1252,826,'PROGRAM',17);G(100,833,1252,1000,'PREVIEW',16);G(1601,658,1895,984,'TRANSITION',20)},8)}
 sheet(kb,404,30,10.12,0,285-D0,g=>{const y=b=>15-(D(b)-285);tx(g,'datavideo',X(217)+202,y(112),8,{w:42});g.fillStyle='#8fd0f0';g.fillRect(X(1336)+202,y(117),(1481-1336)/4.586,4.8);tx(g,'SE-3200',X(1408)+202,y(128),2.9,{w:24,c:'#1a1c22'});tx(g,'DIGITAL VIDEO SWITCHER',X(1659)+202,y(128),2.9,{w:70})},8);

 /* rear of the keyboard: drawing on page 14 */
 {const g=P.de9();krp(g,370,260);k.part('kcon',g,{el:.75});for(let i=0;i<8;i++){const v=rb(2.4,15.2,.1,1.2,HOLE);krp(v,558+i*23,225,.05);k.part('kvent',v,{el:.75})}krp(P.cross(3),1047,166);
  {const r=new T.Group,q=k.mat('#1a1b1e',{roughness:.4,metalness:0});r.add(rb(16.4,21.6,1.6,.6,BLK,.3));put(r,rb(12,16.6,.1,.4,HOLE),0,0,1.6);const e=k.ext(new T.Shape([[-7.9,0],[7.9,0],[7.9,4.4],[-.2,2],[-7.9,1.2]].map(p=>new T.Vector2(u(p[0]),u(p[1])))),u(11.4),q,u(.2));e.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));e.position.set(u(-5.7),0,u(1.4));r.add(e);krp(r,1575,261);k.part('kpower',r,{el:.75})}
  {const d=new T.Group;d.add(rb(30,28,.8,1,BLK,.2));put(d,rg(5.4,3,3.4,BLK),0,-1,.8);put(d,cy(3,.2,HOLE),0,-1,.8);put(d,cy(1,3,CHR),0,-1,.9);krp(d,1736,261);k.part('kdc',d,{el:.75})}
  {const q=new T.Group;q.add(cy(5.6,1.2,STEEL,{seg:6}));put(q,cy(4.6,9,k.mat('#2a2b2f',{roughness:.5})),0,0,1.2);krp(q,1850,261);k.part('kgnd',q,{el:.75})}
  const w=404;sheet(kr,w,44,.12,0,ky(250),g=>{const x=a=>kx(a)+w/2,y=b=>22-(ky(b)-ky(250));tx(g,'CONSOLE',x(370),y(221),2.1,{w:20});tx(g,'datavideo',x(1160),y(250),5,{w:26});tx(g,'www.datavideo.com',x(1160),y(303),1.9,{w:28});tx(g,'POWER',x(1575),y(197),1.9,{w:11});tx(g,'ON',x(1522),y(238),1.6);tx(g,'OFF',x(1520),y(284),1.6)},8);
  sheet(kr,34,32,1,kx(1736),ky(261),g=>{tx(g,'DC IN 12V',17,27.6,1.9,{w:16});g.beginPath();g.arc(17,6,1.3,.6,5.7);g.stroke();g.beginPath();g.arc(17,6,.45,0,7);g.fill();g.beginPath();g.moveTo(9.6,6);g.lineTo(15.7,6);g.moveTo(17.4,6);g.lineTo(24.4,6);g.stroke();for(const q of [8.2,25.8]){g.beginPath();g.arc(q,6,1.4,0,7);g.stroke()}tx(g,'-',8.2,6,1.6);tx(g,'+',25.8,6,1.6)},8)}

 /* front of the main unit, after the photo; the name is in plain letters */
 sheet(C.fg,150,60,.1,(690-1000)/4.135,(366-160)/4.125,g=>{const x=a=>(a-690)/4.135+75,y=b=>30+(b-160)/4.125;tx(g,'POWER',x(290),y(68),2.3,{w:16});tx(g,'datavideo',x(684),y(160),21,{w:116});g.fillRect(x(433),y(219),(937-433)/4.135,.3);g.fillStyle='#8fd0f0';g.fillRect(x(441),y(237),(586-441)/4.135,6.6);tx(g,'SE-3200',x(513),y(251),3.5,{w:27,c:'#1a1c22'});tx(g,'DIGITAL VIDEO SWITCHER',x(769),y(251),3.4,{w:79})},8);

 /* ---------- rear of the main unit: places from the photo of the rear, 4.625 px per mm ---------- */
 const qx=p=>1002+(p-1000)*4.63/4.6253,qy=p=>407-(414-p)*4.63/4.6,q=(g,a,b,z=0)=>rp(g,qx(a),qy(b),z);
 sheet(re,432,88,.12,0,44,g=>{const x=a=>rx(qx(a))+216,y=b=>88-ry(qy(b)),t=(s,a,b,h=1.75,o)=>tx(g,s,x(a),y(b),h,o),box=(a,b,c,e,n,w,low)=>group(g,x(a),y(b),x(c)-x(a),y(e)-y(b),n,w,{low});
  box(40,34,745,183,'AUDIO IN',21,1);box(752,34,1027,183,'AUDIO OUT',25,1);box(40,203,932,380);g.clearRect(x(746)-11.4,y(203)-1.4,22.8,2.8);t('VIDEO IN',746,203,1.75,{w:20});g.clearRect(x(252)-11.4,y(203)-1.4,22.8,2.8);t('VIDEO IN',252,203,1.75,{w:20});box(939,203,1522,380,'VIDEO OUT',25);g.save();g.setLineDash([1.1,1]);for(const a of [471,565]){g.beginPath();g.moveTo(x(a),y(207));g.lineTo(x(a),y(378));g.stroke()}g.restore();
  [[289,1],[427,2],[565,3],[702,4],[863,1],[1002,2]].forEach(([a,n])=>{t('CH',a,63,1.7,{w:4.8});t(String(n),a,77,1.7)});[[95,9],[202,10],[307,11],[410,12],[1262,1],[1368,2],[1473,3]].forEach(([a,n])=>{t('HDMI',a,302,1.7,{w:8.8});t(String(n),a,316,1.7)});
  t('REF IN',520,222,1.7,{w:10.4});t('REF OUT',520,371,1.7,{w:13.4});[[647,5],[738,6],[831,7],[922,8],[1012,4],[1104,5],[1195,6]].forEach(([a,n])=>t(String(n),a,223,1.7));[[648,1],[738,2],[828,3],[920,4],[1011,1],[1104,2],[1195,3]].forEach(([a,n])=>t(String(n),a,302,1.7));
  t('GPI',1054,105,1.7,{w:5.4});t('OUT',1054,118,1.7,{w:7});g.fillRect(x(1050),y(127),8/4.63,20/4.63);t('RS-232/RS-422',1169,105,1.7,{w:26});t('GPI IN',1340,105,1.7,{w:10});t('TALLY OUT',1559,105,1.7,{w:17});t('ETHERNET',1569,281,1.7,{w:17.4});t('F/W',1665,268,1.7,{w:5.4});t('UPGRADE',1664,281,1.7,{w:15});t('DC IN 12V',1677,390,1.7,{w:15});for(const [d,w] of [[0,20],[5,13],[10,6]]){g.beginPath();g.moveTo(x(1927-w/2),y(383+d));g.lineTo(x(1927+w/2),y(383+d));g.stroke()}g.beginPath();g.moveTo(x(1927),y(361));g.lineTo(x(1927),y(383));g.stroke()},8);
 for(const a of [242,377,515,652]){const g=P.xlr('f3');q(g,a,116);k.part('ain',g)}for(const a of [813,952]){const g=P.xlr('m3');q(g,a,116);k.part('aout',g)}
 {const g=new T.Group;g.add(rg(2.9,1.8,.9,STEEL));g.add(cy(1.8,.1,HOLE));q(g,1053,158);k.part('gpiout',g)}{const g=P.de9();q(g,1167,138);k.part('rs',g)}{const g=P.de9();q(g,1345,138);k.part('gpiin',g)}
 {/* 25 pins, female */const g=new T.Group,sh=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};g.add(P.holed(P.shape(sh(41,11.6,2,2.6)),[sh(38.2,8.7,1.7,1.8).reverse()],3.6,CHR,.35));g.add(pl(sh(38.4,8.9,1.7,1.8),3,k.mat('#141414',{roughness:.6})));for(let i=0;i<25;i++){const a=i<13?-16.6+i*2.77:-15.2+(i-13)*2.77,b=i<13?1.5:-1.4;put(g,rg(.8,.4,.2,P.GOLD),a,b,3);put(g,cy(.4,.1,HOLE),a,b,3.1)}for(const a of [-1,1]){put(g,cy(2.9,2.6,STEEL,{seg:6}),a*23.6,0,0);put(g,rg(2.3,1.35,1.5,CHR),a*23.6,0,2.6);put(g,cy(1.35,.2,HOLE),a*23.6,0,3.2)}q(g,1560,140);k.part('tally',g)}
 {const g=C.fan();q(g,1836,170);k.part('fan',g);for(const a of [1722,1957])for(const b of [57,285])q(C.screw(2.8),a,b)}
 for(const a of [95,202,307,410]){const g=P.hdmi();q(g,a,346);k.part('hin',g)}for(const b of [266,334]){const g=P.bnc(11);g.scale.set(.72,.72,1);q(g,520,b);k.part('ref',g)}
 for(const b of [255,334]){for(const a of [610,701,795,886]){const g=P.bnc(11);q(g,a,b);k.part('sin',g)}for(const a of [977,1070,1160]){const g=P.bnc(11);q(g,a,b);k.part('vout',g)}}
 for(const a of [1262,1368,1473]){const g=P.hdmi();q(g,a,346);k.part('hout',g)}
 {const g=P.rj45();q(g,1569,332);k.part('lan',g)}{const g=cy(1.3,.5,k.mat('#2f9a4a',{roughness:.3}));q(g,1632,346);k.part('led',g)}
 {const g=new T.Group;g.add(k.frame(u(6.6),u(14.2),u(1.1),u(.6),u(.6),STEEL));g.add(rb(5.8,13.4,.1,.3,HOLE));put(g,rb(2,11.4,.9,.2,k.mat('#e9ebec',{roughness:.5})),1.2,0,.1);for(let i=0;i<4;i++)put(g,bx(.2,1.2,.1,P.GOLD),.1,-3.8+i*2.5,.9);q(g,1671,325);k.part('usb',g)}
 {const g=new T.Group;g.add(rb(35.6,22,1.4,.4,STEEL,.1));const e=P.xlr('m4');e.children.filter(c=>Math.abs(c.position.y)>u(9.5)).forEach(c=>e.remove(c));put(g,e,0,0,1.3);for(const d of [-13.4,13.4])put(g,C.screw(2.6),d,0,1.4);q(g,1800,352);k.part('dc',g)}
}
