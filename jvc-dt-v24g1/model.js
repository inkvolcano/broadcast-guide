/* 3D model of the JVC DT-V24G1, V20L3G, V21G11, V17G15 and V17G1. Scale: 1 unit = 40 mm.
   Sizes and positions are measured from the vector drawings of JVC's instructions: front, side and rear views on the page with the dimensions,
   the front panel and the rear terminals on their own pages, and the stand. Colours and the outline of the foot come from the photos on JVC's product pages.
   F: millimetres from the left and top of the front. G: millimetres from the left and top of the rear, as you look at the rear.
   d1 depth of the frame, dc depth of the connector panel, d2 depth of the rear cover. */
const U=1/40;
const SIZE={
 24:{W:564,H:408,d1:51.9,dc:75,d2:98.7,scr:[282,192.5,518.4,324],open:[282,192.5,534,327],topL:21,tally:[281.6,11.2],band:[364.4,372.7],bar:372.7,gr:[[16,98],[466,548]],pan:[99.9,463.5],hook:[[3,13],[551,561]],
  kn:[125.7,143.5,161.3,179.4,197.4],ky:388.2,ar:[[222.2,388.4],[237.7,383.5],[237.7,393.4],[253.2,388.4]],menu:[270.7,393.6],a:[285.6,300.5,315.7,330.4],ay:[383.5,393.6],b:[345.2,360.3,375.5,390.2,405.4,420.1],by:388.4,led:[440.3,388.6],pw:[452.2,388.6,10.2,8.4],foot:300,sw:131,br:180,f0:-51.3,f1:191.7,holes:[[5,31],[5,192],[5,355]],lbl:1,
  fl:[47,58,516,405],box:[59,71,503,392],cov:163,rj:[99.5,98.1,116.8,136.5],sdi:[129.4,92.6,109.1,125.6],d9:[99.3,170.1],dvi:[129.4,165.1,28.3,51.3],cap:[108.4,211.4],bx:[104.5,126],by2:[250.3,268.2,286.4,304.3,322.4,340.4],rx:[104.1,118.1,132],ry:[357.6,371.8],
  plate:[391,207.5,493,297],pwr:[414,360.1],ac:[452.9,360.3],sec:[480.2,381.4],boss:[[210.2,173.9],[353.5,173.9]],
  scO:[102,98,1.321],sc:[[120,112],[353,112],[595,112],[828,112],[120,367],[828,367],[120,623],[828,623],[252,183],[364,183],[583,183],[748,183],[252,625],[748,625],[173,207],[307,207],[774,207],[173,441],[307,399],[173,599],[307,606],[294,225],[294,242],[700,597]],sh:[[120,146],[120,162],[120,275],[120,287],[120,445],[120,460],[120,574],[120,586],[828,150],[828,162],[828,275],[828,291],[828,449],[828,460],[828,574],[828,586]]},
 20:{W:477,H:354,d1:52.7,dc:75.4,d2:99,scr:[238.5,165.3,433.4,270.9],open:[238.2,165.5,448.5,273],topL:20.5,tally:[238.6,11],band:[310.5,318],bar:318,gr:[[15,54],[423,462]],pan:[56,420],hook:[[4,14],[463,473]],
  kn:[82.4,100.4,118.2,136.3,154.1],ky:334.6,ar:[[179.2,334.6],[194.6,329.7],[194.6,339.9],[210,334.6]],menu:[227.6,339.9],a:[242.6,257.4,272.6,287.3],ay:[329.7,339.9],b:[302.3,317.3,332.3,347.3,362.3,377],by:334.8,led:[397,334.8],pw:[409.1,334.8,10.3,8.2],foot:300,sw:131,br:181,f0:-51,f1:192,holes:[[5,30],[5,165],[5,300]],lbl:1,
  fl:[3,3,474,351],box:[15,15,462,339],cov:120,rj:[55.6,43.9,62.8,82.7],sdi:[85.8,38.5,55.1,71.3],d9:[55.6,116.3],dvi:[85.6,111.3,28.3,51.3],cap:[64.7,157.5],bx:[60.7,82.3],by2:[196.5,214.5,232.6,250.4,268.7,286.7],rx:[60.5,74.4,88.2],ry:[304,318.1],
  plate:[349.5,153.5,450.6,243],pwr:[371,306.6],ac:[410.1,306.6],sec:[437.4,327.7],boss:[[166.7,119.8],[310.5,119.8]],
  scO:[1141,123,1.356],sc:[[1160,137],[1236,137],[1352,137],[1578,137],[1747,137],[1770,137],[1155,162],[1294,162],[1775,162],[1155,403],[1294,359],[1775,324],[1155,565],[1294,572],[1775,565],[1160,589],[1236,591],[1747,591],[1770,589],[1280,180],[1280,197],[1698,563]],sh:[[1155,173],[1155,184],[1775,173],[1775,184]]},
 21:{W:515,H:347,d1:53,dc:76.5,d2:99.8,scr:[257.2,160,475,267],open:[257,160,492,273],topL:16.5,tally:[256.7,11.2],band:[303,313],bar:313,gr:[[17,100.8],[414,498]],pan:[103.5,410.5],hook:[[4,14],[501,511]],
  kn:[121.3,138.9,156.4,173.8,191.3],ky:327,ar:[[215,327],[227.3,321.4],[227.3,332.2],[239.7,327]],menu:[251.5,332.1],a:[265.6,277.8,289.5,301.2],ay:[321.3,332.1],b:[328.3,340.5,352.2,364.4,376.1],by:321.3,led:[386.4,321],pw:[399.8,326.5,10,7.7],foot:240,sw:119,br:164,f0:-20.2,f1:178.8,holes:[[6.5,50],[6.5,269]],lbl:.84,
  fl:[44.5,39.4,469,344],box:[58,60,456,332],cov:146,rj:[82.8,87.8,106.6,125.9],sdi:[111.8,82.7,98.5,114.5],d9:[81.9,158.9],dvi:[111.8,154.9,19,40.9],cap:[90.9,201.4],bx:[80,101.8],by2:[242.9,260.8,278.7,296.8],rx:[79.5,93.4,110.1,123.8],ry:[318.4],
  plate:[150,136.5,250,225],pwr:[437.3,292.2],ac:[432,251],sec:[422,311.7],boss:[[347,148]],fan:[408.3,100.6],v2:[[378,404],[418,444],151,187],hc:[[25.4,169.5,14,37.5],[185.4,330,14,37.5],[345,490,14,37.5],[21,42,260,332],[472,493,260,332]],sv:[[73,143],[162,232],[250,320]],svz:[[58,70],[84,96]],
  scO:[25,904,1.575],sc:[[47,918],[304,918],[557,918],[813,918],[47,1177],[813,1177],[47,1435],[813,1435],[107,980],[335,978],[509,978],[752,980],[107,1433],[302,1436],[752,1433],[228,1038],[228,1058],[228,1147],[133,1153],[165,1300],[193,1300],[165,1356],[193,1356],[224,1356],[677,1298],[688,1363],[142,1390],[208,1393]],sh:[[47,965],[47,979],[813,965],[813,979],[47,1114],[47,1133],[813,1114],[813,1133],[47,1220],[47,1238],[813,1220],[813,1238],[47,1374],[47,1388],[813,1374],[813,1388]]},
 17:{W:430,H:309,d1:56,dc:79,d2:102,scr:[214.7,144,372.9,209.7],open:[214,143.5,379,212],topL:29,tally:[214.4,12.9],band:[258.5,274],bar:274,gr:[[17.4,58.1],[371.5,412.2]],pan:[62,367.5],hook:[[4,14],[416,426]],
  kn:[79,96.4,113.9,131.4,148.9],ky:288.9,ar:[[172,288.9],[185.5,283.9],[185.5,294.6],[199.1,288.9]],menu:[211.3,294.6],a:[226.4,239.1,252.4,265],ay:[283.4,294.6],b:[279.5,292.4,304.4,318.8,331.6],by:289.1,led:[345,284],dc2:[345,295],pw:[355.8,288.8,9.5,7.7],foot:240,sw:104,br:182,f0:-18,f1:181,holes:[[7,56],[7,230]],lbl:.86,
  fl:[3,3,427,306],box:[15,20,414,297],cov:105,rj:[41,48.1,66.6,86.5],sdi:[70.4,42.5,58.3,74.5],d9:[40.2,119.5],dvi:[70.2,115,19.4,42.3],cap:[49.6,161.7],bx:[38,60.5],by2:[203.8,221.9,239.9,257.8],rx:[38.2,52.4,68.6,82.4],ry:[279.9],
  pwr:[397.2,252.7],ac:[391.4,211.9],sec:[380.9,272],boss:[],fan:[367.3,60.8],v2:[[337,364],[377,404],113,148],sv:[[34,104],[122,191],[210,279]],svz:[[61.6,70]],dcs:[300.7,73.4],dci:[299,142.2],
  scO:[1070,997,1.651],sc:[[1085,1013],[1766,1013],[1084,1491],[1766,1491],[1295,1493],[1214,1071],[1214,1092],[1112,1195],[1211,1189],[1210,1410],[1575,1184],[1686,1348],[1696,1416]],sh:[[1085,1086],[1765,1086],[1085,1169],[1765,1169],[1085,1251],[1765,1251],[1085,1334],[1765,1334],[1085,1417],[1765,1417]]}};
SIZE[15]={...SIZE[17],scr:[215,138.5,382,215],open:[215,138.5,402,229],topL:18.5,tally:[214.5,10.2],band:[259,273],bar:273,ky:287.8,ar:[[172.6,287.8],[185.2,282.8],[185.2,293.5],[197.3,287.8]],menu:[208.7,293.5],a:[223.4,235.2,247.1,258.8],ay:[282.8,293.5],b:[285.6,297.8,309.7,321.5,333.3],by:282.9,led:[343.2,282.9],dc2:[343.2,293.6],pw:[357,287.9,9.8,7.8],kn:[77.6,95.6,113.4,131.4,149.4],svz:[[60,72],[87,98]]};
function buildMon(k,model){
 const T=k.T,PI=Math.PI,S=SIZE[model],W=S.W,H=S.H,DC=!!S.dcs,big=S.fl[0]>=0&&!S.fan,Y0=-H/2;
 const root=k.group(null,0,20*U,60*U),DK=(c,r,o={})=>k.mat(c,{roughness:r,metalness:0,envMapIntensity:.6,...o});
 const body=DK('#3d3f41',.62),bez=DK('#36383a',.6),pan=DK('#333537',.62),dark=DK('#17181a',.6),blk=DK('#0b0c0d',.7),stand=DK('#1a1b1d',.55),key=DK('#8f9394',.45),keyD=DK('#26282a',.5),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),metD=k.mat('#7c8284',{metalness:.7,roughness:.4}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),ink='#d9dcdb';
 const rb=(w,h,d,r,m,b)=>k.rbox(w*U,h*U,d*U,r*U,m,(b??.4)*U),cyl=(r,h,m,s)=>k.cyl(r*U,h*U,m,{seg:s||32}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m),box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m);
 const put=(g,o,x,y,z)=>k.put(g,o,x*U,y*U,z*U),FR=k.face(root,'left',0,0,0),RE=k.face(root,'right',0,0,0);
 const F=(o,x,y,z=0)=>put(FR,o,x-W/2,H/2-y,z),R=(o,x,y,z=0)=>put(RE,o,x,Y0+y,z),txt=(s,h,o={})=>k.text(s,{h:h*U,color:ink,...o}),FT=(s,x,y,h=1.9,o)=>F(txt(s,h*S.lbl*1.08,o),x,y,.95),RT=(s,x,y,h=2.6,z,o)=>R(txt(s,h,o),x,y,(z??Z2)+.25);
 const P=(id,o,q)=>k.part(id,o,q),Z1=S.d1,Z2=S.d2,ZC=S.dc,G=(o,x,y,z)=>put(RE,o,x-W/2,H/2-y,z),GT=(s,x,y,h=2.6,z,o)=>G(txt(s,h,o),x,y,(z??ZC)+.25);
 const many=(pts,geo,m)=>{const o=new T.InstancedMesh(geo,k.mat(m),pts.length),q=new T.Matrix4;pts.forEach((p,i)=>o.setMatrixAt(i,q.makeTranslation(p[0]*U,p[1]*U,(p[2]||0)*U)));o.instanceMatrix.needsUpdate=true;return o},disc=(r,s=10)=>new T.CircleGeometry(r*U,s);

 /* ---------- body: frame with a recess for the panel ---------- */
 const [ox,oy,ow,oh]=S.open,[sx,sy,sw,sh]=S.scr;
 F(rb(W,H,Z1-14,3,body,.8),W/2,H/2,-Z1);
 {const s=new T.Shape,a=W/2*U,b=H/2*U,r=3*U;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.absarc(a-r,-b+r,r,-PI/2,0);s.lineTo(a,b-r);s.absarc(a-r,b-r,r,0,PI/2);s.lineTo(-a+r,b);s.absarc(-a+r,b-r,r,PI/2,PI);s.lineTo(-a,-b+r);s.absarc(-a+r,-b+r,r,PI,PI*1.5);
  const h=new T.Path,cx=(ox-W/2)*U,cy=(H/2-oy)*U,w=ow/2*U,q=oh/2*U;h.moveTo(cx-w,cy-q);h.lineTo(cx-w,cy+q);h.lineTo(cx+w,cy+q);h.lineTo(cx+w,cy-q);h.closePath();s.holes.push(h);const e=k.ext(s,14*U,body,.5*U);F(e,W/2,H/2,-14)}
 /* sloping edge between the frame and the panel */
 {const zf=-1,zb=-9,o=[[ox-ow/2,oy-oh/2],[ox+ow/2,oy-oh/2],[ox+ow/2,oy+oh/2],[ox-ow/2,oy+oh/2]],i=[[sx-sw/2,sy-sh/2],[sx+sw/2,sy-sh/2],[sx+sw/2,sy+sh/2],[sx-sw/2,sy+sh/2]],v=[];const q=(a,za)=>[(a[0]-W/2)*U,(H/2-a[1])*U,za*U];for(let n=0;n<4;n++){const m=(n+1)%4,A=q(o[n],zf),B=q(o[m],zf),C=q(i[n],zb),D=q(i[m],zb);v.push(...A,...C,...B,...B,...C,...D)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const e=k.mesh(g,blk);e.material=e.material.clone();e.material.side=T.DoubleSide;FR.add(e)}
 F(box(ow,oh,1,blk),ox,oy,-13);
 {const s=k.screen(sw*U,sh*U,1536,(c,w,h,st)=>drawScreen(c,w,h,st.cam||{off:false,sync:true}));F(s,sx,sy,-9);P('screen',s,{zoom:W*U*1.05,n:[0,0,1]})}
 /* bezel lines: top strip, band under the panel */
 const line=(x,y,w,h=.5)=>F(box(w,h,.1,blk),x,y,.01);line(W/2,S.band[0],W-4);line(W/2,S.band[1],W-4,1.1);line(W/2,S.topL,W-4);
 for(const [x,y] of S.holes)for(const q of [x,W-x]){F(ring(1.7,.8,.25,metD),q,y,0)}
 /* tally lamp, 1.3 mm proud */
 {const g=new T.Group;g.add(rb(60.5,5.5,1.3,2.7,DK('#d5dad6',.3),.3));const q=k.screen(57*U,3.6*U,128,(c,w,h,st)=>{const t=st.tally;c.fillStyle='#c9cfca';c.fillRect(0,0,w,h);if(t=='half'){c.fillStyle='#e23b3b';c.fillRect(0,0,w/2,h);c.fillStyle='#38b24a';c.fillRect(w/2,0,w/2,h)}else if(t){c.fillStyle=t;c.fillRect(0,0,w,h)}});put(g,q,0,0,1.35);F(g,S.tally[0],S.tally[1],0);P('tally',g,{zoom:5})}

 /* ---------- front panel, page 6 ---------- */
 const barH=H-S.bar,barY=(H+S.bar)/2;F(rb(S.pan[1]-S.pan[0],barH-3,.9,1,pan,.2),(S.pan[0]+S.pan[1])/2,barY+.4,0);
 S.gr.forEach(([a,b],i)=>{const pts=[],st=2.45,n=Math.floor((b-a)/st),rows=Math.floor((barH-8)/st);for(let c=0;c<=n;c++)for(let r=0;r<=rows;r++)pts.push([a+c*st-(a+b)/2,(r-rows/2)*st,.32]);const g=new T.Group;g.add(rb(b-a+3,barH-4,.25,1,pan,.05));g.add(many(pts,disc(.62,8),'#08090a'));F(g,(a+b)/2,barY+.4,0);P('speaker',g,{zoom:6})});
 for(const [a,b] of S.hook){F(rb(b-a,barH-6,.4,1.4,dark,.1),(a+b)/2,barY,0);F(rb((b-a)*.5,barH-10,.5,1.2,blk,.1),(a+b)/2+(a<W/2?-1:1),barY,.1)}
 /* knobs */
 [['volume','VOLUME'],['phase','PHASE'],['chroma','CHROMA'],['bright','BRIGHT'],['contrast','CONTRAST']].forEach(([id,l],i)=>{const x=S.kn[i],y=S.ky,g=new T.Group;g.add(k.tube(5.6*U,4.7*U,0,7.4*U,keyD));for(let q=0;q<26;q++){const a=q/26*2*PI,t=box(.5,.5,6.4,dark);t.rotation.z=a;put(g,t,Math.cos(a)*5.2,Math.sin(a)*5.2,3.4)}put(g,cyl(4.5,.4,DK('#2c2e30',.4)),0,0,7.3);put(g,box(.8,2.2,.2,ink),0,3,7.8);F(ring(6,5.7,.12,DK('#1c1d1f',.6)),x,y,.9);F(g,x,y,.9);P(id,g,{turn:1,zoom:4});
  for(let q=0;q<11;q++){const a=(-120+q*24)*PI/180;F(cyl(.24,.1,ink,8),x+Math.sin(a)*7.2,y-Math.cos(a)*7.2,.9)}FT(l,x,y-9.9);const G=k.screen(3.4*U,3.4*U,48,(c,w,h)=>{c.fillStyle='#333537';c.fillRect(0,0,w,h);c.strokeStyle=c.fillStyle=ink;c.lineWidth=3;const m=24;c.beginPath();if(i==0){c.moveTo(6,38);c.lineTo(42,38);c.lineTo(42,14);c.closePath();c.stroke()}else if(i==1){for(const X of [10,24,38]){c.moveTo(X,38);c.lineTo(X-6,38);c.lineTo(X,20);c.lineTo(X+6,38)}c.stroke()}else{c.arc(m,m,i==3?8:15,0,7);c.stroke();if(i==4){c.beginPath();c.arc(m,m,15,-PI/2,PI/2);c.fill()}if(i==3)for(let q=0;q<8;q++){const a=q*PI/4;c.beginPath();c.moveTo(m+Math.cos(a)*13,m+Math.sin(a)*13);c.lineTo(m+Math.cos(a)*18,m+Math.sin(a)*18);c.stroke()}if(i==2)for(let q=0;q<3;q++){c.beginPath();c.arc(m+Math.cos(q*2.09-1.57)*7,m+Math.sin(q*2.09-1.57)*7,4,0,7);c.fill()}}});F(G,x,y+10,.95)});
 /* buttons; the lamp behind a button lights yellow-green on the photos */
 const btn=(id,x,y,lamp,o={})=>{const g=new T.Group,w=o.w||7,h=o.h||5.2;g.add(k.frame((w+1.1)*U,(h+1.1)*U,.5*U,.5*U,.9*U,dark));const c=new T.Group;put(g,c,0,0,0);c.add(rb(w,h,2.2,.7,o.m||key,.3));if(lamp){const q=k.screen((w-1)*U,(h-1)*U,32,(c2,a,b,st)=>{c2.fillStyle=st.lamps&&st.lamps[lamp]?'#d6ff62':'#9da2a3';c2.fillRect(0,0,a,b)});put(c,q,0,0,2.25)}if(o.tri!=null){const t=new T.Mesh(new T.CircleGeometry(1.5*U,3),new T.MeshBasicMaterial({color:'#e9eceb',toneMapped:false}));t.rotation.z=o.tri;t.userData.ink=1;put(c,t,0,0,2.26)}F(g,x,y,.9);P(id,c,{press:1,zoom:3.6})};
 const [aL,aU,aD,aR]=S.ar;btn('left',...aL,null,{m:keyD,tri:PI});btn('up',...aU,null,{m:keyD,tri:PI/2});btn('down',...aD,null,{m:keyD,tri:-PI/2});btn('right',...aR,null,{m:keyD,tri:0});
 {const x0=aL[0]-6,x1=aR[0]+6.4,y0=aU[1]-8,y1=aD[1]+7.4;for(const [x,y,w,h] of [[(x0+x1)/2,y0,x1-x0,.35],[(x0+x1)/2,y1,x1-x0,.35],[x0,(y0+y1)/2,.35,y1-y0],[x1,(y0+y1)/2,.35,y1-y0]])F(box(w,h,.06,ink),x,y,.92)}
 FT('MUTING',aU[0]+1.6,aU[1]-4.9,1.7);
 btn('menu',...S.menu,null,{m:keyD});FT('MENU',S.menu[0],S.menu[1]-4.5,1.7);
 [['color','COLOR\nOFF'],['one','1:1'],['area','AREA\nMARKER'],['safe','SAFETY\nMARKER']].forEach(([id,l],i)=>{btn(id,S.a[i],S.ay[0],id);FT(l,S.a[i],S.ay[0]-(l.includes('\n')?5.4:4.5),1.5)});
 [['check','SCREENS\nCHECK'],['wide','ASPECT'],['scope','SCOPE'],['tc','T.C.']].forEach(([id,l],i)=>{btn(id,S.a[i],S.ay[1],id);FT(l,S.a[i],S.ay[1]+(l.includes('\n')?5.4:4.6),1.5)});
 const IN=[['sdi1','1','inSDI1'],['sdi2','2','inSDI2'],['dvi','DVI','inDVI'],['compo',S.b[5]?'COMPO.\n/RGB':'COMPO.','inCOMPO'],['video',S.b[5]?'1':'VIDEO','inVIDEO'],...(S.b[5]?[['video2','2','inVIDEO2']]:[])];
 IN.forEach(([id,l,q],i)=>{btn(id,S.b[i],S.by,q);FT(l,S.b[i],S.by-(l.includes('\n')?5.6:4.6),1.6)});
 const bracket=(t,x0,x1,y)=>{const c=(x0+x1)/2,w=t.length*1.1+2;FT(t,c,y,1.6);for(const s of [-1,1]){const e=s<0?x0:x1;F(box(Math.abs(e-c)-w/2,.25,.05,ink),(e+c+s*w/2)/2,y,.92);F(box(.25,1.6,.05,ink),e,y+.8,.92)}};
 bracket('SDI',S.b[0],S.b[1],S.by-7);if(S.b[5])bracket('VIDEO',S.b[4],S.b[5],S.by-7);
 F(box(S.b[1]-S.b[0]+7,.25,.05,ink),(S.b[0]+S.b[1])/2,S.by+4.8,.92);FT('DUAL LINK',(S.b[0]+S.b[1])/2,S.by+7,1.5);
 const led=(id,x,y,f)=>{const g=new T.Group;g.add(ring(1.5,1,.4,dark));const q=k.screen(1.9*U,1.9*U,24,(c,w,h,st)=>{c.fillStyle='#17181a';c.fillRect(0,0,w,h);c.fillStyle=f(st);c.beginPath();c.arc(w/2,h/2,w/2,0,7);c.fill()});put(g,q,0,0,.3);F(g,x,y,.9);P(id,g,{zoom:3})};
 led('powerlamp',...S.led,st=>st.on===false||st.save?'#ff9d2e':'#46d95c');if(S.dc2){led('dclamp',...S.dc2,()=>'#3a3d3e');FT('DC',S.dc2[0],S.dc2[1]-3.4,1.5)}
 F(box(.25,5.6,.05,ink),S.led[0],S.pw[1]-(S.pw[1]-S.led[1])/2-4.6+(S.led[1]-S.pw[1])*.25,.92);F(box(S.pw[0]-4.6-S.led[0],.25,.05,ink),(S.pw[0]-4.6+S.led[0])/2,S.pw[1]-7,.92);
 btn('power',S.pw[0],S.pw[1],null,{w:S.pw[2]-1.4,h:S.pw[3]-1.4,m:keyD});
 {const q=k.screen(8*U,3*U,96,(c,w,h)=>{c.fillStyle='#333537';c.fillRect(0,0,w,h);c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.arc(30,19,10,-PI/2+.6,PI*1.5-.6);c.moveTo(30,4);c.lineTo(30,17);c.moveTo(50,32);c.lineTo(58,5);c.moveTo(74,6);c.lineTo(74,31);c.stroke()});F(q,S.pw[0],S.pw[1]-7,.95)}
 for(const x of [S.pan[0]+3.5,S.pan[1]-3.5])if(!big)F(ring(.9,.5,.1,dark),x,x<W/2?H-5:S.bar+4.4,.9);

 /* ---------- rear: thin flange, box with the connector panel, and the deeper cover beside it ---------- */
 const top=305.5,slab=([x0,y0,x1,y1],z0,z1,m,q=2)=>G(rb(x1-x0,y1-y0,z1-z0,q,m,.6),(x0+x1)/2,(y0+y1)/2,z0),BX=S.box,CV=[S.cov,BX[1],BX[2],BX[3]],bodyR=DK('#303234',.62),wL='#eceeed';
 slab(S.fl,Z1,Z1+1.6,body);slab(BX,Z1+1.6,ZC,bodyR);slab(CV,ZC,Z2,bodyR,4);
 const inR=(r,x,y)=>x>r[0]&&x<r[2]&&y>r[1]&&y<r[3],zAt=(x,y)=>inR(CV,x,y)?Z2:inR(BX,x,y)?ZC:inR(S.fl,x,y)?Z1+1.6:Z1;
 const hexG=(l,x0,x1,y0,y1,s=7.85)=>{const dy=s*.52,n=Math.max(1,Math.round((y1-y0)/dy));for(let r=0;r<=n;r++)for(let x=x0+(r%2?s/2:0);x<=x1+.1;x+=s)l.push([x-W/2,H/2-(y0+r*(y1-y0)/n)])};
 if(S.hc){const l=[];for(const [a,b,c,d] of S.hc)hexG(l,a+2,b-2,c+2,d-2);put(RE,many(l,disc(2.2),'#050506'),0,0,Z1+.12)}
 if(S.fan){const [x,y]=S.fan;G(rb(65,65,3,7,DK('#2b2d2f',.6),1),x,y,Z2);G(rb(57,55,.3,4,dark,.05),x,y,Z2+3);const l=[];hexG(l,x-23,x+23,y-23,y+23,6.7);put(RE,many(l,disc(2.4,12),'#030304'),0,0,Z2+3.4);
  const v=[],[a,b,c,d]=S.v2;for(const q of [a,b])hexG(v,q[0]+1.5,q[1]-1.5,c+1.5,d-1.5,4.2);put(RE,many(v,disc(1.4,8),'#050506'),0,0,Z2+.15)}
 /* side vents, side view. Only the side with the connectors is drawn */
 if(S.sv)S.svz.forEach(([z0,z1],i)=>{const f=k.face(root,'rear',(W/2-(i?S.cov:BX[0]))*U,0,0),l=[];for(const [a,b] of S.sv)for(let r=0;r<15;r++){const y=H/2-(a+2+r*(b-a-4)/14);for(const z of r%2?[(z0+z1)/2]:[z0+1.6,z1-1.6])l.push([z,y])}put(f,many(l,disc(1.8),'#050506'),0,0,.15)});
 const screw=(x,y,r=2.4)=>G(k.screw(r*U),x,y,zAt(x,y)),[sX,sY,sS]=S.scO;for(const [x,y] of S.sc)screw((x-sX)/sS,(y-sY)/sS);for(const [x,y] of S.sh){const a=(x-sX)/sS,b=(y-sY)/sS;G(cyl(1.5,.15,blk,12),a,b,zAt(a,b))}
 for(const [x,y] of S.boss){G(cyl(9.5,1.4,dark),x,y,Z2);G(k.screw(4.4*U),x,y,Z2+1.4)}
 if(S.plate)G(k.frame((S.plate[2]-S.plate[0])*U,(S.plate[3]-S.plate[1])*U,.25*U,.3*U,3*U,blk),(S.plate[0]+S.plate[2])/2,(S.plate[1]+S.plate[3])/2,Z2);
 const hl=(x0,x1,y,z=ZC)=>G(box(Math.abs(x1-x0),.3,.08,wL),(x0+x1)/2,y,z+.05),vl=(x,y0,y1,z=ZC)=>G(box(.3,Math.abs(y1-y0),.08,wL),x,(y0+y1)/2,z+.05),bxl=(x0,y0,x1,y1,z=ZC)=>{hl(x0,x1,y0,z);hl(x0,x1,y1,z);vl(x0,y0,y1,z);vl(x1,y0,y1,z)};
 /* REMOTE: three RJ-45 and one D-sub */
 const [xR,...yR]=S.rj;yR.forEach((y,i)=>{const g=new T.Group;g.add(rb(15.6,15.6,.6,.6,metD,.1));put(g,box(11,11,.3,blk),0,0,.5);put(g,box(6,1.8,.2,blk),0,6.3,.5);for(let q=0;q<8;q++)put(g,box(.45,3.4,.2,gold),-3.6+q*1.03,-3.4,.75);g.rotation.z=PI/2;const id=i?'rs485':'remote';G(g,xR,y,ZC);P(id,g,{zoom:4.5})});
 {const g=new T.Group,[x,y]=S.d9;if(big)g.add(rb(19,37,.6,4,dark,.2));g.add(rb(15,32.5,1,4,big?dark:metD,.2));const d=k.dsub(17*U,8.4*U,9);d.rotation.z=-PI/2;put(g,d,0,0,1);for(const q of [-12.4,12.4])put(g,k.cyl(2.4*U,3*U,met,{seg:6}),0,q,.8);G(g,x,y,ZC);P('rs232',g,{zoom:4.5})}
 GT('REMOTE',xR,yR[0]-15.4,2.8);GT('MAKE/TRIGGER',xR,yR[0]-10.6,1.9);GT('IN',xR-10.4,yR[1],2.1);GT('OUT',xR-11,yR[2],2.1);if(big)GT('RS-485',xR-16.5,(yR[1]+yR[2])/2,2.1);else GT('RS-485',xR,yR[2]+10.4,2.1);GT('RS-232C',S.d9[0],S.d9[1]+(big?21.6:19),2.1);
 const xS=big?-13:-10.4;bxl(xR+xS-(big?1:2.4),yR[1]-9,xR+9,yR[2]+(big?9:9));
 const bnc=(id,x,y,z=ZC)=>{const g=new T.Group;g.add(ring(7,4.7,.8,metD));put(g,cyl(4.7,10.4,met),0,0,0);put(g,cyl(3.7,.2,blk),0,0,10.3);put(g,ring(2,1.5,.5,k.mat('#e8ebea')),0,0,10.4);put(g,cyl(.6,.9,gold,12),0,0,10.3);const p=cyl(1,11.6,met,12);p.rotation.x=-PI/2;put(g,p,0,-5.8,7);G(g,x,y,z);P(id,g,{zoom:4.5})};
 {const [x,a,b,c]=S.sdi;bnc('sdiin1',x,a);bnc('sdiin2',x,b);bnc('sdiout',x,c);G(rb(25,3.6,.15,.4,wL,.02),x+1,a-16,ZC);GT('with LEVEL METER',x+1,a-16,1.7,ZC+.1,{color:'#1b1d1e'});GT('E. AUDIO\nHD/SD SDI',x+1,a-11.2,1.9);
  const q=big?1:-1,nl=big?'\n':' ';for(const [t,y] of [['IN'+nl+'1',a],['IN'+nl+'2',b]])GT(t,x+q*(big?8.4:9.6),y,1.8);GT('DUAL LINK',x-q*9.4,(a+b)/2,1.25);GT('SWITCHED\nOUT',x+q*10,c+(big?1:7.8),1.4);G(k.frame(11*U,3.4*U,.1*U,.2*U,.3*U,k.mat(wL)),x+10,c+8.2,ZC);GT('3G READY',x+10,c+8.2,1.5)}
 /* DVI-D: 24 pins in three rows and the flat blade */
 {const [x,y,w,h]=S.dvi,g=new T.Group;g.add(rb(w,h,.8,1.6,dark,.2));const oX=big?-0.0:0;put(g,rb(9.4,25.5,4.6,2.4,met,.3),oX,0,.8);put(g,rb(7.8,23.8,.3,1.8,k.mat('#dfe2e2'),.02),oX,0,5.4);for(let c=0;c<3;c++)for(let q=0;q<8;q++)put(g,box(1.2,1.2,.12,blk),oX-1.95+c*1.95,4.6-q*1.95,5.85);put(g,box(.5,3.6,.12,blk),oX,8.8,5.85);for(const q of [-16.2,16.2])put(g,k.cyl(2.5*U,4*U,met,{seg:6}),oX,q,.7);G(g,x,y,ZC);P('dviin',g,{zoom:4.5});GT('DVI-D (HDCP)',x,y+h/2+3.6,2.2)}
 {const [x,y]=S.cap;G(k.frame(41*U,26.2*U,.25*U,.3*U,2*U,blk),x,y,ZC);screw(x-16.6,y-9.2,1.8)}
 /* composite, component, sync */
 {const [a,b]=S.bx,Y=S.by2,ids=big?[['vid1',"INPUT 1"],['vid2','INPUT 2'],['compy','G/Y'],['comppb','B/PB/B-Y'],['comppr','R/PR/R-Y'],['ext','']]:[['vid1',''],['compy','Y'],['comppb','PB\n/B-Y'],['comppr','PR\n/R-Y']];
  ids.forEach(([id,l],i)=>{bnc(id+'in',a,Y[i]);bnc(id+'out',b,Y[i]);if(l)GT(l,b+(big?14:11),Y[i],l.length>5?1.7:2)});GT('IN',a,Y[0]-9.6,2.1);GT('OUT',b,Y[0]-9.6,2.1);
  const L=a-(big?16.4:0),R1=b+(big?20:17),x0=big?a-24:a-10,sep=big?[Y[0]-12,(Y[1]+Y[2])/2,(Y[4]+Y[5])/2,(Y[5]*1.08+S.ry[0]*.92)/2]:[Y[0]-12,(Y[0]+Y[1])/2,Y[3]+9.4];
  for(const y of sep)hl(x0,R1,y);vl(x0,sep[0],sep.at(-1));vl(R1,sep[0],sep.at(-1));
  if(big){GT('VIDEO',L,(Y[0]+Y[1])/2,2.4);GT('COMPO.\n/RGB',L,Y[3],2.4);GT('EXT.\nSYNC\n(CS)',L,Y[5],1.9)}else{GT('VIDEO',b+11.4,Y[0]+3.4,2.1);GT('COMPO.',b+12.6,(Y[1]+Y[2])/2,1.8)}}
 /* analogue sound */
 {const rca=(id,x,y,c)=>{const g=new T.Group;g.add(cyl(5,.8,metD));put(g,cyl(4.2,7,met),0,0,0);put(g,cyl(3.4,.3,k.mat(c)),0,0,6.9);put(g,cyl(1.5,.2,blk,16),0,0,7.2);G(g,x,y,ZC);P(id,g,{zoom:4.5})},X=S.rx,Y=S.ry,wh='#e8ebea',bk='#2a2c2d';
  if(big){for(const y of Y){rca('audioin1',X[0],y,wh);rca('audioin2',X[1],y,wh);rca('monout',X[2],y,wh)}GT('AUDIO\nASSIGN',X[0]-16.4,(Y[0]+Y[1])/2,2.1);GT('L\n/MONO',X[0]-8.4,Y[0],1.4);GT('R',X[0]-8,Y[1],1.6);GT('OUT 1\n(L)',X[2]+9.4,Y[0],1.6);GT('OUT 2\n(R)',X[2]+9.4,Y[1],1.6);GT('IN 1',X[0],Y[1]+7.6,1.7);GT('IN 2',X[1],Y[1]+7.6,1.7);GT('MONITOR\nOUT',X[2],Y[1]+8.4,1.6)}
  else{rca('audioin1',X[0],Y[0],wh);rca('audioin1',X[1],Y[0],wh);rca('monout',X[2],Y[0],bk);rca('monout',X[3],Y[0],bk);const y=Y[0]-6.9;GT('R',X[0],y,1.4);GT('L/MONO',X[1],y,1.2);GT('OUT 2(R)',X[2]-.6,y,1.2);GT('OUT 1(L)',X[3]+.6,y,1.2);GT('IN',(X[0]+X[1])/2,Y[0]+6.6,1.5);GT('AUDIO',X[1]+7.4,Y[0]+6.9,1.6);GT('MONITOR OUT',(X[2]+X[3])/2+3,Y[0]+6.6,1.4)}}
 /* DC switch, DC IN and the holes for a battery: the 17-inch models */
 if(DC){{const [x,y]=S.dcs,g=new T.Group;g.add(rb(8.6,10.6,.8,1.4,dark,.2));const n=rb(6,8,2,.8,blk,.3);n.rotation.x=.18;put(g,n,0,0,.6);G(g,x,y,Z2);P('dcswitch',g,{zoom:4});GT('DC',x,y-8,2,Z2);GT('ON\nOFF',x-9,y,1.6,Z2)}
  {const [x,y]=S.dci,g=new T.Group;g.add(rb(23.5,25.2,1.4,1.4,dark,.2));const q=k.xlr(4,{r:8.4*U,male:1,a:PI/4});put(g,q,0,0,1.4);for(const s of [-1,1])put(g,k.screw(1.8*U),s*8.6,s*9.4,1.4);G(g,x,y,Z2);P('dcin',g,{zoom:4.5});GT('DC IN',x,y-16,2,Z2);GT('−  ⊙  +',x,y+17,2.6,Z2)}
  const g2=new T.Group,yc=[[418,'2'],[516,'1'],[613,'23'],[710,'1']].map(([p,l])=>[215,(p-304)/3.198,l]);yc.push([(897-170)/3.198,(806-304)/3.198,'3']);for(const [x,y,l] of yc){const h=new T.Group;h.add(ring(2.6,1.7,.3,metD));put(h,cyl(1.7,.1,blk,14),0,0,.05);put(g2,h,x-W/2,H/2-y,Z2);[...l].forEach((c,i)=>put(g2,txt(c,4),x-W/2+(l.length>1&&!i?-7:7),H/2-y,Z2+.25))}RE.add(g2);P('batholes',g2,{zoom:9,at:[0,(H/2-90)*U,Z2*U]})}
 /* AC inlet, POWER switch, security slot. On the 24 and 20 the inlet lies on its side beside the switch */
 {const g=new T.Group;g.add(rb(24,33.3,1.6,1.4,dark,.3));const sh=[[-7.5,11.5],[4.5,11.5],[8,8],[8,-8],[4.5,-11.5],[-7.5,-11.5]].map(p=>p.map(v=>v*U));put(g,k.plate(sh,.3*U,blk,0),0,0,1.6);for(const [x,y] of [[3.4,6.2],[-2.4,0],[3.4,-6.2]])put(g,box(5,1.8,5,met),x-1,y,1);if(big)g.rotation.z=PI/2;else g.rotation.z=PI;G(g,...S.ac,Z2);P('acin',g,{zoom:5});GT('AC IN',S.ac[0],S.ac[1]-(big?15:25),2.2,Z2);
  const s=new T.Group,w=big?19:14.4,h=big?28:20.9;s.add(rb(w,h,1.2,1,dark,.3));const n=rb(w-5,h-7,3,1,blk,.4);n.rotation.x=-.12;put(s,n,0,0,.8);G(s,...S.pwr,Z2);P('mains',s,{zoom:4.5});GT('POWER',S.pwr[0],S.pwr[1]+(big?-17.5:14),2.2,Z2);
  const l=new T.Group;l.add(rb(big?5.4:3.6,8,.3,.8,metD,.05));put(l,rb(big?4.2:2.6,7,.1,.6,blk,0),0,0,.3);G(l,...S.sec,Z2);P('security',l,{zoom:3.5})}
 /* VESA holes: 115 mm from the bottom, 117 mm on the 24 and 20 */
 {const g=new T.Group,y0=big?117:115;for(const x of [-50,50])for(const y of [y0,y0+100]){const h=new T.Group;h.add(ring(2.9,2,.4,met));put(h,cyl(2,.1,blk,16),0,0,.05);put(g,h,x,Y0+y,Z2)}RE.add(g);P('vesa',g,{zoom:10,at:[0,(Y0+165)*U,Z2*U]})}
 /* carry handle */
 if(DC){const g=new T.Group;for(const s of [-1,1]){const e=k.plate([[-16,0],[16,0],[13,8.4],[-10,8.4]].map(([x,y])=>[x*s*-1*U,y*U]),22*U,dark,1.2*U);put(g,e,s*89,0,71)}put(g,rb(160,4,9,1.6,dark,.6),0,4.2,77.5);R(g,0,H-20.6,0);P('handle',g,{zoom:9,n:[0,.6,1]})}

 /* ---------- stand, page 4 and page 26 ---------- */
 {const g=k.group(root,0,0,0),SM=!big,pz=SM?126:140.5,py=SM?33:42,pr=SM?17:25.5,yp=Y0+py;const side=(pts,t,m)=>{const e=k.plate(pts.map(([a,b])=>[a*U,b*U]),t*U,m,.3*U);const h=new T.Group;h.rotation.y=PI/2;h.add(e);return h};
  R(rb(S.br,95,2,9,dark,.4),0,63.5,Z2);const hs=S.sw/2;
  /* bracket on the case: four marked screws and the free holes, rear drawing */
  for(const [x,y] of [[-51,105],[50,105],[-80,40.5],[80,40.5]])R(k.screw(2.6*U),x,y,Z2+2);
  for(const q of [-1,1]){const a=[[0,0],[4,3.4],[4,1.5],[7,1.5],[7,-1.5],[4,-1.5],[4,-3.4]].map(p=>p.map(v=>v*U)),h=k.plate(a,.12*U,ink,0);h.rotation.z=q<0?PI:0;R(h,q*55,105,Z2+2);const v=k.plate(a,.12*U,ink,0);v.rotation.z=-PI/2;R(v,q*80,36.6,Z2+2)}
  for(const [x,y] of DC?[[-45,78.5],[45,78.5],[-35,68.5],[0,68.5],[35,68.5]]:[[-59,93],[57,93],[-20.5,76],[-1.5,76],[-86,52.5],[83.5,52.5]])R(cyl(1.7,.15,blk,12),x,y,Z2+2);
  const cap=[];for(let i=0;i<=18;i++){const a=-PI/2+i/18*PI;cap.push([pz+Math.cos(a)*pr,yp+Math.sin(a)*pr])}cap.push([102,yp+pr],[102,yp-pr]);
  const up=SM?[[112,Y0+16],[132,Y0-35],[180,Y0-35],[144,Y0+36],[126,Y0+48],[110,Y0+40]]:[[123,Y0+20],[138.5,Y0-35],[193,Y0-35],[168.6,Y0+46],[150,Y0+60],[132,Y0+50]];
  for(const s of [-1,1]){const a=side(cap,3,stand);put(g,a,s*(hs+2.5)-1.5,0,0);const b=side(up,2.4,stand);put(g,b,s*(hs-2.5)-1.2,0,0);const f=k.face(g,s<0?'front':'rear',s*(hs+4.1)*U,0,0),q=(o,zz,y)=>put(f,o,s<0?-zz:zz,y,0);if(SM)q(k.cyl(4.6*U,2*U,met,{seg:6}),pz,yp);else{q(ring(7.2,3,.6,metD),pz,yp);q(cyl(3,.8,met),140.5,yp);q(k.screw(2.8*U),120,yp-1);q(cyl(2.4,.3,blk,16),114,yp+19);q(cyl(1.6,.3,blk,12),115,yp-19)}const f2=k.face(g,s<0?'front':'rear',s*(hs-1.1)*U,0,0),q2=(o,zz,y)=>put(f2,o,s<0?-zz:zz,y,0);for(const [zz,y] of SM?[]:[[156,4],[151,-26],[175.6,-26]])q2(cyl(3.6,.3,blk,18),zz,Y0+y)}
  /* the sides are drawn with the depth on +x of the plate; turn them so that depth runs to the rear */
  R(rb(S.sw,17,2.4,1,stand,.4),0,SM?48:58.5,SM?128:162);
  {const p=k.plate([[-hs+1.5,-34],[hs-1.5,-34],[hs-1.5,SM?40:48],[-hs+1.5,SM?40:48]].map(q=>q.map(v=>v*U)),2.4*U,stand,.3*U),h=new T.Group;h.rotation.x=SM?-.487:-.292;h.add(p);R(h,0,0,SM?160:181.6);for(const [x,y] of [[-hs+9,SM?28:32],[hs-9,SM?28:32],[-hs+9,-27],[hs-9,-27]])put(h,k.screw(2.4*U),x,y,2.4)}
  R(rb(S.sw-5,SM?62:82,2,1,stand,.4),0,SM?-3:7,SM?117:126);
  const w=S.foot,L=S.f1-S.f0,c=w>280?26:18,ft=k.plate([[-w/2+c,-L/2],[w/2-c,-L/2],[w/2,-L/2+c*1.5],[w/2,L/2],[-w/2,L/2],[-w/2,-L/2+c*1.5]].map(q=>q.map(v=>v*U)),3*U,stand,.6*U),h=k.face(g,'top',0,(Y0-38.6)*U,-(S.f0+S.f1)/2*U);h.add(ft);
  for(const x of [-w/2+20,-w/2+48,-w/2+80,w/2-80,w/2-48,w/2-20])for(const y of [-L/2+18,L/2-16])put(h,rb(18,12,2,3,rubber(),.4),x,y,-2);function rubber(){return DK('#0a0a0b',.9)}
  P('stand',g,{zoom:15,n:[.7,.3,-1],at:[0,(Y0+5)*U,-140*U]});k.extra('stand',g)}
}
