// Shure AD221 antenna combiner: 3D model and guide. No display or buttons. Pages: ADPSM guide v2.2, 95 pages.
// Model, millimetres. Size: guide (34 x 101.4 x 92, with the connectors). Shape: Shure's photo and the drawing on p. 13. Front = the side of the two transmitters.
const build=k=>{
 const s=.075,P=SHParts(k,s),T=k.T,u=P.u,{put,cy,bx,rg,pl,HOLE,NI,GOLD}=P,rr=P.rr,G=()=>new T.Group,part=(id,g,q={})=>k.part(id,g,{zoom:4,...q});
 const blk=P.paint('#17181a',.7),root=k.group(null,0,0,0),D=56,U=k.face(root,'top',0,0,0),chr=k.mat('#c9cccd',{metalness:.9,roughness:.28}),INK='#d9dcdc';
 // base plate with four slots, body with cut corners, lid with a sloping edge and a groove below it
 {const sl=[];for(const x of [-1,1])for(const y of [-1,1])sl.push(rr(9,4.6,2.3,x*43.4,y*22.8));part('base',put(U,P.holed(rr(101.4,D,5),sl,3,blk,.4),0,0,-17),{zoom:7})}
 const oct=d=>[[50-d,12-d*.3],[29-d*.3,27.5-d],[-29+d*.3,27.5-d],[-50+d,12-d*.3],[-50+d,-12+d*.3],[-29+d*.3,-27.5+d],[29-d*.3,-27.5+d],[50-d,-12+d*.3]];
 {const g=G();put(g,pl(oct(.5),25.4,blk,.3),0,0,-14);put(g,pl(oct(1.4),1,HOLE),0,0,11);const R=[[12,.3],[14.4,0],[17,2.6]].map(([z,d])=>oct(d).map(q=>[u(q[0]),u(q[1]),u(z)]));for(let i=1;i<3;i++)g.add(SHLoft(k,[R[i-1],R[i]],blk));put(g,pl(oct(2.6),.05,blk),0,0,16.95);put(g,pl(oct(.4),.2,blk),0,0,11.9);part('body',put(U,g,0,0,0),{zoom:7})}
 put(U,P.text('SHURE',{h:11,color:INK,w:700}),0,3,17.06);{const a=P.text('AD',{h:4,color:INK,w:400}),b=P.text('221',{h:4,color:INK,w:700}),c=P.text('470-960 MHz',{h:4,color:INK,w:400});put(U,a,-18.6,-7.6,17.06);put(U,b,-11,-7.6,17.06);put(U,c,12.4,-7.6,17.06)}
 const bnc=L=>{const g=G();g.add(cy(5.4,2,chr,{seg:40}));put(g,cy(4.7,L-9,chr,{seg:40}),0,0,2);for(let i=0;i<30;i++){const a=i/30*6.283,b=bx(.35,.5,3.4,chr);b.rotation.z=a+Math.PI/2;put(g,b,Math.cos(a)*4.75,Math.sin(a)*4.75,L-10)}put(g,rg(4.9,4.1,8,chr),0,0,L-8);put(g,rg(5.4,4.1,1.2,chr),0,0,L-1.2);put(g,cy(4.1,.2,HOLE),0,0,L-7.6);put(g,cy(2.4,4.6,k.mat('#e9e6da',{roughness:.6})),0,0,L-7.5);put(g,rg(1.2,.5,1,GOLD),0,0,L-3);for(const q of [-1,1]){const p=cy(1,1.3,chr,{seg:16}),h=G();h.add(p);p.rotation.x=-q*Math.PI/2;put(g,h,0,q*4.8,L-4)}return g};
 // antenna connector on a metal plate, at the back
 {const R=k.face(root,'right',0,0,u(-27.5)),g=G(),p=[[-12.6,12.8],[12.6,12.8],[12.6,-11],[10.8,-12.8],[-10.8,-12.8],[-12.6,-11]].reverse();g.add(pl(p,1.4,chr,.2));for(const x of [-1,1])for(const y of [-1,1])put(g,P.screw(2.5,1,'#c9cccd'),x*9,y*9,1.4);put(g,bnc(18.6),0,0,1.3);put(R,P.holed(rr(28,27,1.6),[rr(26,26.4,1)],.3,HOLE),0,-.8,.05);part('ant',put(R,g,0,-.6,-.1),{zoom:4})}
 // the two transmitter connectors
 {const F=k.face(root,'left',0,0,u(27.5));for(const [id,x] of [['tx1',-14.5],['tx2',14.5]]){const g=G();g.add(cy(7.4,.9,blk,{seg:40}));put(g,cy(6.6,1.6,chr,{seg:6}),0,0,.8);put(g,bnc(14.4),0,0,1.6);part(id,put(F,g,x,-.6,0),{zoom:4})}}
 P.backlight(root)};
function AD221_GUIDE(){
const url='https://pubs.shure.com/view/guide/ADPSM/en-US.pdf',spec=[['Connector','BNC, 50 Ω'],['Highest level','36 dBm (4 W) peak, 27 dBm (0.5 W) average'],['Range','AD221 470 to 960 MHz, AD221X 960 to 1260 MHz']],tx=(id,n)=>({id,n:`Transmitter connector ${n}`,g:'con',what:'Connect the antenna output of an ADTQ or ADTD transmitter here.',use:'It does not matter which transmitter goes on which of the two.',spec,p:[13,86,87],k:'input ingang RF BNC'});
const controls=[tx('tx1',1),tx('tx2',2),
{id:'ant',n:'Antenna connector',g:'con',what:'Connect the antenna here, on the side with one connector.',use:'Use an antenna for the same frequencies as the transmitters.',spec,p:[13,86],k:'output uitgang antenne RF BNC'},
{id:'body',n:'Metal case',g:'case',what:'It has no buttons or menus. The guide does not give it a power supply.',spec:[['Size','34 x 101.4 x 92 mm'],['Weight','251 g'],['Material','Cast aluminum'],['Temperature','-18 to 63 °C'],['Signal loss','4 dB (typical)'],['Isolation between connectors','More than 20 dB, 25 dB typical']],p:86},
{id:'base',n:'Base plate with four slots',g:'case',what:'You see the slots in Shure’s photo. The guide does not describe them.',p:13,k:'mount schroeven'}];
Guide({title:'AD221',maker:'Shure',intro:'Small antenna combiner from Shure’s Axient Digital PSM range. It connects two in-ear transmitters to one antenna. Turn the model and tap a part.',example:'antenna, loss, AD8C',
 manual:{name:'Axient Digital PSM guide (PDF)',url,date:'version 2.2, 2026-E'},sources:[{n:'Shure product page of the AD221: photo, used for shape, colors and positions',url:'https://www.shure.com/en-US/products/accessories/ad221'}],
 dist:15,center:[0,0,0],floor:-1.3,
 views:{front:{n:'Transmitter side',az:-28,el:32,d:13},ant:{n:'Antenna side',az:150,el:34,d:13},top:{n:'Top',az:0,el:88,d:12},face:{n:'Straight on',az:0,el:4,d:11}},
 groups:[{id:'con',n:'Connectors'},{id:'case',n:'Case'}],
 start:{n:'Tap any part',what:'Drag to turn the combiner. Tap a part to read what it does.'},controls,build,
 tasks:[
 {n:'Connect two transmitters to one antenna',say:'combine, one antenna, samenvoegen, twee zenders, single antenna',steps:['Connect an antenna output of each transmitter to the side with two connectors. Use BNC cables with a male plug on both ends.','Connect the antenna to the side with one connector.'],c:['tx1','tx2','ant'],p:13},
 {n:'Use it together with the AD8C',say:'chain, cascade, more transmitters, volgorde, order',steps:['Best order: transmitters, AD8C, AD221, antenna.','Is the AD221 before the AD8C? Set that input of the AD8C to Unterminated.'],c:['tx1','tx2','ant'],p:13},
 {n:'Make up for the signal it loses',say:'insertion loss, compensation, verlies, RF power, 4 dB, bereik',steps:['ADTQ and ADTD transmitters send with more power by themselves.','For reference: it loses 4 dB, typically.'],c:['body'],p:[13,86]},
 {n:'Choose the right version',say:'AD221X, frequency, band, frequentie',steps:['AD221: 470 to 960 MHz.','AD221X: 960 to 1260 MHz.','The antenna must fit the same frequencies.'],c:['body','ant'],p:[13,86]}],
 modelNote:'The 3D model follows the size and drawing in the guide, and Shure’s product photo.',
 unsure:['The guide’s 92 mm includes the connectors in our reading. The size of the case without them is measured from the photo.','The photo shows the antenna side and the top. The two transmitter connectors are mostly hidden there, so their base is our reading.'],
 gaps:['The guide says it works in both directions, as a combiner or a splitter. It only explains the use as a combiner.','Shure’s logo is left off on purpose.']})}
