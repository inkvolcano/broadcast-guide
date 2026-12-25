/* 3D model of the RTS PAM-101 (m1), PAM-100 (m0) and PAM-102 (m2). Sizes in mm, S = units per mm, z = 0 at the front of the plate.
   Places from the line drawings on page 1 of the user instructions (0.3472 mm per pixel); shape, colors and the back from photos of a used PAM-101.
   Built on RUKit (rts-rvon-io/ru.js). Needs HDParts, TWKit, K12 and P01. */
function P01Model(k,id){
const S=.024,DEP=180,H=88.5,BW=442,R=RUKit(k,{s:S,dep:DEP,bw:BW,case:'#141516',face:'#101113'}),{T,P,m,F,B,root,holed,circ,rr,bb,HOLE,BLACK,ZN,CASE,FACE}=R,{put,cy,rg,rb,C}=P;
const st=P01.start(id),my=s=>s&&s.p&&s.id==id?s:st,SM=k.mat('#6b675a',{metalness:.75,roughness:.32}),CHR=k.mat('#96948e',{metalness:.85,roughness:.3}),DK=m('#0b0c0d',.75),INK='#d9dadb';
const add=(g,pid,o,x,y,z=0,e={})=>put(g,k.part(pid,o,{zoom:4,...e}),x,y,z),tx=(g,t,h,x,y,z=.02,o={})=>{R.ink(o.c||INK);R.on(g,z);R.tx(t,h,x,y,{w:500,...o})};
const X=x=>(x-723)*.3472,Y=y=>(157.5-y)*.3472,KX=[0,1].map(h=>Array.from({length:8},(_,i)=>X(h?759+60.8*i:263+60.6*i))),KY=Y(75),DY=Y(135),NY=Y(189),RY=Y(242),SP=[X(161.5),X(1294.5)];
const lit=(mesh,f,c)=>{let old=-1;k.screens.push(z=>{const v=f(my(z))?1:0;if(v===old)return;old=v;mesh.visible=!!v});mesh.material.color.copy(C(c));mesh.visible=false},LM=()=>new T.MeshBasicMaterial({color:'#fff',toneMapped:false});
/* ---------- case ---------- */
{const c=new T.Group,h=H-3;put(c,bb(BW,h-1,DEP-6,CASE),0,0,-DEP+1.6);for(const s of [-1,1]){put(c,bb(BW,1.2,DEP-3.2,CASE),0,s*(h/2-.6),-DEP);put(c,bb(1.2,h,DEP-3.2,CASE),s*(BW/2-.6),0,-DEP);const u=new T.Group;u.rotation.y=s*Math.PI/2;put(c,u,s*(BW/2+.02),0,0);for(let i=0;i<9;i++)put(u,P.pl(rr(0,0,1.8,34,.8,4),.04,HOLE),s*(22+i*5),2,.02)}
 root.add(k.part('case',c,{zoom:18,at:[0,h/2*S,-DEP*.6*S],n:[0,.9,.45]}));const t=k.face(root,'top',0,(h/2+.02)*S,-DEP*S);
 for(const [x,z] of [[-206,9],[-206,60],[-206,120],[0,9],[206,9],[206,60],[206,120],[-150,170],[0,170],[150,170]])R.phil(t,x,-(DEP-z),0,2.6);
 const u=new T.Group;put(u,rb(BW-16,DEP-22,.12,.5,k.mat('#3f4041',{roughness:.85})),0,0,0);put(u,P.text('UNDERSIDE NOT CONFIRMED',10,{color:'#e4e6e6'}),0,0,.2);const f=k.face(root,'bottom',0,-(h/2+.02)*S,-DEP*S/2);put(f,k.part('under',u,{zoom:14}),0,0,0)}
/* ---------- front ---------- */
{const holes=[...[-1,1].flatMap(a=>[-1,1].map(b=>rr(a*X(1393),b*Y(47),10,6.6,3.2,8))),...KX.flat().flatMap(x=>[rr(x,KY,18.2,17.9,.4,2),rr(x,DY,18,9.4,.4,2)]),...SP.map(x=>rr(x,0,32.2,61.8,16.05,16))],g=new T.Group;put(g,holed(rr(0,0,482.6,H,.5,2),holes,2.4,FACE,.2),0,0,-2.4);put(g,bb(BW-6,H-8,.1,HOLE),0,0,-4.4);F.add(k.part('panel',g,{zoom:16,at:[X(1294)*S,-37*S,0],n:[0,0,1]}))}
R.ink(INK);R.on(F,.02);R.path([[X(723.6),Y(33)],[X(723.6),Y(282)]],.9);
tx(F,'RTS',5.4,X(110),Y(52),.02,{w:800});tx(F,{m0:'PAM-100',m1:'PAM-101',m2:'PAM-102'}[id],3,X(1335),Y(266));
[0,1].forEach(h=>{const M=h?[1181,1061,761,820]:[263,383.5,686,625],sg=h?-1:1;
 KX[h].forEach((x,i)=>{
  {const g=new T.Group;put(g,bb(18.2,17.9,.05,HOLE),0,0,-1.6);put(g,rb(17.2,16.9,5.4,.4,m('#3a3d42',.5),.4),0,0,-1.6);for(const d of [0,1]){const lx=d?4:-4,ly=-5.6;put(g,rb(5,2.2,.12,.2,m('#1f2123',.4)),lx,ly,3.75);const u=new T.Mesh(new T.PlaneGeometry(4.8*S,2*S),LM());u.userData.ink=1;put(g,u,lx,ly,3.95);lit(u,s=>s.p[h][d?'g':'r'][i],d?P01.COL.g:P01.COL.r)}add(F,'key',g,x,KY,0,{press:.6,at:[0,3*S,4*S]})}
  {const g=new T.Group;put(g,k.screen(17.8*S,9.2*S,300,(c,a,b,z)=>P01.key(c,a,b,my(z),h,i)),0,0,0);put(g,bb(18,9.4,.1,BLACK),0,0,-.3);add(F,'display',g,x,DY,-1.2,{zoom:4.4})}});
 const knob=(pid,x,y,f)=>{const g=new T.Group,u=new T.Group,r=6.7,pts=Array.from({length:160},(_,i)=>{const a=i/160*6.28318,e=r-Math.max(0,Math.cos(a*8))**4*.5;return [Math.cos(a)*e*S,Math.sin(a)*e*S]});put(g,cy(7,.06,HOLE),0,0,.02);put(u,k.plate(pts,12.6*S,DK,.6*S),0,0,.8);put(u,cy(5.5,.7,m('#55565a',.6),{seg:40,top:5.2}),0,0,13.1);g.add(u);const s=z=>u.rotation.z=-f(my(z))*Math.PI/180;k.screens.push(s);s();add(F,pid,g,x,y,0,{turn:1,at:[0,0,13*S]})};
 KX[h].forEach((x,i)=>knob('scroll',x,NY,s=>s.p[h].kn[i]));knob('master',X(M[0]),RY,s=>s.p[h].ma);knob('auxk',X(M[1]),RY,s=>s.p[h].aa);
 {const g=new T.Group;put(g,rb(15.6,15.6,1,.5,m('#0a0b0c',.6),.1),0,0,0);put(g,rb(12.4,12.6,5,.6,m('#b98c00',.45),.4),0,0,1);put(g,bb(4.4,2.6,.12,m('#3a0f0c',.4)),0,5,6);const u=new T.Mesh(new T.PlaneGeometry(4.2*S,2.4*S),LM());u.userData.ink=1;put(g,u,0,5,6.2);lit(u,s=>s.p[h].xfr,P01.COL.r);add(F,'xfr',g,X(M[2]),RY,0,{press:.6,at:[0,0,6*S]})}
 {const g=new T.Group,NT=m('#5c5e60',.35);put(g,rg(7.6,3.4,2.6,k.mat('#3a3b3d',{metalness:.8,roughness:.3})),0,0,0);put(g,rg(6,3.2,1.6,NT),0,0,2.6);put(g,cy(3.3,.05,HOLE),0,0,3.3);add(F,'phones',g,X(M[3]),RY,0,{at:[0,0,4*S]})}
 tx(F,'MASTER',3.4,X(h?1124:321),RY);tx(F,'AUX',3.4,X(h?1017:428),RY);tx(F,'HEADPHONE',2.1,X(h?822:625),Y(275));tx(F,'SPKR XFR',2.1,X(h?761:686),Y(275));
 {const g=new T.Group,cv=document.createElement('canvas');cv.width=cv.height=64;const c=cv.getContext('2d');c.fillStyle='#4a4b4c';c.fillRect(0,0,64,64);c.fillStyle='#08090a';for(let a=0;a<8;a++)for(let b=0;b<8;b++){c.beginPath();c.arc(a*8+(b%2?4:0)+2,b*8+4,2.7,0,7);c.fill()}const t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(4,4);const mt=m('#3c3d3f',.8);mt.map=t;put(g,P.pl(rr(0,0,32,61.6,15.9,16),.5,mt),0,0,0);add(F,'speaker',g,SP[h],0,-1.8,{zoom:5,at:[0,0,2*S]})}});
/* ---------- back ---------- */
const QX=x=>(x-723.5)*.3472,QY=y=>(703-y)*.3472,Z=.6,bt=(t,h,x,y,o={})=>tx(B,t,h,x,y,Z+.02,{c:'#17150f',...o});
{const g=new T.Group;for(const s of [-1,1])put(g,bb(BW/2-1.2,H-5,Z,SM),s*(BW/4),0,0);B.add(k.part('back',g,{zoom:14,at:[QX(600)*S,-5*S,Z*S],n:[0,0,1]}))}
const bk=m('#121315',.5),xlr=(n,male)=>{const g=new T.Group;put(g,holed(rr(0,0,26,31,2.4,5),[circ(0,0,male?9.2:9.9)],2,bk,.2),0,0,0);for(const s of [-1,1])for(const e of [-1,1])R.phil(g,s*10,e*12.4,2,1.7);put(g,cy(9.9,.1,HOLE),0,0,.05);const pt=n==5?[[-5,2.4],[5,2.4],[-3.6,-3.9],[3.6,-3.9],[0,-5.6]]:[[-4.4,1.6],[4.4,1.6],[0,-4.6]];
 if(male)for(const [x,y] of pt)put(g,cy(1.2,3.6,P.GOLD,{seg:16,top:.8}),x,y,.1);else{put(g,cy(8.6,2.2,bk),0,0,.1);for(const [x,y] of pt)put(g,cy(1.5,.05,HOLE,{seg:18}),x,y,2.32);put(g,rb(8.4,5.4,2.2,1.6,CHR,.4),0,12.6,1.6);put(g,R.lift(P.text('PUSH',1.6,{color:'#26282a'})),0,12.4,3.84)}return g};
const rj=()=>{const g=new T.Group;put(g,holed(rr(0,0,14.4,14.6,.5,2),[[[-5,-4.6],[5,-4.6],[5,2.4],[2.8,2.4],[2.8,4.6],[-2.8,4.6],[-2.8,2.4],[-5,2.4]]],1.4,m('#0f1011',.45),.1),0,0,0);put(g,bb(13,13.4,.05,HOLE),0,0,.02);for(let i=0;i<6;i++)put(g,bb(.5,2.4,.14,P.GOLD),(i-2.5)*1.25,-3.1,.1);return g};
const nin=()=>{const g=new T.Group,u=new T.Group,d=R.dsub(9,0);d.rotation.z=Math.PI/2;u.add(d);g.add(u);return g};
for(const [f,d,e,a] of [[145,206,269,376],[1173,1235,1297,1063]]){add(B,'frame',rj(),QX(f),QY(658),Z);add(B,'frame9',nin(),QX(d),QY(657),Z,{at:[0,0,4*S]});add(B,'exp',rj(),QX(e),QY(658),Z);bt('FRAME',2.2,QX(f),QY(689));bt('EXP',2.2,QX(e),QY(689));add(B,'aux',xlr(3,0),QX(a),QY(658),Z,{at:[0,0,3*S]});bt('AUX INPUT',2.2,QX(a),QY(596))}
if(id=='m1')for(const [x,t,p] of [[526,'OUTPUT B','outb'],[912,'OUTPUT A','outa']]){add(B,p,xlr(3,1),QX(x),QY(658),Z,{at:[0,0,3*S]});bt(t,2.2,QX(x),QY(596))}
else{const x=(877-873.4)*.3472,y=(273-276)*.3472;add(B,'mix',xlr(id=='m2'?5:3,id!='m2'),x,y,Z,{at:[0,0,3*S]});bt('MIX OUT',2.2,x,y-21)}
for(const x of [614,834]){const g=new T.Group;put(g,cy(3.6,.06,HOLE),0,0,.02);put(g,cy(2.2,1,m('#a9a9a4',.5)),0,0,.1);for(const s of [-1,1])R.phil(g,s*12.6,0,.02,2);add(B,'assign',g,QX(x),QY(793),Z,{at:[0,0,2*S]});bt('ADDRESS ASSIGN',2.2,QX(x),QY(814.5))}
['TELEX COMMUNICATIONS, INC.','MADE IN U.S.A.','','SERIAL','NO.'].forEach((t,i)=>t&&bt(t,2.2,QX(101),QY([762,773,0,797,809][i]),{align:'left'}));
{const g=new T.Group,o=[[-12.2,8],[12.2,8],[12.2,-3.6],[7.8,-8],[-7.8,-8],[-12.2,-3.6]],ix=-14.5;put(g,holed(rr(0,0,66,28.4,.8,3),[o.map(([x,y])=>[x+ix,y])],2.4,m('#17181a',.5),.2),0,0,0);put(g,bb(26,18,.05,HOLE),ix,0,.05);for(const [x,y] of [[-6.6,2],[6.6,2],[0,-2.6]])put(g,bb(1.9,4.4,3,P.NI),x+ix,y,.1);
 put(g,rb(8,20,.6,.5,m('#1d1f21',.4),.1),5,0,2.4);put(g,rb(4,13,.5,.4,m('#0a0b0c',.4)),5,0,3);put(g,rb(14.4,21.5,.6,.6,m('#0d0e10',.5),.1),21,0,2.4);const t=rb(10.6,17,1.6,.6,m('#0f1012',.35),.4);t.rotation.x=.12;put(g,t,21,0,2.7);const a=rg(1.7,1.25,.06,m('#e8e9e6',.5));put(g,a,21,-4.4,3.95);put(g,bb(.55,3.4,.06,m('#e8e9e6',.5)),21,4.4,5.2);add(B,'ac',g,QX(1228),QY(768.5),Z,{zoom:5});
 const w=new T.Group;put(w,rb(12.4,12.4,.12,.8,m('#a3a5a5',.6)),0,0,0);R.ink('#1a1b1c');R.on(w,.16);R.path([[-4.4,-3.2],[4.4,-3.2],[0,4.4],[-4.4,-3.2]],.5);R.path([[0,1.6],[0,-1]],.6);put(B,w,QX(1102),QY(784),Z+.02)}
R.done()}
