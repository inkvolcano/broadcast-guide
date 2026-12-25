/* 3D model of the Grass Valley LDX 86 Series camera head with the LDX 5660 fiber adapter and the EyeCatcher EC 270 viewfinder.
   Source: LDX 86 Series User Guide 3922 496 32221 v2.0. Shape and places are measured in the straight dimension drawings on pages 117 and 119
   (head from the left and the front, adapter from the back and the left) and page 114 (adapter from the right), made for the LDX 96/98 guide from the same drawings. Names and symbols: pages 32 and 34.
   Positions are in mm: X from the lens plane to the rear, Y from the lens axis up, Z from the lens axis to the camera's left. 1 unit = 30 mm. */
function LDX86Model(k){
const T=k.T,S=k.scene,B='#26292d',B2='#1f2226',D='#121315',BK='#090a0b',G='#a9b0b2',W='#e9eceb',CH=k.mat('#c9cfd0',{metalness:.8,roughness:.25}),GO=k.mat('#d9b45a',{metalness:.8,roughness:.3});
const X=x=>(x-150)/30,Y=y=>y/30,Z=z=>z/30,put=k.put,lab=(f,s,x,y,h=.09,o={})=>put(f,k.text(s,{h,...o}),x/30,y/30,o.z??.012);
/* from the pixels of the enlarged drawings to mm */
const sx=x=>(x-477)/3.453,sy=y=>(942-y)/3.453,fz=x=>(x-410)/3.44,fy=y=>(572-y)/3.44,ax=x=>139+(x-112)/3.471,by=y=>(450-y)/3.456,bz=x=>(357-x)/3.474;
const HP=a=>a.map(([x,y])=>[sx(x),sy(y)]),AP=a=>a.map(([x,y])=>[ax(x),by(y)]);
const loft=(R,m,P)=>{const v=[],n=R[0][1].length,p=(r,i)=>{const [a,b]=R[r][1][(i+n)%n];return P(a,b,R[r][0])},q=(...a)=>a.forEach(p=>v.push(...p));
 for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=p(r,i),b=p(r,i+1),c=p(r+1,i),d=p(r+1,i+1);q(a,b,c);q(b,d,c)}
 for(let i=1;i<n-1;i++){q(p(0,0),p(0,i+1),p(0,i));q(p(R.length-1,0),p(R.length-1,i),p(R.length-1,i+1))}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;S.add(o);return o};
const solid=(R,m)=>loft(R,m,(x,y,z)=>[X(x),Y(y),Z(z)]),level=(R,m)=>loft(R,m,(x,z,y)=>[X(x),Y(y),Z(z)]);
const shp=(p,fx,fy)=>{const s=new T.Shape;p.forEach(([x,y],i)=>i?s.lineTo(fx(x),fy(y)):s.moveTo(fx(x),fy(y)));s.closePath();return s};
const ext=(p,z0,z1,m,bev=.05)=>put(S,k.ext(shp(p,X,Y),(z1-z0)/30-2*bev,m,bev),0,0,z0/30+bev);
const plate=(f,p,d,m,z=0,bev=.02)=>put(f,k.ext(shp(p,x=>x/30,y=>y/30),d,m,bev),0,0,z);
const inset=(o,i)=>{const c=[0,1].map(j=>o.reduce((s,p)=>s+p[j],0)/o.length);return o.map(p=>p.map((v,j)=>v+(v>c[j]?-i:i)))};
const face=(s,x,y,z)=>k.face(null,s,X(x),Y(y),Z(z));
const scr=(f,x,y,z=0,r=.1)=>{put(f,k.cyl(r*1.4,.02,D),x/30,y/30,z);put(f,k.screw(r),x/30,y/30,z+.01)};
const line=(f,p,z,c='#565c60',w=.014)=>{for(let i=0;i<p.length-1;i++){const [a,b]=[p[i],p[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1])/30,q=k.box(l,w,.006,c);q.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(f,q,(a[0]+b[0])/60,(a[1]+b[1])/60,z)}};
const icon=(size,draw,c=W)=>{const v=document.createElement('canvas');v.width=v.height=128;const g=v.getContext('2d');g.strokeStyle=g.fillStyle=c;g.lineWidth=9;g.lineJoin=g.lineCap='round';draw(g);const t=new T.CanvasTexture(v);t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.userData.ink=1;return m};
const path=(g,p)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))};
const pick=g=>{g.beginPath();g.arc(74,34,20,0,7);g.fill();g.beginPath();g.moveTo(26,22);g.lineTo(44,22);g.lineTo(48,62);g.lineTo(104,62);g.lineTo(104,112);g.lineTo(34,112);g.closePath();g.fill()};
/* round button in a dish */
const btn=(r,h,m='#3a3f43',dish=1.75)=>{const g=new T.Group;g.add(k.ring(r*dish,r*dish*.9,.035,'#33383b'));g.add(k.cyl(r*dish*.9,.012,BK));g.add(k.cyl(r,h,m,{top:r*.9}));return g};
const slide=at=>{const g=new T.Group;g.add(k.rbox(.35,.12,.025,.055,G,0));put(g,k.rbox(.32,.09,.01,.04,BK,0),0,0,.022);put(g,k.cyl(.052,.08,CH,{seg:20}),at*.1,0,.02);return g};
/* XLR: outer ring, contacts, push latch towards the camera's right */
const xl=(n,r,o={})=>{const g=new T.Group;g.add(k.ring(r*1.18,r,.05,'#3a3f42'));g.add(k.ring(r,r*.86,.1,CH));put(g,k.cyl(r*.86,.03,BK),0,0,0);if(!o.male)g.add(k.cyl(r*.76,.07,'#1f2224'));
 const A=o.a||{3:[1.57,3.14,-1.57],5:[1.1,2.1,3.14,-2.1,-1.1]}[n];A.forEach(a=>put(g,k.cyl(o.male?.05:.045,o.male?.16:.012,o.male?GO:'#000000',{seg:16}),Math.cos(a)*r*.44,Math.sin(a)*r*.44,o.male?.03:.066));
 if(!o.male){put(g,k.rbox(r*.42,r*.95,.09,r*.2,CH),r*1.02,0,.02);const t=k.text('PUSH',{h:.075,color:'#101214',w:700});t.rotation.z=-Math.PI/2;put(g,t,r*1.02,0,.118)}else put(g,k.cyl(r*.1,.03,BK),r*.55,r*.62,.02);return g};
const hr=(r,n)=>{const g=new T.Group;g.add(k.ring(r,r*.82,.13,CH));put(g,k.cyl(r*.82,.04,BK),0,0,.02);const rows={4:[2,2],6:[2,2,2],12:[3,4,3,2],20:[4,6,6,4]}[n];rows.forEach((c,i)=>{for(let j=0;j<c;j++)put(g,k.cyl(r*.055,.02,GO,{seg:8}),(j-(c-1)/2)*r*(n<10?.42:.24),((rows.length-1)/2-i)*r*(n<10?.36:.26),.055)});return g};

/* ===== camera head: core, left cover, lower housing ===== */
const topL=[[497,700],[652,691],[780,680],[870,671],[960,660]];
solid([[-54,HP([[497,1290],[960,1160],...[...topL].reverse()])],[47,HP([[497,1290],[960,1160],...[...topL].reverse()])]],B);
{const c=HP([[499,1009],[960,1009],[960,668],[800,686],[640,707],[499,722]]);solid([[46,c],[51,c],[55,inset(c,1.2)],[56.4,inset(c,3)]],B);
 const L=face('left',150,0,56.5),P=(x,y)=>[sx(x)-150,sy(y)];
 const b=(id,o,x,y)=>k.part(id,put(L,o,(sx(x)-150)/30,sy(y)/30,-.005),{press:1});
 scr(L,sx(537)-150,sy(750),-.02);scr(L,sx(926)-150,sy(708),-.02);
 b('l-filter',btn(.115,.12),543,805);b('l-pick',btn(.115,.12,'#d9b51f'),543,868);b('l-sw1',btn(.115,.12),543,947);b('l-sw2',btn(.115,.12),612,947);b('l-std',btn(.115,.12,'#2f9d4f'),685,947);
 put(L,icon(.22,g=>{g.beginPath();g.arc(64,64,30,0,7);g.stroke();path(g,[[64,16],[64,112]]);g.stroke()}),(sx(588)-150)/30,sy(805)/30,.012);
 lab(L,'SW1',...P(543,912),.085);lab(L,'SW2',...P(612,912),.085);lab(L,'STD File',...P(700,912),.075)}
/* lower housing, built in levels: flares out to the left, front corner cut off for the menu control */
{const o=(x0,x1,z,c)=>[[x0,-54],[x1,-54],[x1,z],[x0+c,z],[x0,z-c]];
 level([[-34.4,o(5.8,139.8,55,5)],[-41,o(4.8,139.8,69.5,9)],[-49.5,o(3.5,139.8,73.5,12)],[-60,o(.4,139.8,70,12)],[-60.1,o(.4,108,70,12)],[-64,o(-.8,86,68.6,12)],[-71,o(-2.9,62,66.4,12)],[-78,o(-5,47,64,11)],[-86,o(-7.2,38,61.4,10)],[-92,o(-8.2,30,58,9)],[-95.6,o(-4.5,25,53,8)]],B);
 ext([[-8.9,-95],[25,-95],[25,-99],[-8.9,-99]],-56,53,D,.02);
 /* slope with the four toggle switches */
 const s=k.group(null,X(45),Y(-37.6),Z(62.6));s.rotation.x=-1.14;const f=k.face(s,'left',0,0,0);
 line(f,[[-34,-9],[-31,-5],[25,-5],[45,5]],.012);
 [['l-gain',539],['l-bars',590],['l-ct',637],['l-exp',684]].forEach(([id,x])=>{const g=new T.Group;g.add(k.rbox(.13,.36,.02,.06,BK,0));put(g,k.cyl(.045,.24,CH,{top:.07,seg:18}),0,0,.01);k.part(id,put(f,g,(sx(x)-45)/30,0,.01),{press:1,el:.35,zoom:6})});
 lab(f,'Gain',sx(539)-45,-7,.07,{z:.02});lab(f,'Bars',sx(590)-45,-7,.07,{z:.02});
 /* back button and power switch on the slanted lower face */
 const q=k.group(null,X(18.5),Y(-71.5),Z(66.9));q.rotation.x=.3;const l=k.face(q,'left',0,0,0);
 {const g=btn(.13,.14,'#3a3f43',2.1);k.part('f-back',put(l,g,0,0,0),{press:1,zoom:6})}
 {const g=new T.Group;g.rotation.z=.62;g.add(k.rbox(.58,.22,.02,.11,BK,0));put(g,k.rbox(.24,.15,.05,.07,CH),.13,0,.02);k.part('l-power',put(l,g,(sx(618)-18.5)/30,-(1183-1189)/3.453/30,0),{press:1,zoom:6});const t=lab(l,'POWER',sx(618)-19.5,7.5,.07,{z:.02});t.rotation.z=.62}
 scr(face('left',150,0,70.6),sx(926)-150,sy(1118),0)}
/* menu rotary control on the cut-off corner */
{const c=k.group(null,X(7.5),Y(-53.5),Z(66));c.rotation.y=-.72;const g=new T.Group;put(g,k.cyl(.36,.06,D),0,0,-.04);put(g,k.knob(.3,.5,{n:14,m:'#2a2d30',mark:0}),0,0,0);k.part('f-menu',put(k.face(c,'front',0,0,0),g,0,0,0),{turn:1,az:.35,zoom:7})}

/* ===== front plate, lens mount, clips ===== */
const F=face('front',5.6,0,0);       // on the front face local x runs to the camera's left
{plate(F,[[-53.5,-34],[46.5,-34],[46.5,65],[-53.5,65]],.04,B2,-.03);
 put(F,k.cyl(1.07,.2,B2),0,0,0);const r=new T.Group;r.add(k.ring(1.09,.86,.28,'#2f3437'));for(let i=0;i<60;i++){const a=i/30*Math.PI,q=k.box(.04,.05,.24,'#50575b');q.rotation.z=a;put(r,q,Math.cos(a)*1.09,Math.sin(a)*1.09,.14)}
 put(r,k.ext(shp([[30,11],[34,9],[42,6.5],[48,0],[48,-6],[42,-4],[36,-5],[30,-10]],x=>x/30,y=>y/30),.16,'#2f3437',.03),0,0,.04);k.part('f-lock',put(F,r,0,0,.13),{turn:1,az:-.2});
 const m=new T.Group;m.add(k.ring(.88,.7,.05,CH));put(m,k.cyl(.72,.02,BK),0,0,-.16);put(m,k.cyl(.43,.02,k.mat('#3b4a5a',{metalness:.6,roughness:.15})),0,0,-.14);k.part('f-mount',put(F,m,0,0,.33),{zoom:6});
 for(const y of [22,-24]){const g=new T.Group;g.add(k.rbox(.3,.34,.1,.03,D));put(g,k.rbox(.08,.4,.16,.03,'#33383b'),-.1,0,.08);put(g,k.rbox(.08,.4,.16,.03,'#33383b'),.08,0,.08);k.part('f-clip',put(F,g,-56/30,y/30,0),{zoom:8,az:.6})}}
/* control panel below the lens, leaning back at the bottom */
{const g=k.group(null,X(-2.35),Y(-72.6),0);g.rotation.z=-.29;const F=k.face(g,'front',0,0,0),yy=y=>(fy(y)+72.6)/Math.cos(.29),at=(id,o,x,y,opt)=>k.part(id,put(F,o,fz(x)/30,yy(y)/30,.02),{press:1,el:-.08,...opt});
 const p=[[355,718],[553,718],[566,735],[530,850],[515,870],[355,870]].map(([x,y])=>[fz(x),yy(y)]);line(F,[...p,p[0]],.012);
 for(const [id,x,y] of [['f-retb',322,766],['f-reta',322,828],['f-prod',387,764],['f-eng',387,826],['f-wb',477,774],['f-info',475,826],['f-sel',525,752]])at(id,btn(.125,.15),x,y);
 {const g=new T.Group;g.add(k.knob(.23,.32,{n:16,m:'#2a2d30',mark:0}));at('f-vol',g,430,796,{turn:1,press:0})}
 const t=(s,x,y,h=.075)=>lab(F,s,fz(x),yy(y),h,{z:.02});t('RetB',322,736);t('RetA',322,857);t('Prod',387,734);t('Eng',387,857);t('White\nBal.',470,737,.06);t('Info',475,857);t('Select',533,785,.065);
 put(F,icon(.2,g=>{g.beginPath();g.arc(50,56,34,Math.PI,0);g.stroke();g.fillRect(8,56,18,34);g.fillRect(74,56,18,34);path(g,[[70,122],[120,122],[120,100]]);g.closePath();g.fill()}),fz(430)/30,yy(836)/30,.02);
 scr(F,fz(302),yy(738),0,.07);scr(F,fz(548),yy(872),0,.07);
 /* V-shaped shoe for the tripod plate */
 const b=face('front',-8.9,0,0);plate(b,[[fz(304),-90.2],[fz(516),-90.2],[fz(516),-93],[fz(304),-93]],1,D,-1);for(const s of [-1,1]){plate(b,s<0?[[fz(304),-93],[fz(360),-93],[fz(352),-99.4],[fz(304),-99.4]]:[[fz(463),-93],[fz(516),-93],[fz(516),-99.4],[fz(470),-99.4]],.9,D,-.9)}}

/* ===== right side: wall, connector housing that hangs out, lower block ===== */
solid([[-62.4,[[9,-55],[139,-55],[139,15],[9,15]]],[-59,[[7,-60],[139.8,-60],[139.8,20],[7,20]]],[-50,[[6,-60],[139.8,-60],[139.8,20],[6,20]]]],B);
solid([[-94.6,[[18,17.4],[64,17.4],[86,30],[88,48],[18,46]]],[-92.5,[[15,17.2],[70,17.2],[95,30],[98,56],[15,54]]],[-81,[[13,17],[108,17],[122,30],[124,68],[13,63.5]]],[-64,[[12,16.6],[137,16.6],[139.6,30],[139.6,78],[12,72]]],[-50,[[8,16.4],[139.6,16.4],[139.8,30],[139.8,81],[8,71]]]],B);
ext([[-7,-95],[-1,-62],[70,-62],[47,-78],[30,-92],[26,-95]],-59,-50,B2,.03);
{const b=face('bottom',14,17.3,-62),o={n:[0,-1,.1],az:0,el:-.6,zoom:8};
 const q=(id,g,d,out)=>k.part(id,put(b,g,d/30,-out/30,0),o);
 q('s-mic',xl(3,.31,{a:[1.6,2.9,-1.4]}),18.2,14);q('s-lens',hr(.23,12),42,12);
 {const g=new T.Group;g.add(k.rbox(.18,.48,.03,.03,CH));put(g,k.box(.07,.4,.02,BK),0,0,.025);q('s-hdmi',g,56.5,11.5)}{const g=new T.Group;g.add(k.rbox(.18,.44,.03,.03,CH));put(g,k.box(.1,.34,.02,BK),0,0,.025);put(g,k.box(.03,.3,.03,W),.02,0,.03);q('s-usb',g,68.5,11.5)}
 {const g=k.port(.48,.42,CH);q('s-net',g,83.5,9.5)}
 const R=face('right',150,0,-94.8);line(R,[[150-22,47],[150-55,47],[150-55,33],[150-22,33],[150-22,47]],.0);scr(face('right',150,0,-82),150-122+16,62,-.02);
 /* viewfinder connector in a recess on the slanted top of the housing */
 {const g=k.group(null,X(40),Y(62.2),Z(-79));g.rotation.x=-.42;const t=k.face(g,'top',0,0,0);put(t,k.rbox(.95,.72,.05,.05,D),0,0,-.01);k.part('s-vf',put(t,hr(.27,20),0,0,.03),{n:[0,1,-.5],zoom:8})}}
/* shoulder pad: arch from the side view, and the part that sticks out to the camera's right */
{const arch=HP([[567,1281],[600,1243],[660,1200],[735,1168],[820,1157],[984,1158],[1077,1247],[1078,1262],[1068,1278],[1025,1279],[970,1280],[905,1250],[820,1241],[735,1255],[655,1282]]);
 ext(arch,-59.5,46,BK,.1);
 k.part('s-pad',(()=>{const g=new T.Group,m=k.ext(shp(arch,X,Y),1.45,BK,.14);put(g,m,0,0,(-61.6-46.5)/30);put(g,k.box(.5,.2,.2,'#50575c'),X(60),Y(-88),Z(-61));S.add(g);return g})(),{zoom:9})}

/* ===== handle, pages 40 and 117 ===== */
{const h=HP([[548,497],[548,470],[632,462],[632,449],[694,449],[694,458],[780,452],[1045,449],[1255,463],[1267,476],[1280,478],[1278,500],[1286,560],[1286,572],[1182,572],[1173,530],[1155,524],[1050,540],[930,570],[820,586],[652,594],[640,620],[596,634],[596,668],[617,685],[600,700],[497,700],[492,575],[515,570],[515,500]]);ext(h,-20.5,11,B2,.14);
 ext(HP([[492,700],[492,600],[600,600],[600,705]]),-25.5,15.4,B2,.06);
 const t=face('top',35.6+20,143,-5);put(t,k.cyl(.3,.05,D),-.05,0,-.01);k.part('h-light',put(t,k.cyl(.1,.02,BK),-.05,0,.04),{zoom:8});
 {const f=face('rear',233,113,-5);k.part('h-tally',put(f,k.rbox(.6,.44,.08,.08,k.mat('#8f3438',{roughness:.25})),0,0,0),{zoom:8})}
 {const b=face('bottom',205,122.5,-5);for(const s of [-1,1])k.part(s<0?'h-left':'h-right',put(b,btn(.1,.1,'#50575c',1.4),-.1,s*.24,0),{press:1,n:[0,-1,.2],az:s<0?.35:Math.PI-.35,el:-.12,zoom:6})}
 for(const s of [1,-1]){const f=face(s>0?'left':'right',35.6,124.5,s>0?11:-21);put(f,k.cyl(.23,.16,CH),0,0,0);put(f,k.cyl(.17,.03,BK),0,0,.16)}
 {const f=face('left',30.7,100,13.5),g=new T.Group;g.add(k.cyl(.21,.14,CH));put(g,k.cyl(.12,.14,CH),0,-.3,0);put(g,k.box(.14,.34,.1,CH),0,-.16,.01);put(g,k.cyl(.07,.03,BK),0,0,.14);k.part('h-lever',put(f,g,0,0,0),{turn:1})}
 {const f=face('front',0,118.1,-5);put(f,k.cyl(.45,.36,CH),0,0,0);put(f,k.cyl(.4,.7,CH),0,0,.3);const r=k.knob(.6,.3,{n:40,m:'#50575c',mark:0});k.part('v-lock',put(f,r,0,0,.72),{turn:1,n:[.3,.4,-.5],zoom:8});put(f,k.rbox(.93,.8,.08,.03,CH),0,0,1.06)}
}

/* ===== XF Universe Fiber adapter ===== */
{const body=AP([[117,162],[298,122],[420,98],[620,82],[690,82],[697,95],[810,625],[803,641],[747,667],[745,750],[738,772],[715,786],[328,786],[318,781],[245,705],[205,676],[165,662],[117,660]]);
 ext(body,bz(551),bz(203),B2,.03);
 const up=AP([[118,168],[298,130],[420,107],[620,91],[684,91],[692,100],[803,622],[790,643],[600,656],[117,658]]),lo=AP([[120,520],[640,510],[772,500],[806,625],[796,640],[745,663],[738,770],[715,784],[328,784],[245,703],[165,660],[120,657]]);
 /* side covers swell out towards the middle, as in the view from the back */
 solid([[44,up],[48.5,inset(up,1)],[53.5,inset(up,7)],[56.4,inset(up,20)]],B);solid([[-73,inset(up,18)],[-68,inset(up,8)],[-61,inset(up,2)],[-54,up]],B);
 for(const [z0,z1] of [[44,47.4],[-59.4,-54]])ext(AP([[205,676],[745,664],[742,760],[715,784],[330,784],[320,779],[245,703]]),z0,z1,B,.03);
 /* line pattern and screws on the left cover */
 {const L=face('left',150,0,57),q=a=>a.map(([x,y])=>[ax(x)-150,by(y)]);line(L,q([[270,250],[243,450],[222,490],[190,512],[165,516]]),-.01);line(L,q([[165,566],[400,552],[600,527],[740,505]]),-.01);
  for(const [x,y,z] of [[146,195,-.12],[654,116,-.12],[146,624,-.12],[773,618,-.12]])scr(L,ax(x)-150,by(y),z);scr(face('left',150,0,47.5),ax(401)-150,by(754),0)}
 /* right cover: fan, air slots and two connectors below, page 114 */
 {const R=face('right',150,0,-73.2),rx=x=>-(139+(685-x)/1.763-150),ry=y=>113.2-(y-318)/1.763;put(R,k.cyl(.73,.03,D),rx(502)/30,ry(515)/30,-.01);line(R,Array.from({length:41},(_,i)=>[rx(502)+22*Math.cos(i*Math.PI/20),ry(515)+22*Math.sin(i*Math.PI/20)]),.025);
  for(let i=0;i<9;i++){const g=k.rbox((92-Math.abs(i-4)*-3)/1.763/30,.08,.02,.03,BK,0);g.rotation.z=-.12;put(R,g,rx(420-i*2.2)/30,ry(460+i*10.6)/30,.0)}k.part('s-air',put(R,k.cyl(.05,.01,D),rx(502)/30,ry(515)/30,.022),{zoom:9});
  for(const [x,y] of [[417,353],[669,392],[669,609],[350,605]])scr(R,rx(x),ry(y),-.2);
  const r=face('right',150,0,-59.6);k.part('a-tp',put(r,k.bnc(),rx(432)/30,ry(666)/30,0),{zoom:7});k.part('a-eth',put(r,k.port(.42,.42,CH),rx(468)/30,ry(666)/30,0),{zoom:7});lab(r,'TP Out / Analog Ref In',rx(414),ry(644),.055);lab(r,'Ethernet',rx(471),ry(644),.055);scr(r,rx(540),ry(674),0)}
 /* pins that lock into the head */
 for(const z of [40,-50])put(face('front',139.5,by(648),z),k.cyl(.09,.56,CH),0,0,0);
 /* top: boss and shoe with V-slot */
 ext(AP([[298,124],[322,102],[333,78],[455,78],[460,97],[420,100]]),-24,14,B2,.03);{const t=face('top',ax(394),by(77),-5);put(t,k.cyl(.27,.07,D),0,0,0)}
 for(const s of [1,-1])ext(AP([[478,96],[478,57],[637,57],[637,84]]),s>0?bz(360):bz(451),s>0?bz(304):bz(394),D,.03);ext(AP([[478,96],[478,75],[637,75],[637,84]]),bz(394),bz(360),D,.02);
 /* ===== back panel, tilted 12 degrees. Local x runs to the camera's right ===== */
 const A=.2097,tl=k.group(null,X(ax(752.5)),Y(by(360)),0);tl.rotation.z=A;const R=k.face(tl,'rear',0,0,0),x=p=>-bz(p),y=p=>(360-p)/3.456/Math.cos(A),at=(id,o,X,Yy,opt)=>k.part(id,put(R,o,x(X)/30,y(Yy)/30,.02),opt||{});
 plate(R,[[x(204),y(98)],[x(551),y(98)],[x(551),y(632)],[x(204),y(632)]],.02,'#1b1e21',-.01,.01);line(R,[[x(212),y(96)],[x(545),y(96)]],.02);scr(R,x(245),y(97),.02);scr(R,x(508),y(97),.02);
 for(const [id,X1,Y1,n] of [['b-reta',427,129,'Ret A'],['b-retb',427,178,'Ret B'],['b-info',427,227,'Info'],['b-eng',476,129,'Eng'],['b-prod',476,178,'Prod'],['b-call',476,227,'Call']]){at(id,btn(.105,.13,'#50575c',1.6),X1,Y1,{press:1});lab(R,n,x(X1),y(Y1-24),.075,{z:.03})}
 at('b-pick',btn(.115,.14,'#e8c52c',1.8),427,277,{press:1});put(R,icon(.17,pick),x(464)/30,y(273)/30,.03);
 [['b-prodv',160,'Prod'],['b-progv',216,'Prog'],['b-engv',272,'Eng']].forEach(([id,q,n])=>{at(id,k.knob(.235,.26,{n:12,m:'#2a2d30'}),527,q,{turn:1});const t=lab(R,n,x(556),y(q),.065,{z:.03});t.rotation.z=Math.PI/2});
 at('b-front',slide(1),482,298,{press:1});lab(R,'Front',x(459),y(298),.055,{z:.03});lab(R,'Rear',x(506),y(298),.055,{z:.03});
 at('a-a1',xl(3,.3),481,351);at('a-a2',xl(3,.3),481,455);at('a-head',xl(5,.3),481,563);lab(R,'Audio 1',x(436),y(312),.07,{z:.03});lab(R,'Audio 2',x(436),y(414),.07,{z:.03});
 at('b-a1',slide(0),482,400,{press:1});at('b-a2',slide(0),482,504,{press:1});for(const q of [410.5,514.5]){lab(R,'Line',x(463),y(q),.045,{z:.03});lab(R,'Mic',x(481),y(q),.045,{z:.03});lab(R,'+48V',x(501),y(q),.045,{z:.03})}
 for(const [id,q,n] of [['a-an',331,'Analog\nVF Out/\nAES In'],['a-vf',419,'VF Out/\nMain Out'],['a-extin',492,'EXT In/\nREF In'],['a-extout',567,'EXT Out']]){at(id,k.bnc(),380,q,{zoom:7});lab(R,n,x(331),y(n[0]=='A'?q:q),.06,{z:.03})}
 at('b-an',slide(1),383,375,{press:1});lab(R,'An VF Out',x(346),y(375),.045,{z:.03});lab(R,'AES In',x(415),y(375),.045,{z:.03});
 line(R,[[x(206),y(618)],[x(551),y(618)]],.02);at('b-on',k.cyl(.065,.05,k.mat('#35c04d',{emissive:'#1c7a2c'}),{seg:24}),378,630);lab(R,'Power On',x(355),y(630),.055,{z:.03});
 /* fiber connector: elbow housing and hanging swivel connector, side view page 119 */
 {const g=new T.Group,e=(p,z0,z1,m,b=.05)=>put(g,k.ext(shp(AP(p),X,Y),(z1-z0)/30-2*b,m,b),0,0,z0/30+b);
  e([[722,185],[735,155],[762,134],[797,128],[830,137],[852,158],[865,185],[881,304],[756,327]],bz(322),bz(194),B,.1);e([[700,120],[800,128],[790,300],[742,300]],bz(398),bz(322),D,.03);
  const c=k.group(g,X(ax(822)),Y(by(315)),Z(bz(250)));c.rotation.z=.17;const d=k.face(c,'bottom',0,0,0);
  const cy=(r,h,z,m,o)=>put(d,k.cyl(r,h,m,o),0,0,z);cy(.45,.2,0,CH,{seg:6});cy(.47,.5,.16,'#3a3f43',{seg:40});cy(.47,.2,.6,'#3a3f43',{top:.58});cy(.61,.12,.8,D);cy(.57,.26,.92,'#3a3f43');put(d,k.ring(.42,.33,.36,CH),0,0,1.16);put(d,k.cyl(.33,.02,BK),0,0,1.3);
  put(d,k.cyl(.07,.08,W,{seg:16}),-.1,0,1.3);put(d,k.cyl(.07,.08,W,{seg:16}),.1,0,1.3);k.part('a-fiber',(S.add(g),g),{zoom:8})}
 /* lower panel, set back */
 const Q=face('rear',ax(745.5),0,0),ql=(id,o,X1,Y1,opt)=>k.part(id,put(Q,o,x(X1)/30,by(Y1)/30,.01),opt||{});
 ql('a-aux',hr(.29,20),252,710);ql('a-script',hr(.19,4),309,704);ql('a-232',hr(.19,6),309,752);ql('a-dcin',xl(4,.33,{male:1,a:[1.75,.6,-.55,-1.5]}),379,724);ql('a-dcout',xl(4,.33,{a:[1.55,2.65,-2.35,-1.25]}),473,724);
 ql('b-over',k.cyl(.045,.05,k.mat('#e08a1e',{emissive:'#6b3d05'}),{seg:20}),437,688);
 const t=(s,X1,Y1,h=.052)=>lab(Q,s,x(X1),by(Y1),h,{z:.02});t('Auxiliary',252,674);t('Script Light',311,679,.047);t('RS-232',309,777);t('DC In (11-17V)',379,681,.045);t('DC Out 12V/4A',478,681,.045)}

/* ===== EyeCatcher EC 270, pages 24, 25, 32, 41 and 42. No straight drawing: shape estimated ===== */
{const V=k.group(null,X(-62),Y(121),Z(-5)),add=(o,x,y,z)=>put(V,o,x,y,z);
 add(k.box(1.0,.5,.7,D),.9,-.05,0);
 const arm=new T.Shape;arm.moveTo(-.55,.85);arm.absarc(-.35,0,.78,Math.PI*.62,Math.PI*1.25);arm.lineTo(-.1,-.85);arm.lineTo(1.0,-.85);arm.lineTo(1.0,.55);arm.lineTo(.6,.85);arm.closePath();add(k.ext(arm,2.9,B,.08),0,0,-1.45);
 for(let i=0;i<5;i++)add(k.box(.03,.03,2.2,'#33383b'),1.09,.1+i*.09,.1);
 /* eyepiece part, turned up as in the drawing on page 32 */
 const U=k.group(V,.1,0,0);U.rotation.z=.6;const u=(o,x,y,z)=>put(U,o,x,y,z),pod=(s,d,m,z)=>{const p=new T.Shape,r=.98*s;p.moveTo(-.1,r);p.absarc(-.1,0,r,Math.PI/2,Math.PI*1.5);p.lineTo(2.5,-.92*s);p.lineTo(2.5,.92*s);p.closePath();return u(k.ext(p,d,m,.14),0,0,z)};
 pod(1,.45,B,1.5);pod(1.06,1.75,B,1.95);pod(.78,.05,'#212529',3.7);
 {const c=k.face(U,'left',.95,0,3.76);put(c,k.rbox(1.0,.62,.02,.03,'#101214'),0,0,0);const q=icon(.62,g=>{g.lineWidth=11;g.beginPath();g.arc(48,64,30,-1,-.05+Math.PI*2-.9,true);g.arc(48,64,30,-.9,.2,true);g.stroke();path(g,[[48,64],[78,64],[88,92],[122,26]]);g.stroke()});put(c,q,0,0,.03)}
 {const g=new T.Group;g.add(k.rbox(.7,.5,.12,.06,'#33383b'));for(let i=0;i<5;i++)put(g,k.box(.4,.03,.02,G),0,-.14+i*.07,.12);k.part('v-clip',put(k.face(U,'top',2.1,.95,2.85),g,0,0,0),{press:1,zoom:9})}
 const e=k.face(U,'rear',2.6,0,2.85);put(e,k.cyl(.95,1.0,B,{top:.88}),0,0,0);{const g=new T.Group;g.add(k.cyl(1.0,.5,D));for(let i=0;i<24;i++){const a=i/12*Math.PI,q=k.box(.07,.12,.46,'#33383b');q.rotation.z=a;put(g,q,Math.cos(a)*1.02,Math.sin(a)*1.02,.25)}k.part('v-diop',put(e,g,0,0,1.0),{turn:1,az:-.6,zoom:10})}
 for(let i=0;i<3;i++)put(e,k.cyl(.92,.17,BK,{top:1.0}),0,0,1.5+i*.17);{const c=put(e,k.cyl(.98,.6,BK,{top:1.28,open:1}),0,0,2.0);c.material=c.material.clone();c.material.side=T.DoubleSide}put(e,k.ring(.94,.6,.03,'#33383b'),0,0,2.02);put(e,k.cyl(.6,.02,k.mat('#4b5a6d',{metalness:.7,roughness:.1})),0,0,2.02);
 /* tally window and buttons A and B on the front of the top */
 {const f=k.group(V,-.62,.66,0);f.rotation.z=.75;const t=k.face(f,'top',0,0,0);k.part('v-tally',put(t,k.rbox(.42,.7,.08,.06,k.mat('#c22a31',{roughness:.25})),0,.98,.05),{n:[-.6,1,0],zoom:8});
  const p=put(t,k.rbox(.44,.95,.05,.12,D),0,.05,.04);const g=new T.Group;for(const [s,y] of [['A',-.24],['B',.24]]){put(g,k.cyl(.13,.05,'#33383b'),s=='A'?.06:-.06,y,0);const c=k.text(s,{h:.12});c.rotation.z=-Math.PI/2;put(g,c,s=='A'?.06:-.06,y,.056)}k.part('v-ab',put(t,g,0,.05,.09),{press:1,n:[-.6,1,0],zoom:8})}
 /* switches and controls on the back of the arm, page 42 */
 const q=k.face(V,'rear',1.09,-.5,.05),o={zoom:5.5,az:1.12,el:.02};put(q,k.rbox(1.7,.66,.03,.05,'#212529'),-.42,0,-.02);
 [['v-mode',-.95,'Mode','Menu','Peak',1],['v-tsw',-.42,'Tally','OffLow','Hi',0],['v-c',.11,'SW C','On','Off',1]].forEach(([id,x,n,a,b])=>{const s=new T.Group;s.add(k.rbox(.24,.11,.02,.05,BK,0));put(s,k.cyl(.04,.1,CH,{seg:18}),-.05,0,.01);k.part(id,put(q,s,x,.17,.01),o);lab(q,n,x*30,.28*30,.055,{z:.02});lab(q,a,(x-.12)*30,.07*30,.04,{z:.02});lab(q,b,(x+.13)*30,.07*30,.04,{z:.02})});
 [['v-peak',-.95],['v-con',-.42],['v-bri',.11]].forEach(([id,x])=>{put(q,k.ring(.21,.18,.02,BK),x,-.14,0);k.part(id,put(q,k.knob(.16,.2,{m:'#2a2d30',n:14,mark:0}),x,-.14,.01),{...o,turn:1})});
 put(q,icon(.1,g=>{g.beginPath();g.arc(64,64,40,0,7);g.stroke();g.beginPath();g.arc(64,64,40,-1.57,1.57);g.fill()}),-.16,-.25,.02);put(q,icon(.1,g=>{g.beginPath();g.arc(64,64,24,0,7);g.stroke();for(let i=0;i<8;i++){const a=i*Math.PI/4;path(g,[[64+38*Math.cos(a),64+38*Math.sin(a)],[64+54*Math.cos(a),64+54*Math.sin(a)]]);g.stroke()}}),.36,-.25,.02);
 k.part('v-rt',put(k.face(V,'rear',1.09,.38,1.3),k.cyl(.05,.05,k.mat('#c22a31')),0,0,0),{zoom:7});
 /* microphone with its holder on the camera's right */
 {const g=new T.Group,m=k.face(g,'front',.7,.72,-1.95);put(m,k.ring(.5,.4,1.2,D),0,0,0);for(const z of [.05,1.0])put(m,k.ring(.58,.5,.12,BK),0,0,z);for(let i=0;i<3;i++){const a=i*2.1+.4;put(m,k.box(.14,.14,1.2,'#33383b'),Math.cos(a)*.48,Math.sin(a)*.48,.6)}put(m,k.cyl(.34,1.2,CH),0,0,-.1);
  put(m,k.cyl(.62,2.6,BK,{top:.56}),0,0,1.2);put(m,k.cyl(.56,.3,BK,{top:.3}),0,0,3.8);put(g,k.box(1.3,.16,.9,D),.1,1.12,-1.3);for(const x of [-.35,.55])put(k.face(g,'top',x,1.2,-1.1),k.cyl(.1,.3,CH),0,0,0);V.add(g);k.part('x-mic',g,{zoom:12});k.extra('mic',g)}
}
/* ===== tripod adapter plate, page 27, below the camera. No sizes given ===== */
{const g=new T.Group;S.add(g);const Y0=-4.5;put(g,k.box(6.2,.4,1.5,'#3a4045'),X(75),Y0,0);put(g,k.box(1.0,.25,1.9,'#50575c'),X(8),Y0+.25,0);put(g,k.box(1.3,.55,2.1,'#3a4045'),X(152),Y0+.05,0);put(k.face(g,'top',X(150),Y0+.32,0),k.cyl(.2,.22,CH),0,0,0);
 put(g,k.box(.5,.3,.25,k.mat('#b3262d')),X(80),Y0,.86);put(g,k.box(.3,.3,.3,D),X(97),Y0,.86);const l=k.rbox(.22,1.3,.14,.08,CH);put(k.face(g,'top',X(166),Y0+.32,.7),l,0,0,0);k.part('x-plate',g,{zoom:13});k.extra('plate',g)}
}
