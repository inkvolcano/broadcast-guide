/* What the ULE-217 has different from the ULE-217A: printing and keys from the photo on PDF page 11, sockets from the picture on page 9, opening in the foot from the photo on page 8. The rest is ikegami-shared/ule217-body.js. */
{
const rnd=(w,d0,d1,r)=>{const o=[],h=w/2;for(const [x,d,a] of [[h-r,d0+r,-Math.PI/2],[h-r,d1-r,0],[-h+r,d1-r,Math.PI/2],[-h+r,d0+r,Math.PI]])for(let i=0;i<=8;i++){const t=a+i/8*Math.PI/2;o.push([x+Math.cos(t)*r,d+Math.sin(t)*r])}return o};
window.U217C_BODY=(k,m)=>U217_BODY(k,m,{draw:U217C_DRAW,rid:{HOLD:'rhold',STILL:'rstill',PIP:'rpip','P.INPUT':'rpin','P.POS':'rppos','P.SIZE':'rpsize',SWAP:'rswap',ARC:'rarc',APC:'rapc',ACC:'racc','S.SET':'rsset',PC:'rpc',AV:'rav',COMP:'rcomp'},hole:{top:rnd(166,-13,62,20),low:rnd(188,-30,66,20)},
front({F,DK,W,FR,G,q,X,Y,at,put,bx,tx}){
 ['source','menu','down','up','left','right','power'].forEach((id,i)=>{const g=G(),b=bx(10.3,3.4,7,DK),x=404.2+12.63*i;b.position.set(X(x),Y(311.4),-6*q);g.add(b);F.add(g);k.part(id,g,{press:1,zoom:5,n:[0,-.25,1],at:[X(x),Y(311.4),-2*q]})});
 for(const [s,x,y,h] of [['SOURCE',401.7,303.2,1.75],['MENU',414.8,304.7,1.75],['AUTO /▼',428.4,304.7,1.75],['▲',441.5,304.7,2.1],['◀',454.4,304.7,2],['VOL',461.3,304.7,1.75],['▶',468.4,304.7,2],['/',400.4,306.1,1.7]])tx(F,s,x,y,h,.08);
 /* enter sign: arrow into a frame */
 {const g=G(),l=(x,y,w,h)=>put(g,bx(w,h,.05,W),x,y);l(-1.3,0,.2,1.5);l(.2,.75,3,.2);l(.2,-.75,3,.2);l(1.7,.4,.2,.8);l(1.2,0,1.8,.2);put(g,k.plate([[-.5,0],[.3,.45],[.3,-.45]].map(p=>p.map(v=>v*q)),.05*q,W,0),.2,0);at(F,g,403.6,306.2,.05)}
 {const g=G();g.add(k.ring(.95*q,.72*q,.05*q,W));put(g,bx(.6,.8,.06,FR),0,.9,.03);put(g,bx(.22,1.1,.06,W),0,.7,.08);at(F,g,479.4,304.7,.03);tx(F,'/ I',482.4,304.7,1.75,.08)}
},
sockets({S,G,NI,DK,HOLE,RP,q,put,bx,rb,cy}){
 /* p = pixels in the picture of the row, twice its size; the row fills the space under the housing. The picture is seen from behind, so it runs against x */
 const xb=p=>404-p/5.14,GOLD='#b99a4a';
 [['sdiout',52],['sdiin',140],['av2',290],['av1out',378],['av1',467]].forEach(([i,p])=>S(i,xb(p),RP.bnc(),4.8));
 const jack=()=>{const g=G();g.add(k.tube(3.6*q,3.3*q,1.9*q,2.2*q,NI));put(g,cy(1.9,.1,HOLE),0,0,.4);return g};S('trigger',xb(551),jack(),4.5);S('pcin',xb(746),jack(),4.5);
 {const g=G();[['#a01c14',613],['#e9e9e4',682]].forEach(([c,p])=>{const o=G();o.add(cy(5,1,GOLD));put(o,cy(4.5,2,c),0,0,.6);put(o,k.tube(3.2*q,3.2*q,2.5*q,7.5*q,NI),0,0,1);put(o,cy(2.4,.1,HOLE),0,0,2.7);put(g,o,xb(p)-xb(647),0)});S('audio',xb(647),g,4.6)}
 {const g=G(),p=[[-9.8,4.6],[9.8,4.6],[8.6,-4.6],[-8.6,-4.6]].map(a=>a.map(v=>v*q));g.add(k.plate(p,5*q,NI,.02));put(g,k.plate(p.map(([x,y])=>[x*.92,y*.86]),.2*q,'#15161a',.001),0,0,4.95);for(let r=0;r<3;r++)for(let i=0;i<5;i++)put(g,cy(.6,.1,'#4a4c50',{seg:10}),-5.4+i*2.7+(r==1?-.7:.6),2.4-r*2.4,5.2);for(const x of [-15.7,15.7]){put(g,cy(2.7,4.8,NI,{seg:6}),x,0);put(g,cy(1.5,.1,HOLE),x,0,4.8)}S('vga',xb(902),g,4.8)}
 {const g=G(),w='#d9dbd8';g.add(k.plate([[-13.2,4.2],[13.2,4.2],[13.2,-3],[12,-4.2],[-12,-4.2],[-13.2,-3]].map(p=>p.map(v=>v*q)),4.5*q,NI,.01));put(g,k.plate([[-12.4,3.5],[12.4,3.5],[12.4,-2.6],[11.500,-3.500],[-11.500,-3.500],[-12.400,-2.600]].map(p=>p.map(v=>v*q)),.2*q,w,.001),0,0,4.5);for(let r=0;r<3;r++)for(let i=0;i<8;i++)put(g,bx(1.2,1.2,.08,HOLE),-10.9+i*2,2-r*2,4.72);put(g,bx(3.6,.5,.08,HOLE),8.800,0,4.72);for(const [x,y] of [[-1.2,1.4],[1.2,1.4],[-1.2,-1.4],[1.2,-1.4]])put(g,bx(.9,.9,.08,HOLE),8.800+x,y,4.72);for(const x of [-17.7,17.7]){put(g,cy(2.6,4.5,NI,{seg:6}),x,0);put(g,cy(1.5,.1,HOLE),x,0,4.5)}S('dvi',xb(1140),g,4.8)}
 {const g=G();g.add(k.plate([[-7.4,2.8],[7.4,2.8],[7.4,-.6],[5.4,-2.8],[-5.4,-2.8],[-7.4,-.6]].map(p=>p.map(v=>v*q)),1.6*q,NI,.004));put(g,k.plate([[-6.7,2.2],[6.7,2.2],[6.7,-.4],[5,-2.2],[-5,-2.2],[-6.7,-.4]].map(p=>p.map(v=>v*q)),.1*q,HOLE,0),0,0,1.6);put(g,bx(10.5,.9,.6,'#222425'),0,.5,1.8);S('hdmi',xb(1327),g,4.5)}
 {const g=G();g.add(rb(9.7,9.7,1.4,.4,'#060606',.002));put(g,k.tube(3.4*q,3.4*q,2.7*q,.8*q,NI),0,0,1.2);put(g,cy(2.7,.1,HOLE),0,0,1.45);put(g,cy(1,1.6,NI),0,0,.6);S('dc',xb(1446),g,4.5)}
}});
}
