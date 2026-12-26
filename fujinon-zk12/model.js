/* Fujinon ZK12x25-F and ZK12x25-M: 3D model. Sizes in mm, measured in the outline drawings of the manual (PDF p. 21 and 23). 1 unit = 20 mm.
   Shared parts: ../fujinon-shared/cine.js and lens3d.js. Figures: scales.js. s = distance from the mount face to the front. Angle 0 = the side with the zoom lever, 90 = top. */
window.ZK12_BUILD=(k,id='zk12f')=>{
const N=FUJICINE(k,401),{H,M,bar,pt,figs,ticks,teeth,socket,index}=N,{T,S,PI,deg,ink,nik,G,put,box,rb,cyl,ring,txt,line,F,C,turn,scr,loft,knurl,layOn}=H,{blk,blk2,sil,hole,bz}=M,D=LENS[id],B=(q,m=blk)=>turn(bar,q,m,150);
const sk=(p,s,a,r)=>socket(p,s,a,r,3,{m:sil});
/* ================= mount and rear barrel ================= */
N.mount([-8.5,-11.5,-20.9,17.8,15.8],{top:true,side:true,rf:30.6,thin:true,lobe:2.9,np:.9});
B([[2,27],[2,30],[3.7,31.2],[5,34.2],[9.9,34.2],[10,33.6]]);
for(const a of [54,-54,180])scr(C(bar,7.6,a,34.2),0,0,-.05,1.8,bz);
{const c=G(bar);for(const a of [45,-45,135,-135])put(C(c,7.6,a,34.2),cyl(1.05,.08,hole,{seg:6}));pt('axis',c,{zoom:4.4,n:[1,.9,-.2],at:[34.2*.707*S,34.2*.707*S,7.6*S]})}
const ff=G(bar);turn(ff,[[10,34],[10.1,36],[14.6,36],[14.7,35.6],[14.8,36.4],[20.3,36.4],[20.4,35.8]],blk,144);
for(let i=-10;i<=10;i++){const l=i%5?1.1:1.8;put(C(ff,10.3+l/2,i*2,36),box(.2,l,.05,ink),0,0,.05)}line(C(ff,11.9,0,36),[[0,-1.6],[0,1.6]],.5,.12);line(C(bar,7.5,0,34.2),[[0,-2.3],[0,2.3]],.5,.1);
pt('ffring',ff,{zoom:4.6,n:[1,.4,-.3],at:[36.4*S*.94,36.4*S*.34,17.5*S]});
/* ================= macro ring, lever and F.f locking knob ================= */
const mr=G(bar);turn(mr,[[20.4,36],[20.5,39.2],[20.8,39.5],[27.8,39.5],[28.1,39.2],[28.1,38.4]],blk,144);
{const l=C(mr,24.8,-5.4,39.3);l.add(cyl(3.4,4,sil,{top:3.1}));put(l,cyl(3.1,6.2,sil,{top:2.4}),0,0,4);put(l,cyl(2.5,3.6,blk2,{top:4.4}),0,0,9.9);put(l,cyl(4.5,.8,blk2,{top:4.2}),0,0,13.3);put(l,ring(3.5,3.3,.06,hole),0,0,14.1);[...'MACRO'].forEach((c,i)=>{const a=(-150+i*30)*deg,t=txt(c,1.3);t.rotation.z=a+PI/2;put(l,t,2.6*Math.cos(a),2.6*Math.sin(a),14.2)});pt('macrolever',l,{zoom:4.4,at:[0,0,.6]})}
pt('macroring',mr,{zoom:4.8,n:[1,.5,-.2],at:[39.5*.8*S,39.5*.6*S,24*S]});
B([[28.1,38.4],[28.4,39.2],[28.7,39.5],[36,39.5],[42.5,54],[43.4,55],[45.5,55.6],[54.7,55.6],[55,55.2]]);
{const c=C(bar,26,209.6,39.3);c.add(cyl(2,1.6,sil));put(c,knurl(3.5,5.4,22,blk2,.45),0,0,1.6);put(c,cyl(3.4,.5,blk2,{top:2.9}),0,0,7);pt('fflock',c,{zoom:4})}
/* rubber cover over the connector for the drive unit, with a pull tab */
{const c=G(bar),R=55.6,arc=(r,a)=>[r*Math.cos(a*deg),r*Math.sin(a*deg)],sec=(a,w,h,e=0)=>[[w,0],[w,h-.4],[w-.5,h],[-w+.5,h],[-w,h-.4],[-w,0]].map(([s,z])=>[...arc(R+z-.1,a),49.8+s]);const q=[];for(let i=0;i<=10;i++){const a=159-i*2.05,w=i==0?2.6:i==1?3.9:4.25;q.push(sec(a,w,i?1.3:1))}c.add(loft(q,blk2,{crease:35}));
 const t=[];for(let i=0;i<=8;i++)t.push(sec(139-i*1.6,3.6,1));c.add(loft(t,blk2,{crease:35}));
 /* raised loop */const l=[];for(let i=0;i<=14;i++){const v=i/14*PI,u=-Math.cos(v),h=Math.sin(v),pt3=(d,s)=>[...arc(R+.6+(3.6+d)*h**.7,134.5-u*(3.1+d*.9)),49.8+s];l.push([pt3(0,3.1),pt3(1,3.1),pt3(1,-3.1),pt3(0,-3.1)])}c.add(loft(l,blk2,{crease:35}));
 pt('drvcon',c,{zoom:5,n:[-.8,.6,-.1],at:[...arc(R*S,150),49.8*S]})}
/* ================= iris ================= */
const irr=G(bar);turn(irr,[[55.2,55.6],[55.4,56.8],[68.4,56.8],[72.5,59.2],[72.5,58]],blk,144);
{const th=[];D.ir.forEach(([t,a],i)=>{const b=D.ir[i+1];if(b&&i&&b[0]!='C')for(const u of [1/3,2/3])th.push(['',a+(b[1]-a)*u])});th.push(['',-1.7]);const n=D.ir.filter(e=>e[0]!='C');
 for(const [add,q] of [[0,-1],[180,1]]){figs(irr,[...D.ir,['T',9.9]],58.9,56.8,3.1,{add,q,end:1});ticks(irr,n,57.1,56.8,2.2,{add,th:.45});ticks(irr,th,56.8,56.8,2.6,{add,th:.35})}}
pt('irisgear',(()=>{const e=G(irr);teeth(e,72.6,83.3,121.4,blk2,1.5);return e})(),{zoom:6,n:[1,.3,0],at:[61.3*S,10*S,78*S]});pt('iris',irr,{zoom:6,n:[1,.3,0],at:[56*S,8*S,64*S]});
/* ================= band with the holes for the drive unit ================= */
B([[83.4,58],[83.6,59.3],[98.6,59.3],[98.9,58.4]]);for(const a of [30,-30,150,210])sk(bar,88.5,a,59.3);
{const c=G(bar);for(const [s,a] of [[88.5,110],[88.5,230],[143.6,230]])put(C(c,s,a,59.3),cyl(1.45,.06,hole));sk(c,143.6,110,59.3);pt('drvholes',c,{zoom:7,n:[-1,-.3,0],at:[59.3*Math.cos(230*deg)*S,59.3*Math.sin(230*deg)*S,88.5*S]})}
{const c=G(bar);put(C(c,88.5,180,59.3),cyl(1.3,.06,hole));pt('drvpin',c,{zoom:5,n:[-1,.1,0],at:[-59.3*S,0,88.5*S]})}
{const c=G(bar),r=59.45,w=k.mat('#d9dcdc',{roughness:.45,metalness:.2});turn(c,[[86.6,59.2],[86.6,r],[96.2,r],[96.2,59.2]],w,24,-111*deg,-69*deg);pt('label',c,{zoom:5,n:[.2,-1,0],at:[0,-r*S,91.4*S]})}
/* ================= zoom ================= */
const zr=G(bar);turn(zr,[[119,58.4],[119,59.3],[136.4,59.3],[136.6,58.6]],blk,144);
for(const [add,q] of [[0,-1],[180,1]]){figs(zr,D.zf,132.9,59.3,3.9,{add,q,end:-1});for(const [t,a] of D.zf)put(C(zr,135,a+add,59.3),box(.5,2,.05,ink),0,0,.05)}
pt('zoomgear',(()=>{const e=G(zr);teeth(e,99,119,121.4,blk2,1.5);return e})(),{zoom:6,n:[1,.3,0],at:[61.3*S,10*S,109*S]});
{const e=G(zr);for(const a of [-24.8,-84.8,95.2,155.2,215.2])sk(e,122.5,a,59.3);scr(C(e,122.5,-39.8,59.3),0,0,-.05,2,bz);pt('zoomholes',e,{zoom:5,n:[1,-.5,0],at:[59.3*Math.cos(-24.8*deg)*S,59.3*Math.sin(-24.8*deg)*S,122.5*S]})}
const lever=(p,s,a,r,r1,r2)=>{const v=C(p,s,a,r-.4),o=r-.4;v.add(cyl(3.05,r1-o-3,sil));put(v,cyl(3.05,3,sil,{top:3.7}),0,0,r1-o-3);put(v,knurl(3.95,r2-r1-.8,22,blk2,.55),0,0,r1-o);put(v,cyl(3.85,.8,blk2,{top:3.1}),0,0,r2-o-.8);return v};
{const l=lever(zr,122.5,35.2,59.3,74,92.6);k.extra('lev',l,true);pt('zoomlever',l,{zoom:5.4,at:[0,0,1.2]})}
pt('zoomring',zr,{zoom:6,n:[1,.2,0],at:[59.2*S,5*S,131*S]});
/* ================= middle barrel ================= */
B([[136.7,58.6],[136.9,59.3],[181,59.3],[183.5,59.7],[186,60.6],[192.5,64.2],[194.5,64.9],[202.8,64.9],[203,64.2]]);
for(const a of [70,-70,250])sk(bar,143.6,a,59.3);for(const a of [70,-70,110,250])sk(bar,199,a,64.9);
{const ix=G(bar);for(const a of [0,180])index(ix,[[47.7,55,55.6],[137,144.4,59.3]],a,.9);index(ix,[[195.6,203,64.9]],0,.9);index(ix,[[281.9,290,78]],180,.9);pt('index',ix,{zoom:6,n:[1,.3,0],at:[59.3*S,0,140.5*S]})}
/* ================= focus ================= */
const fr=G(bar),fp=[[239,66.5],[243.5,66.5],[246.3,67],[249,68.3],[262,77.2],[263.2,77.8],[264.5,78]];turn(fr,[[203.2,65.6],[203.6,66.5],[219,66.5],[219,65]],blk,144);turn(fr,[[239,65],...fp,[281,78],[281.3,77.2]],blk,144);
figs(fr,[...D.ft,[id=='zk12f'?'ft':'m',15.3]],206.3,66.5,3.9,{end:1});ticks(fr,D.ft,204.6,66.5,2,{th:.5});figs(fr,[...D.ft,[id=='zk12f'?'ft':'m',14.8]],278.1,78,3.9,{q:1,add:180,end:-1});ticks(fr,D.ft,280,78,2,{add:180,th:.5});
{const e=G(fr);for(const a of [0,120,180,240,300])sk(e,267.2,a,78);pt('focusholes',e,{zoom:6,n:[1,-.1,0],at:[78*S,0,267.2*S]})}
{const e=G(fr);for(let a=30;a<390;a+=60){put(C(e,267.2,a,78),cyl(2.35,.05,blk2));scr(C(e,267.2,a,78),0,0,-.02,1.75,nik)}pt('ringscrews',e,{zoom:6,n:[.86,-.5,0],at:[78*.866*S,-39*S,267.2*S]})}
pt('focusgear',(()=>{const e=G(fr);teeth(e,219.1,238.9,135.2,blk2,1.5);return e})(),{zoom:7,n:[1,.3,0],at:[68*S,10*S,229*S]});
{const l=lever(fr,267.2,60,78,92,113);k.extra('lev',l,true);pt('focuslever',l,{zoom:5.6,at:[0,0,1.4]})}
pt('focus',fr,{zoom:8,n:[1,.25,.05],at:[74*S,12*S,257*S]});
/* ================= front ================= */
const fo=[[281.8,78],[364.5,78],[366,77.7],[367.5,77],[376.3,68.1],[400.4,68.1]];B([[281.4,77.2],...fo,[401,67.5],[401,65.6]]);turn(bar,[[355.6,78.03],[356.1,78.03]],hole,144);
for(const a of [78.7,101.3])sk(bar,336,a,78);for(const a of [-43.6,223.6])put(C(bar,358.3,a,78),cyl(1,.06,hole));
{const p=G(bar);for(const [a,q] of [[3.2,-1],[176.8,1]]){const c=C(p,318,a,78),t=txt('25-300',7.6);t.rotation.z=q*PI/2;put(c,t,0,0,.5);layOn(p,t)}pt('model',p,{zoom:8,n:[1,.15,0],at:[78*S,4*S,318*S]})}
/* small print at the front rim */
{const c=C(bar,398.5,41,68.1),t=txt('CINE ZOOM LENS',2.6);put(c,t,0,0,.5);layOn(bar,t);const c2=C(bar,398.5,180-50,68.1),t2=txt('25-300mm T3.5-3.85',2.6);put(c2,t2,0,0,.5);layOn(bar,t2)}
N.glass(55,377,65.6);
/* ================= foot ================= */
{const b=G(bar),n=20,hb=u=>H.at([[0,-84.2],[12,-83.2],[21,-80.9],[21.8,-80.3],[22,-79.8]],Math.abs(u)),sec=(s,e)=>{const q=[],w=22-e;for(let j=0;j<=n;j++){const u=-w+2*w*j/n;q.push([-u,-Math.sqrt(77.8**2-u*u),s])}for(let j=n;j>=0;j--){const u=-w+2*w*j/n;q.push([-u,hb(u)+e,s])}return q};
 b.add(loft([sec(328.8,.7),sec(329.5,0),sec(342.1,0),sec(342.8,.7)],blk,{crease:38}));const rs=(w,h,e=0)=>H.rr(7-e,w,1).map(([x,y])=>[-y,h,335.8+x]);b.add(loft([rs(11.6,-83,.7),rs(9.4,-84.6,.2),rs(7.9,-86.6),rs(7.1,-89.2),rs(7,-94.7),rs(6.3,-95.5,.8)],blk,{crease:38}));
 const h=F(b,0,-95.5,335.6,[1,0,0],[0,0,1]);h.add(ring(5.9,4.76,.14,nik));put(h,cyl(4.76,.07,hole),0,0,.03);pt('bracket',b,{zoom:7,n:[.75,-.7,-.1],at:[7*S,-89*S,335.8*S]})}
N.move({zoom:zr,foc:fr,iris:irr},{zoom:D.ze,foc:D.fe,iris:D.ie});
H.facing({mount:[-.25,.1,-1],fflock:[-.9,-.5,-.1]});
};
