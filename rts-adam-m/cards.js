/* Connectors and small parts shared by the RTS ADAM frames. All sizes in mm; P = HDParts. */
function ADAMParts(k,P){
const T=k.T,{cy,bx,rb,rg,put}=P,A={},HOLE=new T.MeshBasicMaterial({color:'#050505'});
A.STEEL=k.mat('#8d8f90',{metalness:.85,roughness:.34});A.STEEL2=k.mat('#5c5e60',{metalness:.85,roughness:.38});A.PLATE=k.mat('#63645c',{metalness:.05,roughness:.6});A.PLATE2=k.mat('#5d5f62',{metalness:.35,roughness:.5});A.BEIGE=k.mat('#6c6a5c',{metalness:0,roughness:.6});A.BLACK=P.dark(P.C('#121315'),.6);A.HOLE=HOLE;
const GOLD=P.GOLD;
/* silver cross-head screw */
A.screw=(r=2.4)=>{const g=new T.Group;g.add(cy(r,1.2,A.STEEL,{top:r*.7,seg:24}));for(const a of [.5,.5+Math.PI/2]){const b=bx(r*1.1,r*.26,.1,HOLE);b.rotation.z=a;put(g,b,0,0,1.2)}return g};
A.thumb=(r=4,h=10)=>{const g=new T.Group;g.add(cy(r*.75,h,A.STEEL2));put(g,cy(r,4,A.STEEL,{seg:28}),0,0,h);return g};
/* label; v: 1 = reads downwards, -1 = reads upwards */
A.label=(t,h,v,c='#17181a')=>{const o=P.text(t,h,{color:c});if(v)o.rotation.z=-v*Math.PI/2;return o};
/* wide half-pitch connector, w = outer shell width, n = pins per row, fill = colour of the insert */
A.scsi=(w,n,gold)=>{const g=new T.Group,b=w*.7;g.add(rb(w,10,1.1,.8,A.STEEL2,.2));put(g,P.fr(b+3,7,4,.6,1.2,A.STEEL),0,0,1);put(g,rb(b,5.2,3.6,.8,gold?k.mat('#7d7a62',{roughness:.5}):A.BLACK,.2),0,0,1);put(g,rb(b*.95,1.6,.1,.3,HOLE),0,0,4.6);const geo=new T.BoxGeometry(P.u(.5),P.u(1),P.u(.12)),im=new T.InstancedMesh(geo,GOLD,n*2),q=new T.Matrix4;for(let i=0;i<n;i++)for(const s of [0,1]){q.makeTranslation(P.u((i-(n-1)/2)*b*.93/n),P.u(s?1.45:-1.45),P.u(4.62));im.setMatrixAt(i*2+s,q)}g.add(im);
 for(const e of [-1,1]){put(g,rb(2.6,7.4,3.4,.5,A.STEEL),e*(b/2+3.4),0,1);put(g,cy(1.1,.1,HOLE),e*(w/2-3.2),0,1.1)}return g};
/* fibre module with the two round LC openings; empty = open slot */
A.sfp=empty=>{const g=new T.Group;g.add(rb(15.8,12.6,.15,.4,HOLE));put(g,P.fr(15.4,12.2,2,.7,.5,A.STEEL),0,0,.1);if(empty){put(g,rb(12,3,.5,.2,k.mat('#17181a')),0,-1,.1);for(let i=0;i<10;i++)put(g,bx(.38,2,.1,GOLD),-4+i*.85,-1,.6)}
 else{put(g,rb(13.6,8.6,6.5,.6,k.mat('#716c62',{metalness:.2,roughness:.45}),.3),0,-.7,.2);for(const e of [-1,1]){put(g,rg(2.4,1.5,.3,A.STEEL),e*3.4,-1,6.7);put(g,cy(1.5,.1,HOLE),e*3.4,-1,6.72);put(g,cy(.6,.2,k.mat('#b9b6a8')),e*3.4,-1,6.8)}put(g,rb(11.5,1.7,6.8,.3,k.mat('#1d4fa0',{roughness:.45}),.2),0,5,.2)}return g};
/* RJ-45 socket; up = latch at the top; led = colour of the two lights */
A.rj=(up,led,dark)=>{const g=new T.Group,s=up?1:-1,OP=[[-6.1,-5],[6.1,-5],[6.1,2],[4.3,2],[4.3,3.4],[3,3.4],[3,4.7],[-3,4.7],[-3,3.4],[-4.3,3.4],[-4.3,2],[-6.1,2]].map(p=>[p[0]*s,p[1]*s]);g.add(rb(16.6,13.8,.12,.3,HOLE));put(g,P.holed(P.shape(P.rr(16,13.2,.4)),[OP.slice().reverse()],1.2,dark?A.BLACK:A.STEEL,.08),0,0,.1);for(let i=0;i<8;i++)put(g,bx(.42,3.4,.35,GOLD),-3.57+i*1.02,-s*2.4,.14);if(led)for(const e of [-1,1])put(g,rb(2.9,1.7,.25,.3,k.mat(led,{roughness:.4})),e*5.5,s*4.8,1.2);return g};
A.bnc=()=>{const g=new T.Group;g.add(cy(6.3,.12,HOLE));g.add(P.bnc(9));g.scale.set(.82,.82,.9);return g};
A.led=(c,r=1.7)=>{const g=new T.Group;g.add(rg(r+.5,r,.4,A.BLACK));put(g,P.flat(cy(r,1,P.ink(P.C(c)),{top:r*.7,seg:24})));return g};
/* round metal push button with a lit or dark ring */
A.push=(ring,R=6.6)=>{const g=new T.Group;g.add(cy(R,2.4,A.STEEL,{top:R*.88,seg:48}));put(g,P.flat(rg(R*.7,R*.58,.2,P.ink(P.C(ring)))),0,0,2.4);put(g,cy(R*.57,3.4,A.STEEL,{seg:40}),0,0,0);return g};
return A}
