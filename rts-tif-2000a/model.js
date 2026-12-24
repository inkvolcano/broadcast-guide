/* 3D model of the RTS TIF-2000A. Front measured from the maker's CAD drawing (TIF-2000A.dwf), rear from Figure 4 of the manual. Needs TWKit (rts-ps-20/tw.js). */
function TIF2000Model(k){
const X=TWKit(k,.05,{case:'#94928d',face:'#a19f9a'}),{T,P,F,B,m,bb,HOLE,BLACK}=X,{put,cy,rg,rb}=P,tx=X.tx;
/* front: 6.836 px per mm in a view 2000 px wide, middle at 779, 832 */
const f=(x,y)=>[(x-779)/6.836,(832-y)/6.836],GREEN='#1f7d62',lampRow=[453,495,537,579,621,663,706,748,790,832];
const meters=[[[643,836],[410,842]],[[1169,833],[937,842]]];
X.body();X.front([...meters.map(([[x,y]])=>X.rr(...f(x,y),62.6,5.8,.2,2)),...meters.map(([,[x,y]])=>X.circ(...f(x,y),2)),X.rr(...f(240,865),4.6,4.6,.2,2)]);
X.on(F);X.ink(GREEN);tx('RTS',3.4,...f(1228,728),{w:900,it:1});tx('TIF-2000A',3,...f(1325,728),{w:700,it:1});X.ink('#2a2b2e');
X.lamp('pwr',...f(199,894),2.8,7.8,'#27372a',s=>s.off?0:'#7fe04a',{part:{zoom:4}});tx('Power',2.6,...f(199,944),{w:600,it:1});
{const g=new T.Group;put(g,rb(4.2,4.2,5.2,.25,m('#0c5d94',.45),.25),0,0,-2.6);for(const a of [0,1,2,3]){const e=X.lift(X.holed([[-1.7,1.7],[1.7,1.7],[.25,.15],[-.25,.15]],[],.02,m(['#1a84c4','#0d5f93','#0a4d78','#0d5f93'][a],.45)));e.rotation.z=-a*Math.PI/2;put(g,e,0,0,2.6)}X.put('sel',g,...f(240,865),{zoom:3.4,press:1})}tx('Select',2.5,...f(240,836),{it:1,w:600});
[['drop','Drop',804,'#ff3a2c','#3a1413',803],['seize','Seize',836,'#55e03c','#15291a',837],['auto','Auto\nAnswer',868,'#ffcf2a','#352d12',875]].forEach(([id,t,y,on,off,ty])=>{X.lamp(id,...f(311,y),3.1,3.1,off,s=>s.off?0:s[id]?on:0,{r:1.55,part:{zoom:3.4}});tx(t,2.5,...f(328,ty),{it:1,w:600,align:'left'})});
meters.forEach(([[x,y],[a,b]],i)=>{const id=i?'mph':'mmx',q=new T.Group;put(q,bb(62.4,5.6,.1,HOLE),0,0,-1.4);
 for(let n=0;n<10;n++){const cx=(lampRow[n]-643)/6.836,c=n==9?['#3a1211','#ff3a2c']:n==8?['#3a3212','#ffcf2a']:['#1a2a1b','#6be03a'];put(q,rb(4.7,3.1,.5,.15,m(c[0],.4),.05),cx,0,-1.2);const l=k.mesh(new T.PlaneGeometry(4.6*X.S,3*X.S),new T.MeshBasicMaterial({color:P.C(c[1]),toneMapped:false}));l.castShadow=false;put(q,l,cx,0,-.62);const s=st=>{l.visible=!!st&&!st.off&&n<(st[id]||0)};k.screens.push(s);s();tx(['-15','-12','-9','-6','-3','0','+3','+6','+9','+12'][n],2.35,(x+lampRow[n]-643-779)/6.836,f(0,y-37)[1],{w:600})}
 X.put(id,q,...f(x,y),{zoom:5});tx(i?'To Telephone':'To Matrix',2.5,...f(x,y+40),{it:1,w:600});
 const h=new T.Group;put(h,cy(1.9,.1,HOLE),0,0,-6);put(h,cy(1.6,1.2,m('#d8d5cb',.5)),0,0,-5.9);put(h,bb(2.4,.45,.05,HOLE),0,0,-4.7);put(h,cy(2,.05,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})),0,0,0);X.put(i?'lph':'lmx',h,...f(a,b),{zoom:3.4});
 X.path([f(a+9,b+13),f(a+28,b+32),f(a+33,b+32)],.25);tx('Level\nSet',2.4,...f(a+34,b+50),{it:1,w:600,align:'left'})});
/* ---------- rear, 9.47 px per mm in a view 2000 px wide ---------- */
const x=v=>(v-1000)/9.47,y=v=>(417-v)/9.47,dw=208/9.47,dh=70/9.47;
X.rear([X.rr(x(968),y(510),dw,dh,.2,2)],[[x(58),y(294)],[x(80),y(444),2.6],[x(56),y(542)],[x(1945),y(305)],[x(1928),y(397),2.6],[x(1945),y(550)]]);
X.on(B);const port=(id,g,a,b,z=4)=>X.put(id,g,x(a),y(b),{zoom:z}),t=(s,h,a,b,o)=>tx(s,h,x(a),y(b),{w:600,...o}),br=l=>X.path(l.map(([a,b])=>[x(a),y(b)]),.35);
t('To Matrix',3,535,380);br([[438,380],[409,380],[409,410]]);br([[631,380],[661,380],[661,410]]);
port('de9',P.de9(),413,482);
const rj=()=>{const g=new T.Group,a=4.9,o=[[-a,2.9],[-a+1,2.9],[-a+1,3.9],[a-1,3.9],[a-1,2.9],[a,2.9],[a,-3.1],[2.6,-3.1],[2.6,-4.4],[1.7,-4.4],[1.7,-5.4],[-1.7,-5.4],[-1.7,-4.4],[-2.6,-4.4],[-2.6,-3.1],[-a,-3.1]];put(g,X.holed(X.rr(0,0,13.2,13,.3,2),[o],1.3,m('#202123',.55)),0,0,.02);put(g,rb(10.4,10,.05,.1,HOLE),0,0,.03);for(let i=0;i<6;i++)put(g,bb(.45,3,.1,P.GOLD),(i-2.5)*1.02,2,.1);return g};
port('rj12',rj(),666,484);port('line',rj(),1218,485);port('loop',rj(),1382,486);t('To\nPhone\nLine',2.7,1212,366);t('Loop\nThru',2.7,1378,386);
t('Data',2.7,816,459);{const g=new T.Group;put(g,rg(3,2.6,.35,m('#8f8e88',.6)),0,0,0);const d=new T.Mesh(new T.SphereGeometry(2.6*X.S,32,16,0,Math.PI*2,0,Math.PI/2),m('#a89a22',.3)),l=new T.Mesh(d.geometry,new T.MeshBasicMaterial({color:P.C('#ffe02e'),toneMapped:false}));d.rotation.x=l.rotation.x=Math.PI/2;g.add(d,l);const s=st=>{l.visible=!!st&&!!st.data&&!st.off;d.visible=!l.visible};k.screens.push(s);s();port('data',g,820,511,3.4)}
{const g=new T.Group,R=m('#7a1420',.5);put(g,bb(dw-.1,dh-.1,.3,R),0,0,-1.5);put(g,bb(dw-.1,2.4,.5,R),0,-.1,-1.2);for(let i=0;i<8;i++){const c=(i-3.5)*2.54,w=new T.Group;put(g,bb(1.35,5.4,.05,HOLE),c,.1,-1.19);put(w,bb(1.15,1.5,1,m('#ecebe6',.5)),0,0,-1.1);put(g,w,c,0,0);const s=st=>{w.position.y=((st&&st.dip&&st.dip[i]?-1.75:1.95))*X.S};k.screens.push(s);s();t(String(i+1),2.1,968+c*9.47,576,{w:600})}port('dip',g,968,510,4)}
t('TELEX COMMUNICATIONS, INC.\nMADE IN U.S.A.',1.85,959,336);t('TELEX',4.4,953,276,{w:700});br([[832,248],[1074,248]]);br([[832,303],[1074,303]]);
t('Power',2.9,1712,333);{const g=new T.Group;put(g,rg(9.3,7.6,1.8,P.NI),0,0,0);put(g,rg(8.2,7.3,3.4,P.CHR),0,0,0);put(g,cy(7.3,.9,m('#17181a',.55)),0,0,0);put(g,bb(2.6,1.7,.1,HOLE),0,5.6,.9);[[-3.6,-.6],[-2.7,-2.6],[0,-3.7],[2.7,-2.6],[3.6,-.6]].forEach(([a,b])=>put(g,cy(.6,1.5,P.NI),a,b,.9));port('din',g,1723,447,4)}
t('+5V',2.4,1586,437);t('+15V',2.4,1592,522);t('RTN',2.4,1712,563);t('-15V',2.4,1814,522);t('RTN',2.4,1846,437);
X.done()}
