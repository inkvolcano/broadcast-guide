/* Riedel Artist-1024. Millimeters, 1 unit = 40 mm (S). Size from manual 8.7, figures 13 and 14: 483 x 88 mm, body 445 mm wide, 380 mm deep, 404 with handles.
   Shape sources: figure 13 (front, 3.149 px per mm), 16 (card), 10 (power supply), 11 (fan unit), 14 (top), 15 (side), 18 (behind the front filters);
   colours, grille holes and the modules in the slots from Riedel's product photos (RID_1010010_ARTIST_1024_01 and _02). */
window.ARTIST1024=k=>{
 const R=RIEDEL(k),{T,S,b,put,blk,rb,cyl,ring,text,scw,glow,ext,rrs,holeR,steel,gold,flat,lathe}=R;
 const gun=k.mat('#30353b',{roughness:.55,metalness:.25,envMapIntensity:.5}),gun2=k.mat('#292d32',{roughness:.55,metalness:.25,envMapIntensity:.5}),hnd=k.mat('#4c5159',{roughness:.5,metalness:.3,envMapIntensity:.55}),black=k.mat('#121315',{roughness:.45,metalness:.1,envMapIntensity:.4}),lid=k.mat('#6d737b',{roughness:.5,metalness:.35,envMapIntensity:.55}),pcb=glow('#12502c','#0a3018'),tin=k.mat('#8c9092',{roughness:.35,metalness:.6,envMapIntensity:.6}),frost=glow('#d9dfe2','#6a7074'),ink='#d5d9dc';
 const f=k.face(null,'left',0,0,0),r=k.face(null,'right',0,0,-352*S),F=(x,y)=>[(x-770.5)/3.149,(1212-y)/3.15];
 const box=(w,h,d,m,x,y,z)=>{const o=k.box(w*S,h*S,d*S,m);o.position.set(x*S,y*S,z*S);k.scene.add(o);return o};
 const lit=[],led=(w,h,on)=>{const m=new T.MeshBasicMaterial({color:'#c9c4bb',toneMapped:false}),o=flat(new T.Mesh(new T.PlaneGeometry(w*S,h*S),m));o.userData.ink=1;if(on)lit.push([m,on]);return o};
 k.screens.push(s=>lit.forEach(([m,c])=>m.color.set(s.v=='off'?'#8d8a84':c)));
 /* screw with a cross, on a round shaft that stands out. The caught screws of the cards and units */
 const cross=(q,z=0)=>{const g=new T.Group;for(const a of [0,1])k.put(g,flat(k.box((a?.55:q*1.2)*S,(a?q*1.2:.55)*S,.1*S,blk)),0,0,(z+.05)*S);return g};
 const thumb=(h=5)=>{const g=new T.Group;g.add(ring(3.5,2.8,.2,blk));g.add(cyl(2.7,h,steel,{seg:20}));g.add(cross(2.4,h));return g};

 /* ---------- body ---------- */
 for(const y of [-1,1])box(441,1.5,350,y>0?lid:gun2,0,y*43.2,-176);for(const x of [-1,1]){box(1.5,87,350,gun2,x*219.8,0,-176);box(2.4,87,380,gun2,x*221.8,0,-190)}
 box(438,84,2,blk,0,0,-60);box(438,84,2,gun2,0,0,-344);
 const top=k.face(null,'top',0,43.95*S,-176*S),tx=x=>(x-454)/.917,ty=y=>(609.5-y)/.917*-1;
 {const P=[[323,462],[518,462],[323,545],[518,545]];for(const y of [593,676,758])for(const x of [323,392,461,530,599])P.push([x,y]);for(const [x,y] of P)put(top,scw(2.7),[tx(x),ty(y)*-1],0);for(const x of [257,323,388,453,519,584,649])put(top,flat(k.box(5*S,2*S,.1*S,blk)),[tx(x),ty(577.5)*-1],.05)}
 /* bracket plates: rows of screw holes at the top and bottom edge */
 for(const [side,x] of [['rear',223.1],['front',-223.1]]){const g=k.face(null,side,x*S,0,-190*S);for(const u of [-172,-146,-121,-96,24,50,75,133,159])for(const y of [-36,36])put(g,flat(cyl(2,.1,blk)),[(side=='rear'?1:-1)*u,y],.02)}

 /* ---------- rack ears and handles ---------- */
 for(const d of [-1,1]){const g=new T.Group,s=rrs(21.4,87.4,3);for(const y of [38,-38])holeR(s,d*1.6,y,10.2,6.6,3.2);g.add(ext(s,3,gun,.4));put(g,rb(3,87,3.2,.3,gun,.3),[-d*12.2,0],0);
  const c=new T.Shape;[[0,-27],[20,-27],[24,-23],[24,23],[20,27],[0,27]].forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x*S,y*S));c.closePath();holeR(c,8.4,0,16.8,43,1.2);const h=ext(c,8.6,hnd,.7);h.rotation.y=-Math.PI/2;put(g,h,[d*.6+4.3,0],3);k.part('ears',put(f,g,[d*230.8,0],-3),{zoom:9})}

 /* ---------- display unit ---------- */
 {const [x0]=F(1268,0),[x1]=F(1453,0),w=x1-x0,c=(x0+x1)/2,u=new T.Group;put(f,u,[c,0],0);put(u,rb(w-.5,87,60,.4,gun,.3),[0,0],-60.2);put(u,rb(w-1.4,83,.5,.3,black,.1),[0,0],-.1);
  text(u,'ARTIST-1024',[0,F(0,1092)[1]],2.6,{c:ink,z:.5});
  const D=[37.6,54.4],p=F(1362,1195);k.part('disp',(()=>{const g=new T.Group;g.add(k.frame((D[0]+1.6)*S,(D[1]+1.6)*S,.8*S,.9*S,1*S,black));put(g,k.screen(D[0]*S,D[1]*S,528,A1K.draw),[0,0],.35);return put(u,g,[p[0]-c,p[1]],.4)})(),{zoom:5});
  put(u,R.nfc(1),[F(1287,0)[0]-c,F(0,1217)[1]],.5);put(u,R.bt(1),[F(1436,0)[0]-c,F(0,1217)[1]],.5);
  const e=F(1361,1316),kn=k.mat('#c3202a',{roughness:.45,metalness:.05,envMapIntensity:.45}),g=new T.Group;put(g,ring(8.6,7.4,.4,black),[0,0],0);g.add(lathe([[7.1,0],[7.3,.6],[7,18],[6.7,18.9],[6,19.2],[0,19.2]],kn,44));
  const m=glow('#5d0d13','#3a080c');for(let i=0;i<4;i++){const q=new T.Mesh(new T.RingGeometry(4.3*S,5*S,14,1,i*Math.PI/2+.22,Math.PI/2-.44),m);q.userData.ink=1;put(g,q,[0,0],19.26)}k.part('enc',put(u,g,[e[0]-c,e[1]],.4),{zoom:4.4,press:1})}

 /* ---------- cards ---------- */
 const CW=75,C=(x,y)=>[(x-703)/17.41,(331-y)/17.4];
 const print=R.glyph(74,21,x=>{const Y=y=>10.5-C(0,y)[1],X=v=>37+C(v,0)[0];x.fillStyle=ink;x.strokeStyle=ink;
  const dice=(px,n)=>{const c=X(px),y=Y(467);x.fillRect(c-1.05,y-1.05,2.1,2.1);x.save();x.fillStyle='#23262a';const a=.62;({1:[[0,0]],2:[[a,-a],[-a,a]],3:[[a,-a],[0,0],[-a,a]],4:[[a,a],[-a,-a],[a,-a],[-a,a]],5:[[a,a],[-a,-a],[a,-a],[-a,a],[0,0]],6:[[a,a],[-a,-a],[a,-a],[-a,a],[a,0],[-a,0]]})[n].forEach(([u,v])=>{x.beginPath();x.arc(c+u,y+v,.24,0,7);x.fill()});x.restore()};
  [110,325,577,830,1084,1297].forEach((p,i)=>dice(p,i+1));x.textAlign='center';x.textBaseline='middle';x.font='600 2.1px Arial';for(const [p,t] of [[271,'0'],[376,'I'],[525,'0'],[630,'I'],[1030,'0'],[1136,'I']])x.fillText(t,X(p),Y(467));x.font='500 2.3px Arial Narrow,Arial';x.fillText('UIC-128-II',X(828),Y(287))},22);
 const LEDS=[110,271,376,525,630,830,1030,1136,1297];
 /* modules as in Riedel's product photo: copper (RJ45), fiber (two LC), MADI (two small BNC) */
 const mod={cu:()=>{const g=new T.Group;g.add(rb(13.2,8.6,12,.3,gold,.2));put(g,flat(k.box(10.6*S,6.2*S,.1*S,blk)),[0,-.3],12);put(g,flat(k.box(5*S,1.4*S,.12*S,blk)),[0,3.3],12);g.add(b.merge([...Array(8)].map((_,n)=>[b.bx(.45,3,.3),(n-3.5)*1.02*S,-1.6*S,12*S]),steel));return g},
  lc:()=>{const g=new T.Group;g.add(rb(13.2,8.6,12,.3,tin,.2));for(const x of [-3.1,3.1]){put(g,flat(k.box(4.8*S,5.4*S,.1*S,blk)),[x,-.4],12);put(g,ring(1.2,.5,.5,frost),[x,-1],12)}put(g,rb(12.8,1.3,3,.3,glow('#1f66b8','#123f78'),.2),[0,4.2],10.4);return g},
  bnc:()=>{const g=new T.Group;g.add(rb(13.2,8.6,9,.3,tin,.2));for(const [x,y] of [[-3.3,1.6],[3.3,-1.6]]){put(g,ring(2.4,1.7,9,gold),[x,y],9);put(g,cyl(.4,6,gold),[x,y],9);put(g,cyl(1.7,.2,blk),[x,y],9)}return g}};
 const MOD=[0,'cu cu','cu cu','lc lc','lc lc','cu cu','cu cu','cu cu','lc lc','lc lc','bnc lc'];
 const uic=n=>{const net=n==3||n==8,g=new T.Group,at=(o,x,y,z=0)=>put(g,o,C(x,y),z),pl=new T.Group;pl.add(rb(CW-.5,20,3,.3,gun,.2));put(pl,rb(CW-.5,1.2,3.6,.2,gun2,.1),[0,9.6],0);put(pl,rb(CW-.5,1.2,3.6,.2,gun2,.1),[0,-9.8],0);pl.add(put(new T.Group,print.clone(),[0,0],3.05));for(const x of [105,1307])put(pl,(()=>{const q=new T.Group;q.add(flat(k.box(5*S,6*S,.1*S,blk)));q.add(put(new T.Group,thumb(5.5),[0,-.8],.1));return q})(),C(x,302),3);put(pl,flat(cyl(.7,.1,blk)),C(450,440),3);put(g,pl,[0,0],-3);k.part(net?'nic':'sic',pl,{zoom:5});
  const cg=x=>{const q=new T.Group;q.add(k.frame(15*S,10.4*S,.8*S,.4*S,.7*S,steel));q.add(flat(k.rbox(13.4*S,8.8*S,.1*S,.2*S,blk,0)));put(q,k.box(9*S,.6*S,.2*S,tin),[0,-3.3],.1);const m=mod[MOD[n].split(' ')[x>0?1:0]]();q.add(m);k.extra('mods',m);return q};
  k.part(net?'down':'med1',at(cg(0),322,312),{zoom:3.6});k.part(net?'upst':'med2',at(cg(1),580,312),{zoom:3.6});
  k.part(net?'usbn':'usbs',at(R.usbC(),830,371),{zoom:3});k.part('conf',at(R.rj(16.4,12.6,0),1085,294),{zoom:3.4});
  const L=(id,i,on)=>k.part(id,(()=>{const q=new T.Group;for(const j of i)put(q,led(2.3,.95,on&&on[j]),C(LEDS[j],433),.12);g.add(q);return q})(),{zoom:3,at:[C(i.reduce((a,j)=>a+LEDS[j],0)/i.length,0)[0]*S,C(0,433)[1]*S,0]});
  L('l1',[0]);if(net){L('ldn',[1,2]);L('lup',[3,4])}else{L('lm1',[1,2]);L('lm2',[3,4])}L('l6',[5]);L('l78',[6,7]);L('l9',[8],{8:'#3d86ff'});
  put(g,k.box(70*S,1.6*S,150*S,pcb),[0,-7.6],-80);put(g,k.box(30*S,10*S,46*S,tin),[-14.5,1],-29);put(g,k.box(16*S,12.6*S,20*S,tin),[22,2],-15);return g};
 const cx=[205,441,677.5,914,1150];
 for(let i=0;i<10;i++){const low=i>4,g=new T.Group,[x,y]=F(cx[i%5],low?1249:1176.5);g.add(uic(i+1));if(low)g.rotation.z=Math.PI;put(f,g,[x,y],0)}
 const [gx0]=F(87,0),[gx1]=F(1268,0),gw=gx1-gx0,gc=(gx0+gx1)/2;put(f,rb(gw,1.6,58,.2,gun2,.1),[gc,0],-59);for(const [a] of [[323],[559],[796],[1032]])put(f,k.box(1*S,42*S,50*S,gun2),[F(a,0)[0],0],-28);
 /* behind the filters: the air guides. Figure 18 shows the lower five */
 for(let i=0;i<5;i++){const g=new T.Group,s=k.shape([[-35,0],[35,0],[31,-9],[-31,-9]].map(q=>q.map(v=>v*S)));g.add(ext(s,40,frost,.6));put(g,k.box(73*S,1.4*S,60*S,pcb),[0,1],10);k.part('wedge',put(f,g,[F(cx[i],0)[0],F(0,1287)[1]],-46),{zoom:6})}
 /* filters with their grille */
 for(const y of [1107.5,1317.5]){const g=new T.Group,w=gw-.6;g.add(rb(w,20.6,12,.3,gun,.2));put(g,rb(w,1,1,.2,gun2,.1),[0,9.6],12);const l=[],c0=(F(108,0)[0]+F(1248,0)[0])/2-gc;for(let i=0;i<159;i++)for(let j=0;j<6;j++){const q=new T.CircleGeometry(.98*S,8);l.push([q,(c0+(i-79)*2.27)*S,((2.5-j)*2.6+(i%2?-.65:.65))*S,12.06*S])}g.add(flat(b.merge(l,blk)));for(const d of [-1,1])put(g,thumb(5),[d*(w/2-3.4),-1],12);k.part('ffilt',put(f,g,[gc,F(0,y)[1]],-12),{zoom:12});k.extra('filt',g)}

 /* ---------- rear ---------- */
 const P=(x,y)=>[(x-470)/5.78,(540-y)/5.78];
 for(const y of [22,-22]){const g=new T.Group,pl=rb(152.6,43.4,2,.3,gun,.2);const u=new T.Group;u.add(pl);for(const x of [39,900])for(const q of [480,603])put(u,thumb(5),P(x,q),2);text(u,'PSU - 1024  |  100-240 V~  |  50/60 Hz  |  max 2,3 A',P(612,558),2,{c:ink,z:2.1});text(u,'PWR',P(422,640),2,{c:ink,z:2.1});text(u,'ERR',P(517,640),2,{c:ink,z:2.1});g.add(u);k.part('psu',u,{zoom:8});
  const c=new T.Group;c.add(rb(23.7,31.3,.6,.4,tin,.1));put(c,(()=>{const q=new T.Group,i=R.iec(27.6,20.4);i.rotation.z=Math.PI/2;q.add(i);return q})(),[0,0],.7);k.part('mains',put(g,c,P(205,540),2),{zoom:4});
  const l=new T.Group;put(l,led(2.4,1,'#46c84a'),P(453,641),0);put(l,led(2.4,1),P(489,641),0);k.part('psuled',put(g,l,[0,0],2.1),{zoom:3.4,at:[...P(471,641).map(v=>v*S),0]});put(r,g,[-146,y],0)}
 {const Q=(x,y)=>[(x-470)/4.118,(890-y)/4.118],g=new T.Group;g.add(rb(216,87,2,.3,gun,.2));for(const x of [27,912])for(const y of [750,1029])put(g,thumb(6),Q(x,y),2);text(g,'FAN - 1024  |  ROTATE INNER FAN MODULE TO INVERT AIRFLOW',Q(510,730),2,{c:ink,z:2.1});k.part('fan',put(r,g,[39,0],0),{zoom:11});
  const h=new T.Group;h.add(rb(182,62.4,1.4,1,gun2,.3));const l=[];for(let j=0;j<7;j++){const n=j%2?21:20;for(let i=0;i<n;i++){const q=new T.CircleGeometry(3.7*S,6,Math.PI/6),[x,y]=Q(470+(i-(n-1)/2)*31.5,808+j*27.4);l.push([q,x*S,y*S,1.45*S])}}h.add(flat(b.merge(l,blk)));for(const x of [143,470,797])for(const y of [781,1000])put(h,scw(2),Q(x,y),1.4);for(const x of [105,834])for(const y of [778,1002])put(h,thumb(6),Q(x,y),1.4);k.part('rfilt',put(r,h,[39,0],2),{zoom:9})}
 {const g=new T.Group;[33,11,-11,-33].forEach(y=>{const q=new T.Group;q.add(rb(74.4,20.8,2,.3,gun,.2));for(const d of [-1,1])put(q,thumb(6),[d*33.6,0],2);put(g,q,[0,y],0)});k.part('rbays',put(r,g,[184.8,0],0),{zoom:7})}
};
