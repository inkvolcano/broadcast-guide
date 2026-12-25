/* Fujinon UA lenses for shoulder cameras with the S10 drive unit: 3D model of seven lenses.
   Sizes in mm, measured in the outline drawings of the manuals (LP761A, LP731A, LP765A, LP652A and LP481A drawings of the 2/3" 4K Premier manual p. 101-105, UA13x4.5 p. 95, UA22x4.8 p. 91).
   s = distance in front of the mount face. Building blocks: lens3d.js. Drive unit: drive.js (it sits 23.2 mm further back than on the Duvo lenses). 1 unit = 20 mm. */
window.FUJI_ENG_LENSES=(()=>{
const I=[['1.8',30],['2.8',20],['4',10.5],['5.6',2],['8',-7],['11',-16],['16',-24.5],['C',-37.5]];
const wide={hw:83,hh:70.7,ch:[62,69,81.3,47.6]},mid={hw:73,hh:63.2,ch:[56.5,62,72,42]};
const L={
ua13:{no:'UA13x4.5BERD-S10',sub:'1:1.8/4.5-59mm',L:253,glass:41,front:47.5,box:'B',I,ext:[-93,-47],
 r1:[125.3,149.6,24,-3.7,10.4,1],r2:[158.2,198.6,24,-3.7,8.6],mid:[151.3,155.4,24,-3.7,2.2],prof:[[125,35.9],[149.6,35.9],[153.8,38.8],[158.6,40.9],[163.3,41.7],[199,41.8]],
 barrel:[[199,41],[200.4,41.9],[208,42],[208.2,41.3],[208.7,42],[212.9,42.1],[216.4,43.8],[219.2,47.4],[220.7,48.2],[221,48.9],[225.2,48.9],[225.4,50],[233.6,53.5],[234.3,53.5],[234.4,52.1],[236.5,52.1]],
 hood:{...wide,e:278.6,cone:[[235.5,52.5],[239,57],[244,64.5],[245,68.8],[249,76],[253,81.7],[259,95],[263,115]],k:231,lug:[227,235.4]},
 ft:[['ft',44],['∞',30],['15',20],['5',1],['3',-16],['2',-38],['1.5',-59]],m:[['m',42],['5',21.5],['2',8],['1',-12],['0.6',-39.5],['0.4',-67]],zf:[['4.5',30],['8',48.7],['15',72],['30',96]],tele:'59',name:'1:1.8/4.5-59',
 holes:[[103,-29.5,1.4],[103,-44.5,3],[103,-58,2.9,1],[115,84,3.5],[103,107,3]],ztap:25.5,nz:44,zs:[80,87],mlev:26.6,ff:171,zlev:56},
ua14:{no:'UA14x4.5BERD-S10B',sub:'1:1.8/4.5-63mm',L:238.5,glass:41,front:47.5,box:'A',I,ext:[-110,-8],
 r1:[125.5,151.6,28,0,8,0],r2:[153.7,186.4,28,0,7.5],prof:[[125,35.9],[150.5,35.9],[153.7,37.5],[156.3,38.7],[162.2,40.3],[166.8,40.8],[177,40.9],[182,40.8],[187.2,39.8]],
 barrel:[[187.2,39.5],[195.4,38.9],[195.5,37.7],[195.8,38.9],[199.5,39.1],[203,40.2],[207.2,42.5],[207.6,44.9],[210.3,44.9],[213.2,46.6],[213.8,47],[217.6,48.8],[218.2,49.9],[226,53.4],[226.8,53.5],[226.9,52.1],[228.5,52.1]],
 hood:{...wide,e:264.6,cone:[[228,52.2],[230.5,63],[231.6,68.8],[235,75],[240,81.7],[245.5,95],[250,115]],k:222.8,lug:[218.6,227.2]},
 ft:[['ft',44],['∞',31],['15',20],['5',-1],['3',-21],['2',-44.5],['1.5',-61]],m:[['m',43],['5',22],['2',6],['1',-16],['0.6',-44.5]],zf:[['4.5',30],['8',55.5],['15',78],['30',99]],tele:'63',name:'1:1.8/4.5-63',
 holes:[[103,0,3,1],[103,-35,1.4],[103,-60,1.4]],ztap:35.5,nz:50,zs:[81.6,86.6],mlev:26.6,ff:166,zlev:56,cyllev:1},
ua18w:{no:'UA18x5.5BERD-S10',sub:'1:1.8/5.5-100mm',L:240.5,glass:41,front:47.5,box:'A',I,ext:[-110,-8],
 r1:[125.5,149.5,28,0,7.8,0],r2:[151.6,182.4,28,0,8],prof:[[125,36.1],[150,36.2],[151.5,37.8],[163.7,41],[183.6,41]],
 barrel:[[183.6,40.2],[184.2,41],[192.3,41],[192.5,38.6],[192.9,41],[194.5,41],[197,41.3],[200.3,43],[203.2,45.6],[203.4,46.4],[214,48.7],[222,48.9],[222.3,49.7],[230.2,53.4],[231.2,53.5],[231.3,52.1],[233,52.1]],
 hood:{...wide,e:269.4,cone:[[232.4,52.2],[234.9,63],[236,68.8],[239.4,75],[244.4,81.7],[250,95],[254.4,115]],k:227.2,lug:[223,231.6]},
 ft:[['ft',44.5],['∞',30],['15',15],['5',-11],['3',-38]],m:[['m',45],['5',16],['2',-2],['1',-32],['0.8',-51]],zf:[['5.5',30],['10',53],['20',75],['50',102]],tele:'100',name:'1:1.8/5.5-100',
 holes:[[103,0,3,1],[103,-35,1.4],[103,-60,1.4]],ztap:36,nz:50,zs:[81.6,86.6],mlev:26.6,ff:166,zlev:56,cyllev:1},
ua18:{no:'UA18x7.6BERD-S10',sub:'1:1.8/7.6-137mm',L:204,glass:36,front:42.5,box:'A',I,ext:[-110,-8],slate:1,
 r1:[125.5,142.6,28,0,8.2,0],r2:[147.5,163.3,28,0,8.3],mid:[144.3,146.6,9,-6.4,2.5],prof:[[125,35.9],[142,35.9],[144.7,37.9],[147.4,39.6],[153.5,41.9],[161.4,43],[163.8,42.6]],
 barrel:[[163.8,41.9],[164.4,42.9],[166.4,43],[167.4,42.3],[167.6,42],[168.9,42],[169,39],[169.4,42.3],[173.5,43.2],[175.8,44.3],[176,46.4],[182.4,46.5],[184.8,44],[194,48.5],[195.2,48.5],[195.3,46.4],[197,46.4]],green:[167.65,168.85,42.12],
 hood:{hw:61.7,hh:50.6,ch:[48,49.2,60.6,34.5],e:238,cone:[[196.4,48.4],[209,60.6],[218,70],[225,80],[232,95]],k:191.2,lug:[187,195.4]},
 ft:[['ft',39],['∞',26.5],['30',19],['15',9],['10',-1],['7',-12.7],['5',-28.5],['4',-43.5],['3.5',-60]],m:[['m',38.5],['8',18],['5',10],['3',-1.5],['2',-15.5],['1.5',-29.5],['1.2',-45],['1',-69]],zf:[['7.6',31],['15',59],['30',83],['60',102]],tele:'137',name:'1:1.8/7.6-137',
 holes:[[103,0,3,1],[103,-34,1.4],[103,-58,1.4]],ztap:25,nz:50,zs:[81.6,86.6],mlev:26.6,ff:166,zlev:56},
ua22:{no:'UA22x4.8BERD-S10',sub:'1:1.8/4.8-106mm',L:251,glass:41,front:47.5,box:'C',I,ext:[-114,-13],
 r1:[125.4,147.6,24,5.1,10.2,1],r2:[155.4,196,24,5.1,8.8],mid:[148.7,153,24,5.1,2.5],prof:[[125,35.9],[147.2,35.9],[149,37.9],[153.5,39.6],[156,41.4],[165.8,43.8],[171,44.1],[197.4,44.2]],
 barrel:[[197.4,43.4],[198.5,43.6],[199.5,44.5],[203.5,44.5],[203.7,43.9],[209.4,43.9],[209.8,42.7],[210.4,43.8],[214.8,44.1],[221.6,48.7],[225.6,48.7],[225.7,49],[226.6,49],[226.7,48.7],[229.8,48.8],[237.8,53.4],[238.5,53.4],[238.6,52.1],[240.5,52.1]],
 hood:{...wide,e:276.4,cone:[[239,52.5],[241.5,64],[242.2,68.8],[246,76],[250.7,81.7],[257,95],[261,115]],k:235.2,lug:[231,239.6],plain:1},
 ft:[['ft',42.5],['∞',30],['15',15.5],['5',-10.5],['3',-36],['2',-65]],m:[['m',43],['5',17],['2',-1],['1',-30.5],['0.8',-43],['0.6',-66]],zf:[['4.8',30],['10',53],['20',77],['50',101]],tele:'106',name:'1:1.8/4.8-106',
 holes:[[103,0,2.8,1],[103,-35,1.4],[103,-60,1.4],[114,95,3]],ztap:17.5,nz:44,zs:[80,87],mlev:35,ff:124,zlev:48},
ua23:{no:'UA23x7.6BERD-S10',sub:'1:1.8/7.6-175mm',L:221.4,glass:44,front:50,box:'A',I,ext:[-110,-8],slate:1,
 r1:[125.5,145.6,28,0,8.2,0],r2:[153.5,183.4,28,0,8.3],mid:[147.3,151.6,9,-6.2,2.8],prof:[[125,35.9],[145,35.9],[147,37.5],[151.7,39.4],[153.2,40.9],[168.2,48],[171.4,48.8],[182.2,49]],
 barrel:[[182.2,48.4],[184.2,48.2],[184.6,48.8],[188.2,48.8],[188.6,44.2],[189,48.6],[191,49],[195.6,50.7],[195.8,52.2],[200.8,52.2],[202,51.4],[205.8,51.4],[214.7,56.1],[215.9,56.1],[216,54],[217.5,54]],green:[188.3,188.9,48.7],
 hood:{...mid,hh:62.7,e:260,cone:[[215.4,54],[216.2,59],[217.5,62],[223.3,71],[232,83],[240,100]],k:210.8,lug:[206.6,215.2]},
 ft:[['ft',45],['∞',31],['30',15.5],['15',3.5],['10',-10],['7',-24],['5',-48.5]],m:[['m',44],['10',16],['5',4.5],['3',-10],['2',-28.5],['1.6',-45],['1.3',-66]],zf:[['7.6',31],['20',59],['40',82.5],['80',102.5]],tele:'175',name:'1:1.8/7.6-175',
 holes:[[103,0,3,1],[103,-34,1.4],[103,-58,1.4]],ztap:25,nz:50,zs:[81.6,86.6],mlev:26.6,ff:166,zlev:56},
ua24:{no:'UA24x7.8BERD-S10',sub:'1:1.8/7.8-187mm',L:220.5,glass:44,front:50,box:'A',I,ext:[-92,-12],
 r1:[125.4,146.4,32,0,10,1],r2:[155,187.2,32,0,8.2],mid:[148.2,152.6,32,0,2.2],prof:[[125,35.9],[146.5,36.1],[148.3,38.6],[152,41.4],[154.1,42.9],[157.2,47.9],[161.3,50.4],[164,50.8],[187.6,50.8]],
 barrel:[[187.6,50],[189,50.4],[189.4,51],[192.4,51.4],[192.5,47],[192.9,51.5],[196.5,52.1],[202.2,52.1],[202.6,51.6],[205.7,51.6],[214.8,56],[216,56],[216.1,54],[218,54]],green:[192.35,192.95,51.42],
 hood:{...mid,e:260.1,cone:[[217.2,54],[217.6,60],[219,63],[225.5,71.6],[235,83.5],[242,100]],k:212.6,lug:[208.4,217]},
 ft:[['ft',42.5],['∞',30.5],['30',22],['15',8.5],['10',-5.5],['7',-18.5],['5',-40],['4',-59]],m:[['m',43],['10',22],['5',10],['3',-6],['2',-23],['1.5',-41],['1.2',-61]],zf:[['7.8',31],['20',57.5],['40',78],['90',102]],tele:'187',name:'1:1.8/7.8-187',
 holes:[[103,-8.5,3],[103,-58,1.5],[115,85,3],[103,112,3]],ztap:27,nz:44,zs:[80,87],mlev:26.6,ff:166,zlev:56}};
return L})();
window.FUJI_ENG=(k,id)=>{
const V=FUJI_ENG_LENSES[id],H=FUJI3D(k,.05),{T,S,PI,deg,ink,nik,dk,G,put,box,rb,cyl,ring,plate,txt,line,dot,F,loft,rr,at,tube,scr,C,turn,relief,gear,smooth,slab,knurl,ribs,hr10,fit,figs}=H,B=V.box=='B',C7=V.box=='C',sl=V.slate;
const blk=k.mat(sl?'#262d34':'#1a1b1d',{roughness:.5,metalness:.25}),blk2=k.mat(sl?'#1c2228':'#121315',{roughness:.6,metalness:.2}),rub=k.mat(sl?'#272d33':'#1c1d1f',{roughness:.82}),btn=k.mat('#1f2123',{roughness:.6}),ebm=k.mat(sl?'#272e35':'#1b1c1e',{roughness:.62,metalness:.15}),sil=k.mat('#c3c8ca',{metalness:.85,roughness:.28}),grn=k.mat(sl?'#1c8a74':'#4a9a3c',{roughness:.45}),hole=k.mat('#030303',{roughness:1}),lime='#8fd45a';
const cam=G(k.scene,0,-2,-(V.L/2+8)),pt=(n,ob,x)=>k.part(n,ob,x),bar=G(cam);
const hol=(p,s,a,r,rim)=>{const g=C(p,s,a,33.5);if(rim){g.add(ring(r,r*.72,.3,blk));put(g,cyl(r*.72,.06,hole),0,0,.03);put(g,ring(r*.6,r*.46,.12,nik),0,0,.08)}else{g.add(ring(r,r-.25,.06,hole));put(g,cyl(r*.86,.05,r<2?hole:blk2),0,0,.02)}return g};
/* ================= mount ================= */
turn(bar,[[-10,14.8],[-10,17.1],[-9.6,17.5],[-3,17.5]],blk2);turn(bar,[[-6,0],[-6,14],[-10,14.8]],dk);
{const g=new T.SphereGeometry(26*S,40,16,0,2*PI,0,Math.asin(14/26));g.rotateX(-PI/2);put(bar,k.mesh(g,k.mat('#1a2228',{roughness:.07,metalness:.5})),0,0,-7+21.9)}
const flan=G(bar);turn(flan,[[-3,17.4],[-3,20.6],[-2.6,21],[0,21]],sil);turn(flan,[[0,20.8],[0,27.2],[.3,27.5],[1.7,27.5],[2,27.2],[2,24.4]],sil);turn(flan,[[2,24],[2,24.6],[4,24.6],[4.1,24.1],[4.6,24.1]],blk);turn(flan,[[4.6,24.1],[4.7,25],[5.6,25],[5.7,24.6]],blk);
/* three bayonet wings, the pin and the screws, as seen from behind */
for(const a of [90,-15,195])turn(flan,[[-3,20.8],[-3,25],[-2.6,25.4],[-1.6,25.4],[-1.5,20.8]],sil,20,(a-19)*deg,(a+19)*deg);
{const p=F(flan,0,23,0,[-1,0,0],[0,1,0]);put(p,cyl(1.5,2.4,sil,{top:1.3}),0,0,0);pt('pin',p,{zoom:3.4,at:[0,0,2*S]})}
{const f=F(flan,0,0,-3,[-1,0,0],[0,1,0]),q=B?[[-11.4,17.6],[8.5,19],[20.8,1.8],[18.2,-10.2],[-17.6,-11.4],[-20.8,-1.8]]:C7?[[-10.4,18.2],[10.5,18.2],[21,2],[17.2,-12],[-17,-12],[-21,2]]:[[-10.5,18.2],[10.5,18.2],[20.4,5.5],[19,-9],[-19,-9],[-20.4,5.5]];for(const [x,y] of q)scr(f,x*.93,y*.93,.02,2.3);if(B)for(let i=0;i<6;i++){const a=(90+60*i)*deg;put(f,cyl(1.9,.2,nik),18.6*Math.cos(a),18.6*Math.sin(a),0);put(f,cyl(.9,.05,hole,{seg:6}),18.6*Math.cos(a),18.6*Math.sin(a),.2)}}
pt('mount',flan,{zoom:6,n:[.35,.1,-1],at:[1.2,.6,0]});
/* ring with finger ribs next to the macro ring */
if(B)turn(bar,[[5.7,24.4],[5.8,24.8],[8.4,24.8],[8.5,29.6],[9,30.2],[10.4,30.2],[10.5,29.8]],blk);
else if(C7)turn(bar,[[4.6,24.8],[4.7,25.4],[11,25.4],[11.1,24.8]],blk);
else{turn(bar,[[5.7,25],[5.8,25.4],[12.4,25.4],[12.5,25]],blk);ribs(bar,[[0,25.2],[99,25.2]],6.2,12.2,id=='ua24'?36:24,id=='ua24'?1.7:2,blk,{d:.7,gw:.5,ns:22})}
/* ================= F.f ring and macro ring ================= */
const [m0,m1,Rm]=B?[10.5,19,32.4]:C7?[11.2,20,29.2]:[12.5,20,29.1],ff=G(bar);turn(ff,[[m0+.8,Rm-2],[m0+.8,Rm-.9],[m1-.1,Rm-.9],[m1-.1,Rm-2]],hole);turn(ff,[[m0+(B?1.6:1.6),Rm-1],[m0+1.6,Rm-.55],[m1-.3,Rm-.55],[m1-.3,Rm-1]],blk2);
const mr=G(bar);/* open on top: wide next to the knob, narrow towards the scale side */
{const aW=B?[104,190]:C7?[101,190]:[119,190],aN=B?[104,104]:C7?[72,101]:[43.5,119],ns=B?m1:C7?17:17,ar=(s0,s1,a0,a1)=>{turn(mr,[[s0,Rm-1.6],[s0,Rm-.3],[s0+.3,Rm],[s1-.3,Rm],[s1,Rm-.3],[s1,Rm-1.6]],blk,Math.max(8,Math.round((a1-a0)/2)),a0*deg,a1*deg);for(const a of [a0,a1]){const t=a*deg,f=F(mr,(Rm-.8)*Math.cos(t),(Rm-.8)*Math.sin(t),(s0+s1)/2,[Math.cos(t),Math.sin(t),0],[0,0,1]);f.add(box(1.6,s1-s0-.2,.08,blk))}};
 const end=B?250:C7?250:235;ar(m0,m1,aW[1]-(B||C7?0:0),360+aN[0]);if(!B)ar(m0,ns,aN[0],aN[1]);ar(m0,m0+1.5,aW[0],aW[1]);
 if(B)for(let a=-66;a<=-35;a+=2.2)put(C(mr,(m0+m1)/2,a,Rm),rb(.8,m1-m0-1.4,.8,.2,blk2,.1),0,0,-.2);if(C7)for(let a=-88;a<=-34;a+=2.6)put(C(mr,17.6,a,Rm),rb(.8,8.2,1,.2,blk2,.1),0,0,-.2);
 const aA=B?116:C7?61:80,sA=B?m0+1.2:16,wd=C(mr,B?13:C7?13:14,B?85:C7?60:76.5,Rm+.05);const w=txt('MACRO',2);put(wd,w,0,0,.12);H.layOn(bar,w);
 const a=C(mr,B?11.3:C7?15.7:16,B?113:C7?61:80,Rm+.05);line(a,[[-3.6,0],[2.4,0]],.35,.12);line(a,[[2,.9],[3.8,0],[2,-.9],[2,.9]],.3,.13)}
{const l=C(mr,(m0+m1)/2,V.mlev,Rm-.4);l.add(cyl(3.5,3,blk2,{top:3}));put(l,cyl(2.7,7,blk2,{top:2.3}),0,0,2.6);const b=G(l,0,0,8.6);b.add(cyl(4.3,2.4,btn));put(b,cyl(4.3,.8,btn,{top:3.7}),0,0,2.4);[...'MACRO'].forEach((c,i)=>{const a=(150-i*30)*deg,t=txt(c,1.5,{color:'#e2574a'});t.rotation.z=a-PI/2;put(b,t,2.5*Math.cos(a),2.5*Math.sin(a),3.26)});pt('macrolever',l,{zoom:4.4,at:[0,0,.6]})}
pt('macroring',mr,{zoom:5,n:[1,0,-.3],at:[Rm*S,-3*S,(m0+m1)/2*S]});pt('ffring',ff,{zoom:4.6,n:[-.6,1,-.3],at:[-20*S,24*S,16*S]});
{const s=C7?17:16.6,c=C(bar,s,V.ff,Rm-1.4);c.add(cyl(1.7,B?7:5,blk2));const kn=G(c,0,0,B?6.6:3.4);if(C7){kn.add(cyl(3.6,7.2,btn));put(kn,cyl(3.6,.7,btn,{top:3}),0,0,7.2)}else{kn.add(knurl(3.5,7,26,blk2,.45));put(kn,cyl(3.5,.7,blk2,{top:2.9}),0,0,7)}pt('fflock',kn,{zoom:4,n:B||!C7?[-1,.4,-.7]:null})}
/* ================= box with the extender ================= */
const b0=B?22.6:C7?22.6:23,b1=B?58.9:57.6,Rb=B?32.4:28.9,ex=G(bar),eb=59.8;
turn(ex,[[m1,Rm-1.2],[m1+.1,Rb-.3],[m1+.4,Rb],[eb-.3,Rb],[eb,Rb-.6]],ebm);
const O=B?[[-25.5,20],[-28,18.2],[-36,12.6],[-44,6.6],[-49,2.4],[-51.8,-1.4],[-53.2,-6],[-53.4,-12],[-53.4,-20],[-52,-25],[-49,-29],[-41,-37],[-32,-46],[-29.4,-47.8],[-26,-49.2],[-20,-50],[-8,-50],[3,-50],[7,-49.2],[11,-47],[16,-44.4],[20,-41],[20,-25],[16,0]]:[[-19.5,21.4],[-23,18],[-25.6,15.6],[-28.6,13.8],[-35,10.8],[-41,7.8],[-44.6,5.2],[-47.4,1.6],[-49.2,-2.6],[-50,-7],[-50,-12],[-50,-17.6],[-49.2,-21.6],[-46.8,-25.6],[-43.5,-28.6],[-37.6,-32.6],[-31.6,-36.6],[-29,-37.7],[-26,-38],[-6,-38],[17.6,-38],[19,-36.6],[19,-20],[14,0]];
slab(ex,O,[[b0,1],[b0+1,0],[b1-1,0],[b1,1]],ebm,{crease:28});
/* cover plate with rounded corners on the scale side and its two screws */
{const h0=B?.2:-.8,h1=id=='ua24'||C7?26.4:28.8,hx=B?29.6:h1,w=B?16.4:15.9,cen=B?41:40.7,cir=Rb+.25,off=.25;/* path over the round top and down the slope */
 const top=[];for(let a=Math.asin(hx/cir);a>Math.asin((B?21:21.2)/cir);a-=.09)top.push([-cir*Math.cos(a),cir*Math.sin(a)]);const down=O.filter(([u,h])=>h>h0+1&&h<(B?20.2:20)).map(([u,h])=>{return [u-off*.7,h+off*.7]});const path=[...top,...down,[at(O.slice(0,12).map(([u,h])=>[h,u]).reverse(),h0)-off,h0]],N=path.length-1;
 const edge=e=>path.map(([u,h],i)=>[-u,h,cen+e*(w-(i==0||i==N?2.2:0))]);tube(ex,[...edge(1),...edge(-1).reverse()],.2,hole,true);
 const P0=path[1],P1=path[N-1];const nrm=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [(b[1]-a[1])/l,-(b[0]-a[0])/l]},sn=(p,n)=>{scr(F(ex,-p[0],p[1],cen,[0,0,-1],[n[1],-n[0]*-1*-1,0].map((v,i)=>i==0?-n[1]*-1*1:i==1?Math.abs(n[0]):0)),0,0,.05,1.5)};
 {const a=Math.atan2(P0[1],-P0[0]);scr(C(ex,cen,a/deg-3,cir-.1),0,0,0,1.5)}{const h=h0+2.8,u=at(O.slice(0,12).map(([u,h])=>[h,u]).reverse(),h),t=Math.atan2(at(O.slice(0,12).map(([u,h])=>[h,u]).reverse(),h+1)-u,1);scr(F(ex,-u,h,cen,[0,0,-1],[-Math.sin(t),Math.cos(t),0]),0,0,.05,1.5)}}
/* print on the flat side */
{const f=F(ex,-O[8][0]+(B?.45:C7?1.05:1.05),B?-13:-11,(b0+b1)/2,[0,0,-1],[0,1,0]),z=B?.05:.05;
 if(B){const c=G(f,0,-7.2,0);line(c,rr(11.7,3.7,1.2).concat([rr(11.7,3.7,1.2)[0]]),.25,z);put(c,txt('4K',3.3),0,1.1,z+.05);put(c,txt('ULTRA HD',1.4),0,-2,z+.05)}
 else if(C7){const c=G(f,0,-1.7,0);line(c,rr(15.6,4.3,1).concat([rr(15.6,4.3,1)[0]]),.18,z,'#8b9092');put(c,txt('22x',4.4,{color:'#41b06a'}),-8.4,0,z+.05);put(c,txt('4.8 4K',2.9),5.2,-.6,z+.05)}
 else{const c=G(f,0,-.8,0);put(c,plate(rr(15.4,5.2,1),.3,k.mat(sl?'#b9bfc2':'#0d0e0f',{roughness:.4,metalness:sl?.6:.2}),.08),0,0,-.1);const q=sl?'#1a1d20':ink;line(c,rr(15,4.9,.9).concat([rr(15,4.9,.9)[0]]),.18,.24,q);put(c,txt('4K',4,{color:q}),7.2,1.2,.28);put(c,txt('ULTRA HD',1.6,{color:q}),7.4,-2.6,.28)}}
/* rear face: two covers, screws, index mark */
{const rf=F(ex,0,0,b0,[-1,0,0],[0,1,0]),pl=(q)=>tube(ex,q.map(([u,h])=>[-u,h,b0-.02]),.17,hole,true);
 if(B){pl([[-33.4,3.6],[-34.6,5],[-40,4.6],[-46,1.4],[-50,-4],[-51.4,-10],[-51.4,-22],[-49,-29],[-31,-42],[-27.6,-42.6],[-26,-40.6],[-26,-21],[-31,-12],[-33.4,-2]]);scr(rf,-38,2.2,.05,1.9);dot(rf,-23,-27.5,.7,.08);tube(ex,[[12.4,-27,b0-.02],[12.6,-41],[11,-45],[8,-48.4],[0,-50]].map(q=>[q[0]===12.4?12.4:q[0],q[1],b0-.02]),.17,hole)}
 else{pl([[-32,2],[-34,3],[-39.5,3],[-45,0],[-48.6,-6],[-48.8,-18],[-46,-25.4],[-31,-36],[-28,-36.8],[-24.4,-36],[-24,-33],[-24,-21],[-30,-11.6],[-32,-3]]);pl([[-6.4,-28.3],[-8.6,-30.6],[-9,-33],[-6.6,-36.4],[-4.6,-36.9],[15,-36.9],[17.6,-35],[17.8,-23]]);scr(rf,-39,.6,.05,1.8);scr(rf,-6,-31.6,.05,1.8);scr(rf,15.4,-34.3,.05,1.8);dot(rf,-21.6,-23,.7,.08)}
 pt('index2',F(ex,B?23:21.6,B?-27.5:-23,b0-.1,[-1,0,0],[0,1,0]),{zoom:3})}
pt('box',ex,{zoom:9,n:[.9,.1,-.35],at:[50*S,-14*S,40*S]});
/* extender lever */
{const [pu,ph]=B?[19.8,-34.6]:[18.2,-30],pv=F(bar,pu,ph,b0,[-1,0,0],[0,1,0]);put(pv,cyl(6.2,2,blk2),0,0,0);const lv=G(pv,0,0,2);put(lv,cyl(6,5,blk2),0,0,0);put(lv,cyl(6,.6,blk2,{top:5.4}),0,0,5);
 lv.add(loft([[1,.3],[1.4,0],[4,0],[4.4,.4]].map(([z,e])=>[[-5+e,-2],[-3.8+e,-9],[-3.6+e,-13.6],[3.6-e,-13.6],[3.8-e,-9],[5-e,-2]].map(([x,y])=>[x,y,z])),blk2,{crease:34}));
 const gp=[];for(let i=0;i<=12;i++){const y=-12.4-i*.82,w=i==12?3:i==0?3.2:3.9+(i%2?.35:0);gp.push([w,y])}const gq=[...gp,...gp.slice().reverse().map(([w,y])=>[-w,y])],gg=k.ext(k.shape(gq.map(([x,y])=>[x*S,y*S]).reverse()),8*S,btn,.6*S);put(lv,gg,0,0,-.6);
 for(const [t,q] of [['×1',V.ext[0]],['×2',V.ext[1]]]){/* the text that stands at the index mark tells the position */const ia=Math.atan2((B?-27.5:-23)-ph,-(B?23:21.6)+pu)-q*deg,x=txt(t,1.7);x.rotation.z=ia-PI/2;put(lv,x,3.7*Math.cos(ia),3.7*Math.sin(ia),5.64)}
 pt('extender',lv,{zoom:5,n:[-.1,-.2,1],at:[0,-14*S,4*S]});bar.userData.lv=lv}
/* F.f mark on the cover */
{const c=C(bar,21.8,B?110:C7?66:79,Rb+.05);if(!C7)line(c,[[-5.4,-1.7],[5.4,-1.7],[5.4,1.7],[-5.4,1.7],[-5.4,-1.7]],.2,.1);const t=txt('F.f',2.1);put(c,t,1.4,0,.12);line(c,[[-4.2,.9],[-2.2,.9],[-3.2,-.9],[-4.2,.9]],.22,.12);pt('ffmark',c,{zoom:3.4,n:[0,0,1]})}
/* ================= rings ================= */
const gr=(p,s0,s1,r,R,n=122)=>{gear(p,s0+.5,s1-.5,r,R,n,blk2,.2);turn(p,[[s0,r-.8],[s0,R-.6],[s0+.5,R-.5]],blk2);turn(p,[[s1-.5,R-.5],[s1,R-.6],[s1,r-.8]],blk2)};
const irr=G(bar);turn(irr,[[eb,31.4],[60,32.6],[63.8,33.4],[63.9,32.6]],blk);gr(irr,63.8,68.5,33,34.6,132);const iA=figs(irr,V.I,61.9,33.05,2.5);dot(C(irr,61.9,36.5,33.05),0,0,.45,.13);pt('iris',irr,{zoom:5,n:[1,.35,0],at:[33*S,4*S,64*S]});
turn(bar,[[68.5,32.6],[68.6,33.2],[68.9,33.5],[75.9,33.5],[76.1,33.2],[76.2,32.6]],blk);{const c=G(bar);line(C(c,72.4,30,33.5),[[0,-3.2],[0,3.2]],.6,.1);line(C(c,103,30,33.5),[[0,-3.6],[0,3.6]],.6,.1);pt('index',c,{zoom:4.4,n:[1,.6,0],at:[29.2*S,17*S,72*S]});put(C(bar,72.6,-50,33.5),txt('MADE IN JAPAN',2.1),0,0,.12);H.layOn(bar,bar.children.at(-1).children[0])}
const zr=G(bar),[z0,z1]=V.zs;turn(zr,[[76.2,32.8],[76.3,33.4],[z0-.5,33.4],[z0-.4,33.1],[z1+.5,33.1],[z1+.7,33.5],[93.6,33.5],[93.7,33]],blk);const zA=figs(zr,V.zf,78.2,33.4,2.7);
ribs(zr,[[0,33.05],[999,33.05]],z0,z1,V.nz,2.9,rub,{d:1,gw:.5,ns:26});gr(zr,94.2,98.8,34,36);
{const t=txt(V.name,2.6);put(C(zr,91,-2,33.5),t,0,0,.12);H.layOn(bar,t);const q=C(zr,91,V.ztap,33.5);q.add(ring(3,2.1,.5,blk));put(q,cyl(2.1,.1,hole),0,0,.03);put(q,ring(1.8,1.4,.14,nik),0,0,.05);
 const v=C(zr,91,V.zlev,33.5),lm=sl?sil:blk2;v.add(cyl(3.2,1.6,lm));if(V.cyllev){put(v,cyl(1.9,4,lm,{top:2.6}),0,0,1.6);const h=G(v,0,0,5.4);h.add(cyl(2.9,8.4,lm,{seg:6}));put(h,cyl(2.9,.6,lm,{seg:6,top:2.4}),0,0,8.4)}else{put(v,cyl(2.4,3,lm),0,0,1.6);const h=G(v,0,0,3.6);if(C7)h.add(cyl(3.3,7.4,btn));else h.add(knurl(3.2,7.4,24,sl?sil:btn,.4));put(h,cyl(3.3,1,sl?sil:btn,{top:2.6}),0,0,7.4)}pt('zoomlever',v,{zoom:4.4,at:[0,0,.45]});
 const zh=G(zr);zh.add(new T.Group);pt('zoomhole',q,{zoom:3.6})}
pt('zoomring',zr,{zoom:5.5,n:[1,.2,0],at:[33.6*S,-3*S,84*S]});
/* band with the holes for a motor module */
turn(bar,[[98.8,32.8],[98.9,33.5],[106.8,33.5],[107,33]],blk);{const c=G(bar),A=V.holes.find(h=>h[1]==0||h[1]==-8.5||h[1]==-29.5);for(const [s,a,r,rim] of V.holes)if(s<107)hol(c,s,a,r,rim);pt('modhole',c,{zoom:4.4,n:[1,-.4,0],at:[33.6*Math.cos(-30*deg)*S,33.6*Math.sin(-30*deg)*S,103*S]})}
/* ================= focus ring ================= */
const fr=G(bar);turn(fr,[[107,33],[107.1,33.5],[108,33.6],[119.4,34.5],[119.5,34]],blk);figs(fr,V.ft.filter(a=>a[0]!='∞'),115.3,34.2,2.8,lime);figs(fr,V.m,110.8,33.85,2.8);figs(fr,V.ft.filter(a=>a[0]=='∞'),113.2,34,3);
for(const [s,a,r] of V.holes)if(s>107)hol(fr,s,a,r);gr(fr,119.4,124.6,34.2,36.1);
{const P=V.prof,rib=(s,t,[a,b,n,c,w,flat],oo)=>{const r=at(P,s);let x=((t/deg-c)/(360/n))%1;if(x<0)x+=1;x=Math.min(x,1-x)*360/n*deg*r;const hw=w/2*deg*r;
  if(flat){const e=Math.max(a-s,s-b);if(e>0)return 0;const D=x-hw;return 1.15*(1-smooth(-.75,.05,D))*(1-smooth(-.5,0,e))}
  const rc=Math.min(hw,3.2),dy=b==V.r2[1]?Math.max(0,s-(b-rc)):Math.max(0,(a+rc)-s),o=b==V.r2[1]?a-s:s-b;if(o>0)return 0;const D=Math.hypot(x,dy)-hw;return 1.1*(1-smooth(-.5,.25,D))-(D<-.3?.55*(1-smooth(.25,.6,Math.abs(D+hw*.42))):0)*(o<-.6?1:0)};
 const h=(s,t)=>{let v=0;if(s>=V.r1[0]-1&&s<=V.r1[1]+.5)v=rib(s,t,V.r1);if(s>=V.r2[0]-.5&&s<=V.r2[1]+1)v=Math.max(v,rib(s,t,V.r2));if(V.mid&&s>=V.mid[0]&&s<=V.mid[1]){const [a,b,n,c,w]=V.mid,p=V.r2[2],r=at(P,s);let d;if(n<20){/* a mark at every third gap */let u=((t/deg-c)/(360/p*3));u-=Math.round(u);d=Math.abs(u)*360/p*3*deg*r}else{let u=((t/deg-c)/(360/n))%1;if(u<0)u+=1;d=Math.min(u,1-u)*360/n*deg*r}const D=d-w/2*deg*r;v=Math.max(v,.75*(1-smooth(-.3,.15,D)))}return Math.max(0,v)};
 relief(fr,P,P[0][0],P.at(-1)[0],170,Math.round(900/V.r2[2])*V.r2[2],h,rub)}
pt('focus',fr,{zoom:10,n:[1,.25,.05],at:[40*S,-4*S,135*S]});
/* ================= front barrel ================= */
turn(bar,[[V.prof.at(-1)[0]-.1,V.barrel[0][1]-1.5],...V.barrel],blk,144);{const s=V.barrel.at(-1)[0];turn(bar,[[s,V.barrel.at(-1)[1]],[s+.1,V.front+1],[V.L-.4,V.front+1],[V.L,V.front+.6],[V.L,V.front-1]],blk,144)}
if(V.green){const [a,b,r]=V.green;turn(bar,[[a,r-1],[a,r],[b,r],[b,r-1]],grn,144)}
if(id=='ua24'||B||C7)dot(C(bar,V.hood.k-(B?7.2:4.6)-(id=='ua24'?4:0),90,at(V.barrel,V.hood.k-(B?7.2:4.6)-(id=='ua24'?4:0))+.05),0,0,.5,.1);else{const s=V.barrel.at(-1)[0]-13,r=at(V.barrel,s);dot(C(bar,s,90,r+.1),0,0,.5,.12)}
/* inside of the front and the glass */
{const g=V.glass,z0=V.L-7,Rg=g*(id=='ua18'||id=='ua23'||id=='ua24'?2.4:1.7),Hh=Rg-Math.sqrt(Rg*Rg-g*g),q=[[V.L,V.front-1]];for(let i=0;i<=4;i++)q.push([V.L-.8-i*1,V.front-1.4-(i%2?.5:0)]);q.push([z0+1,g+2.4],[z0+.4,g+.8],[z0-.6,g+.2],[Math.min(V.L-.6-Hh,z0)-1.5,g-.1]);turn(bar,q,blk2,120);
 const gg=new T.SphereGeometry(Rg*S,64,24,0,2*PI,0,Math.asin(g/Rg));gg.rotateX(PI/2);const fg=k.mesh(gg,new T.MeshPhysicalMaterial({color:'#03060a',roughness:.05,metalness:.1,clearcoat:.7,clearcoatRoughness:.03,transparent:true,opacity:.6}));const top=Math.min(V.L-.6,z0+Hh);put(bar,fg,0,0,top-Rg);
 const inn=G(bar),zq=top-Hh-.4;for(let i=0;i<8;i++){const r=g*(1-.08*i),z=zq-i*6;turn(inn,[[z,r],[z-6,r-.4],[z-6,g*(1-.08*(i+1))-.3]],k.mat('#050507',{roughness:.95}),72)}
 const g2=new T.SphereGeometry(g*S,48,20,0,2*PI,0,.42);g2.rotateX(PI/2);put(inn,k.mesh(g2,k.mat('#1c3a2c',{roughness:.12,metalness:.35})),0,0,zq-52-g*.9);turn(inn,[[zq-52,.1],[zq-52,g*.6]],dk,48);pt('front',fg,{zoom:10,n:[.35,.12,1]})}
/* ================= hood: an eight-sided shade that grows out of a round cone ================= */
const hood=G(bar);{const hm=k.mat(sl?'#2a323a':'#1a1b1d',{roughness:.78,metalness:.02}),hi=k.mat('#0b0c0d',{roughness:.9}),h=V.hood,N=360,e=h.e,s0=h.cone[0][0],[cx,ch,cw,cy]=h.ch,nl=Math.hypot(ch-cy,cw-cx),nx=(ch-cy)/nl,ny=(cw-cx)/nl,dd=cx*nx+ch*ny;
 const grow=s=>1-.022*(e-s)/(e-h.cone.at(-2)[0]),sm=(a,b,w)=>{const x=Math.max(0,w-Math.abs(a-b))/w;return Math.min(a,b)-x*x*w*.25};
 const R=(t,s,d=0)=>{const c=Math.abs(Math.cos(t)),q=Math.abs(Math.sin(t)),f=grow(s),bow=.025;let W=(h.hw*f-d)/Math.max(c+bow*q*q,1e-4),Q=(h.hh*f-d)/Math.max(q+bow*c*c,1e-4),Z=(dd*f-d)/(nx*c+ny*q);return sm(sm(W,Q,.1),Z,2.2)},outer=(t,s)=>{const a=at(h.cone,s);return sm(R(t,s),a,1)};
 const grid=(rows,m)=>{const v=[],ix=[],n=rows.length;for(const f of rows)for(let j=0;j<=N;j++){const t=j/N*2*PI,[r,s]=f(t);v.push(r*Math.cos(t)*S,r*Math.sin(t)*S,s*S)}for(let i=0;i<n-1;i++)for(let j=0;j<N;j++){const a=i*(N+1)+j,b=a+N+1;ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();hood.add(k.mesh(g,m))};
 /* the lines where the flat sides leave the cone stay sharp: each column has its own steps up to and past that point */
 const inv=r=>{const c=h.cone;for(let i=1;i<c.length;i++)if(r<=c[i][1])return c[i-1][0]+(c[i][0]-c[i-1][0])*(r-c[i-1][1])/(c[i][1]-c[i-1][1]);return c.at(-1)[0]},rows=[],n1=22;const X=t=>inv(R(t,inv(h.hh)));for(let i=0;i<=n1;i++)rows.push(t=>{const s=s0+(X(t)-s0)*i/n1;return [Math.min(at(h.cone,s),R(t,s)),s]});const r2=[t=>{const s=X(t);return [R(t,s),s]}];for(let i=1;i<=10;i++)r2.push(t=>{const a=X(t),s=a+(e-.8-a)*i/10;return [R(t,s),s]});
 turn(hood,[[s0,V.front+1.4],[s0,h.cone[0][1]]],hm,144);grid(rows,hm);grid(r2,hm);grid([t=>[R(t,e-.8),e-.8],t=>[R(t,e,.3),e-.2],t=>[R(t,e,.9),e],t=>[R(t,e,1.9),e],t=>[R(t,e,2.4),e-.6]],hm);
 {const q=[],n=44,sb=V.L+1;for(let i=0;i<=n;i++){const s=e-.6+(sb-e+.6)*i/n;q.push(t=>[Math.min(R(t,s,2.4),Math.max(V.front+8,at(h.cone,s+3)-2.6))+(i%2?.28:0),s])}q.push(t=>[V.front+4,sb-1.5],t=>[V.front,sb-1.6]);grid(q,hi)}
 {const [l0,l1]=h.lug,ra=at(V.barrel,l1-1)+.3,g=C(hood,(l0+l1)/2,180,ra-3);g.add(rb(10,l1-l0,5.4,1.6,hm,.6));const kn=G(g,0,0,5.4);kn.add(cyl(2.2,1.8,sil));if(h.plain)put(kn,cyl(4,7.4,blk2),0,0,1.6);else put(kn,knurl(4,7.4,30,blk2,.45),0,0,1.6);put(kn,cyl(4,.6,blk2,{top:3.4}),0,0,9);pt('hoodknob',kn,{zoom:4.4,n:[-.4,.3,.6],at:[0,0,.4]});turn(hood,[[l1-.1,ra-4],[l1-.1,ra],[s0,h.cone[0][1]]],hm,60,160*deg,200*deg)}
 dot(C(hood,s0+1.6,90,at(h.cone,s0+1.6)+.1),0,0,.5,.1);
 pt('hood',hood,{zoom:15,n:[.5,.2,1],at:[h.hw*.95*S,0,(e-12)*S]});k.extra('hood',hood,true)}
/* ================= drive unit ================= */
const du=G(bar,0,0,-23.2),D=FUJI_DRIVE(k,H,du,{name:[V.no,V.sub],pt,col:sl?{dru:'#272e35',dr2:'#1b2026',rub:'#1f252b',btn:'#1c2127'}:null}),mv=D.mv;
/* ================= movement ================= */
{const zs=90*deg,fs=((iA&&V.ft.find(a=>a[0]=='∞')[1])-V.m.at(-1)[1])*deg,is=(iA['1.8']-iA.C)*deg,lv=bar.userData.lv,bt={};
 for(const id of ['ret','irisb','vtr','qz'])if(k.parts[id]){const o=k.parts[id][0].obj;bt[id]=[o,o.position.clone(),new T.Vector3(0,0,1).applyQuaternion(o.quaternion)]}
 const f1=FUJI_ENG.sw1,f2=FUJI_ENG.sw2;
 k.screens.push(s=>{const x=(s&&s.x)||{};zr.rotation.z=-(x.zoom??0)*zs;fr.rotation.z=(1-(x.foc??1))*fs;irr.rotation.z=(1-(x.iris??1))*is;mr.rotation.z=(x.mac||0)*40*deg;
  lv.rotation.z=((x.ext??0)?V.ext[1]:V.ext[0])*deg;mv.am.position.x=(x.am=='M'?-1.6:1.6)*S;mv.fsm.rotation.z=x.fsm=='S'?PI/2+.35:PI+.62;mv.zsm.rotation.z=x.zsm=='S'?PI/2+.35:PI+.62;mv.speed.rotation.z=-((x.spd??4)-4)*38*deg;mv.ig.rotation.z=.3;mv.zmode.rotation.z=mv.zmA(x.zm??4);
  mv.dip.sw1.forEach((w,i)=>w.position.x=(+(x['a'+(i+1)]??f1[i])?1.1:-.4)*S);mv.dip.sw2.forEach((w,i)=>w.position.x=(+(x['b'+(i+1)]??f2[i])?1.1:-.4)*S);
  for(const id in bt){const [o,p,n]=bt[id];o.position.copy(p).addScaledVector(n,x.press==id?-.8*S:0)}mv.rocker.rotation.x=x.rk=='T'?-.08:x.rk=='W'?.08:0});k.screens.at(-1)({})}
H.facing({irisb:[-.3,.9,-.3],am:[-.3,.9,-.35],fsm:[.7,-.6,.1],zsm:[.7,-.6,.1],expc:[.35,-.7,-.7],zoomc:[.35,-.8,-.5],focc:[.4,-1,.1],hoodknob:[-.8,.5,.4],mount:[-.25,.1,-1],pin:[-.2,.2,-1],speed:[-.1,.45,-1]});
};
FUJI_ENG.sw1=[1,0,0,1,1,0,0,0];FUJI_ENG.sw2=[1,1,0,0];
