/* Fujinon Premier HK3.1x14.5, HK4.7x18, HK7.5x24 and HK5.3x75: 3D model. Sizes in mm, measured in the outline drawings of the manual (PDF p. 29 to 32). 1 unit = 20 mm.
   Shared parts: ../fujinon-shared/cine.js and lens3d.js. Figures: scales.js. s = distance from the mount face to the front. Angle 0 = the side with the focus lever. */
window.HK_BUILD=(k,id='hk14')=>{
/* what differs. r = radius at the zoom, d = how much further the focus part lies, front = profile from the gold ring on, np = name plate [from, to, half height], tx = place of the small print, so = socket [s, angle], br = bracket [s from, to, foot to, hole, bottom] */
const V={
hk14:{L:310,nm:'14.5-45',tn:'T2/14.5-45',r:59.4,d:0,np:[257,289.5,12],tx:294.8,so:[265,64.4],br:[258,272,272,265,-94.7],front:[[250.6,67.5],[251.5,67.9],[254,68.6],[258,68.7],[298.6,68.7],[299.3,68.2],[299.5,67.5],[299.6,68],[309.5,68]],gr:[253.8,297.8]},
hk18:{L:352,nm:'18-85',tn:'T2/18-85',r:59.4,d:0,np:[281,320,15],tx:334.5,so:[309.5,76],br:[287.8,316.5,301.8,295,-94.7],front:[[250.6,67.5],[270.5,67.5],[273.5,69],[277.5,70],[324,70],[327.5,69.4],[330,68],[351.5,68]],gr:[]},
hk24:{L:405,nm:'24-180',tn:'T2.6/24-180',r:59.4,d:0,np:[308,350,15],tx:387.5,so:[301,61],br:[294,308,308,301,-94.7],front:[[250.6,67.5],[263.5,67.5],[276,75.6],[279,77.2],[282.5,77.8],[365,77.8],[368,77.4],[370.5,76.4],[383,68],[404.5,68]],gr:[285.5,353.5]},
hk75:{L:444,nm:'75-400',tn:'T2.8/75-400',r:61.6,d:27.5,np:[343,384.5,15],tx:426,so:[328.3,75],br:[321.3,335.3,335.3,328.3,-95.5],front:[[278.1,67.5],[291,67.5],[303,75.6],[306,77.2],[310,77.8],[404,77.8],[407.5,77.4],[410,76.4],[422,68],[443.5,68]],gr:[313,415]}
}[id];
const N=FUJICINE(k,V.L),{H,M,bar,pt,figs,ticks,teeth,socket,outline,index}=N,{T,S,PI,deg,ink,nik,dk,G,put,box,rb,cyl,ring,txt,line,F,C,turn,scr,loft,knurl,layOn,smooth}=H,{blk,blk2,sil,hole,bz}=M,D=LENS[id],B=(q,m=blk)=>turn(bar,q,m,150),R=V.r,d=V.d,g=G(bar,0,0,d);
/* ================= mount ================= */
N.mount([-9.6,-10.2,-11,24.6,19.4],{top:false,scr8:false,thin:true});
const mb=G(bar);turn(mb,[[2,27],[7,27],[7,38.2],[8.2,39.5],[12.2,39.5],[12.2,38.8]],sil);
for(let q=0;q<4;q++)for(const e of [-17.6,17.6]){const a=(90*q+e)*deg;scr(F(mb,34.8*Math.cos(a),34.8*Math.sin(a),7,[-1,0,0],[0,1,0]),0,0,-.05,3,bz)}pt('mountscrews',mb,{zoom:6,n:[.5,.25,-1],at:[33*S,11*S,7*S]});
{const c=G(bar);for(const a of [0,PI]){const f=F(c,34.8*Math.cos(a),34.8*Math.sin(a),7,[-1,0,0],[0,1,0]);f.add(cyl(3,.35,bz));const l=box(5.2,.7,.08,hole);l.rotation.z=PI/4;put(f,l,0,0,.36)}pt('slotscrews',c,{zoom:5,n:[.4,.2,-1],at:[34.8*S,0,7*S]})}
{const c=G(bar);turn(c,[[-10.2,21.6],[-10.2,24.9],[-9.4,24.9]],k.mat('#26292b',{roughness:.45,metalness:.5}),80,99.5*deg,260.5*deg);turn(c,[[-10.2,21.6],[-10.2,24.9],[-9.4,24.9]],k.mat('#26292b',{roughness:.45,metalness:.5}),80,-80.5*deg,80.5*deg);turn(c,[[-10,21.4],[-10,22.2]],nik,80);pt('gel',c,{zoom:4.6,n:[.2,.3,-1],at:[0,-23.5*S,-10*S]})}
put(C(mb,10.7,0,39.5),cyl(.55,.08,hole));
/* ================= F.f ring ================= */
const ff=G(bar);turn(ff,[[12.2,39.5],[12.3,40.2],[16.6,42.2],[16.7,42.8],[24.9,42.8],[25,42.3]],blk,144);
for(let i=0;i<120;i++){const f=G(C(ff,14.4,i*3,41.2));f.rotation.x=Math.atan2(2,4.3);const l=i%5?1.8:2.8;put(f,box(.22,l,.05,ink),0,-1.9+l/2,.05)}
figs(ff,[['F.f',0]],20.4,42.8,3.6);line(C(ff,16.2,0,42.4),[[0,-.8],[0,.9]],.45,.2);
B([[25,42.3],[25.1,42.8],[38.5,42.8],[41.5,43.2],[44.5,44.2],[62.7,54.2],[62.8,53.4],[63.3,53.4]]);
{const c=C(ff,31.3,-90,42.8);c.add(cyl(2.4,1.4,bz,{top:1.4}));put(c,cyl(.8,.06,hole,{seg:6}),0,0,1.4);pt('fflock',c,{zoom:4})}
for(const a of [-44,76,196])scr(C(bar,39.7,a,42.95),0,0,-.05,2.4,bz);
pt('ffring',ff,{zoom:5.5,n:[1,.3,-.3],at:[42.8*S,6*S,21*S]});
/* ================= iris ================= */
const irr=G(bar),tl=Math.atan2(R-54.7,9.2),R1=s=>54.7+(s-63.4)*(R-54.7)/9.2,gp=2*(R+2.2)-1.6,ring3=(p,s0,s1,pd,rb)=>{/* raised gear with bevelled edges and a toothed middle */teeth(p,s0+.15,s1-.15,pd,blk2,1.7)};
turn(irr,[[63.3,53.6],[63.4,54.7],[72.6,R],[72.6,R-1]],blk,144);
{const f=(add,q,end)=>{figs(irr,[...D.ir,['T',9.4]],q<0?68.4:68.4,R1(68.4),3.1,{add,q,tilt:tl});ticks(irr,D.ir,64.7,R1(64.7),2,{add,th:.6,tilt:tl});const l=[];D.ir.forEach(([t,a],i)=>{const b=D.ir[i+1];if(b)for(const u of [1/3,2/3])l.push(['x',a+(b[1]-a)*u])});ticks(irr,l,64.4,R1(64.4),1.4,{add,th:.4,tilt:tl})};f(0,-1);f(180,1)}
pt('irisgear',(()=>{const e=G(irr);ring3(e,72.6,82.6,gp);return e})(),{zoom:6,n:[1,.3,0],at:[(R+2)*S,10*S,77.6*S]});pt('iris',irr,{zoom:6,n:[1,.3,0],at:[57*S,-8*S,68*S]});
/* ================= fixed band behind the zoom ================= */
B([[82.6,R-1.4],[83.2,R-1.4],[83.3,R],[93.6,R],[93.8,R-1.2],[94.2,R-1.2]]);for(let a=30;a<360;a+=60)socket(bar,88.6,a,R,3,{m:nik});
/* ================= zoom ================= */
const zr=G(bar);turn(zr,[[94.1,R-1.2],[94.3,R],[109.2,R],[109.2,R-1]],blk,144);turn(zr,[[119,R-1],[119,R],[138,R],[138.1,R-1]],blk,144);
figs(zr,D.zf,97.4,R,3.6,{end:1});ticks(zr,D.zf,95.5,R,2,{th:.55});figs(zr,D.zf,134.9,R,3.6,{q:1,add:180,end:-1});ticks(zr,D.zf,136.8,R,2,{add:180,th:.55});
{const e=G(zr);for(let a=40;a<400;a+=60)if(a!=340)socket(e,123,a,R,3,{m:nik});pt('zoomholes',e,{zoom:5,n:[1,.7,0],at:[45*S,38*S,123*S]})}
pt('zoomgear',(()=>{const e=G(zr);ring3(e,109.2,119,gp);return e})(),{zoom:6,n:[1,.3,0],at:[(R+2)*S,10*S,114*S]});
const lever=(p,s,a,r,r1,r2)=>{const v=C(p,s,a,r-.4);v.add(cyl(3.1,r1-r-2,sil));put(v,cyl(3.1,2.6,sil,{top:3.8}),0,0,r1-r-2);put(v,knurl(3.75,r2-r1,20,blk2,.6),0,0,r1-r+.4);put(v,cyl(3.6,.8,blk2,{top:2.6}),0,0,r2-r+.3);put(v,cyl(1.6,.08,hole),0,0,r2-r+1.1);return v};
{const zl=lever(zr,123,-20,R,71.5,95);k.extra('lev',zl,true);pt('zoomlever',zl,{zoom:5.4,at:[0,0,1.2]})}
pt('zoomring',zr,{zoom:6,n:[1,.2,0],at:[R*S,-7*S,102*S]});
/* ================= middle barrel with the two focus windows ================= */
B([[138.1,R-1],[138.4,R],[158+d*.95,R],[164+d*.95,R+.5],[169+d,R+1.6],[173.4+d*1.05,(R+66)/2],[173.7+d*1.05,(R+65)/2],[174+d*1.05,(R+66)/2],[183.4+d,67.5]]);
for(const a of [70,-70,110,250])socket(bar,143.5,a,R,3,{m:nik});for(const a of [61,-61,119,241])scr(C(bar,186.6+d,a,67.5),0,0,-.1,1.8,nik);
{const lo=-48.5,hi=92,rc=4,w=a=>{let b=a>180?a-360:a;const o=[];if(b>lo&&b<hi){const e=Math.min(b-lo,hi-b)*deg*67.5,x=e<rc?rc-Math.sqrt(rc*rc-(rc-e)**2):0;o.push([188.8+x,206.7-x])}
  const y=Math.abs(a-180);if(y<59){const u=67.5*Math.sin(y*deg);o.push([u<43?205:Math.min(220.4,205+(u-43)*1.02),220.4])}return o};
 N.cut(g,183.4,221,67.5,w,blk,2.6);turn(g,[[221,67.5],[221.1,66.6],[221.5,66.6]],blk,144);
 /* half-moon marks with the index lines */
 for(const [a,s,e] of [[0,206.8,1],[180,204.9,-1]]){const q=[];for(let i=0;i<=16;i++){const t=(-90+i*180/16)*deg;q.push([7.2*Math.sin(t),e*4.4*Math.cos(t)])}const c=C(g,s,a,67.5);line(c,q,.2,.05,'#3a3e40');line(c,[[0,e*.3],[0,e*4]],.6,.1)}
 const ix=G(bar);for(const a of [0,180])line(C(ix,61,a,53.25),[[0,-.01],[0,0]],.01,-1);
 for(const a of [0,180]){const c=G(C(ix,60.8,a,53.1));c.rotation.x=Math.atan2(10,18.2);line(c,[[0,-1.7],[0,1.7]],.7,.12)}index(ix,[[90,93.5,R]],0,.7);index(ix,[[138.6,144.5,R]],180,.7);pt('index',ix,{zoom:5,n:[1,.3,0],at:[R*S,0,92*S]})}
/* ================= focus ================= */
const fr=G(g);const sc=G(fr);turn(sc,[[184,64.9],[221.4,64.9]],blk2,144);
figs(sc,D.ft,201.8,64.95,3.7,{end:-1});ticks(sc,D.ft,203.7,64.95,2,{th:.55});figs(sc,[['ft',11]],199.8,64.95,3.7);
figs(sc,D.ft,209.6,64.95,3.7,{q:1,add:180,end:1});ticks(sc,D.ft,207.6,64.95,2,{add:180,th:.55});figs(sc,[['ft',10]],211.4,64.95,3.7,{q:1,add:180});
pt('scale',sc,{zoom:6,n:[1,.1,0],at:[65*S,-14*S,199*S]});
turn(fr,[[221.5,66.6],[221.6,67.5],[229.5,67.5],[229.5,66]],blk,144);turn(fr,[[239,66],[239,67.5],[249.2,67.5],[249.3,66.6]],blk,144);
for(let a=30;a<390;a+=60)if(a%120==90||a==330||a==210)scr(C(fr,225.8,a,67.5),0,0,-.05,2.7,nik);
{const e=G(fr);for(let a=90;a<390;a+=60)socket(e,243.6,a,67.5,3,{m:nik});if(id!='hk14')for(const a of [139.5,160])scr(C(e,243.6,a,67.5),0,0,-.05,1.5,nik);pt('focusholes',e,{zoom:5,n:[1,-.4,.1],at:[58.4*S,-33.7*S,243.6*S]})}
pt('focusgear',(()=>{const e=G(fr);ring3(e,229.5,239,137.6);return e})(),{zoom:7,n:[1,.3,0],at:[69*S,10*S,234.2*S]});
{const fl=lever(fr,243.6,30,67.5,77.5,102.5);k.extra('lev',fl,true);pt('focuslever',fl,{zoom:5.4,at:[0,0,1.2]})}
pt('focus',fr,{zoom:8,n:[1,.25,.05],at:[67*S,-8*S,246.5*S]});
/* ================= front ================= */
turn(g,[[249.2,66.8],[249.4,67.6],[250.4,67.6],[250.6,66.8]],k.mat('#c8963e',{metalness:.85,roughness:.3}),144);
const L=V.L,rf=V.front.at(-1)[1];B([...V.front,[L,rf-.5],[L,rf-2.4]]);for(const s of V.gr)turn(bar,[[s-.12,H.at(V.front,s)+.03],[s+.12,H.at(V.front,s)+.03]],hole,144);
for(const a of [V.so[1],180-V.so[1]])socket(bar,V.so[0],a,H.at(V.front,V.so[0]),3,{m:nik});
/* name plate: black, slightly raised, on both sides */
{const [s0,s1,h]=V.np,r=H.at(V.front,(s0+s1)/2),p=G(bar),a1=Math.asin(h/r)/deg;for(const b of [0,180]){turn(p,[[s0,r-.2],[s0,r+.35],[s1,r+.35],[s1,r-.2]],k.mat('#060607',{roughness:.22,metalness:.3}),40,(b-a1)*deg,(b+a1)*deg);const c=C(p,(s0+s1)/2,b+(b?-2.6:2.6),r),t=txt(V.nm,h>13?7.6:5.9);t.rotation.z=(b?1:-1)*PI/2;put(c,t,0,0,.9);layOn(p,t)}pt('model',p,{zoom:8,n:[1,.15,0],at:[r*S,0,(s0+s1)/2*S]})}
for(const [t,a] of [['CINE',-18],['ZOOM',0],['LENS',19.5],[V.tn,46]]){const c=C(bar,V.tx,a,H.at(V.front,V.tx)),o=txt(t,2.9);put(c,o,0,0,.4);layOn(bar,o)}
N.glass(54,L-24,rf-2.4);
/* ================= bracket ================= */
{const [s0,s1,s2,sh,yb]=V.br,b=G(bar),r0=H.at(V.front,(s0+s1)/2),up=yb+94.7,big=r0>75,hb=u=>H.at([[0,-80.6],[11.5,-78.8],[24.8,-75.4],[25,-75.1]],Math.abs(u))+(big?-6.5:0)+up,n=20,sec=(s,e)=>{const q=[],w=25-e;for(let j=0;j<=n;j++){const u=-w+2*w*j/n;q.push([-u,-Math.sqrt((r0-.3)**2-u*u),s])}for(let j=n;j>=0;j--){const u=-w+2*w*j/n;q.push([-u,hb(u)+e,s])}return q};
 b.add(loft([sec(s0,.7),sec(s0+.7,0),sec(s1-.7,0),sec(s1,.7)],blk,{crease:38}));
 const y0=(big?-84:-77.5)+up,rs=(w,h,e=0)=>H.rr((s2-s0)/2-e,w,1).map(([x,y])=>[-y,h,(s0+s2)/2+x]);b.add(loft([rs(11.4,y0,.7),rs(10.8,y0-2.4,.4),rs(8.8,y0-4.2,.1),rs(7.4,y0-6.8),rs(7,y0-(big?8:9.5)),rs(7,yb+.9),rs(6.2,yb,.8)],blk,{crease:38}));
 const h=F(b,0,yb,sh,[1,0,0],[0,0,1]);h.add(ring(5.9,4.76,.14,nik));put(h,cyl(4.76,.07,hole),0,0,.03);
 pt('bracket',b,{zoom:7,n:[.75,-.7,-.1],at:[7*S,(yb+7)*S,(s0+s2)/2*S]})}
N.move({zoom:zr,foc:fr,iris:irr},{zoom:D.ze,foc:D.fe,iris:D.ie});
H.facing({mount:[-.25,.1,-1],fflock:[.3,-1,-.2]});
};
