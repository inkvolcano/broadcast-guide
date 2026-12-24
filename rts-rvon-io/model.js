/* 3D model of the RTS RVON-I/O. Front and back measured from the photos on the maker's product page (1080 px for the 482.6 mm front; back scaled by the standard 25 mm of the 9-pin connectors). Needs HDParts, TWKit and RUKit. */
function RVONIOModel(k){
const R=RUKit(k),{T,S,P,F,B,m,bb,HOLE,X,tx,rr,circ,BLK}=R,{put,cy,rg,rb,NI}=P,INK='#55575a';
R.box();R.plate([rr(71.9,-5.7,82.4,8.9,1.2,4),rr(207.6,-10.7,2.4,5.4,.2,2)]);R.on(F);R.ink(INK);
tx('RTS',6.4,-201.2,10.5,{w:900,it:1});tx('RVON-I/O',4.9,-197,1.8,{it:1,w:500});
{const g=new T.Group;put(g,bb(82.8,9.2,.2,BLK),0,0,-2.8);put(g,R.leds(24,(i,q)=>[32.5+i*3.435-71.9,q?-2.15:2.4],1.45,[['#1d6a45','#5dffa0'],['#8a0d10','#ff3a30']],(s,i,q)=>s.led&&s.led[i]&(q?2:1)),0,0,-2.4);R.put('leds',g,71.9,-5.7,{zoom:7})}
R.ink(INK);for(let i=0;i<24;i++)R.path([[32.5+i*3.435,2.2],[32.5+i*3.435,-.1]],.3);[[1,0],[8,7],[16,15],[24,23]].forEach(([n,i])=>tx(String(n),2.9,32.5+i*3.435,5.2,{w:500}));
R.put('b1',R.push(2,1.5,'b1'),122,-5,{zoom:4,press:1});R.put('b2',R.push(2,1.5,'b2'),131.4,-5,{zoom:4,press:1});tx('1',2.6,122.2,-11.5,{it:1,w:600});tx('2',2.6,131.6,-11.5,{it:1,w:600});
R.put('rst',R.push(1.35,.6,'rst'),180.2,-10.3,{zoom:4,press:1});tx('Reset',2.9,180.3,-16.2,{it:1,w:600});
{const g=new T.Group;put(g,bb(2.5,5.5,.2,m('#46474a',.5)),0,0,-1.4);const l=k.mesh(new T.PlaneGeometry(2.2*S,5.2*S),new T.MeshBasicMaterial({color:P.C('#6dff6a'),toneMapped:false}));l.userData.ink=1;put(g,l,0,0,-1.1);const s=st=>l.visible=!(st&&st.off);k.screens.push(s);s();R.put('pwr',g,207.6,-10.7,{zoom:4});tx('Power',2.9,207.7,-17.8,{it:1,w:600})}
/* ---------- back ---------- */
R.on(B);const NUT=m('#9fb0c0',.35);[-196.8,-164.6,-132.2,-100.1].forEach((x,i)=>[6.9,-9].forEach((y,j)=>{R.put('io',R.dsub(9,1),x,y,{zoom:5});tx('I/O '+(i*2+j+1),2.7,x-13.7,y+7.6,{w:500})}));
R.put('relay',R.dsub(9,1,{nut:NUT}),-68.5,6.9,{zoom:4.5});tx('RELAY 1 & 2',2.9,-68.3,15.8,{w:500});R.put('serial',R.dsub(9,0,{nut:NUT}),-68.5,-9,{zoom:4.5});tx('SERIAL PORT',2.9,-68.3,-17.6,{w:500});
{const g=R.dsub(25,0,{nut:NUT});put(g,bb(41.6,12.6,.5,NI),0,0,0);R.put('gpio',g,-24.6,-9.1,{zoom:5});tx('GPI/O',2.9,-24.6,.2,{w:500})}
R.put('dip',R.dip(4,s=>s.dip),43.9,-10.9,{zoom:4});tx('OPEN',2.7,32.2,-5.7,{w:500});tx('OPTIONS',2.7,27.6,-11.6,{w:500});tx('CLOSED',2.7,30,-17.8,{w:500});
R.put('eth',R.rj(),58.8,-8.7,{zoom:4});tx('ETHERNET',2.7,58.2,1.4,{w:500});
{const g=new T.Group;put(g,cy(1.75,.05,HOLE,{seg:28}),0,0,.01);const l=k.mesh(new T.CircleGeometry(1.5*S,24),new T.MeshBasicMaterial({color:P.C('#ff3a30'),toneMapped:false}));l.userData.ink=1;put(g,l,0,0,.1);put(g,rg(1.8,1.6,.1,BLK),0,0,0);const s=st=>l.visible=!!(st&&st.fail);k.screens.push(s);s();R.put('fail',g,81,-11.1,{zoom:4});tx('FAIL',2.7,81,-7.2,{w:500})}
tx('TELEX',5.2,121.8,-2.6,{w:800});R.path([[107,.8],[136,.8]],.3);R.path([[107,-5.9],[136,-5.9]],.3);tx('TELEX COMMUNICATIONS, INC.',2.6,123,-9.2,{w:500});tx('MADE IN U.S.A.',2.6,123,-13,{w:500});tx('90 - 240 VAC',2.8,193.6,17.6,{w:500});
/* rocker switch and mains inlet in one block */
{const H=[[-8.4,12.3],[4.3,12.3],[8.4,8],[8.4,-8],[4.3,-12.3],[-8.4,-12.3]],g=new T.Group;put(g,R.holed(rr(0,0,40.6,30.6,2,6),[rr(-9.2,0,15,21,.6,3),H.map(([x,y])=>[x+9.2,y])],3,BLK,.5),0,0,0);put(g,bb(39,29,.1,HOLE),0,0,.05);for(const [x,y] of [[-3.6,7],[1.2,0],[-3.6,-7]])put(g,bb(4,1.8,2.2,NI),9.2+x,y,.1);R.put('ac',g,194.6,-.2,{zoom:5});
 const r=new T.Group,q=new T.Group,M=m('#16171a',.4);put(r,rb(13.6,19.6,2,.4,M),0,0,0);put(q,rb(11.2,15.4,2.4,.6,m('#1c1d20',.35),.3),0,0,1.2);R.on(q,3.7);R.ink('#f2f2f2');put(q,k.mesh(new T.RingGeometry(.95*S,1.35*S,28),new T.MeshBasicMaterial({color:P.C('#f2f2f2')})),0,3,3.75);R.path([[0,-1.8],[0,-4.6]],.5);r.add(q);R.on(B);R.ink(INK);const s=st=>q.rotation.x=(st&&st.off?-1:1)*-.09;k.screens.push(s);s();R.put('sw',r,185.4,-.2,{zoom:4,press:1})}
R.done()}
