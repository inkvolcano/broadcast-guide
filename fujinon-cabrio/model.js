/* Fujinon Cabrio ZK2.5x14, ZK4.7x19, ZK3.5x85 and XK6x20: 3D model. Sizes in mm, measured in the outline drawings of the manuals (ZK: PDF p. 99 to 101, XK: p. 97 and 99). 1 unit = 20 mm.
   Building blocks: ../fujinon-shared/lens3d.js. Drive unit: drive.js. Angle 0 = the side with the scales. */
window.CABRIO_BUILD=(k,id='zk14')=>{
const H=FUJI3D(k,.05),{T,S,PI,deg,ink,nik,dk,G,put,box,rb,cyl,ring,plate,txt,line,dot,F,at,tube,scr,C,turn,relief,gear,smooth,knurl}=H;
/* what differs. z = steps from the mount: end of the flange, F.f ring, rear barrel, macro ring, band, iris ring, iris gear, band, zoom ring, zoom gear, band, focus figures, barrel, focus gear, flare, focus ring, front barrel */
const ZI=[['T',9.5],['2.9',0],['4',-6.5],['5.6',-16],['8',-24.2],['11',-32],['16',-40],['22',-47.3],['C',-57]],
V={
zk14:{L:231,off:0,no:'ZK2.5x14',sub:'T2.9/14-35mm',nm:'14-35',z:[5.5,10.3,15.5,19.2,27.2,36.8,47,54,62.5,86.6,95,104,115,117.8,124.6,147,162],r2:36,tail:[-8.4,-11.6,-16,22],hole:82,grip:'flare',
 front:[[162.2,50.5],[195,50.5],[199,51.4],[203,53.6],[207,56.4],[209.6,57.8],[210.2,58],[211.8,58],[212.3,57.2],[215,57],[215.2,56.5],[219,56.5],[219.2,57]],np:178,nf:157,gl:[40.6,205],g2:13.6,
 ft:[['∞',0],['20',-12.3],['10',-25.5],['7',-38],['6',-45],['5',-56],['4',-73],["3'6",-87],['3',-106],["2'10",-115],["2'8",-125],["2'6",-138],["2'4",-153],["2'2",-171.5],['2',-195]],fe:-200,
 zf:[['14',0],['16',13.4],['18',29],['20',43.6],['22',57.3],['24',69.7],['26',80],['28',90],['30',99.8],['32',108.8],['35',119.8]],ze:120,ir:ZI,ie:-59},
zk19:{L:226,off:0,no:'ZK4.7x19',sub:'T2.9/19-90mm',nm:'19-90',z:[5.5,10.3,15.5,19.2,27.2,36.8,47,54,62.5,86.6,95,103.8,114.8,117.5,124.6,144,158.5],r2:36,tail:[-8.4,-12.6,-21.8,17],hole:82,grip:'flare',
 front:[[158.7,50.5],[189,50.5],[193,51.6],[197,54],[201,56.6],[203.6,57.8],[204.2,58],[205.6,58],[206,57.2],[208.6,57],[208.8,56.5],[212.6,56.5],[212.8,57]],np:176,nf:153.4,gl:[43.2,199],g2:21,
 ft:[['∞',0],['40',-10.5],['20',-21.6],['15',-30.2],['10',-45.6],['8',-58.6],['7',-67.3],['6',-80],['5',-98.5],["4'6",-111],['4',-128],["3'9",-138.6],["3'6",-150.4],["3'3",-165],['3',-181.7],["2'10",-196]],fe:-200,
 zf:[['19',0],['22',9],['25',19.2],['30',34],['35',46],['40',56.8],['50',75],['60',90],['70',102],['80',112.4],['90',119.8]],ze:120,ir:ZI,ie:-59},
zk85:{L:247.5,off:2.2,no:'ZK3.5x85',sub:'T2.9-4/85-300mm',nm:'85-300',z:[5.5,10.3,15.2,21,29,38.2,48.5,55.7,64.3,88.4,96.7,105.6,116.8,119.6,126.6,146,173.5],r2:37.7,tail:[-8.5,-12,-18,20.5],hole:84,grip:'flare',cone:[162,57],
 front:[[173.7,57],[225.6,57],[225.9,58],[228.4,58],[228.7,56.5],[231.5,56.5],[231.7,57]],np:199,nf:169,gl:[42.5,222],g2:21,
 ft:[['∞',0],['50',-12],['30',-20.5],['20',-31],['15',-42.2],['12',-53.3],['10',-65],['9',-73.2],['8',-84],['7',-97.6],["6'6",-107],['6',-117],["5'6",-131],['5',-146],["4'6",-167],['4',-195]],fe:-200,
 zf:[['85',0],['100',14],['120',32.2],['140',47.4],['160',60.5],['180',72],['220',91.8],['260',108],['300',120]],ze:120,ir:ZI,ie:-59},
xk20:{L:238.9,off:7.2,no:'XK6x20',sub:'T3.5/20-120mm',nm:'20-120',z:[5.2,12.2,17.2,21.2,29.3,43.7,54,61.3,69.2,94,102.2,113,125,128,132,161.6,175.4],r2:36.5,tail:[-8.5,-12.4,-20.5,18],hole:89,grip:'cone',
 front:[[175.6,50.6],[209,50.6],[212,52],[215,55],[218,57.6],[219.4,58.1],[220.8,58],[221.6,57],[224.4,57],[224.6,56.5],[228,56.5],[228.2,57]],np:196.5,nf:170,gl:[41.9,214],g2:16,
 ft:[['∞',0],['50',-11.7],['20',-30.5],['15',-41],['10',-64],['8',-82],['7',-95],['6',-113],['5',-139],["4'6",-157.5],['4',-181.5],["3'10",-191.4],["3'8",-201.8]],fe:-200,
 zf:[['20',0],['28',18.2],['35',29.5],['40',35.8],['50',47.3],['65',60.5],['75',67.5],['100',82],['120',90]],ze:90,ir:[['T',12],['3.5',2.6],['4',-3.4],['5.6',-11.5],['8',-19.5],['11',-27.5],['16',-35.5],['22',-44.4],['C',-53.9]],ie:-53.9}
}[id];
const blk=k.mat('#18191b',{roughness:.5,metalness:.3}),blk2=k.mat('#101113',{roughness:.6,metalness:.2}),sil=k.mat('#c3c8ca',{metalness:.85,roughness:.28}),hole=k.mat('#030303',{roughness:1}),gld=k.mat('#c9a44c',{metalness:.85,roughness:.3}),btn=k.mat('#1f2123',{roughness:.6});
const cam=G(k.scene,0,-1,-(V.L/2-4)),pt=(i,ob,x)=>k.part(i,ob,x),bar=G(cam),z=V.z;
/* ================= mount ================= */
turn(bar,[[V.tail[0],22],[V.tail[0],26.7],[V.tail[0]+.4,27],[0,27]],sil);turn(bar,[[V.tail[2],V.tail[3]-2],[V.tail[2],V.tail[3]],[V.tail[1],26.2],[V.tail[1]+.6,26.6],[V.tail[0],26.6]],blk2);turn(bar,[[V.tail[2]+4,0],[V.tail[2]+4,V.g2],[V.tail[2]+2,V.tail[3]-2],[V.tail[2],V.tail[3]-2]],dk);
{const g=new T.SphereGeometry(40*S,40,16,0,2*PI,0,Math.asin(V.g2/40));g.rotateX(-PI/2);put(bar,k.mesh(g,k.mat('#1a2228',{roughness:.07,metalness:.5})),0,0,V.tail[2]+3.4+39)}
const fl=G(bar);turn(fl,[[0,26.9],[0,30.4],[.4,30.8],[2,30.8],[2,31.4],[4.4,31.4]],sil);
for(let q=0;q<4;q++){const a=45+90*q;turn(fl,[[-.06,27],[-.06,31],[.2,31.6],[2,31.6],[2.05,30]],sil,24,(a-27)*deg,(a+27)*deg);
 const t0=a*deg,n=F(fl,32*Math.cos(t0),32*Math.sin(t0),-.12,[-1,0,0],[0,1,0]);n.rotation.z+=0;put(n,cyl(2,.12,hole),0,0,-.02);
 for(const e of [-14.6,14.6]){const t=(a+e)*deg,f=F(fl,28.8*Math.cos(t),28.8*Math.sin(t),-.1,[-1,0,0],[0,1,0]);f.add(cyl(2.1,.25,nik));put(f,cyl(1.15,.05,hole,{seg:6}),0,0,.25)}}
pt('mount',fl,{zoom:6,n:[.35,.1,-1],at:[1.3,1,0]});
/* contacts: a row at the top and a row at the side of the scales */
{const c=G(fl);for(const [a,flip] of [[90,0],[0,1]]){turn(c,[[-.35,27.4],[-.35,31.4],[0,31.4]],k.mat('#1d2022',{roughness:.7}),30,(a-22)*deg,(a+22)*deg);const p=u=>flip?[Math.sqrt(30*30-u*u),u]:[-u,Math.sqrt(30*30-u*u)];
 for(const u of [-4.2,-1.5,1.5,4.2]){const f=F(c,...p(u),-.4,[-1,0,0],[0,1,0]);f.add(cyl(1.05,.35,gld))}for(const u of [-8.6,8.6]){const [x,y]=p(u);scr(F(c,x*.97,y*.97,-.4,[-1,0,0],[0,1,0]),0,0,0,1.6)}}
 pt('contacts',c,{zoom:5,n:[-.1,.3,-1],at:[0,30*S,0]})}
/* ================= rear barrel, F.f ring, macro ring ================= */
turn(bar,[[4.4,31.4],[4.4,33],[z[0],34.5]],blk);
const ff=G(bar);turn(ff,[[z[0],34],[z[0],34.5],[z[1]-.2,34.5],[z[1],34.2]],blk);turn(ff,[[z[1],34.2],[z[1]+.1,35.5],[z[2]-.1,35.5]],blk);
for(let i=-9;i<=9;i++){const c=C(ff,z[1]+(i%5?1.2:1.8),i*2.05,35.5);put(c,box(.22,i%5?1.9:3,.05,ink),0,0,.04)}line(C(bar,z[0]+2.4,0,34.5),[[0,-2.2],[0,2.2]],.35,.1);
for(const a of [-60,60,120,240]){scr(C(ff,z[0]+2.4,a,34.5),0,0,-.1,1.6);dot(C(ff,z[0]+2.4,a+(a>0&&a<90||a==120?-16:16),34.5),0,0,.9,.06,'#050506')}
pt('ffring',ff,{zoom:5,n:[1,.4,-.4],at:[34*S,8*S,(z[0]+2)*S]});
turn(bar,[[z[2],35.4],[z[2]+.1,V.r2],[z[3]-.2,V.r2]],blk);
{/* slot in the rear part of the macro ring, with the locking knob */const a=209.6,r=36,s=z[3]+2.6,c=C(bar,s,a,r),kn=G(c);kn.add(cyl(3.4,6.6,blk2));put(kn,cyl(3.4,.7,blk2,{top:2.7}),0,0,6.6);for(let q=0;q<26;q++){const t=q/26*2*PI,b=box(.4,.4,5.6,blk2);b.rotation.z=t;put(kn,b,3.4*Math.cos(t),3.4*Math.sin(t),3.4)}pt('fflock',kn,{zoom:4})}
const mr=G(bar);turn(mr,[[z[3],35],[z[3]+.1,39.4],[z[3]+.4,39.7],[z[4]-.3,39.7],[z[4]-.1,39.3],[z[4]-.1,38]],blk,120,-120*deg,196*deg);turn(mr,[[z[3]+5.4,36],[z[3]+5.6,39.6],[z[4]-.3,39.7],[z[4]-.1,39.3]],blk,40,196*deg,240*deg);turn(bar,[[z[3],35.3],[z[4],35.3]],blk2);for(const a of [195.6,240.4])put(C(mr,z[3]+2.9,a,37.4),box(.6,5.6,4.4,blk));
{const s=z[3]+3.7,l=C(mr,s,-6.4,39.5);l.add(cyl(2.5,8.4,sil));put(l,cyl(3.4,1.2,blk2),0,0,0);const b=G(l,0,0,8.4);b.add(cyl(3.3,1.4,btn,{top:4.4}));put(b,cyl(4.5,2.2,btn),0,0,1.4);put(b,cyl(4.5,.5,btn,{top:4}),0,0,3.6);[...'MACRO'].forEach((c,i)=>{const a=(-150+i*30)*deg,t=txt(c,1.3);t.rotation.z=a+PI/2;put(b,t,2.7*Math.cos(a),2.7*Math.sin(a),4.16)});pt('macrolever',l,{zoom:4.4,at:[0,0,.55]})}
pt('macroring',mr,{zoom:5,n:[1,.3,-.35],at:[39.7*Math.cos(.5)*S,39.7*Math.sin(.5)*S,(z[3]+4)*S]});
/* fixed band with an index line and a flat recess */
turn(bar,[[z[4],38.6],[z[4]+.1,39.7],[z[5]-.1,39.7],[z[5],39]],blk);
{const o=[],s0=z[4]+(z[5]-z[4])/2-3,s1=s0+6;for(let i=0;i<=16;i++)o.push([s0,86+18*i/16]);for(let i=16;i>=0;i--)o.push([s1,86+18*i/16]);tube(bar,o.map(([s,a])=>[39.72*Math.cos(a*deg),39.72*Math.sin(a*deg),s]),.22,hole,true)}
/* figures read along the lens; the ones on the front ring stand the other way round, for someone in front of the lens */
const fg=(p,L,s,r,h,q=-1)=>{for(const [t,a] of L){const c=C(p,s,a,r),o=txt(t,h);o.rotation.z=q*PI/2;put(c,o,0,0,.14)}};
/* ================= iris ================= */
const both=(p,L,s,r,h)=>{fg(p,L,s,r,h);fg(p,L.map(([t,a])=>[t,a+180]),s,r,h)},ticks=(p,L,s,r,w)=>{for(const [t,a] of L)if(!/[Tftm]/.test(t))for(const b of [0,180])put(C(p,s,a+b,r),box(.35,w,.05,ink),0,0,.05)};
const irr=G(bar);turn(irr,[[z[5],39],[z[5]+.1,39.7],[z[6]-.1,39.7],[z[6],39]],blk);gear(irr,z[6]+.2,z[7]-.2,39.6,41.7,102,blk2,.6);both(irr,V.ir,(z[5]+z[6])/2+.6,39.7,2.7);ticks(irr,V.ir,z[5]+1.1,39.7,1.7);
pt('iris',irr,{zoom:5,n:[1,.3,0],at:[39.7*S,6*S,(z[5]+z[6])/2*S]});
/* bands with index lines */
turn(bar,[[z[7],39.6],[z[7]+.1,40.7],[z[8]-.1,40.7],[z[8],39.6]],blk);turn(bar,[[z[10],41.6],[z[10]+.1,42.7],[z[11]-.1,42.7],[z[11],41.6]],blk);
{const c=G(bar);for(const [a,b,r] of [[z[4],z[5],39.7],[z[7],z[8],40.7],[z[10],z[11],42.7]])for(const e of [0,180])line(C(c,(a+b)/2,e,r),[[0,-(b-a)/2+.5],[0,(b-a)/2-.5]],.7,.1);pt('index',c,{zoom:5,n:[1,.3,0],at:[40.7*S,0,(z[7]+z[8])/2*S]})}
/* ================= zoom ================= */
const zr=G(bar);turn(zr,[[z[8],39.6],[z[8]+.1,40.8],[z[9]-.1,40.8],[z[9],40]],blk);gear(zr,z[9]+.2,z[10]-.2,40.8,42.9,105,blk2,.6);both(zr,V.zf,z[8]+(id=='zk85'?7.4:6.6),40.8,3.1);ticks(zr,V.zf,z[8]+1.3,40.8,2);
for(let a=-30;a<330;a+=60){if(a==30)continue;const c=C(zr,V.hole,a,40.8);c.add(ring(3,2,.2,nik));put(c,cyl(2,.08,hole),0,0,.02);put(c,ring(1.5,1.1,.14,nik),0,0,.05)}
if(id=='xk20'){/* round covers in the band and in the zoom ring */for(let a=-30;a<330;a+=60){const c=C(bar,107.6,a,42.7);c.add(ring(4.1,3.8,.12,blk2));put(c,cyl(3.8,.1,blk),0,0,-.02)}const c=C(zr,90.2,-45,40.8);c.add(ring(3.1,2.8,.12,blk2));put(c,cyl(2.8,.1,blk),0,0,-.02)}
{const v=C(zr,V.hole,30,40.8);v.add(cyl(3.2,1.6,blk2));put(v,cyl(2.6,8,sil,{top:2.4}),0,0,1.6);const h=knurl(3.8,24,18,btn,.55);put(v,h,0,0,9.6);put(v,cyl(3.8,1,btn,{top:3}),0,0,33.6);pt('zoomlever',v,{zoom:5.4,at:[0,0,1]})}
pt('zoomring',zr,{zoom:6,n:[1,.2,0],at:[40.8*S,-5*S,(z[8]+z[9])/2*S]});
/* ================= focus ================= */
const fr=G(bar);turn(fr,[[z[11],42.8],[z[11]+.1,44.2],[z[12],44.2],[z[13],45.7],[z[14],45.7],[z[14]+.1,44.6]],blk);
fg(fr,V.ft,z[11]+7,44.2,2.9);fg(fr,V.ft.map(([t,a])=>[t,a+180]),V.nf,V.cone?57:50.5,2.9,1);for(const [,a] of V.ft)put(C(fr,z[16]-1.4,a+180,V.cone?57:50.5),box(.35,2.2,.05,ink),0,0,.05);
for(const [t,a] of V.ft){put(C(fr,z[11]+1.4,a,44.2),box(.35,2.2,.05,ink),0,0,.05)}
fg(fr,[['ft',15]],z[11]+7,44.2,2.9);
if(V.grip=='flare'){/* gear that runs out into a flared grip */const e=z[15],P=[[z[14],46.6],[z[14]+.9,47.5],[e-9.6,47.5],[e-7,47.9],[e-4,48.8],[e-1.6,49.8],[e-.4,50.3],[e,50.2]];
 relief(fr,P,z[14]+.1,e,90,117*10,(s,t)=>{let x=(t/(2*PI)*117)%1;const u=Math.abs(x-.5);return -1.9*smooth(.2,.34,u)*smooth(z[14],z[14]+.6,s)*(1-.45*smooth(e-8,e-2,s))*(1-smooth(e-.7,e-.1,s))},blk2)}
else{gear(fr,z[14]+.2,z[14]+13.2,45.6,47.8,117,blk2,.8);const a=z[14]+13.2,b=a+1.6,e=z[15];turn(fr,[[a,45],[a+.1,46.2],[b,46.2],[b+.1,45]],blk);const P=[[b,46.6],[b+.6,47.6],[e-.6,50.6],[e,50]];
 relief(fr,P,b,e,70,96*10,(s,t)=>{let x=((t/(2*PI)*96)+(s-b)*.022)%1;const u=Math.abs(x-.5);return -1.1*smooth(.26,.36,u)*smooth(b,b+.8,s)*(1-smooth(e-.9,e-.2,s))},blk2)}
turn(fr,V.cone?[[z[15],49.6],[z[15]+.2,50.2],[V.cone[0],57],[z[16]-.2,57],[z[16],56.2]]:[[z[15],49.4],[z[15]+.6,50.5],[z[16]-.2,50.5],[z[16],49.8]],blk,144);
{const R=V.cone?53:50.5,s=V.cone?158.5:z[15]+3.4,L=V.cone?[0,60,120,180,240,300]:id=='zk14'?[5,60,122,180,240,302]:id=='zk19'?[0,57,116,180,237,302]:[];for(const a of L)scr(C(fr,s,a,R+(V.cone?.5:0)),0,0,-.15,1.8)}
pt('focus',fr,{zoom:10,n:[1,.25,.05],at:[47*S,-6*S,(z[15]-6)*S]});
/* ================= front ================= */
turn(bar,[...V.front,[V.L-.4,57],[V.L,56.6],[V.L,55.6]],blk,160);
if(id=='xk20')for(const a of [30,-30,90,150,210,270])scr(C(bar,196.5,a,50.6),0,0,-.1,1.8);
{const r=V.cone?57:50.6,q=F(bar,r,0,V.np,[0,0,-1],[0,1,0]);const t=txt(V.nm,V.cone?6.2:id=='xk20'?5.6:5.9);put(q,t,0,id=='xk20'?1:3.4,.25);H.layOn(bar,t);if(id=='xk20'){const t2=txt('4K',4.6);put(q,t2,0,-7.4,.25);H.layOn(bar,t2)}
 const o=C(bar,V.L-7,90,57),w=txt(V.nm+'mm T'+(id=='zk85'?'2.9-4':id=='xk20'?'3.5':'2.9'),2.2);put(o,w,0,0,.4);H.layOn(bar,w)}
{const [g,s0]=V.gl,e=V.L,q=[[e,55.6]];for(let i=0;i<=7;i++)q.push([e-.8-i*.9,i%2?55.1:55.6]);q.push([e-8,54.6],[e-8.2,51],[s0+3,46],[s0+.6,g+.6],[s0-3,g]);turn(bar,q,blk2,140);
 const Rg=g*1.7,Hh=Rg-Math.sqrt(Rg*Rg-g*g),gg=new T.SphereGeometry(Rg*S,64,24,0,2*PI,0,Math.asin(g/Rg));gg.rotateX(PI/2);const gm=k.mesh(gg,new T.MeshPhysicalMaterial({color:'#030208',roughness:.05,metalness:.1,clearcoat:.7,clearcoatRoughness:.03,transparent:true,opacity:.62}));put(bar,gm,0,0,s0-Rg+Hh*.9);
 const inn=G(bar),zq=s0-3;for(let i=0;i<8;i++){const r=g*(1-.08*i),y=zq-i*6;turn(inn,[[y,r],[y-6,r-.4],[y-6,g*(1-.08*(i+1))-.3]],k.mat('#050507',{roughness:.95}),72)}
 const g2=new T.SphereGeometry(g*S,48,20,0,2*PI,0,.42);g2.rotateX(PI/2);put(inn,k.mesh(g2,k.mat('#1b2a3a',{roughness:.12,metalness:.35})),0,0,zq-52-g*.9);turn(inn,[[zq-48,g*.42],[zq-52,g*.42]],dk,48);turn(inn,[[zq-52,.1],[zq-52,g*.6]],dk,48);
 pt('front',gm,{zoom:10,n:[.35,.12,1]})}
/* ================= drive unit ================= */
const du=G(bar),D=CABRIO_DRIVE(k,H,du,{name:[V.no,V.sub],pt,off:V.off}),mv=D.mv;
/* ================= movement: follows the practice page ================= */
{const bt={};for(const i of ['ret','irisb','vtr','qz'])if(k.parts[i]){const o=k.parts[i][0].obj;bt[i]=[o,o.position.clone(),new T.Vector3(0,0,1).applyQuaternion(o.quaternion)]}
 const f1=[1,0,0,1,1,0,0,0],f2=[1,1,0,0];
 k.screens.push(s=>{const x=(s&&s.x)||{};zr.rotation.z=-(x.zoom??0)*V.ze*deg;fr.rotation.z=-(1-(x.foc??1))*V.fe*deg;irr.rotation.z=-(1-(x.iris??1))*V.ie*deg;mr.rotation.z=(x.mac||0)*34*deg;
  mv.am.position.x=(x.am=='M'?-1.6:1.6)*S;mv.fsm.rotation.z=x.fsm=='S'?-.6:-2.18;mv.zsm.rotation.z=x.zsm=='S'?-.6:-2.18;mv.speed.rotation.z=-((x.spd??4)-4)*38*deg;mv.ig.rotation.z=.3;mv.zmode.rotation.z=mv.zmA(x.zm??4);
  mv.dip.sw1.forEach((w,i)=>w.position.x=(+(x['a'+(i+1)]??f1[i])?1.1:-.4)*S);mv.dip.sw2.forEach((w,i)=>w.position.x=(+(x['b'+(i+1)]??f2[i])?1.1:-.4)*S);
  for(const i in bt){const [o,p,n]=bt[i];o.position.copy(p).addScaledVector(n,x.press==i?-.8*S:0)}mv.rocker.rotation.x=x.rk=='T'?-.08:x.rk=='W'?.08:0});k.screens.at(-1)({})}
H.facing({irisb:[-.3,.9,-.3],am:[-.3,.9,-.35],fsm:[.3,-1,.1],zsm:[.3,-1,.1],expc:[.1,-1,-.3],zoomc:[.05,-.8,.6],focc:[-.05,-.8,.6],unitscr:[.1,-1,-.1],speed:[-.1,-.35,-1],mount:[-.25,.1,-1]});
};
