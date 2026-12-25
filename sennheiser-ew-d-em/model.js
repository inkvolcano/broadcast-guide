/* EW-D EM. Sizes in mm from the dimension drawing in Sennheiser's product specification v1.4, p. 4. */
let EMS0=null;
function buildEM(k){
 const N=SN(k),T=k.T,F=ewCase(k,N,{W:212.1,D:168,bay:[-68.6,-59.6],panel:[-58.3,103.1,-17.7,17.6],pc:'#1f1f1e',cover:[0,15,.3],feet:1,screws:[[13.3,-.5],[131,-.5]]});
 for(const [id,y] of [['link',-4.25],['data',-8.4]]){F.led(id,-47.5,y,s=>s.led?.[id]??(id=='link'?'green':''));F.t(id.toUpperCase(),-42.6,y,1.9)}
 {const g=new T.Group,w=66.2,h=22.8;g.add(k.rbox(w+.6,h+.6,.3,1,'#0c0c0c',.05));k.put(g,k.screen(w,w*EMH/EMW,1572,(c,cw,ch,s)=>emLcd(c,cw/EMW,s.st||s.on===false?s:EMS0)),0,0,.33);F.part('display',g,-5.6,0,{zoom:6.5,n:[0,0,1]})}
 const tri=(id,y,m)=>{const g=N.key(4.1,1.6);k.put(g,k.mesh(new T.ShapeGeometry(k.shape([[-2,-m*1.4],[2,-m*1.4],[0,m*2]])),new T.MeshBasicMaterial({color:'#e8eae9',side:2})),0,0,1.66);F.part(id,g,39.75,y,{press:1})};
 tri('up',7,1);tri('down',-7,-1);F.key('set',53,7,'SET');F.key('esc',66.25,7,'ESC');F.key('sync',66.25,-7,'SYNC',{h:2});F.power(92.75);F.t('EW DIGITAL',71.8,-14.5,2,{w:500});
 const y=h=>h-23.2,R=F.R((a,b)=>[(a-1136)/8,(634-b)/8-23.2]);
 R.box(372,449,516,602);R.box(522,320,734,602);R.box(741,320,852,602);R.box(859,320,1029,602);R.box(1805,320,1948,602);
 R.relief('relief',-95.2,y(31.2),-1);R.part('dc',N.dc({r:3.7}),-86.5,y(13.75));R.dash(443,462);R.dcs(441,481);R.t('DC in',443,575);R.t('12V/350mA',443,592,1.6);
 R.part('bal',N.xlrM({r:11.3}),-63.5,y(22.8));R.screw([[548,374],[707,532]]);R.t('+18dBu max',628,592,1.7);
 R.part('unbal',N.jack(5.3,{h:2}),-42.5,y(15.75));R.t('AF out',796,349,2.6);R.t('Bal/Unbal',796,409,1.7);
 for(const [id,x,n] of [['ant2',944,2],['ant1',1876,1]]){R.part(id,N.bnc({hex:8}),(x-1136)/8,y(17.25));R.t('ANT '+n,x,349,2.6);R.t('RF in',x,375,2.6);R.dash(x,412);R.t('DC in',x,575);R.t('12V/350mA',x,592,1.6)}
 k.put(F.r,k.rbox(44,30.2,.12,1,'#191919',.02),(1544-1136)/8,(634-449)/8-23.2,.36)}
