/* 3D model of the RTS GPIO-16. Front measured from the maker's product picture, back from figure 1 of the manual (page 8), both scaled to 482.6 mm. Needs HDParts, TWKit and RUKit. */
function GPIO16Model(k){
const R=RUKit(k,{dep:181,bw:450,case:'#85878a',face:'#7e8083'}),{T,S,P,F,B,m,bb,HOLE,tx,rr,BLK}=R,{put,cy,rg,NI}=P,INK='#1c1b1e',Y=.128;
R.box();R.plate([rr(-43.6,-2.7,81,10.3,2.6,6)],232.6,15.7,10,6.6);R.on(F);R.ink(INK);
tx('RTS',6.4,-210.6,17.3,{w:900,it:1});tx('GPIO-16',3.9,-211.1,9.3,{it:1,w:400});tx('OUTPUT STATUS',3.3,-43.4,5.9,{it:1,w:400});tx('INPUT STATUS',3.3,-43.6,-10.9,{it:1,w:400});tx('1',3.4,-87.5,-2.6,{it:1,w:400});tx('16',3.4,.6,-2.6,{it:1,w:400});
{const g=new T.Group;put(g,bb(81.6,10.9,.2,BLK),0,0,-2.8);const at=y=>i=>[-81.1+i*4.26+Math.floor(i/4)*3.7+43.6,y];
 const o=R.leds(16,at(2.7),1.55,[['#4a0d0b','#ff3f33']],(s,i)=>s.out&&s.out[i]),q=R.leds(16,at(-2.8),1.55,[['#26380a','#b6ff3a']],(s,i)=>s.inp&&s.inp[i]);put(g,o,0,0,-2.4);put(g,q,0,0,-2.4);R.put('leds',g,-43.6,-2.7,{zoom:7})}
R.ink(INK);R.put('rst',R.push(1.5,.5,'rst'),157.4,0,{zoom:4,press:1});tx('RESET',3.4,143.8,0,{it:1,w:400});R.put('pwr',R.lamp(3.6,'#5c8a1a','#b4f03a',s=>!s.off),181.5,0,{zoom:4});tx('POWER',3.4,196.9,0,{it:1,w:400});
/* ---------- back ---------- */
R.on(B);R.put('gpo',R.telco(),-176.8,0,{zoom:6});R.put('gpi',R.telco(),-44.9,0,{zoom:6});R.put('data',R.dsub(9,0),-111,-1.9,{zoom:4.5});R.put('eth',R.rj({dark:1}),20.8,-.8,{zoom:4});
[['J1',-178.2,13.2],['J2',-111.7,13.2],['J3',-44.9,13.2],['J4',20,13.2],['SW1',48.8,5.7],['SW2',72.9,5.7]].forEach(([t,x,y])=>tx(t,3,x,y,{w:400}));
{const FR=m('#c9ccce',.4),g=new T.Group;put(g,bb(51.8,9.2,.4,FR),12.3,0,0);put(g,R.dip(8,s=>s.dip1,{h:7.6}),0,0,0);R.put('sw1',g,47.5,-3.2,{zoom:4.5})}
R.put('sw2',R.dip(8,s=>s.dip2,{h:7.6}),72.1,-3.2,{zoom:4.5});tx('CE',6.5,113,-11,{w:600});tx('100-240 VAC',3.2,193.2,17.6,{w:400});
{const H=[[-15.6,12.8],[15.6,12.8],[17.4,11],[17.4,-6],[11.4,-12.8],[-11.4,-12.8],[-17.4,-6],[-17.4,11]],g=new T.Group;put(g,R.holed(rr(0,0,39,30,1.2,4),[H],2.4,BLK,.4),0,0,0);put(g,bb(37,28,.1,HOLE),0,0,.05);for(const [x,y] of [[-10.4,3.4],[10.4,3.4],[0,-4.2]])put(g,bb(1.9,5.4,2,NI),x,y,.1);R.put('ac',g,192,-1.5,{zoom:5})}
R.done()}
