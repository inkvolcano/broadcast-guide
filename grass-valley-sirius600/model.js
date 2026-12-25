/* 3D model of the Snell (now Grass Valley) Sirius 600 frames, doors off. 1 unit = 30 mm.
   Sizes: manual page 67 (19 inch rack, 4U, 7U, 16U, 500 mm deep) and page 46 (39U, 490 mm deep).
   Fronts: pixels of the manual's drawings, page 61 (4U), 13 (7U), 17 (16U), 32 (39U). Connector panels: pages 23, 24, 40. Control module: page 57.
   The manual does not show where the connector panel sits on the back, so it stands next to the frame. */
function SiriusModel(k,id){
const T=k.T,S=k.scene,put=k.put,M=k.mat,ST=M('#8f9698',{metalness:.35,roughness:.5}),S2=M('#747b7e',{metalness:.35,roughness:.5}),DK='#2b2f32',W=M('#c4c9c8',{roughness:.5}),PCB='#1b5730',PE='#245f36',BK='#0c0d0e',CH=M('#c9cfd0',{metalness:.8,roughness:.25}),INK='#22272a',NM='#eef1f0';
const F={s610:{x0:123,x1:1709,y0:21,y1:674,U:4,D:500},s620:{x0:271,x1:948,y0:352,y1:790,U:7,D:500},s630:{x0:267,x1:960,y0:142,y1:1165,U:16,D:500},gold:{x0:430,x1:878,y0:758,y1:2430,U:39,D:490}}[id];
const w=482.6/30,H=F.U*44.45/30,D=F.D/30,sx=w/(F.x1-F.x0),sy=H/(F.y1-F.y0),cx=(F.x0+F.x1)/2,cy=(F.y0+F.y1)/2,X=p=>(p-cx)*sx,Y=p=>(cy-p)*sy,Z=D/2;
const f=k.face(null,'left',0,0,Z);
/* box from drawing pixels: front at z, going back by d */
const B=(p,a,b,c,d,z,t,m)=>put(p,k.box((b-a)*sx,(d-c)*sy,t,m),X((a+b)/2),Y((c+d)/2),z-t/2);
const R=(p,a,b,c,d,z,t,m,r=.03)=>put(p,k.rbox((b-a)*sx,(d-c)*sy,t,r,m),X((a+b)/2),Y((c+d)/2),z-t);
const tx=(s,x,y,h=.14,z=.06,o={})=>{const t=k.text(s,{h,color:INK,...o});if(o.r)t.rotation.z=o.r;return put(f,t,X(x),Y(y),z)};
/* captions from the drawing, on a dark label so that they are not taken for print on the device */
const pill=(p,s,x,y,z,h,r=0,al)=>{const g=new T.Group,t=k.text(s,{h,color:NM}),q=t.geometry.parameters,W=q.width+h*.7,H=q.height+h*.1;g.add(k.rbox(W,H,.02,Math.min(.08,H/3),DK,0));put(g,t,0,0,.026);g.rotation.z=r;return put(p,g,al?x+W/2:x,y,z)};
const cap=(s,x,y,h=.14,r=0)=>pill(f,s,X(x),Y(y),.05,h,r);
/* shell with an open front */
const shell=(a,b)=>{const t=.07,l=X(a),r=X(b);put(S,k.box(t,H,D,ST),l+t/2,0,0);put(S,k.box(t,H,D,ST),r-t/2,0,0);for(const s of [-1,1])put(S,k.box(r-l,t,D,ST),(l+r)/2,s*(H/2-t/2),0);put(S,k.box(r-l,H,t,DK),(l+r)/2,0,-Z+t/2);put(S,k.text('Not confirmed: the manual does not\nshow the whole back of this frame',{h:.3,color:'#a8b0b2'}),0,0,-Z-.03).rotation.y=Math.PI};
const ear=(a,b,holes)=>{const s=k.shape([[X(a),-H/2],[X(b),-H/2],[X(b),H/2],[X(a),H/2]]);for(const [x,y] of holes){const p=new T.Path;p.absellipse(X(x),Y(y),.17,.11,0,Math.PI*2);s.holes.push(p)}put(f,k.ext(s,.09,ST,.01),0,0,-.05)};
const latch=(x,y)=>{const g=new T.Group;g.add(k.cyl(.3,.1,S2));put(g,k.cyl(.19,.3,CH,{seg:6}),0,0,.05);put(g,k.cyl(.09,.02,BK),0,0,.35);k.part('p-door',put(f,g,X(x),Y(y),.04),{zoom:9})};
const lamp=(p,x,y,c)=>put(p,k.cyl(.07,.05,M(c,{emissive:c,emissiveIntensity:.35})),X(x),Y(y),.02);
/* power supply: plate, two lamps, pull tab */
const psu=(a,b,c,d,ly,lx,ty,tw,part)=>{const g=new T.Group;R(g,a,b,c,d,0,.12,W);B(g,a+2/sx/30,b-2/sx/30,c+2/sy/30,d-2/sy/30,-.12,9,S2);const l=(a+b)/2;B(g,a,b,ty,d,.12,.12,W);R(g,l-tw,l+tw,ty-(d-ty)*2,ty,.2,.2,S2,.02);k.part(part,(f.add(g),g),{zoom:12});
 k.part('p-psuled',lamp(f,lx,ly[0],'#2c9a43'),{zoom:7});k.part('p-psuled',lamp(f,lx,ly[1],'#2c9a43'),{zoom:7})};
/* a card: board edge, handle, 10-pin header. h,e,q = [x0,x1,y0,y1] */
const BD=380/30,card=(part,h,e,q,o={})=>{const g=new T.Group;if(e)B(g,...e,-.1,BD,o.pcb||PCB);const v=h[3]-h[2],u=(h[1]-h[0]);R(g,...h,.12,.16,o.hm||W,.03);
 if(e){const a=[Math.min(h[0],e[0]),Math.max(h[1],e[1]),Math.min(h[2],e[2]),Math.max(h[3],e[3])],t=(e[1]-e[0])*sx<(e[3]-e[2])*sy;t?B(g,e[0],e[1],a[2],a[3],-.12,BD,o.pcb||PCB):B(g,a[0],a[1],e[2],e[3],-.12,BD,o.pcb||PCB)}
 if(o.h2)R(g,...o.h2,.12,.16,o.hm||W,.03);
 if(q){R(g,...q,.0,.3,'#d5d8d9',.01);const a=(q[1]-q[0])*sx,b=(q[3]-q[2])*sy,vt=b>a;put(g,k.box(a*.72,b*.84,.01,'#f7f8f7'),X((q[0]+q[1])/2),Y((q[2]+q[3])/2),.006);for(let i=0;i<5;i++)for(const s of [-1,1])put(g,k.box(.028,.028,.02,BK),X((q[0]+q[1])/2)+(vt?s*.04:(i-2)*a*.15),Y((q[2]+q[3])/2)+(vt?(i-2)*b*.16:s*.04),.012)}
 f.add(g);k.part(part,g,{zoom:o.zoom||9,n:[0,0,1]});return g};
const hex=(p,x,y,s,a=0)=>{const g=new T.Group;g.add(k.box(s,s,.2,'#7d8587'));put(g,k.box(s*.84,s*.84,.02,'#3f8c69'),0,0,.1);put(g,k.cyl(s*.27,.04,'#f4f6f4'),0,0,.1);const r=k.box(s*.08,s*.42,.02,'#22272a');r.rotation.z=a;put(g,r,0,0,.145);return put(p,g,x,y,0)};
/* 1932 fan module seen on its front edge */
const fan=(h,e,b)=>{const g=card('p-fan',h,e,null);const a=b[1]-b[0],c=b[3]-b[2],up=c*sy>a*sx;const u=up?a*sx:c*sy;for(let i=0;i<3;i++){put(g,k.box(a*sx,c*sy,3.4,'#17191b'),X((b[0]+b[1])/2),Y((b[2]+b[3])/2),-2-i*3.8)}return g};
if(id=='s610'){
 shell(198,1634);ear(123,198,[[151,147],[151,552]]);ear(1634,1709,[[1683,147],[1678,552]]);latch(1676,53);
 psu(214,361,47,619,[324,355],236,605,11,'p-psu');psu(371,518,47,619,[324,355],393,605,11,'p-psu');B(f,198,527,624,674,.02,8,S2);
 B(f,531,1634,39,66,.0,.5,S2);B(f,527,531,24,674,0,15,ST);B(f,531,1634,428,434,0,14.5,ST);for(const a of [[531,553],[1609,1634]])B(f,a[0],a[1],434,568,.02,.1,ST);
 const L=['1-8','9-16','17-24','25-32','33-40','41-48','49-56','57-64','57-64','49-56','41-48','33-40','25-32','17-24','9-16','1-8',''];
 for(let i=0;i<17;i++){const c=579+i*62.2;card(i<8?'c-in':i<16?'c-out':'c-mon',[c-14,c+15,68,222],[c-5,c+4,222,426],[c+4,c+24,223,282]);if(L[i])cap(L[i],c+30,360,.15,Math.PI/2)}
 cap('INPUT 1 TO 64',800,8,.2);cap('OUTPUT 1 TO 64, OR INPUT 65 TO 128',1290,8,.2);
 for(const y of [474,526])card('c-xpt',[554,697,y-17,y+17],[697,1462,y-4,y+4],null,{h2:[1462,1608,y-17,y+17]});
 card('p-ctlb',[556,707,586,613],[707,907,595,603],[707,765,573,595]);card('p-ctla',[1256,1410,586,613],[1410,1607,595,603],[1408,1466,573,595]);
 B(f,909,1254,569,673,.06,.1,ST);cap('CONTROL B',750,640,.16);cap('CONTROL A',1440,640,.16);
}
if(id=='s620'){
 shell(302,917);ear(271,302,[[283,405],[283,749]]);ear(916,948,[[936,405],[936,745]]);latch(934,366);
 psu(308,373,363,601,[479,492],318,596,5,'p-psu');psu(375,440,363,601,[479,492],385,596,5,'p-psu');B(f,302,443,603,624,.02,14,S2);
 B(f,442,445,352,790,0,15,ST);B(f,445,916,360,371,0,.5,S2);B(f,302,916,773,785,0,.5,S2);for(const y of [522.5,622])B(f,445,916,y-1,y+1,0,14.5,ST);for(const a of [[444,454],[906,916]])B(f,a[0],a[1],524,621,.02,.1,ST);
 const r=n=>(n*8-7)+'-'+n*8;
 for(let i=0;i<17;i++){const c=464+i*26.6,n=i<8?i+1:16-i;card(i<8?'c-in':i<16?'c-out':'c-mon',[c-6,c+6,372,436],[c-1.5,c+2.5,436,521],[c+3,c+12,436,460]);if(i<16)cap(r(n),c+1,331,.17,Math.PI/2)}
 for(let i=0;i<17;i++){const c=467+i*26.6,n=i<8?16-i:i+1;card(i<8?'c-out':i<16?'c-in':'c-mon',[c-6,c+7,709,773],[c-1.5,c+2,624,709],[c-10,c-2,685,708]);if(i<16)cap(r(n),c,814,.17,Math.PI/2)}
 cap('INPUT',556,303,.2);cap('OUTPUT',768,303,.2);cap('OUTPUT',556,846,.2);cap('INPUT',768,846,.2);cap('MONITORING',893,846,.16);cap('MONITORING',893,303,.16);
 for(const y of [541,562.5,584,606])card('c-xpt',[455,516,y-7,y+7],[516,842,y-2,y+2],null,{h2:[842,904,y-7,y+7]});
 fan([319,331,626,689],[323,328,689,773],[329,356,643,755]);card('p-ctlb',[377,389,625,689],[381,385,689,773],[385,394,689,713]);card('p-ctla',[411,423,625,689],[415,419,689,773],[419,428,689,713]);
 cap('FAN',325,814,.17,Math.PI/2);cap('CONTROL B',383,825,.17,Math.PI/2);cap('CONTROL A',417,825,.17,Math.PI/2);
}
if(id=='s630'){
 shell(299,929);ear(267,300,[[279,197],[279,1100]]);ear(928,960,[[949,197],[949,1097]]);latch(945,156);
 [153,406,658,911].forEach((y,i)=>{psu(306,371,y,y+244,[y+118,y+131],316,y+238,5,i<2?'p-psu':'p-psub');tx(['POWER\nSUPPLY 1','POWER\nSUPPLY 2','BACKUP\nPOWER\nSUPPLY 1','BACKUP\nPOWER\nSUPPLY 2'][i],339,y+62,.17,.02)});
 for(const x of [376,410])B(f,x,x+2,142,1165,0,15,ST);for(const y of [492,744])B(f,377,411,y-1,y+1,0,14,ST);for(const y of [653,904])B(f,300,411,y-1,y+1,0,14,ST);
 for(const a of [[412,422],[577,587],[752,763],[917,928]])B(f,a[0],a[1],142,1165,.02,15,S2);
 for(const [p,y] of [['p-ctla',494],['p-ctlb',747]]){card(p,[387,398,y,y+66],[391,394,y+66,y+151],null);for(let i=0;i<8;i++)k.part('m-hex',hex(f,X(399.5),Y(y+28+i*14.6),.26),{zoom:7})}
 cap('CONTROL CARD A',368,585,.15,Math.PI/2);cap('CONTROL CARD B',368,835,.15,Math.PI/2);
 const r=n=>(n*8-7)+' - '+n*8,q=(s,a,b)=>{const o=[];for(let n=a;a<b?n<=b:n>=b;n+=a<b?1:-1)o.push([s,r(n)]);return o};
 const Lf=[['c-mon'],...q('c-out',1,8),...q('c-in',8,1),['c-mon'],...q('c-in',24,17),...q('c-out',17,24)],Rt=[['c-mon'],...q('c-out',16,9),...q('c-in',9,16),['c-mon'],...q('c-in',25,32),...q('c-out',32,25)],no={'c-mon':'2624','c-in':'3994','c-out':'3998'};
 Lf.forEach(([p,s],i)=>{const y=166+i*29.67;card(p,[423,489,y-6,y+6],[489,576,y-1,y+3],[489,515,y-12,y-2]);tx(no[p],437,y,.17,.125);cap(s||'Monitoring '+(i?3:1),546,y-8,.17)});
 Rt.forEach(([p,s],i)=>{const y=i<17?162+i*29.7:i==17?661:688+(i-18)*29.75;card(p,[851,917,y-6,y+6],[764,851,y-3,y+1],[825,851,y+2,y+12]);tx(no[p],903,y,.17,.125,{r:Math.PI});cap(s||'Monitoring '+(i?4:2),794,y+9,.17)});
 B(f,588,752,143,250,.0,.12,S2);B(f,668,752,250,348,0,.12,S2);B(f,588,672,1015,1118,0,.12,S2);B(f,588,752,1116,1118,0,14,ST);
 [[615,249],[651,249],[687,348],[723,348]].forEach(([x,y],i)=>{const e=i<2?1015:1116;card('c-xpt',[x-7.5,x+7.5,y,y+62],[x-2,x+2,y+62,e-62],null,{h2:[x-7.5,x+7.5,e-62,e],zoom:14});tx('3969',x,i<2?e-20:y+15,.17,.125,{r:i<2?Math.PI/2:-Math.PI/2});const c=[475,575,676,777][i];put(f,k.box(2.1,1.15,.02,DK),X(x),Y(c),.13);tx('SOURCES\n1-256\nDESTINATIONS\n'+['1-64','65-128','129-192','193-256'][i],x,c,.19,.15,{color:NM})});
 {const g=card('p-fan',[588,658,1150,1161],[658,752,1154,1157],null);for(let i=0;i<3;i++)put(g,k.box(122*sx,23*sy,3.4,'#17191b'),X(669),Y(1142),-2-i*3.8)}
}
if(id=='gold'){
 shell(430,878);
 /* PSU bays */
 const gr=(a,b,c,d)=>{const g=new T.Group;R(g,a,b,c,d,.05,.12,S2,.05);B(g,a+3,b-3,c+3,d-3,.06,.02,BK);const n=22,m=11;for(let i=0;i<=n;i++)put(g,k.box(.025,(d-c-6)*sy,.03,S2),X(a+3+(b-a-6)*i/n),Y((c+d)/2),.07);for(let j=0;j<=m;j++)put(g,k.box((b-a-6)*sx,.025,.03,S2),X((a+b)/2),Y(c+3+(d-c-6)*j/m),.07);for(const s of [.29,.71])put(g,k.box(.95,.95,.04,S2),X(a+(b-a)*s),Y((c+d)/2),.07);B(g,a+4,b-4,c+4,d-4,-.2,13,S2);f.add(g);k.part('p-gpsu',g,{zoom:18})};
 gr(440,584,768,845);gr(440,584,853,930);gr(724,867,764,843);gr(724,867,856,930);
 B(f,436,587,846,852,.14,.14,ST);B(f,721,872,845,855,.14,.14,ST);B(f,586,594,764,933,.02,14,ST);B(f,714,722,764,933,.02,14,ST);
 for(const y of [776,884])B(f,595,714,y-3,y+3,.02,.3,'#e3d873');
 const YL='#efe59b';[[608,'p-ctlb'],[631,'p-ctla'],[673,'g-2428'],[696,'g-2429']].forEach(([x,p])=>{card(p,[x-5,x+5,772,822],[x-1,x+1,822,880],null,{hm:YL});tx({'p-ctlb':'2434','p-ctla':'2434','g-2428':'2428','g-2429':'2429'}[p],x,788,.17,.125,{r:-Math.PI/2})});
 {const g=card('p-fan',[598,643,912,919],[643,707,915,916],null,{hm:YL});put(g,k.box(85*sx,16*sy,10,'#17191b'),X(654),Y(906),-5.4)}B(f,430,878,933,936,.02,14.5,ST);
 for(const [a,b] of [[549,599],[706,760]])B(f,a,b,936,2297,-.02,14,S2);for(const x of [545,762])B(f,x-2,x+2,936,2297,.02,14.5,ST);
 /* eight sections of 16 cards, each with a local monitoring card on top */
 [[942,965,'c-in','3991'],[1284,1305,'c-out','3997'],[1625,1648,'c-out','3997'],[1965,1990,'c-in','3991']].forEach(([m,y0,p,no])=>{for(const s of [0,1]){const h=s?[824,871]:[437,481],e=s?[766,824]:[481,543],o=a=>({hm:a,zoom:14});card('g-2427',[...h,m-5,m+5],[...e,m-1,m+1],null,o(YL));tx('2427',s?860:448,m,.16,.125,{r:s?Math.PI:0});for(let i=0;i<16;i++){const y=y0+i*19.67;card(p,[...h,y-5,y+5],[...e,y-1,y+1],null,o(p=='c-in'?'#f0c98a':'#dfe6b4'));tx(no,s?860:448,y,.16,.125,{r:s?Math.PI:0})}}
  B(f,436,545,m-13,m-11,.02,14.5,ST);B(f,762,872,m-13,m-11,.02,14.5,ST);cap(p=='c-in'?'INPUTS':'OUTPUTS',574,y0+148,.5,Math.PI/2);cap(p=='c-in'?'INPUTS':'OUTPUTS',733,y0+148,.5,Math.PI/2)});
 for(const x of [617,641,660,684])for(const [a,b] of [[953,1595],[1618,2273]]){card('c-xpt',[x-5,x+5,a,a+59],[x-1.5,x+1.5,a+59,b-49],null,{hm:'#d9d69b',h2:[x-5,x+5,b-49,b],zoom:20});tx('3913',x,a<1000?b-18:a+16,.17,.125,{r:-Math.PI/2})}
 for(const [a,b] of [[936,952],[1601,1612],[2276,2290]])B(f,602,707,a,b,.02,.3,'#e3d873');
 /* ventilation unit */
 B(f,430,878,2296,2299,.02,14.5,ST);B(f,436,872,2300,2430,-1.2,.1,S2);for(const s of [-1,1])for(let i=0;i<8;i++){const t=i/7,o=k.box(.06,.75,1.1,ST);o.rotation.z=s*-(.2+t*.75);put(f,o,X(654)+s*(2+t*t*3.3),Y(2310+t*112),-.6)}
 for(const s of [-1,1]){const g=card('p-fan',s<0?[446,453,2311,2360]:[855,862,2370,2419],s<0?[448,451,2360,2420]:[857,860,2311,2370],null,{hm:YL});put(g,k.box(.75,95*sy,10,'#17191b'),X(s<0?468:840),Y(2365),-5.4)}
 {const g=card('p-fan',[602,650,2331,2339],[650,710,2334,2336],null,{hm:YL});put(g,k.box(90*sx,20*sy,10,'#17191b'),X(656),Y(2318),-5.4)}cap('VENTILATION\nUNIT',656,2385,.4);
}
/* ===== control module, taken out: drawing on page 57, 2.62 px per mm ===== */
const mx=w/2+2.2,PY=id=='gold'?H/2-6:id=='s630'?H/2-3:Math.max(H/2-1.2,1.9);
{const u=1/2.62/30,g=k.group(S,mx,PY,Z-.6),x=p=>(p-60)*u,y=p=>(600-p)*u,P=(o,a,b,z=.06)=>put(g,o,x(a),y(b),z),q=(a,b,c,d,z,t,m,r=.01)=>P(k.rbox((b-a)*u,(d-c)*u,t,r,m),(a+b)/2,(c+d)/2,z),t=(s,a,b,h=.1,o={})=>{const e=k.text(s,{h,color:'#e9f3ec',...o});if(o.r)e.rotation.z=o.r;return P(e,a,b,.065)};
 k.part('m-card',P(k.plate([[84,462],[1004,462],[1004,737],[100,737],[84,721]].map(([a,b])=>[(a-544)*u,(599.5-b)*u]),.06,PCB,.005),544,599.5,0),{zoom:14});
 q(978,1030,472,727,.0,.42,M('#d8d9d4'),.02);for(let i=0;i<32;i++)q(1026,1031,478+i*7.7,482+i*7.7,.12,.18,BK,.001);
 k.part('m-ej',P(k.plate([[66,455],[82,434],[90,436],[86,446],[93,452],[104,437],[107,470],[95,490],[85,576],[75,576],[76,500]].map(([a,b])=>[(a-86)*u,(505-b)*u]),.16,M('#aeb4b6'),.01),86,505,-.05),{zoom:8});P(k.screw(.06),98,473,.11);
 const bt=(i,a,b,n)=>{const o=new T.Group;o.add(k.box(17*u,17*u,.08,'#2a2d2f'));put(o,k.cyl(6*u,.08,'#8c9396'),0,0,.04);k.part(i,P(o,a,b,.1),{press:.03,zoom:5})};bt('m-rst',112,555);bt('m-hc12',112,583);t('RESET',104,527,.1);t('2441',95,552,.075,{r:-Math.PI/2});t('HC12',95,586,.075,{r:-Math.PI/2});t('STATUS',106,611,.1);
 [625,640,654].forEach((b,i)=>{k.part('m-stat',P(k.box(.07,.07,.05,'#e6c84a'),108,b,.085),{zoom:5});t(String(i+1),95,b,.08)});[668,681,695].forEach((b,i)=>{P(k.cyl(.035,.1,CH),110,b);t(['gnd','3v3','5v'][i],95,b,.055,{r:-Math.PI/2})});k.part('m-pwr',P(k.box(.07,.07,.05,'#46c45a'),107,711,.085),{zoom:5});t('pwr',95,711,.055,{r:-Math.PI/2});
 for(let i=0;i<8;i++){const o=new T.Group,b=512+i*28.4;put(o,k.box(12*u,20*u,.24,'#d9dcda'),0,0,.12);put(o,k.box(3*u,18*u,.22,'#9fd3b8'),-7*u,0,.12);for(const s of [-1,0,1])put(o,k.box(20*u,.018,.02,CH),15*u,s*6*u,.05);k.part('m-hex',P(o,157,b),{zoom:7,n:[-1,0,1]})}
 for(const [a,b] of [[295,493],[296,530]]){const o=new T.Group;o.add(k.box(34*u,31*u,.16,'#e9ecea'));for(let i=0;i<4;i++)put(o,k.box(.09,.06,.03,'#2a2d2f'),-10*u,(i-1.5)*7*u,.09);k.part('m-dip4',P(o,a,b,.14),{zoom:6})}
 q(261,279,594,648,.06,.25,'#dfe2e0');for(let i=0;i<5;i++)for(const s of [-1,1])P(k.cyl(.015,.05,'#caa84a',{seg:8}),270+s*4,602+i*9.5,.31);
 q(302,415,578,648,.06,.16,'#d9dcdc');k.part('m-net',P(k.rbox(37*u,35*u,.05,.01,'#5a6063'),361,612,.22),{zoom:7,at:[0,0,.05]});q(317,331,584,597,.22,.03,'#5a6063');P(k.cyl(8*u,.05,'#2a2d2f'),326,636,.22);q(365,384,580,591,.22,.04,W);q(390,410,580,591,.22,.04,W);
 const sb=q(438,838,504,718,.2,.06,'#174f68',.02);k.part('m-sub',sb,{zoom:10});const IC=(a,b,c,d)=>q(a,b,c,d,.26,.08,'#1b1d1f');[[513,598,528,606],[612,704,524,611],[758,810,589,638],[607,653,653,697],[733,755,555,589],[733,755,595,627],[474,487,521,552],[767,775,557,586],[802,816,554,584],[545,562,626,652],[575,591,626,652],[503,517,626,652],[562,579,663,693],[681,710,632,691]].forEach(a=>IC(...a));for(const a of [724,745,770,790,814])IC(a-6,a+6,654,667);
 q(573,741,509,515,.26,.1,'#2a2d2f');q(601,769,709,715,.26,.1,'#2a2d2f');q(709,756,524,549,.26,.12,CH,.08);P(k.cyl(11*u,.3,'#26428f'),779,560,.26);
 k.part('m-bat',P(k.cyl(26*u,.13,CH),527,676,.26),{zoom:6});q(516,552,672,680,.39,.03,S2);
 for(let i=0;i<8;i++)k.part('m-led',P(k.box(.06,.05,.05,M('#e6c84a',{emissive:'#e6c84a',emissiveIntensity:i<1?.6:.1})),469,561+i*7.6,.285),{zoom:5});
 {const o=new T.Group;o.add(k.box(28*u,69*u,.14,'#1f2326'));for(let i=0;i<8;i++){put(o,k.box(12*u,6*u,.02,'#5a6063'),2*u,(3.5-i)*8.2*u,.07);put(o,k.box(5*u,5*u,.05,W),5*u,(3.5-i)*8.2*u,.08)}k.part('m-sw2',P(o,463,658.5,.33),{zoom:6})}
 {const o=new T.Group;o.add(k.box(15*u,14*u,.08,'#2a2d2f'));put(o,k.cyl(5*u,.07,'#8c9396'),0,0,.04);k.part('m-rst2',P(o,458,704,.3),{press:.03,zoom:5})}
 for(const [a,b] of [[859,517],[896,530],[896,542]]){const o=new T.Group;o.add(k.box(18*u,6*u,.06,'#2a2d2f'));put(o,k.box(11*u,6.5*u,.14,'#d23b32'),-3*u,0,.06);k.part('m-jmp',P(o,a,b,.09),{zoom:6})}
 pill(g,'CONTROL MODULE, TAKEN OUT',0,2.6,.05,.24,0,1)}
/* ===== connector panel ===== */
{const G=id=='gold',A=id=='s630',K=G?{x0:58,x1:792,y0:62,y1:485,s:3.93}:A?{x0:707,x1:955,y0:141,y1:947,s:3.8}:{x0:541,x1:957,y0:145,y1:659,s:3.93},u=1/K.s/30,g=k.group(S,mx,0,Z-.6),h=(K.y1-K.y0)*u,top=PY-3.1,x=p=>(p-K.x0)*u,y=p=>top-(p-K.y0)*u,P=(o,a,b,z=.05)=>put(g,o,x(a),y(b),z);
 put(g,k.rbox((K.x1-K.x0)*u,h,.05,.02,M('#b9bebf',{metalness:.25,roughness:.5})),x((K.x0+K.x1)/2),top-h/2,0);
 const t=(s,a,b,z=.09,r=0)=>{const e=k.text(s,{h:z,color:INK});e.rotation.z=r;P(e,a,b,.056)},L=(a,b,c,d)=>P(k.box(Math.max(.012,Math.abs(c-a)*u),Math.max(.012,Math.abs(d-b)*u),.006,INK),(a+c)/2,(b+d)/2,.052),PT=(i,o,a,b)=>k.part(i,P(o,a,b),{zoom:6}),
 ds=(i,n,a,b,l,v)=>{const o=k.dsub(l*u,l*u*(n==37?.16:n==15?.32:.5),n);o.children.splice(-2).forEach(q=>q.parent=null);if(v)o.rotation.z=-Math.PI/2;PT(i,o,a,b)},bn=(i,a,b,q=G?1.05:.75)=>{const o=k.bnc();o.scale.set(q,q,q);PT(i,o,a,b)},
 rj=(i,a,b,c)=>{const o=new T.Group;o.add(k.rbox(c*u,c*.82*u,.1,.02,'#d5d8d9'));put(o,k.box(c*.76*u,c*.36*u,.02,BK),0,c*.06*u,.1);put(o,k.box(c*.24*u,c*.13*u,.02,BK),0,-c*.18*u,.1);for(let j=0;j<8;j++)put(o,k.box(.014,.05,.01,'#d9b45a'),(j-3.5)*c*.08*u,c*.2*u,.112);PT(i,o,a,b)},
 hx=(i,a,b,c)=>k.part(i,hex(g,x(a),y(b),c*u),{zoom:6}),ub=(a,b)=>{const o=new T.Group;o.add(k.box(32*u,24*u,.12,'#3a4043'));put(o,k.box(20*u,14*u,.02,BK),0,0,.06);put(o,k.box(9*u,13*u,.1,'#7b8285'),4*u,0,.09);PT('r-ub',o,a,b)};
 if(!G&&!A){L(599,165,599,347);L(685,165,685,347);L(599,165,685,165);L(599,347,685,347);L(765,165,765,347);L(851,165,851,347);L(765,165,851,165);L(765,347,851,347);L(541,416,812,416);L(812,416,812,461);L(812,461,957,461);L(541,527,664,527);L(664,486,664,527);L(664,486,957,486);L(788,553,957,553);
  t('CTRL A',642,173);t('CTRL B',809,173);t('ADDR',723,194);t('LTC',723,264);t('EXP',886,217);t('ALARMS',747,363);t('1',657,426);t('2',788,425);t('3',657,481);t('RS485',867,476);t('U',703,530);t('B',743,530);t('625',614,603);t('525',858,601);
  rj('r-eth',641,221,57);rj('r-eth',807,221,57);hx('r-addr',725,228,42);ds('r-cfg',9,643,305,64,1);ds('r-ltc',9,725,306,64,1);ds('r-cfg',9,809,305,64,1);ds('r-exp',37,886,339,218,1);bn('r-hd',621,387);ds('r-alm',15,743,391,98);ds('r-485',9,617,445,64);ds('r-485',9,750,445,64);ds('r-485c',9,617,503,64);ub(723,507);bn('r-aesu',722,553);ds('r-aesb',9,799,523,64);bn('r-625',589,576);bn('r-625',641,576);L(604,576,626,576);bn('r-525',831,576);bn('r-525',884,576);L(846,576,869,576)}
 if(A){L(707,453,782,453);L(782,453,782,496);L(782,496,881,496);L(881,496,881,861);L(707,614,829,614);L(765,614,765,748);L(829,614,829,631);L(829,631,881,631);L(707,748,765,748);L(765,727,765,748);L(765,727,825,727);L(825,727,825,754);L(825,754,881,754);L(707,861,782,861);L(782,838,782,861);L(782,838,827,838);L(827,838,827,861);L(827,861,881,861);
  t('CONFIG A',746,162);t('CONFIG B',811,162);t('LTC',868,162);t('CTRL B',721,293,.09,Math.PI/2);t('CTRL A',721,348,.09,Math.PI/2);t('ADDR',721,423,.075);t('AES REF',813,512);t('U',784,563);t('B',825,563);t('EXP',906,569);t('ALARMS',778,668,.09,Math.PI/2);t('RS\n485',722,768);t('1',727,803);t('2',778,774);t('3',829,803);t('VID\n625',786,896);t('VID\n525',885,896);
  ds('r-cfg',9,746,207,64,1);ds('r-cfg',9,809,207,64,1);ds('r-ltc',9,872,207,64,1);rj('r-eth',757,295,54);rj('r-eth',757,347,54);hx('r-addr',757,420,37);bn('r-aesu',751,474);bn('r-aesu',752,516);ub(804,542);ub(801,583);ds('r-aesb',9,853,576,64,1);ds('r-alm',15,803,670,94,1);ds('r-alm',15,853,700,94,1);bn('r-hd',737,724);ds('r-485',9,751,810,64,1);ds('r-485',9,803,791,64,1);ds('r-485c',9,852,809,64,1);ds('r-exp',37,906,688,211,1);bn('r-625',754,886);bn('r-625',804,859);bn('r-525',853,886);bn('r-525',903,859);
  const o=new T.Group;o.add(k.rbox(142*u,146*u,.12,.02,'#1b1d1f'));put(o,k.rbox(114*u,78*u,.02,.1,BK),0,29*u,.12);for(const [a,b] of [[-33,20],[0,36],[33,20]])put(o,k.box(.05,.13,.12,CH),a*u,b*u,.13);put(o,k.rbox(110*u,38*u,.04,.02,'#2a2d2f'),0,-43*u,.12);PT('r-iec',o,871,413)}
 if(G){t('AES Out',160,89);t('AES Ref\n& LTC',274,115);t('HD Syncs',341,83);t('A',459,86,.14);t('B',609,86,.14);t('A',530,125,.14);t('B',678,125,.14);t('AES Ref\nUnbalanced',213,161,.075);t('Audio Out',95,256);t('SDI Ref\n625',155,281);t('SDI Ref\n525',271,278);t('AV Out',95,364);t('SDI Out',94,470);t('AN Video looping\nRef 525',210,471,.075);t('AN Video looping\nRef 625',326,471,.075);t('IP Address\nMSN / LSN',440,247);t('RS-232 Configuration Port',610,222,.075);t('1',494,295,.14);t('2',494,370,.14);t('3',494,440,.14);t('RS485 Panel /\nControl Ports',436,470,.075);t('For other\nrouter frames',607,476,.07);t('Alarms',757,394);
  ds('g-aud',9,96,206,64,1);bn('g-av',96,317);bn('g-sdi',96,421);bn('g-aes',161,134);bn('r-aesu',210,208);bn('g-sdref',211,281);bn('g-sdref',326,281);bn('r-525',210,352);bn('r-525',210,427);L(210,382,210,398);bn('r-625',326,354);bn('r-625',326,428);L(326,384,326,398);ds('r-aesb',9,275,169,64,1);bn('r-hd',341,133);bn('r-hd',340,206);L(341,164,341,175);rj('r-eth',460,131,78);rj('r-eth',609,131,78);ds('r-cfg',9,536,171,64,1);ds('r-cfg',9,681,171,64,1);hx('g-ip',407,206,42);hx('g-ip',468,206,42);ds('r-485',9,430,295,64);ds('r-485',9,429,366,64);ds('r-485c',9,429,434,64);ds('r-exp',37,607,355,216,1);ds('r-alm',37,757,269,216,1)}
 pill(g,'CONTROL CONNECTORS, AT THE BACK',0,top+.32,.05,.24,0,1)}
}
