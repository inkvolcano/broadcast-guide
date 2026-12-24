/* 3D model of the RTS TIF-PRO2. Front from the photo in the manual (Figure 4.1), rear from the photo in the maker's flyer. Needs HDParts and TWKit (rts-ps-20/tw.js) for the small parts. 1 unit = 20 mm, z = 0 at the front. */
function TIFPro2Model(k){
const S=.05,D=200,X=TWKit(k,S,{dep:D,case:'#35363b',face:'#2a282e'}),{T,P,F,B,m,bb,HOLE,ZN,root,tx,holed,circ,rr}=X,{put,cy,rg,rb,NI,GOLD}=P;
const FACE=X.FACE,CASE=X.CASE,KEY=m('#3b3c45',.5),BLK=m('#0d0d0f',.7),JACK=m('#17181b',.6),W=220,H=44.5;
/* ---------- case ---------- */
const lcd=[78.5,18.4],f=(x,y)=>[(x-742)/6.75,(303-y)/6.9],L=f(494,292.5);
{const g=new T.Group;put(g,holed(rr(0,0,W,H,1,4),[rr(...L,...lcd,.4,2)],2.4,FACE,.3),0,0,-2.4);for(const s of [-1,1]){put(g,bb(W-2,1.4,6.4,FACE),0,s*(H/2-.8),-8.4);put(g,bb(1.4,H-2,6.4,FACE),s*(W/2-.8),0,-8.4)}F.add(g)}
{const g=new T.Group;put(g,bb(217.6,42.3,D-9.6,CASE),0,0,-D+1.6);root.add(k.part('case',g,{zoom:12,at:[-70*S,21.2*S,-24*S],n:[0,.9,.45]}))}
/* holes in the top: 28 in a row, rows staggered */
{const nx=28,rows=49,im=new T.InstancedMesh(new T.CircleGeometry(1*S,12),HOLE,nx*rows),q=new T.Matrix4,r=new T.Matrix4().makeRotationX(-Math.PI/2);let i=0;for(let a=0;a<rows;a++)for(let c=0;c<nx;c++){q.makeTranslation(((c-13.5)*6.17+(a%2?1.54:-1.54))*S,21.2*S,-(40+a*2.7)*S).multiply(r);im.setMatrixAt(i++,q)}im.userData.ink=1;const g=new T.Group;g.add(im);put(g,bb(173,.02,130,new T.MeshPhysicalMaterial({color:'#000',transparent:true,opacity:0,depthWrite:false})),0,21.16,-170);root.add(k.part('vent',g,{zoom:9,at:[0,21*S,-105*S],n:[0,1,.5]}))}
for(const x of [-37.4,37.4]){const q=new T.Group;q.rotation.x=-Math.PI/2;put(root,q,x,21.15,-D+3.4);X.phil(q,0,0,0,2.2,BLK)}
/* ---------- front ---------- */
X.on(F);X.ink('#c9c9cf');tx('RTS',5.6,...f(95,288),{w:900,it:1});tx('TIF-PRO2',3.1,...f(95,333),{w:600});
for(const [x,y] of [[48,204],[48,402],[1436,202],[1436,399]]){put(F,cy(3.1,.05,HOLE),...f(x,y),.01);X.phil(F,...f(x,y),.03,2.8,BLK)}
{const g=new T.Group;put(g,bb(lcd[0],lcd[1],.3,BLK),0,0,-2);const s=k.screen((lcd[0]-.4)*S,(lcd[1]-.4)*S,1280,(c,w,h,st)=>TPLCD.draw(c,w,h,st.scr||{k:'logo'}));put(g,s,0,0,-1.6);X.put('lcd',g,...L,{zoom:6})}
const key=(id,x,y,w,h,draw,o={})=>{const g=new T.Group,c=new T.Group;put(g,rb(w+1.3,h+1.3,.06,1.2,HOLE),0,0,.01);put(c,rb(w,h,1.5,.9,KEY,.35),0,0,0);g.add(c);X.on(c,1.5);X.ink('#eeeef2');draw();X.on(F);X.put(id,g,x,y,{zoom:4,press:1,...o});return g};
const arc=(x,y,w,h,t)=>{const o=[];for(let i=0;i<=10;i++){const a=(i/10-.5)*2;o.push([x+w*a*a-w/2,y+h*a/2])}for(let i=10;i>=0;i--){const a=(i/10-.5)*2;o.push([x+(w-t)*a*a-w/2+t,y+h*a/2])}return o};
const flat=(pts,z,g)=>{const o=X.lift(k.mesh(new T.ShapeGeometry(P.shape(pts)),new T.MeshBasicMaterial({color:P.C('#eeeef2'),side:T.DoubleSide,toneMapped:false})));P.flat(o);put(g,o,0,0,z);return o};
[['s1',258],['s2',329]].forEach(([id,y])=>{const g=key(id,...f(806,y),7.4,6.4,()=>{});flat(arc(0,0,1.7,3.6,.75),1.58,g)});
/* wheel of four keys around OK */
{const c=f(954,306),sec=(a,ri,ro,ai,ao)=>{const o=[],n=16;for(let i=0;i<=n;i++){const t=a-ao+2*ao*i/n;o.push([Math.cos(t)*ro,Math.sin(t)*ro])}for(let i=n;i>=0;i--){const t=a-ai+2*ai*i/n;o.push([Math.cos(t)*ri,Math.sin(t)*ri])}return o};
 const hs=(s)=>{const o=[],n=20;for(let i=0;i<=n;i++){const u=i/n*2-1;o.push([u*2.9,1.05-.75*u*u])}o.push([2.9,-.75],[1.75,-1.05],[1.55,.05]);for(let i=n;i>=0;i--){const u=i/n*2-1;o.push([u*1.5,.1+.1*(1-u*u)])}o.push([-1.75,-1.05],[-2.9,-.75]);return o};
 const chev=[[-2.9,-1.5],[-2,.1],[-.9,1.1],[0,1.4],[.9,1.1],[2,.1],[2.9,-1.5],[1.5,-.5],[0,-.1],[-1.5,-.5]],rot=(l,a)=>l.map(([x,y])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]);
 [['up',90,chev,0],['dn',-90,chev,Math.PI],['acc',180,hs(),-Math.PI/2-.35+Math.PI],['hang',0,hs(),0]].forEach(([id,d,ic,r])=>{const a=d*Math.PI/180,g=new T.Group,R=11,cx=Math.cos(a)*R,cy0=Math.sin(a)*R,sh=l=>l.map(([x,y])=>[x-cx,y-cy0]),q=Math.PI/180;
  put(g,k.ext(P.shape(sh(sec(a,5.9,16,40*q,38.5*q))),.06*S,HOLE,0),0,0,.01);put(g,k.ext(P.shape(sh(sec(a,6.7,15.2,33.5*q,35.5*q))),1.1*S,KEY,.35*S),0,0,.1);flat(rot(ic,r),1.92,g);X.on(F);X.put(id,g,c[0]+cx,c[1]+cy0,{zoom:4.5,press:1})});
 const g=new T.Group;put(g,cy(6.1,.06,HOLE,{seg:48}),0,0,.01);put(g,cy(5.3,1.7,KEY,{seg:48,top:5}),0,0,0);X.on(g,1.75);X.ink('#eeeef2');tx('OK',3.3,0,0,{w:800});X.on(F);X.put('ok',g,...c,{zoom:4.5,press:1})}
/* keypad */
[['1','Status'],['2','abc'],['3','def'],['*','+'],['4','ghi'],['5','jkl'],['6','mno'],['0',''],['7','pqrs'],['8','tuv'],['9','wxyz'],['#','Shift']].forEach(([a,b],i)=>{const x=1102+i%4*68,y=[236,304,373][Math.floor(i/4)],id=a=='*'?'star':a=='#'?'hash':'pad';
 key(id,...f(x,y),7.1,6.1,()=>{tx(a,a=='*'?4.6:3,0,a=='*'?.5:1.15,{w:800});if(b)tx(b,1.75,0,-1.65,{w:600});else X.path([[-1.1,-1],[-1.1,-1.7],[1.1,-1.7],[1.1,-1]],.3)})});
/* ---------- rear: 6.73 px per mm, seen from the back ---------- */
const x=v=>(v-739)/6.73,y=v=>(266-v)/6.73,port=(id,g,a,b,z=4.2)=>X.put(id,g,x(a),y(b),{zoom:z}),t=(s,a,b,h=2.7)=>tx(s,h,x(a),y(b),{w:700});
put(B,bb(217.6,42.3,1.2,CASE),0,0,-1.2);X.on(B);X.ink('#f0f0f2');
{const g=new T.Group;put(g,cy(4.7,1,ZN,{seg:40}),0,0,0);X.phil(g,0,0,1,4,ZN);port('gnd',g,96,198)}
{const a=x(93),b=y(250);X.path([[a,b+2],[a,b]],.35);[[1.9,0],[1.15,-.8],[.45,-1.6]].forEach(([w,d])=>X.path([[a-w,b+d],[a+w,b+d]],.4))}
{const g=new T.Group;put(g,rg(6.7,5.6,1.6,JACK),0,0,0);put(g,cy(5.7,.5,BLK),0,0,0);put(g,bb(2.6,1.4,.1,HOLE),0,4.6,.5);[[-2.2,1.2],[2.2,.9],[.6,-2.2]].forEach(([a,b])=>{put(g,cy(1.35,.1,HOLE),a,b,.5);put(g,rg(1.1,.65,.2,GOLD),a,b,.5)});port('dc',g,222,195)}t('+12V DC/15W',216,259);
port('rs',P.de9(),400,197);t('RS485 1/2',398,251);port('ttl',P.de9(),622,197);t('TTL/RELAY',622,251);
const jackShape=(w,hh,lw,up)=>{const a=w/2,b=hh/2,s=up?1:-1,o=[[-a,-b],[a,-b],[a,b],[lw*.75,b],[lw*.75,b+1.1],[lw*.4,b+1.1],[lw*.4,b+2.1],[-lw*.4,b+2.1],[-lw*.4,b+1.1],[-lw*.75,b+1.1],[-lw*.75,b],[-a,b]].map(([p,q])=>[p,q*s]);return o};
/* rows of phone sockets: n contacts, latch slot at the top or bottom */
const phones=(id,xs,bx,by,bw,bh,ow,oh,n,up)=>xs.forEach((v,i)=>{const g=new T.Group,w=bw/xs.length;put(g,holed(rr(0,0,w-.05,bh,.2,2),[jackShape(ow,oh,3.4,up).map(([p,q])=>[p,q+(up?-1.2:1.2)])],1.4,JACK,.1),0,0,0);put(g,bb(w-.5,bh-.5,.06,HOLE),0,0,.02);for(let c=0;c<n;c++)put(g,bb(.42,oh*.42,.12,GOLD),(c-(n-1)/2)*1.02,(up?-1.2-oh*.25:1.2+oh*.25),.1);X.put(id,g,x(bx)+(i-.5)*w,y(by),{zoom:4})});
phones('pots',[0,1],124,325,25.4,14,9.6,7,6,1);phones('phone',[0,1],296.5,325,25.4,14,9.6,7,6,1);t('1  POTS  2',118,390);t('1  PHONE  2',290,390);
[['isdn',450],['lan',560]].forEach(([id,v])=>{const g=new T.Group,M=m('#8f8f8a',.4);put(g,holed(rr(0,0,16.3,13.7,.3,2),[jackShape(12.4,7.2,3.2,1).map(([p,q])=>[p,q-1.6])],1.5,NI,.1),0,0,0);put(g,bb(15.6,13,.06,HOLE),0,0,.02);for(let c=0;c<8;c++)put(g,bb(.5,2.6,.12,GOLD),(c-3.5)*1.02,-3.4,.1);put(g,rb(3.2,2.2,.2,.2,m('#1f6a41',.4)),-5.6,4.6,1.5);put(g,rb(3.2,2.2,.2,.2,m('#a8781c',.4)),5.6,4.6,1.5);port(id,g,v,318)});t('ISDN',444,390);t('LAN',556,390);
phones('hand',[0,1],708,327,22.4,12.8,7.6,6,4,0);t('1 HANDSET 2',704,390);
[['in1',880,'f3','AUDIO1/AES','IN',874],['in2',1040,'f3','AUDIO2/CLK','IN',1035],['out1',1202,'m3','AUDIO1/AES','OUT',1197],['out2',1363,'m3','AUDIO2/CLK','OUT',1359]].forEach(([id,v,kd,a,b,lx])=>{const g=new T.Group;g.add(X.shell(kd));put(g,rg(kd=='m3'?11.2:10.9,kd=='m3'?9:9.9,2.45,NI),0,0,0);const scr=[[-68,70],[68,-67]];scr.forEach(([p,q])=>X.phil(B,x(v+p),y(280-q),0,2.5));port(id,g,v,280,4.6);t(a,lx,147);t(b,kd=='m3'?v-5:v-4,387)});
/* rack wings of the single-unit kit that comes with it: front seen in the flyer, a little behind the front of the unit */
{const g=new T.Group;for(const s of [-1,1]){const c=s*(110+65.6),sl=[-1,1].map(q=>rr(s*(65.6-9),q*31.75/2,10,6.6,3.3,6));put(g,holed(rr(0,0,130.8,43.6,.8,3),sl,2.4,FACE,.25),c,0,-2.4)}put(F,g,0,0,-6);k.extra('rack',g)}
X.done()}
