/* 3D model of the NVISION NV9601 X-Y control panel. 1 unit = 30 mm.
   Front: figure 1-2 (PDF page 17). Back: figure 1-3 (page 18). Box: figure 2-5 (page 28). Sizes: table 1-2 (page 19).
   The drawing of the front is flatter than the stated height of 88.9 mm, so rows are spread to that height and the buttons stay square. */
function Nv9601Model(k){
const T=k.T,S=k.scene,put=k.put,M=k.mat,mm=v=>v/30,BK=M('#0c0d0f',{roughness:.6,metalness:.15}),BD=M('#3b3f42',{roughness:.55,metalness:.35}),CAP='#b9bdbb',INK='#101214',CH=M('#b9bfc1',{metalness:.8,roughness:.25}),W=mm(482.6),H=mm(88.9),D=mm(217.2),Z=D/2;
/* ---- front, positions in pixels of the enlarged drawing (2600 x 386) */
const F=k.group(S,0,0,Z),X=p=>(p-1312.5)*.1857/30,Y=p=>(205-p)*.2303/30,w=65*.1857/30;
{const s=k.shape([[-W/2,-H/2+.01],[W/2,-H/2+.01],[W/2,H/2-.01],[-W/2,H/2-.01]]);for(const x of [51,2569])for(const y of [42,367]){const p=new T.Path;p.absellipse(X(x),Y(y),22*.1857/30,.11,0,Math.PI*2);s.holes.push(p)}
 const o=k.ext(s,.1,BK,.01);put(F,o,0,0,-.1);k.part('f-panel',o,{zoom:19,n:[0,0,1],at:[X(51),Y(120),.1]});for(const x of [144,2473])put(F,k.box(.025,H-.03,.006,'#a9adab'),X(x),0,.005)}
const words=(g,L)=>{for(const [t,y,h] of L){const o=k.text(t,{h,color:INK});const q=o.geometry.parameters.width;if(q>w-.03)o.scale.x=(w-.03)/q;put(g,o,0,y,.155)}};
const key=(id,x,y,L,line)=>{const g=new T.Group;g.add(k.rbox(w,w,.15,.03,CAP,.02));words(g,L);if(line)put(g,k.box(w,.008,.004,INK),0,0,.152);put(F,g,X(x),Y(y),0);k.part(id,g,{press:.05,zoom:5,n:[0,0,1]})};
const one=t=>[[t,0,.085]],two=(a,b)=>[[a,.05,.08],[b,-.05,.08]];
[['b-clear',209,81,one('Clear')],['b-xy',311,81,[['X-Y',.09,.08],['Multi',-.09,.08]],1],['b-info',209,164,one('Info')],['b-menu',311,164,one('Menu')],['b-def',209,248,two('Default','State')],['b-salvo',311,248,one('Salvo')],['b-take',209,331,one('Take')],['b-chop',311,331,one('Chop')],
 ['b-pgup',1477,166,two('Page','Up')],['b-pgdn',1477,250,two('Page','Down')],['b-prot',1640,67,one('Prot')],['b-src',1743,67,one('Src')],['b-lock',1640,160,one('Lock')],['b-dest',1743,160,one('Dest')],['b-scrl',1640,252,one('Scroll')],['b-hold',1743,252,one('Hold')],['b-prev',1640,345,two('Prev','Src')],['b-free',1743,345,two('Free','Src')]].forEach(a=>key(...a));
const CAT=[['VTR 1','Disk 2','Test 3','Cam ','TCine '],['HDDR 4','SDDR 5','SDCam/SDMon 6','HDCam/HDMon ','Sat '],['Ctrl 7','Edit 8','Studio 9','CGen/Xmit ','Net '],['FrStor ','SrStor 0','Aux ','Remt ','Mstr ']];
CAT.forEach((R,r)=>R.forEach((t,c)=>{const [a,n]=t.split(' ');const L=a.split('/').map((q,i)=>[q,.135-i*.075,.07]);if(n)L.push([n,-.1,.115]);key(n?'b-num':'b-cat',1905+c*103,67+r*92.5,L)}));
for(let i=0;i<8;i++)key('b-line',590+i*102.7,347,[[''+(i+1),0,.13]]);
for(const [y,s] of [[166,1],[250,-1]]){put(F,k.box(.03,.24,.006,WH()),X(1551),Y(y+s*8),.005);const a=k.plate([[-.09,0],[.09,0],[0,s*.15]].sort((p,q)=>s>0?0:0),.006,WH(),.001);if(s<0)a.scale.x=1;put(F,a,X(1551),Y(y)+s*.08,.004)}
function WH(){return '#b5b9b7'}
for(const [t,x] of [['Preset',793],['Status',1030],['Lev/Dest',1282]])put(F,k.text(t,{h:.135,color:'#c9cdcb'}),X(x),Y(58),.008);
put(F,k.text('NV9601',{h:.13,color:'#c9cdcb'}),X(1452),Y(347),.008);{const g=new T.Group,n=k.text('N',{h:.13,color:'#c9cdcb'}),v=k.text('V',{h:.24,color:'#c9cdcb'}),i=k.text('ISION',{h:.12,color:'#b0b4b2'});put(g,n,-.4,-.02,0);put(g,v,-.23,-.01,0);put(g,i,.17,-.02,0);put(F,g,X(445),Y(345),.008)}
/* display: 892 x 212 pixels of the drawing */
{const g=new T.Group,dw=892*.1857/30,dh=212*.2303/30;g.add(k.frame(dw+.04,dh+.04,.03,.025,.01,'#a9adab'));const s=k.screen(dw,dh,1000,(c,cw,ch,st)=>NV_DRAW(c,cw,ch,st.d||NV_XY));put(g,s,0,0,.012);put(F,g,X(946),Y(190),.002);k.part('d-disp',g,{zoom:8,n:[0,0,1]})}
/* ---- box */
const bw=mm(432);put(S,k.rbox(bw,H-.06,D-.12,.01,BD,0),0,0,-Z);
/* ---- back, pixels of the drawing at 2000 wide, true to scale */
const R=k.face(null,'right',0,0,-Z),x=p=>(p-989.5)*.2469/30,y=p=>(201.5-p)*.2469/30,P=(o,a,b,z=0)=>put(R,o,x(a),y(b),z),lab=(t,a,b,h=.075)=>P(k.text(t,{h,color:'#c9cdcb'}),a,b,.006);
for(const s of [-1,1])put(S,k.box(.06,H-.06,.5,BD),s*(bw/2+.03),0,Z-.35);
{const g=new T.Group,q=.2469/30,o=(L,d,m)=>k.plate(L.map(([a,b])=>[a*q,b*q]).reverse(),d,m,.01);g.add(o([[-93,0],[-62,72],[62,72],[93,0],[62,-72],[-62,-72]],.09,'#1a1c1e'));for(const s of [-1,1]){put(g,k.cyl(.09,.06,CH,{seg:6}),s*75*q,0,.09)}const i=new T.Group;put(i,k.frame(114*q,64*q,.05,.05,.02,'#3a3e41'),0,0,0);put(i,k.box(86*q,44*q,.01,'#050607'),0,0,.0);for(const [a,b] of [[-29,-8],[29,-8],[0,8]])put(i,k.box(.045,.13,.1,CH),a*q,b*q,.02);put(g,i,0,26*q,.09);const f=new T.Group;f.add(k.rbox(108*q,40*q,.06,.02,'#4a4f52'));put(g,f,0,-34*q,.09);P(g,220,280);k.part('r-ac',i,{zoom:6,n:[0,0,1]});k.part('r-fuse',f,{zoom:6,n:[0,0,1]})}
{const j=k.rj45();P(j,990,316);k.part('r-10t',j,{zoom:5,n:[0,0,1]});lab('10 BASE T',989,276)}{const b=k.bnc();P(b,1139,318);k.part('r-10b',b,{zoom:5,n:[0,0,1]});lab('10 BASE 2',1140,274)}
const db=(id,a,t1,t2)=>{const g=new T.Group,s=[[-.31,.13],[.31,.13],[.25,-.13],[-.25,-.13]];g.add(k.rbox(1.0,.4,.03,.04,CH,0));put(g,k.plate([...s].reverse().map(([a,b])=>[a,b]),.17,CH,.01),0,0,.03);put(g,k.plate([...s].reverse().map(([a,b])=>[a*.86,b*.8]),.012,'#0b0c0d',.001),0,0,.195);for(let i=0;i<9;i++)put(g,k.cyl(.018,.04,CH,{seg:8}),i<5?(i-2)*.1:(i-6.5)*.1,i<5?.045:-.045,.2);for(const q of [-1,1])put(g,k.cyl(.075,.13,CH,{seg:6}),q*.405,0,.03);P(g,a,319);k.part(id,g,{zoom:5,n:[0,0,1]});lab(t1,a,272);lab(t2,a,292)};
db('r-232',1315,'RS232','DIAGNOSTIC');db('r-422',1515,'RS422','CONTROLLED');db('r-422',1703,'RS422','CONTROLLING');
/* printed texts */
const tri=(a,b,s,t)=>{const r=s*.2469/30,g=new T.Group;for(const [d,m] of [[1,'#c9cdcb'],[.8,'#3b3f42']])put(g,k.plate([[-r*d,-r*.75*d],[r*d,-r*.75*d],[0,r*d]],.004,m,0),0,d<1?-.004:0,d<1?.003:0);put(g,k.text(t,{h:r*.9,color:'#c9cdcb'}),0,-r*.15,.012);P(g,a,b,.002)};
tri(385,224,20,'=');tri(366,284,20,'!');tri(650,252,20,'!');tri(709,252,20,'ϟ');lab('T1.0A 250V',384,250,.07);lab('CAUTION',446,289,.14);[['PLEASE  READ  INSTRUCTION',445,310],['IN MANUAL BEFORE CONNECTING',457,328],['EQUIPMENT  TO  THE  MAINS',444,345]].forEach(([t,a,b])=>lab(t,a,b,.07));[['CNTRL NO. 9K50',581,214],['PROFESSIONAL',580,230],['VIDEO/AUDIO',570,245],['NVISION, INC',672,280],['90-130/180-250 V',683,295],['0.5A/0.3A',658,311],['50/60Hz',654,327],['30 WATTS MAX',678,343]].forEach(([t,a,b])=>lab(t,a,b,.07));lab('UL',489,229,.14);P(k.ring(.19,.175,.004,'#c9cdcb'),489,229,.002);lab('CE',674,223,.17);
}
/* The display: [x in thousandths, row 0 to 7, text, 'r' to align right], a text of '#' is the small square. */
const NV_XY=[[10,0,'X-Y'],[10,1,'Dest'],[10,2,'Monitor 1'],[10,4,'VTR'],[10,5,'___2'],[10,7,'Page 1'],...['HDVideo','SDVideo','AES 1/2','AES 3/4','TimeCode','Control','AnVideo','AnAudio'].flatMap((n,i)=>[1,6,7].includes(i)?[[260,i,'--------'],[508,i,'--------'],[768,i,n]]:[[260,i,'VTR-02'],[472,i,i<4?'L+':'L'],[508,i,'VTR-01'],[768,i,n],[975,i,'#']])];
function NV_DRAW(c,w,h,L){c.fillStyle='#15171a';c.fillRect(0,0,w,h);const rh=h/8.4,fs=rh*.92;c.fillStyle='#e6eae8';c.textBaseline='middle';c.font=`${fs}px Arial,"Liberation Sans",sans-serif`;for(const [x,r,t,a] of L){const px=x/1000*w,py=(r+.7)*rh;if(t=='#')c.fillRect(px,py-rh*.32,rh*.5,rh*.6);else{c.textAlign=a?'right':'left';c.save();c.translate(px,py);c.scale(1.12,1);c.fillText(t,0,0);c.restore()}}}
