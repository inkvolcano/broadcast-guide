/* Fujinon Premista 28-100mm T2.9 and 80-250mm T2.9-3.5: 3D model. Sizes in mm, measured in the outline drawings of the manual (PDF p. 38 and 39). 1 unit = 20 mm.
   Shared parts: ../fujinon-shared/cine.js and lens3d.js. Figures: scales.js. s = distance from the mount face to the front. */
window.PREMISTA_BUILD=(k,id='p28')=>{
const L=255,N=FUJICINE(k,L),{H,M,bar,pt,figs,ticks,teeth,socket,outline,index}=N,{T,S,PI,deg,ink,nik,dk,G,put,box,rb,cyl,ring,txt,F,C,turn,scr,slab,loft,layOn}=H,{blk,blk2,sil,hole,gld}=M,D=LENS[id],tele=id=='p80';
const grn=k.mat('#1e8f3a',{roughness:.6,metalness:.15}),B=(q,m=blk)=>turn(bar,q,m,144);
N.mount([-8.6,-13,-16.3,22,17.6],{top:true});
/* ================= rear barrel and F.f adjusting ring ================= */
B([[4.4,31.4],[4.8,33.2],[6.6,35.8],[6.65,36.3],[8,38.9]],blk2);
const ff=G(bar);turn(ff,[[8,38.6],[8,39],[12.4,39],[22.3,52],[24,52.8],[26.1,52.8],[26.1,51.5]],grn,144);put(C(ff,25,0,52.8),cyl(.8,.14,hole));
{const a=Math.atan2(13,9.9),r=39+(17.5-12.4)/9.9*13,f=F(ff,r,0,17.5,[0,1,0],[Math.sin(a),0,Math.cos(a)]);/* the hole in the slope is an ellipse */
 const g=G(f,0,0,.05),h=cyl(2.9,.08,hole);h.scale.y=1.3;g.add(h);put(g,ring(2.7,2.3,.12,nik),0,-.5,.06);put(g,cyl(2.3,.1,M.bz),0,-.5,.06);put(g,cyl(1.3,.06,hole,{seg:6}),0,-.5,.17);pt('fflock',g,{zoom:4})}
pt('ffring',ff,{zoom:6,n:[1,.35,-.55],at:[44*S,14*S,16*S]});
/* ================= fixed bands with index lines ================= */
B([[26.1,51.8],[26.5,51.8],[26.5,52.8],[34.1,52.8],[34.1,51.8],[34.5,51.8]]);for(const a of [14.8,104.8,194.8,284.8])scr(C(bar,32,a,52.8),0,0,-.05,1.8,M.bz);
B([[56.3,54],[56.5,55],[56.8,55.4],[74.6,55.4],[74.9,55],[75,54.4],[75.4,54.4]]);for(const a of [-7.5,77.6,167.5])scr(C(bar,68.8,a,55.4),0,0,-.05,1.9,M.bz);
B([[106.8,56],[107,57.4],[107.3,57.8],[124,57.8],[124.2,57.4],[124.5,57]]);
{const c=G(bar);for(const a of [0,180])index(c,[[27.8,33.9,52.8],[62.6,74.6,55.4],[112,124,57.8]],a,.8);pt('index',c,{zoom:6,n:[1,.3,0],at:[55*S,0,69*S]})}
{const c=G(bar);for(const a of [75,105,30,150,-45,-135])socket(c,114.45,a,57.8,3);for(const a of [75,105])socket(c,226.3,a,60.3,3);pt('service',c,{zoom:8,n:[.35,1,.1],at:[14*S,56*S,150*S]})}
/* ================= iris ================= */
const irr=G(bar);turn(irr,[[34.5,52],[34.6,52.8],[46.2,52.8],[46.2,51]],blk,144);teeth(irr,46.2,56.3,109.6);
for(const add of [0,180]){figs(irr,D.ir,36.7,52.8,2.6,{add,end:1});figs(irr,[['T',5.1]],37.6,52.8,2.6,{add,end:1});ticks(irr,D.ir,35.4,52.8,1.5,{add});
 const l=[];for(let i=0;i<6;i++)for(const t of [1/3,2/3])l.push(['x',-8*(i+t)]);ticks(irr,l,35.1,52.8,.9,{add,th:.25})}
outline(irr,36.3,45.8,36.2,74,52.8);
pt('irisgear',(()=>{const g=G(irr);teeth(g,46.2,56.3,109.6);return g})(),{zoom:6,n:[1,.3,0],at:[55*S,10*S,51*S]});
pt('iris',irr,{zoom:6,n:[1,.3,0],at:[52.8*S,-8*S,40*S]});
/* ================= zoom ================= */
const zr=G(bar);turn(zr,[[75.4,54.4],[75.5,55.6],[87.7,55.6],[87.7,54]],blk,144);
for(const add of [0,180]){figs(zr,D.zf,tele?77.8:78.2,55.6,3.2,{add,end:1});ticks(zr,D.zf,76.6,55.6,2,{add})}
outline(zr,77.5,87,-48.3,-11.9,55.6);
{const g=G(zr);for(const a of [25,85,151,205,265])socket(g,84.2,a,55.6,3);pt('zoomholes',g,{zoom:5,n:[1,.5,0],at:[50*S,23.5*S,84*S]})}
{const c=C(zr,82.3,136,55.6);c.add(ring(3.7,3.4,.14,nik));put(c,cyl(2.3,.1,hole),0,0,.02);put(c,cyl(1.4,.2,nik),0,0,.05);put(c,box(2,.4,.08,hole),0,0,.22)}
pt('zoomgear',(()=>{const g=G(zr);teeth(g,87.7,106.8,113.6);return g})(),{zoom:6,n:[1,.3,0],at:[57*S,10*S,97*S]});
pt('zoomring',zr,{zoom:6,n:[1,.2,0],at:[55.6*S,-7*S,81*S]});
/* ================= focus ================= */
const fr=G(bar);turn(fr,[[124.6,57],[124.7,59.4],[137.5,59.4],[137.5,58]],blk,144);turn(fr,[[157.4,58],[157.4,60.3],[175.7,60.3],[175.8,59.4]],blk,144);
figs(fr,D.ft,127.4,59.4,3.4,{end:1});ticks(fr,D.ft.map(([t,a])=>[t||'x',a]),125.8,59.4,2.2);figs(fr,[['ft',10.8]],129.4,59.4,3.4,{end:1});
figs(fr,D.front,172.7,60.3,3.1,{q:1,add:180,end:-1});ticks(fr,D.front,174.4,60.3,2.1,{add:180});
{const g=G(fr);for(const a of [45,135,225,315])scr(C(g,160.1,a,60.3),0,0,-.05,1.9,M.bz);pt('focusscrews',g,{zoom:5,n:[1,.8,.1],at:[43*S,43*S,160*S]})}
pt('focusgear',(()=>{const g=G(fr);teeth(g,137.5,157.4,123.2);return g})(),{zoom:7,n:[1,.3,0],at:[62*S,10*S,147*S]});
pt('focus',fr,{zoom:8,n:[1,.25,.05],at:[59.4*S,-10*S,131*S]});
/* ================= front ================= */
B([[175.8,59.2],[176.1,59.2],[176.1,60.3],[231,60.3],[234.4,58.2],[236.8,57.3],[239.3,57],[254.6,57],[255,56.6],[255,55.5]]);
{const p=G(bar);for(const a of [0,180]){const t=txt(tele?'80-250':'28-100',7,{color:'#4fc26a'});const c=C(p,204,a,60.3);t.rotation.z=-PI/2;put(c,t,0,0,.4);layOn(bar,t)}pt('model',p,{zoom:9,n:[1,.2,0],at:[60.3*S,0,204*S]})}
N.glass(tele?45:36,232,55.5);
/* ================= bracket ================= */
{const b=G(bar),hb=u=>H.at([[0,-67.2],[7,-66.9],[12,-65.9],[20,-63.6],[26,-61.4],[28.5,-60.2]],Math.abs(u)),n=16;
 b.add(loft([[194,11],[194.4,11.7],[200,11.7],[205,12.7],[210,15.6],[214,20],[218,25.4],[221,27.8],[224,28.5],[231,28.5],[232.4,27.6],[232.9,26.6]].map(([s,w],i,A)=>{const e=i==0||i==A.length-1?.5:0,q=[];for(let j=0;j<=n;j++){const u=-w+2*w*j/n;q.push([-u,-Math.sqrt(60.2*60.2-u*u)-e,s])}for(let j=n;j>=0;j--){const u=-w+2*w*j/n,c=Math.max(0,Math.abs(u)-w+1.2);q.push([-u,hb(u)+e+c*c*.6,s])}return q}),blk,{crease:38}));
 const rs=(s0,s1,w,h)=>H.rr((s1-s0)/2,w,1.6).map(([x,y])=>[-y,h,(s0+s1)/2+x]);
 b.add(loft([rs(194,213.5,11.7,-64),rs(194,213,11.4,-66.6),rs(194,210.8,9.4,-67.6),rs(194,208.8,7.6,-69.3),rs(194,207.6,6.7,-71.4),rs(194,207.3,6.5,-72.4),rs(194.4,206.9,6.1,-72.9)],blk,{crease:38}));
 const h=F(b,0,-72.9,201.1,[1,0,0],[0,0,1]);h.add(ring(5.2,4.7,.12,nik));put(h,cyl(4.7,.06,hole),0,0,.02);
 for(const a of [-69.3,-110.7]){const c=C(b,226.3,a,66.35);c.add(cyl(3,.3,nik));put(c,cyl(1.5,.06,hole,{seg:6}),0,0,.3)}
 pt('bracket',b,{zoom:7,n:[.75,-.7,-.1],at:[0,-66*S,212*S]})}
/* ================= LEMO connector ================= */
{const g=G(bar),R=55.4,arc=(u0,u1,r,n=14)=>Array.from({length:n+1},(_,i)=>{const u=u0+(u1-u0)*i/n;return [u,Math.sqrt(r*r-u*u)]});
 slab(g,[...arc(-7.4,41,R-.1),...arc(41,-7.4,R+.7)],[[59.9,.0],[73.2,0]],blk2);
 slab(g,[...arc(2,34,R+.2,10),[34,60.9],[33.4,61.5],[4.6,61.5],[3.9,61]],[[60.1,.5],[60.6,0],[72.5,0],[73,.5]],blk);
 const f=F(g,-34,55,66.5,[0,0,1],[0,1,0]);const pl=G(f);pl.add(rb(10.4,9.8,3,1,blk));const c=G(f,0,0,1.5);c.add(cyl(4.4,.9,k.mat('#aeb3b5',{metalness:.85,roughness:.3})));put(c,cyl(3.2,.1,dk),0,0,.9);for(let i=0;i<4;i++){const a=(45+90*i)*deg;put(c,cyl(.45,.3,gld,{seg:10}),1.3*Math.cos(a),1.3*Math.sin(a),.95)}put(c,box(.8,1,.3,nik),0,3,.9);
 pt('lemo',g,{zoom:5,n:[-1,.6,-.2],at:[-26*S,58*S,66.5*S]});
 const w=G(bar);for(const s of [62.2,70.5])scr(C(w,s,90+1.8/R/deg,R+.7),0,0,0,1.8,M.bz);pt('lemoscrews',w,{zoom:4,n:[.2,1,-.1],at:[1.8*S,56*S,66.5*S]})}
N.move({zoom:zr,foc:fr,iris:irr},{zoom:D.ze,foc:D.fe,iris:D.ie});
H.facing({contacts:[-.1,.35,-1],mount:[-.25,.1,-1]});
};
