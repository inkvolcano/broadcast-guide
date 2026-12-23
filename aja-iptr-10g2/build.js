// AJA IPT-10G2 and IPR-10G2, 3D models. Print: measured in AJA's photo of the IPT-10G2-SDI (px to mm). Right end: measured in the manual, p. 54. The box itself is in aja-shared/mini.js.
{
const sx=5.1,sz=5.047,T=(t,a,b,z)=>[t,(a-319)/sx,(b-319)/sx,(z-73)/sz,0],A=(x,z,r)=>[(x-319)/sx,(z-73)/sz,r];
window.IPX_BUILD=id=>k=>{const M=IPX[id],i=M.tx,h=!M.sdi,P=AJAParts(k,.075),{put,rg,cy,bx,rb,HOLE,NI,NI2}=P,TH=k.T,lamps=[],turn=g=>{const o=new TH.Group;g.rotation.z=-Math.PI/2;o.add(g);return o},lum=q=>{const m=P.ink('#0b0c0d');lamps.push([m,q]);return m};
 const K={led(q){const g=new TH.Group;g.add(P.flat(cy(.85,.06,q?lum(q):HOLE)));return g},
  rcal(){const g=new TH.Group;put(g,rg(4.1,3.3,6.9,NI,.2),0,0,0);put(g,cy(3.3,6,P.dk('#1a1a1b',.8)),0,0,0);put(g,rg(1.75,.95,.6,NI2),0,0,6);put(g,cy(.95,.05,HOLE),0,0,6.05);return g},
  // photo p. 54: latch at the top, a light in each upper corner
  rj(q){const g=P.rj45(18.5,12.2,'#d8d8cc','#d8d8cc');for(const e of [-1,1]){const m=lum(q);put(g,P.flat(bx(3.3,1.5,.05,m)),e*5.6,4.7,1.86)}return turn(g)},
  sfp:()=>turn(P.sfp(15.4,10.5))};
 const v=(z,z2)=>h?z2:z,Q=AJAMini(k,{kind:'fold',endc:'#454649',W:128.8,D:128.4,H:23.9,ar:.93,S:[2.5,125.5,3.4,124.8],K,top:{v:[],s:[]},
 T:[T('L',395.5,403.5,151),T('AUDIO',396,437,188),T('R',395,404.5,225),...(h?[T(i?'HDMI IN':'HDMI OUT',396,i?444:456,337)]:[T(i?'SDI IN':'SDI OUT 1',396,i?433:453,299),T(i?'SDI LOOP':'SDI OUT 2',396,i?457:455,384)]),T(i?'REF OUT':'REF IN',396,i?452:438,467),T('USB',352,379,545),T('POWER',352,400,639),T('5-20 VDC',352,400,652),
  T('CONTROL LAN',853,946,246),T('READY',900,945,323),T('LOCK',909,945,377),T('LINK / ACT 1',870,946,430),T('MEDIA LAN 1',866,946,502),T('MEDIA LAN 2',865,946,600),T('LINK / ACT 2',869,946,671),T(M.t,...(h?[535,768]:[553,751]),527),T(M.sub,...(h?[609,695]:[618,691]),552)],
 A:[A(353,151,i?1:-1),A(353,225,i?1:-1),...(h?[A(353,337,i?1:-1)]:[A(353,299,i?1:-1),A(353,384,-1)]),A(353,467,i?-1:1)],
 l:[['rcal','al',15.5,11.9],['rcal','ar',30,11.9],...(h?[['hdmi','vid',52.3,11.9]]:[['bnc','vid',44.9,11.9],['bnc','v2',61.8,11.9]]),['bnc','ref',78.3,11.9],['usbx','usb',93.5,11.9],['pwr','power',113.2,11.9]],
 r:[['led','safe',17.8,13.5],['rj','ctl',33.8,11.8,'ctl'],['led','ready',49.1,17.2,'ready'],['led','lock',59.6,17.2,'lock'],['led','l1',70.1,17.2,'l1'],['sfp','m1',84.4,12.65],['sfp','m2',103.7,12.65],['led','l2',118.1,17.2,'l2']]});
 Q.follow(st=>{for(const [m,q] of lamps){const c=st.L?.[q];m.color.set(c&&c!='off'?MC_LED[c]:q=='ctl'?'#5c5d55':'#0b0c0d').convertSRGBToLinear()}})};
}
