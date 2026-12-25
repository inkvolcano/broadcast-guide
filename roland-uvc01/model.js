/* Roland UVC-01 in 3D, millimetres, scale 1/10. 90 x 37 x 23 mm (specifications in the Owner's Manual). Places, shape and printing: Roland's straight photos of both ends, the top and the underside. Input end on the left, USB on the right. */
function usb3b(K){/* USB 3.0 type B socket, dots of Roland's photo, 16.2 dots = 1 mm */
 const {T,P,HOLE,rb,bx,pl,put,NI}=K,k=K.k||{},g=new T.Group,q=16.2,X=x=>(x-1091)/q,Y=y=>(195-y)/q,m=K.blue,m2=K.blue2;
 g.add(P.holed(P.shape(P.rr(12.3,12.6,.35)),[P.rr(11.3,11.6,.25).reverse()],.9,NI,.08));g.add(pl(P.rr(11.4,11.7,.2),.05,HOLE));
 const cav=[[1022,277],[1161,277],[1161,165],[1140,143],[1140,112],[1042,112],[1042,143],[1022,165]].map(([x,y])=>[X(x),Y(y)]);
 g.add(P.holed(P.shape(P.rr(10.6,11.2,.3)),[cav.slice().reverse()],.7,m,.05));g.add(pl(cav,.1,m2));put(g,bx(5.7,3.3,.6,m),0,Y(209),.1);put(g,bx(5.6,1.5,.6,m),0,Y(127),.1);for(const x of [-1.15,1.15])for(const y of [168,248])put(g,bx(1,1.2,.1,HOLE),x,Y(y),.12);return g}
function buildUVC1(k){
 const K=SmallKit(k,1/10);K.blue=K.dk('#0a5ec0',.5,.1);K.blue2=K.dk('#083c78',.6,.05);
 const {T,P,u,root,dk,HOLE,GLOSS,BLK,CHR,NI,fc,sheet,tx,part,rb,cy,bx,rg,pl,put}=K,W='#c9cccd',CS=dk('#121315',.66,.1),IN=dk('#0f1012',.6,.12);
 const L=fc('front',-45,0,0),R=fc('rear',45,0,0),TP=fc('top',0,11.5,0),FR=fc('left',0,0,18.5);
 /* sleeve: 1.05 mm sheet, bent round, open underneath between the two 9 mm lips */
 {const t=1.05,ro=3.4,ri=ro-t,a=18.5,b=11.5,o=[],i=[],cor=(cx,cy,q,r,to)=>{for(let n=0;n<=7;n++){const w=(q+n/7)*Math.PI/2;to.push([cx+Math.cos(w)*r,cy+Math.sin(w)*r])}};
  for(const [r,to] of [[ro,o],[ri,i]])[[a-ro,b-ro,0],[-a+ro,b-ro,1],[-a+ro,-b+ro,2]].forEach(([x,y,q])=>cor(x,y,q,r,to));
  /* start at the right lip */const s=[[9.35,-b]],s2=[[9.35,-b+t]];const c=(r,to)=>{for(let n=0;n<=7;n++){const w=(3+n/7)*Math.PI/2;to.push([a-ro+Math.cos(w)*r,-b+ro+Math.sin(w)*r])}};c(ro,s);c(ri,s2);
  const pts=[...s,...o,[-9.35,-b],[-9.35,-b+t],...i.slice().reverse(),...s2.slice().reverse()];const m=pl(pts,90,CS);put(R,m,0,0,-90);k.part('case',m)}
 /* inner box, set back 1.6 mm at both ends */
 {const o=rb(34.7,20.9,86.8,2.2,IN);put(R,o,0,.05,-88.4)}
 for(const f of [L,R]){for(const s of [-1,1]){put(f,bx(.35,7.6,.12,HOLE),s*17.1,0,-1.58);put(f,bx(5.2,.3,.12,HOLE),s*11.9,-9.7,-1.58)}}
 /* input end: dots of the photo, 19.3 = 1 mm, middle (384, 262) */
 const X=x=>(x-384)/19.3,Y=y=>(262-y)/19.3,Z=-1.55;
 {const g=new T.Group;g.add(rg(2.7,1.95,.9,GLOSS));put(g,cy(1.96,.06,HOLE),0,0,.02);part(L,'aux',g,X(153),Y(310),Z)}
 {const g=new T.Group;g.add(cy(.6,.05,HOLE));put(g,cy(.42,.06,dk('#26282b',.5,.1)),0,0,0);part(L,'hole',g,X(268),Y(349),Z)}
 {const o=(a,b,c)=>[[-a,b],[a,b],[a,-b+c+1.2],[a-c*.7,-b+c*.55],[a-c*1.45,-b],[-a+c*1.45,-b],[-a+c*.7,-b+c*.55],[-a,-b+c+1.2]],g=new T.Group;g.add(pl(o(7.9,3.15,1.5),.05,HOLE));g.add(P.holed(P.shape(o(7.7,2.95,1.45)),[o(7.2,2.45,1.3).reverse()],1,k.mat('#b9b5ac',{metalness:.85,roughness:.32}),.1));g.add(pl(o(7.25,2.5,1.3),.1,HOLE));put(g,bx(10.6,.7,.8,k.mat('#6d6f70',{roughness:.5})),0,.05,.1);for(const x of [-2.5,2.5])put(g,bx(1.6,.4,.6,NI),x,-2.1,.1);put(g,bx(1.4,.3,.6,NI),0,2.2,.1);part(L,'hdmi',g,X(514),Y(299),Z)}
 {const g=usb3b(K);part(R,'usb',g,0,1.45,Z)}
 /* two countersunk screws on the front side */
 for(const x of [-35.8,35.6]){const g=P.torx(1.75);g.children[0].material=NI;put(FR,g,x,-.4,-.85)}
 /* printing on top: dots of the photo, 10.3 = 1 mm, middle (707.5, 748) */
 sheet(TP,88,35,.04,10.3,707.5,748,g=>{const t=(s,x,y,h,o)=>tx(g,s,x,y,h,{c:W,f:'"Barlow"',b:600,...o}),q=Math.PI/2;t('AUX',323,675,25,{r:q,w:76});t('IN',287,675,25,{r:q,w:34});t('HDMI',323,820,25,{r:q,w:98});t('IN',287,820,25,{r:q,w:34});t('USB VIDEO CAPTURE',629,806,25,{w:367});t('UVC-01',908,806,25,{w:124});t('USB 3.0',1090,748,25,{r:-q,w:132});t('STREAM',1127,748,25,{r:-q,w:146})},W);
 K.done();
}
