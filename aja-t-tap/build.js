// AJA T-TAP, 3D model. The printed side is measured in AJA's product photo. The heights of the connectors in the ends come from the pictures in the manual (p. 7). The box itself is in aja-shared/mini.js.
const TT_BUILD=k=>{const P=AJAParts(k,.075),{put,cy,bx,rg,pl,HOLE,NI,NI2,GOLD}=P,G=()=>new k.T.Group,W=74.93,D=57.92,H=17.78,S=15.96,X=x=>(x-58)/S,Z=y=>(y-57)/S,T=(t,a,b,y)=>[t,X(a),X(b),Z(y),0];
 // Mini DisplayPort shape of Thunderbolt 1 and 2: two cut corners
 const tb=()=>{const g=G(),o=G(),f=(w,h,c)=>[[-w/2,h/2],[-w/2,-h/2+c],[-w/2+c,-h/2],[w/2-c,-h/2],[w/2,-h/2+c],[w/2,h/2]],b=P.dk('#1b1c1e',.55);g.add(pl(f(8.6,5.8,1.9),.05,HOLE));put(g,P.holed(f(8.1,5.3,1.7),[f(7.3,4.5,1.45)],.55,NI,.08),0,0,.05);put(g,bx(4.9,1.25,.5,P.dk('#77797b',.5)),0,.35,.06);for(let i=0;i<10;i++)put(g,bx(.22,.12,.4,GOLD),-2.02+i*.45,1.05,.06);for(const q of [-1,1])put(g,bx(.8,.25,.35,b),q*1.4,-1.9,.06);g.rotation.z=Math.PI/2;o.add(g);return o};
 // gold SDI connector: 10.6 mm long, pins 6.1 mm from the box
 const GO=k.mat('#c9983f',{metalness:.9,roughness:.24}),bnc=()=>{const g=G(),o=G();put(g,rg(5.1,4.15,10,GO),0,0,0);put(g,rg(4.85,4.05,10.6,GO),0,0,0);put(g,cy(4.15,.4,P.dk('#111',.6)),0,0,1.6);put(g,cy(1.7,3.4,P.dk('#1b1a18',.6)),0,0,2);put(g,cy(.7,2.6,GOLD),0,0,5);for(const q of [1,-1]){const h=G(),p=cy(.9,1,GO,{seg:16});h.add(p);p.rotation.x=-q*Math.PI/2;put(g,h,0,q*5,6.1)}g.rotation.z=Math.PI/2;o.add(g);return o};
 // both wide sides point away from the print: in the manual's pictures HDMI is left of SDI, so the print is below there
 const hdmi=()=>{const o=G(),g=P.hdmi();g.rotation.z=Math.PI/2;o.add(g);return o};
 const M=AJAMini(k,{kind:'fold',noseam:1,coat:'#1e2228',endc:'#1b1f25',W,D,H,A:[],top:{v:[],s:[]},T:[T('HDMI',1128,1215,328),T('OUT',1136,1206,370),T('SDI',1143,1199,685),T('OUT',1136,1207,726)],K:{tb,bnc,hdmi},l:[['tb','tb',Z(527),6.4]],r:[['hdmi','hdmi',Z(349),H/2],['bnc','sdi',Z(691),H/2]]});
 const at=(o,x,y)=>put(M.F,o,M.X(X(x)),M.Y(Z(y)),.05);
 at(AJA_LOGO(k,P,X(957)-X(350)),653.5,528);at(AJA_BOLT(P,7.15),132,527);{const o=AJA_TTAP(k,P,3.5);at(o,563+ (640/140*3.5*S)/2-7,679+3.5*S*30/140)}
 M.follow();return M.root};
