/* Drawing of the DBP colour display, 240 x 240 dots. Used by the 3D model and by the working menu.
   Layouts follow the screen pictures in the technical manual (p. 26 to 94); the icons are our own simple drawings of the ones in its icon tables (p. 27, 28, 95 to 97).
   A view is plain data, so it can be posted between the page and the menu. */
const DBPLCD=(()=>{
const F='"DejaVu Sans",Verdana,"Barlow",sans-serif',M='"DejaVu Sans Mono","Share Tech Mono",monospace',PU='#c05cff',CY='#4fd2ff',GR='#25dc9a',YE='#ffc01e',RE='#ff5a3c',LG='#c8c8c8',BL='#3fa9f5',PK='#c465ff',OR='#ff7a3c';
const COL={pp:'#008684',pl:'#ff80ff',ifb:'#ff5757',null:'#84c4ff',opl:'#ffbf1e',type:'#0a2f8c'};
const rr=(g,x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const box=(g,x,y,w,h,r,f,s,l=2)=>{rr(g,x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=l;g.stroke()}};
const tx=(g,t,x,y,s,c,a='left',f=F,w=null)=>{g.font=`${s}px ${f}`;g.fillStyle=c;g.textAlign=a;g.textBaseline='middle';w?g.fillText(t,x,y,w):g.fillText(t,x,y)};
/* ---- icons, all in a 36 x 36 box ---- */
const P=(g,d,f,s,l=2)=>{const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=l;g.lineCap='round';g.lineJoin='round';g.stroke(p)}};
const C=(g,x,y,r,f,s,l=2)=>{g.beginPath();g.arc(x,y,r,0,7);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=l;g.stroke()}};
const T=(g,t,x,y,s,c)=>tx(g,t,x,y,s,c,'center',`700 ${F}`.slice(4));
const B=(g,t,x,y,s,c)=>{g.font=`700 ${s}px ${F}`;g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y)};
const at=(g,x,y,k,f)=>{g.save();g.translate(x,y);g.scale(k,k);f();g.restore()};
const gear=(g,x,y,r,c)=>{g.beginPath();for(let i=0;i<16;i++){const a=(i-.5)/16*6.2832,q=i%2?r:r*.76;g.arc(x,y,q,a,a+.3927)}g.closePath();g.fillStyle=c;g.fill();C(g,x,y,r*.36,'#000')};
const tri=g=>{C(g,31,7,3.6,GR);C(g,31,18,3.6,LG);C(g,31,29,3.6,LG);P(g,'M29.4 7l1.2 1.4 2.2-2.8',null,'#064',1.2)};
const wedge=g=>P(g,'M16 3H36V13Z',GR),wedgeLow=g=>P(g,'M12 36H36V24Z',GR);
const lev=g=>{g.fillStyle='#000';g.fillRect(13,23,23,13);wedgeLow(g)};
const mic=(g,c=LG,x=12)=>{at(g,x-12,0,1,()=>{P(g,'M12 5V8M12 26v5M6 32h12',null,c,2);box(g,7,7,10,18,5,c);for(const y of [12,15,18])P(g,`M8 ${y}h8`,null,'#333',1);P(g,'M5 18c0 12 14 12 14 0',null,c,1.6)})};
const xlr=(g,x=18,y=18,r=14)=>{C(g,x,y,r,'#111',LG,2.2);for(const [a,b] of [[-.45,-.1],[.45,-.1],[-.25,.45],[.25,.45]])C(g,x+a*r,y+b*r,r*.15,LG);C(g,x,y-r*.68,r*.12,LG)};
const jack=(g,c='#8a8f94')=>{P(g,'M4 6c8-6 12 2 7 9',null,c,2);P(g,'M8 13l5-4 9 10-5 4Z',c);P(g,'M20 22l8 9',null,'#e0b33a',3.4)};
const bt=(g,c=BL,m='#fff')=>{if(c)rr(g,8,2,20,32,10),g.fillStyle=c,g.fill();P(g,'M12.5 12L23 23.5 18 28.5V7.5L23 12.5 12.5 24',null,m,2.2)};
const head=(g,l=LG,r=LG,m=1)=>{P(g,'M7 19C5 0 31 0 29 19',null,'#8a8a8a',2.4);box(g,4,14,7,12,3,l);box(g,25,14,7,12,3,r);if(m)P(g,'M28 26c0 6-4 6-9 6',null,'#8a8a8a',2)};
const inn=(g,c=PK)=>{P(g,'M10 5H4V31H10',null,YE,2.6);P(g,'M9 18L20 8v6H32v8H20v6Z',c)},out=(g,c=GR)=>{P(g,'M10 5H4V31H10',null,YE,2.6);P(g,'M33 18L22 8v6H10v8H22v6Z',c)};
const small=(g,c,o)=>{P(g,o?'M25 5H22V19H25':'M28 5H22V19H28',null,o?YE:'#fff',1.8);P(g,o?'M36 12L30 6v4H25v4H30v4Z':c==RE?'M24 12L30 6v4h6v4H30v4Z':'M36 12L30 6v4H25v4H30v4Z',c)};
const bell=(g,x=0,y=0,k=1,c=YE)=>at(g,x,y,k,()=>{g.save();g.translate(20,17);g.rotate(.25);P(g,'M0-12c-8 0-8 8-9 14l-3 5H12L9 2C8-4 8-12 0-12Z',c);C(g,0,9,3,c);g.restore()});
const sun=(g,x,y,r,c=YE)=>{for(let i=0;i<12;i++){const a=i/12*6.2832;P(g,`M${x+Math.cos(a)*r*1.25} ${y+Math.sin(a)*r*1.25}L${x+Math.cos(a)*r*1.8} ${y+Math.sin(a)*r*1.8}`,null,c,1.8)}C(g,x,y,r,c)};
const moon=(g,x,y,r,c=BL)=>{g.beginPath();g.arc(x,y,r,-1.9,2.2);g.arc(x-r*.45,y-r*.2,r*.95,1.95,-1.55,true);g.closePath();g.fillStyle=c;g.fill()};
const chip=(g,t)=>{for(const y of [6,29])for(let i=0;i<6;i++)P(g,`M${6+i*4.8} ${y-3}v4`,null,LG,1.6);box(g,2,6,32,23,2,'#6c6c6c');B(g,t,18,17,t.length>4?7.4:10,'#fff')};
const spk=(g,x=0)=>{P(g,`M${3+x} 13h7l9-9V32l-9-9h-7Z`,LG);P(g,`M${23+x} 13c3 3 3 7 0 10M${27+x} 9c6 6 6 12 0 18`,null,BL,2.4)};
const phone=(g,c='#e8e8e8',f='#222')=>{box(g,10,2,17,32,3,c);g.fillStyle=f;g.fillRect(12,6,13,23);C(g,18.5,31.5,1.3,f)};
const redo=g=>{P(g,'M20 14a7 7 0 1 1 9 3',null,BL,2.6);P(g,'M16 13l8-3-1 8Z',BL)};
const x=(g,a,b,r=4,c=RE)=>P(g,`M${a-r} ${b-r}L${a+r} ${b+r}M${a+r} ${b-r}L${a-r} ${b+r}`,null,c,3);
const plugs=g=>{box(g,2,3,32,8,1.5,'#2d6f9e');for(let i=0;i<5;i++)C(g,7+i*5,7,1.3,'#bfe6ff')};
const om=(g,two=1)=>{C(g,14,17,9,null,YE,2.8);if(two)B(g,'2',30,8,12,'#fff');B(g,'OMNEO',18,32,8,'#fff')};
const key=(g,t)=>{P(g,'M3 6H20L34 15V29H3Z','#4a4a4a');B(g,t,16,19,15,'#fff')};
const wave=g=>P(g,'M3 12C7-4 11-4 14 10S21 24 25 8 31 2 33 6',null,BL,2.4),shake=(g,n)=>{P(g,'M4 6h4v4h4v4',null,'#fff',1.8);if(n>1)P(g,'M1 12h4v4h4v4',null,'#fff',1.8)};
const IC={
 setup:g=>{gear(g,12,12,10,LG);gear(g,24,24,10.5,LG)},net:g=>{box(g,2,3,32,30,2,LG);P(g,'M7 27V14h5V9h12v5h5V27Z','#1d1d1d');for(let i=0;i<6;i++)P(g,`M${10.5+i*3} 27v-4`,null,YE,1.6);C(g,5.5,6,1.6,YE);C(g,30.5,6,1.6,GR)},
 name:g=>{g.save();g.translate(18,18);g.rotate(.7);box(g,-15,-7,28,14,3,BL);B(g,'DBP',-3,0,9.5,'#fff');C(g,10,0,2,'#000');g.restore()},dhcp:g=>{B(g,'DHCP',18,6,10.5,'#fff');box(g,2,13,32,20,2,PK);B(g,'192.16',17,23,8.5,'#201030')},
 ip:g=>{P(g,'M18 34C8 22 5 18 5 13a13 11 0 0 1 26 0c0 5-3 9-13 21Z',OR);B(g,'IP',18,14,12,'#fff')},mask:g=>{B(g,'255.x.x',18,6,9,'#fff');P(g,'M2 15c6-2 10 0 16 2 6-2 10-4 16-2 0 10-4 15-9 15-4 0-5-5-7-5s-3 5-7 5C6 30 2 25 2 15Z',BL);C(g,11,21,3,'#000');C(g,25,21,3,'#000')},
 gate:g=>{P(g,'M3 18H28',null,GR,3);P(g,'M25 12l8 6-8 6Z',GR);box(g,13,3,9,30,4.5,null,'#fff',2)},dns:g=>{box(g,4,4,28,28,2,BL);P(g,'M4 8h28',null,'#bfe6ff',2);B(g,'DNS',18,20,11,'#fff')},dom:g=>{C(g,20,14,12,null,BL,2);P(g,'M8 14h24M20 2c-8 8-8 16 0 24M20 2c8 8 8 16 0 24',null,BL,1.6);B(g,'.com',14,31,11,'#fff')},
 mac:g=>chip(g,'MAC'),offers:g=>{plugs(g);C(g,11,24,8,LG);C(g,25,24,8,LG);C(g,11,24,3.6,'#333');C(g,25,24,3.6,'#333')},dbpoff:g=>{box(g,2,8,32,20,3,'#4a4a4a');for(const [a,b] of [[14,14],[22,14],[14,22],[22,22]])box(g,a-3.4,b-3,6.8,6,1.5,YE);for(const [t,a,b] of [['A',6,14],['B',30,14],['C',6,22],['D',30,22]])B(g,t,a,b,5.5,'#fff')},
 auxoff:g=>{om(g);P(g,'M12 17h12',null,GR,3);P(g,'M22 11l8 6-8 6Z',GR)},assign:g=>{box(g,2,4,32,28,2,'#e8e8e8');g.fillStyle=RE;g.fillRect(2,4,32,6);g.fillStyle=GR;g.fillRect(2,26,32,6);B(g,'OM01',18,18,10,'#222')},
 service:g=>{P(g,'M8 18L4 6M14 17L12 3M24 18l8-13',null,LG,2.6);box(g,2,15,32,7,3.5,RE);P(g,'M8 22l-4 9M26 22l6 9',null,LG,2.6)},tone:g=>{at(g,0,12,1,()=>wave(g));B(g,'500Hz',18,6,10,'#fff')},test:g=>{box(g,5,4,26,30,2,'#c79a35');box(g,8,8,20,23,1,'#fff');for(const [y,c] of [[13,GR],[19,RE],[25,RE]]){C(g,12,y,1.8,c);P(g,`M16 ${y}h9`,null,'#888',1.6)}},
 ureset:g=>{C(g,12,14,6,LG);P(g,'M2 32c0-12 20-12 20 0Z',LG);at(g,3,9,1,()=>redo(g))},freset:g=>{P(g,'M2 32V10h4l1 8 6-5v5l6-5v19Z',LG);at(g,3,9,1,()=>redo(g))},auth:g=>{P(g,'M18 2L32 9v14L18 34 4 23V9Z',YE);box(g,11,16,14,11,1.5,'#fff');P(g,'M13.5 16v-4c0-6 9-6 9 0v4',null,'#fff',2.4)},
 rpin:g=>{P(g,'M14 5L26 11v11L14 32 2 22V11Z',YE);box(g,8.5,17,11,9,1.5,'#fff');P(g,'M10.5 17v-3c0-5 7-5 7 0v3',null,'#fff',2);C(g,31,10,4,GR);C(g,31,22,4,RE)},pin:g=>{box(g,2,24,32,10,1,null,'#fff',1.6);B(g,'***-',18,31,12,BL);box(g,11,11,14,10,1.5,'#fff');P(g,'M13.5 11V8c0-6 9-6 9 0v3',null,'#fff',2.2)},
 modes:g=>{at(g,0,4,.78,()=>key(g,'A'));tri(g)},keyA:g=>key(g,'A'),keyB:g=>key(g,'B'),keyC:g=>key(g,'C'),keyD:g=>key(g,'D'),audio:g=>spk(g),headset:g=>head(g),
 side:g=>{at(g,0,0,.8,()=>head(g));g.fillStyle='#000';xlr(g,28,27,7.5);P(g,'M9 14h12',null,BL,2.4)},sideJ:g=>{at(g,0,0,.8,()=>head(g));at(g,18,18,.5,()=>jack(g,LG))},sideB:g=>{at(g,0,0,.8,()=>head(g));at(g,18,16,.55,()=>bt(g))},echo:g=>{head(g);x(g,18,23,4);P(g,'M18 15V9M14 10h8',null,YE,2)},
 mic:g=>mic(g,LG,18),micsel:g=>{mic(g);tri(g)},gain:g=>{mic(g);wedge(g);xlr(g,27,25,8)},gainJ:g=>{mic(g);wedge(g);at(g,18,16,.55,()=>jack(g,LG))},gainB:g=>{mic(g);wedge(g);at(g,18,15,.55,()=>bt(g))},hot:g=>mic(g,OR,18),
 gate2:g=>{mic(g);P(g,'M12 3h8l6 6h10',null,GR,2.4);xlr(g,27,25,8)},gate2J:g=>{mic(g);P(g,'M12 3h8l6 6h10',null,GR,2.4);at(g,18,16,.55,()=>jack(g,LG))},gate2B:g=>{mic(g);P(g,'M12 3h8l6 6h10',null,GR,2.4);at(g,18,15,.55,()=>bt(g))},
 mtype:g=>{at(g,-2,8,.8,()=>mic(g));xlr(g,16,10,8);tri(g)},allow:g=>{mic(g);small(g,RE);x(g,16,27,4)},kill:g=>{mic(g);small(g,BL);x(g,16,27,4)},aux:g=>jack(g),auxmode:g=>{jack(g);tri(g)},ingain:g=>{inn(g);lev(g);P(g,'M9 18L20 8v6H32v8H20v6Z',PK)},outgain:g=>{out(g);lev(g);P(g,'M33 18L22 8v6H10v8H22v6Z',GR)},
 stereo:g=>{at(g,0,0,.75,()=>jack(g));P(g,'M16 26h20M22 14v20M31 14v20M16 32h20',null,'#fff',1.4);C(g,31,20,2.6,YE);C(g,22,31,2.6,YE)},btlev:g=>{at(g,-5,0,1,()=>bt(g));wedge(g)},omlev:g=>{om(g);P(g,'M8 17l6-5v10ZM29 17l-6-5v10ZM12 17h12',PK);P(g,'M29 17l-6-5v10ZM20 17h4',GR,GR)},
 mixer:g=>{P(g,'M8 2v32M18 2v32M28 2v32M2 8h32M2 18h32M2 28h32',null,LG,1.6);C(g,18,8,3.6,YE);C(g,28,18,3.6,YE);C(g,8,28,3.6,YE)},hslr:g=>head(g,BL,BL),hsl:g=>head(g,BL,'#777'),hsr:g=>head(g,'#777',BL),toic:g=>{plugs(g);P(g,'M18 34L7 23h6V13h10v10h6Z',GR)},auxout:g=>{jack(g);small(g,GR,1)},omout:g=>{om(g);P(g,'M12 17h12',null,GR,3);P(g,'M22 11l8 6-8 6Z',GR)},btout:g=>{at(g,-6,0,1,()=>bt(g));small(g,GR,1)},
 fromic:g=>{box(g,2,25,32,8,1.5,'#2d6f9e');for(let i=0;i<5;i++)C(g,7+i*5,29,1.3,'#bfe6ff');P(g,'M18 24L8 14h6V3h8v11h6Z',GR)},omin:g=>{C(g,14,18,9,null,YE,2.8);P(g,'M6 18l7-6v12Z',PK);P(g,'M31 18l-8-6v12Z',GR);P(g,'M12 18h12',null,GR,2.4);B(g,'2',30,7,12,'#fff')},
 calls:g=>{bell(g);P(g,'M6 24c0 4 2 7 6 9M1 24c0 6 4 10 9 12',null,'#fff',1.8)},beep:g=>{bell(g);P(g,'M6 24c0 4 2 7 6 9M1 24c0 6 4 10 9 12',null,'#fff',1.8)},vib:g=>{bell(g,3,2,.95);shake(g,2)},belloff:g=>{bell(g,2,0,.9);x(g,8,28,4)},bell1:g=>{bell(g,4,2,.9);shake(g,1)},bell2:g=>{bell(g,4,2,.9);shake(g,2)},
 info:g=>{C(g,18,18,15.5,BL);C(g,18,10.5,2.6,'#fff');P(g,'M14 16h5.5v11M14 27h10',null,'#fff',3.4)},ver:g=>chip(g,'Ver X.X'),boot:g=>chip(g,'BOOT'),dsp:g=>chip(g,'DSP'),omn:g=>chip(g,'OMNEO'),sn:g=>{B(g,'SN 045',18,6,9.5,'#fff');for(let i=0;i<11;i++){g.fillStyle='#fff';g.fillRect(3+i*2.8,12,i%3?1.2:2,22)}},rev:g=>{box(g,2,3,32,30,1.5,'#1d9c6a');P(g,'M5 28h8l5-6h12M5 22h6l4-4M30 28h-9',null,'#7fe8bd',1.4);B(g,'Rev A',18,11,10,'#fff')},
 bt:g=>bt(g),btoff:g=>bt(g,'#8a8a8a'),pair:g=>{P(g,'M2 18h32',null,BL,2.4);g.save();g.translate(18,18);g.rotate(.75);box(g,-15,-5,15,10,5,'#000','#fff',2.6);box(g,0,-5,15,10,5,'#000','#fff',2.6);P(g,'M-5 0h10',null,'#fff',2.4);g.restore()},phone:g=>phone(g),
 display:g=>sun(g,18,18,8.5),dmode:g=>{sun(g,13,18,6);tri(g)},bright:g=>{sun(g,14,20,6.5);wedge(g)},saver:g=>{moon(g,21,14,12);for(const [a,b,r] of [[8,14,4.5],[14,28,5]]){g.beginPath();for(let i=0;i<10;i++){const w=i/10*6.2832-1.57,q=i%2?r*.42:r;g.lineTo(a+Math.cos(w)*q,b+Math.sin(w)*q)}g.closePath();g.fillStyle=YE;g.fill()}},flip:g=>{g.save();g.translate(15,18);g.rotate(-.6);box(g,-11,-11,22,22,3,'#7c6414');for(const a of [-5,5])for(const b of [-5,5])box(g,a-4,b-4,8,8,1.5,YE);g.restore();P(g,'M29 5c6 8 6 18-1 25',null,'#fff',2.2);P(g,'M24 7l6-5 2 8Z','#fff')},
 sun1:g=>sun(g,18,18,8),sun2:g=>sun(g,18,18,5),moon:g=>moon(g,17,18,13),xlr:g=>xlr(g),jackS:g=>jack(g),typA:g=>{mic(g);B(g,'A',27,18,20,BL)},typE:g=>{mic(g);B(g,'E',27,18,20,YE)},typD:g=>{mic(g);B(g,'D',27,18,20,PK)},auxin:g=>inn(g),auxo:g=>out(g),grid:g=>{for(let i=0;i<2;i++)for(let j=0;j<3;j++)C(g,11+i*13,6+j*12,3.8,[YE,BL,LG,YE,BL,LG][i+j*2])}};
/* status icons: [background, drawing] */
const wh='#fff',ST={i1:['#34c08c',g=>B(g,'1',18,18,29,wh)],i1m:['#d95b35',g=>B(g,'1',18,18,29,wh)],i1w:['#e9c21c',g=>B(g,'1···',18,18,17,'#000')],i1o:['#333',g=>B(g,'1',18,18,29,wh)],i2:['#34c08c',g=>B(g,'2',18,18,28,wh)],i2w:['#e9c21c',g=>B(g,'2···',18,18,17,'#000')],
 xlr:['#333',g=>xlr(g,18,18,13)],xlre:['#d95b35',g=>xlr(g,18,18,13)],bt:['#333',g=>bt(g,null)],vlo:['#333',g=>{bell(g,4,3,.85,wh);shake(g,1)}],vhi:['#333',g=>{bell(g,4,3,.85,wh);shake(g,2)}],hsx:['#333',g=>{head(g,'#888','#888');x(g,18,17,4,wh)}],hs:['#333',g=>head(g,'#888','#888')],hsok:['#333',g=>{head(g,BL,BL);P(g,'M13 17l4 4 7-8',null,wh,2.6)}],phx:['#333',g=>{phone(g,'#999','#333');x(g,18.5,17,3.6,wh)}],ph:['#333',g=>phone(g,'#999','#333')],phok:['#333',g=>{phone(g,BL,'#333');P(g,'M14 17l3.5 4 5.5-7',null,wh,2.4)}],cww:['#a93df0',g=>B(g,'CWW',18,18,13.5,wh)],cwwo:['#555',g=>B(g,'CWW',18,18,13.5,wh)],hot:['#333',g=>mic(g,OR,18)]};
const icon=(g,n,x0,y0,s=36)=>{const f=IC[n];if(f)at(g,x0,y0,s/36,()=>{g.beginPath();f(g)})};
const stat=(g,n,x0,y0,s=26)=>{const q=ST[n];if(!q)return;box(g,x0,y0,s,s,2,q[0]);at(g,x0+1.5,y0+1.5,(s-3)/36,()=>q[1](g))};
/* ---- pieces ---- */
const header=(g,v)=>{g.fillStyle='#222';g.fillRect(0,0,240,30);let a=5;for(const i of v.hd||[]){icon(g,i,a,3,24);a+=31}P(g,`M${a+1} 11l4 4-4 4Z`,'#999');tx(g,v.title,a+9,16,v.title.length>14&&a>60?17:20,'#eee','left',F,240-a-12)};
const bar=(g,x0,y0,w,v,o={})=>{const n=40,k=w/n;for(let i=0;i<n;i++){const on=i<v*n,q=i/n;g.fillStyle=o.pur?(on?PU:'#2c1040'):o.col&&q>=.85?(on?'#ff5a3c':'#401712'):o.col&&q>=.55?(on?YE:'#3d2f0a'):on?(i<v*n*.6?'#9ff0cf':GR):'#0c3b2a';g.fillRect(x0+i*k,y0,k-1.4,o.h||20)}};
const toggle=(g,x0,y0,on,a,dim)=>{rr(g,x0,y0,160,27,13.5);g.save();g.clip();g.fillStyle=on?'#444':'#bdbdbd';g.fillRect(x0,y0,80,27);g.fillStyle=on?'#bdbdbd':'#444';g.fillRect(x0+80,y0,80,27);g.restore();C(g,x0+42,y0+13.5,5,null,on?'#fff':'#000',2);P(g,`M${x0+118} ${y0+8}v11`,null,on?'#000':'#fff',2);if(a)box(g,x0-3,y0-3,166,33,16.5,null,PU,3)};
const row=(g,r,i,v)=>{const y=30+i*53,c=y+26,sel=i==v.sel,a=sel&&v.act;if(i)P(g,`M12 ${y}H230`,null,'#2a2a2a',1);if(sel){a?P(g,`M0 ${c-15}L8 ${c}L0 ${c+15}Z`,PU):(g.fillStyle=PU,g.fillRect(0,y,4,53))}
 icon(g,r.ic,12,y+8);const w=r.w;if(!w)return;
 if(w.k=='tog')toggle(g,70,c-14,w.v,a);
 else if(w.k=='bar'){bar(g,72,c-10,160,w.v,{col:w.col});if(w.mark!=null)for(const [d,q] of [[-15,4],[15,-4]])P(g,`M${72+160*w.mark-3} ${c+d}h6l-3 ${q}Z`,CY);if(a)box(g,67,c-14,170,28,4,null,PU,2.6)}
 else if(w.k=='go'){box(g,104,c-13,92,26,13,'#444');P(g,`M141 ${c-3}h9v-5l10 8-10 8v-5h-9Z`,'#fff')}
 else if(w.k=='tri'){w.ic.forEach((n,j)=>icon(g,n,83+j*53,y+3,28));for(let j=0;j<3;j++){g.fillStyle=j==w.v?'#c4c4c4':'#444';g.fillRect(72+j*53,y+38,51,5)}if(a)box(g,68,y+34,165,13,6,null,PU,2.4)}
 else if(w.k=='spin'){box(g,68,c-16,164,32,16,'#000',a?PU:'#444',2.4);tx(g,w.v??'',79,c+1,18,w.dim?'#aaa':CY,'left',M,118);for(const q of [-1,1])P(g,`M${209} ${c+q*3}h16l-8 ${q*8}Z`,a?PU:'#555')}
 else if(w.k=='txt'){const s=w.s||17,f=w.lab?F:M;if(w.cur!=null&&a){g.font=`${s}px ${f}`;const pre=w.parts?w.parts.slice(0,w.cur).join(w.j)+(w.cur?w.j:''):w.v.slice(0,w.cur),one=w.parts?w.parts[w.cur]:w.v[w.cur]||' ',x0=64+g.measureText(pre).width,ww=g.measureText(one).width;box(g,x0-2,c-13,ww+4,26,4,w.hot||null,PU,2)}tx(g,w.v,64,c+1,s,w.gray?'#aaa':CY,'left',f,172)}
 else if(w.k=='box'){box(g,62,c-14,172,28,4,'#000',a?PU:'#444',2);tx(g,w.v,148,c+1,17,'#aaa','center',M,164)}
 else if(w.k=='mix')w.ic.forEach((n,j)=>{const x0=70+j*41;icon(g,n,x0+4,y+17,29);g.fillStyle=w.v[j]?'#c4c4c4':'#444';g.fillRect(x0+3,y+7,31,5);if(a&&j==w.cur)box(g,x0-1,y+3,40,46,4,null,PU,2.4)})};
const tile=(g,i,k,o)=>{const pl=o.mode=='pl',x0=i%2?122:0,y0=i>1?106:0,W=118,H=104,oy=o.oy||0;g.save();g.translate(x0,y0+oy);
 const c=k.col||COL[pl?(k.c=='null'?'null':'opl'):k.c]||'#444';
 if(pl){const q=26,fl=(a,b)=>[i%2?W-a:a,i>1?H-b:b];const pt=[fl(0,q),fl(44,0),fl(W,0),fl(W,H-q),fl(W-44,H),fl(0,H)];g.beginPath();pt.forEach((p,n)=>n?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle=k.call?'#0a2f8c':c;g.fill();if(k.talk){const t=[fl(0,0),fl(40,0),fl(0,24)];g.beginPath();t.forEach((p,n)=>n?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle='#ff5a3c';g.fill()}}
 else{rr(g,0,0,W,H,6);g.save();g.clip();g.fillStyle=k.call?'#fff':c;g.fillRect(0,0,W,H);if(k.lis){g.fillStyle='#2bb673';g.fillRect(0,0,W,9);g.fillStyle='#000';g.fillRect(0,9,W,1.4)}if(k.talk){g.fillStyle='#ff5a3c';g.fillRect(0,H-9,W,9);g.fillStyle='#000';g.fillRect(0,H-10.4,W,1.4)}g.restore()}
 if(k.sc){box(g,2,2,W-4,H-4,6,'#1a1a1a',PU,3);for(const q of [-1,1])P(g,`M96 ${q<0?18:H-18}h16l-8 ${q*7}Z`,PU)}
 const vol=k.vol!=null;tx(g,k.a,W/2,H/2+(k.mute?(i>1?-6:6):0),25,k.sc?CY:k.type?'#fff':k.call&&pl?'#fff':'#000','center',F,W-8);
 if(k.mute){g.fillStyle='#4a1c17';g.fillRect(5,i>1?H-23:5,W-10,20);tx(g,'MUTED',W/2,i>1?H-12:16,14,'#f2d5d0','center')}
 if(vol){g.fillStyle='#062';g.fillStyle='#04110d';g.fillRect(3,i>1?1:H-24,W-6,23);bar(g,5,i>1?3:H-22,W-10,k.vol,{col:1,h:19})}
 g.restore()};
const plain=(g,v)=>{g.fillStyle='#0b0b0b';g.fillRect(0,0,240,240);g.setLineDash([5,4]);box(g,4,4,232,232,4,null,'#777',1.4);g.setLineDash([]);tx(g,v.title,14,22,18,'#fff','left','Barlow,sans-serif',212);let y=48;for(const [i,l] of (v.items||[]).entries()){if(i==v.sel){box(g,9,y-12,222,24,3,'#3a3a3a')}tx(g,l,16,y+1,17,i==v.sel?'#fff':'#bbb','left','Barlow,sans-serif',206);y+=25}for(const l of v.lines||[]){tx(g,l,14,y,16,'#ddd','left','Barlow,sans-serif',212);y+=21}tx(g,'Text only: not pictured in the manual',120,226,12.5,'#999','center','Barlow,sans-serif',222)};
const btn=(g,t,y,on,ck)=>{box(g,24,y,192,27,13.5,'#444',on?PU:null,2.6);if(ck){C(g,45,y+13.5,9,GR);P(g,`M40 ${y+13}l4 5 6-8`,null,'#fff',2.4)}tx(g,t,ck?130:120,y+14,18,'#eee','center',M)};
const eight=(g,x0,y0,s,c)=>{const p=(a,b)=>[x0+a*s,y0+b*s];g.beginPath();[[.28,0],[.72,0],[1,.28],[1,.72],[.72,1],[.28,1],[0,.72],[0,.28]].map(q=>p(...q)).forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fillStyle=c;g.fill()};
const pop=(g,p)=>{g.fillStyle='rgba(0,0,0,.72)';g.fillRect(0,0,240,240);
 if(p.k=='ok'){box(g,28,90,184,58,6,'#000',YE,4);if(p.ic)icon(g,p.ic,38,102);tx(g,p.t,p.t.length>4?112:122,120,p.t.length>4?22:23,'#fff','center');if(p.n==null)p.done?(C(g,184,119,16,GR),P(g,'M176 119l6 7 11-13',null,'#fff',3)):(eight(g,168,103,33,'#0b5e40'),box(g,177,112,15,15,1,null,'#fff',2),P(g,'M180 118l4 5 9-12',null,'#fff',2.4));else{eight(g,168,103,33,GR);B(g,String(p.n),184.5,120,20,'#fff')}}
 else if(p.k=='vol'){box(g,28,70,184,86,6,'#000','#2b4a63',4);icon(g,p.ic||'audio',38,80);tx(g,p.t,200,98,22,'#fff','right');bar(g,40,124,160,p.v,{col:1,h:20})}
 else if(p.k=='mute'){box(g,80,66,80,78,6,'#000','#ff5a3c',4);icon(g,'audio',100,86);P(g,'M98 126L140 86',null,'#ff5a3c',3)}
 else if(p.k=='page'){box(g,36,66,168,82,6,'#000',CY,4);icon(g,'grid',46,76,28);tx(g,'Select Setup',82,92,17,'#fff','left',F,116);box(g,70,112,100,25,12,'#000',PU,2.4);tx(g,p.t,80,125,16,p.cur?GR:CY,'left',M,66);for(const q of [-1,1])P(g,`M152 ${125+q*2}h12l-6 ${q*7}Z`,PU)}
 else if(p.k=='in'){box(g,8,60,224,90,6,'#000',CY,4);stat(g,'cww',18,72,34);tx(g,'Incoming Call',62,90,19,'#fff','left',M,164);tx(g,p.t,18,128,21,'#fff')}
 else if(p.k=='btns'){box(g,8,58,224,p.b.length*37+62,6,'#000',p.c||YE,4);icon(g,p.ic,18,68);tx(g,p.t,58,87,19,'#fff','left',F,166);p.b.forEach((t,i)=>btn(g,t,110+i*37,i==p.i,p.ck==i))}
 else if(p.k=='msg'){box(g,8,58,224,38+p.l.length*27,6,'#000',p.c||GR,4);icon(g,p.ic,18,68);tx(g,p.t,58,87,19,'#fff','left',M,166);p.l.forEach((t,i)=>tx(g,t,18,120+i*26,20,'#fff','left',F,206))}
 else if(p.k=='ask'){box(g,8,58,224,140,6,'#000',YE,4);icon(g,'phone',18,66);tx(g,'Phone Call',58,85,21,'#fff','left',M);tx(g,p.t,38,124,19,'#fff','left',F,170);eight(g,20,148,32,'#ff5a3c');x(g,36,164,5,'#fff');tx(g,'Answer?',116,165,21,'#fff','center',M);eight(g,186,148,32,GR);P(g,'M196 164l5 6 9-12',null,'#fff',3)}
 else if(p.k=='pair'){box(g,6,58,228,92,6,'#000',CY,4);icon(g,'pair',16,68);tx(g,'Pairing...',58,87,20,'#fff','left',M);bar(g,18,116,204,p.v,{pur:1,h:22})}};
const cww=(g,v)=>{g.fillStyle='rgba(0,0,0,.5)';g.fillRect(0,0,240,214);const b=(x0,t,c)=>{g.fillStyle=c;g.fillRect(x0,170,118,40);tx(g,t,x0+59,195,20,'#eee','center')};b(0,'CLEAR',v.clr?'#c23a28':'#5a1c14');b(122,'REPLY',v.rep?'#0f9c66':'#06482f');box(g,12,34,218,140,5,'#7a3cb4');box(g,16,64,210,106,4,'#000');tx(g,'CWW',22,49,19,'#fff');v.calls.forEach((c,i)=>{const y=82+i*35;if(i==v.i){g.fillStyle='#2c1840';g.fillRect(17,y-17,208,34)}tx(g,`${v.off+i+1}: ${c}`,26,y,20,i==v.i&&v.rep?GR:'#fff')});for(const y of [100,136])P(g,`M26 ${y}h188`,null,'#333',1)};
const test=(g,v)=>{const L=v.on||{};const k=(t,x0,y0,pt)=>{g.beginPath();pt.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle='#444';g.fill();tx(g,t,x0,y0,24,L[t]==1?'#fff':L[t]==2?'#ff3b30':'#000','center')};k('A',58,124,[[0,104],[40,86],[118,86],[118,142],[82,160],[0,160]]);k('B',182,124,[[122,86],[200,86],[240,104],[240,160],[158,160],[122,142]]);k('C',58,204,[[0,166],[82,166],[118,184],[118,240],[40,240],[0,222]]);k('D',182,204,[[158,166],[240,166],[240,222],[200,240],[122,240],[122,184]]);
 for(const [q,x0] of [['ac',0],['bd',240]]){C(g,x0,46,30,L[q]?PU:'#444');if(L[q+'d'])P(g,x0?`M205 ${L[q+'d']>0?26:66}l-9 ${L[q+'d']>0?10:-10}h18Z`:`M35 ${L[q+'d']>0?66:26}l-9 ${L[q+'d']>0?-10:10}h18Z`,BL)}
 eight(g,48,0,48,'#ff5a3c');P(g,'M58 24l8-8h18v16H66Z',null,L.clr?'#fff':'#5c1a0c',2.4);x(g,75,24,3.5,L.clr?'#fff':'#5c1a0c');eight(g,144,0,48,GR);box(g,157,13,21,21,1,null,L.sel?'#fff':'#05523a',2.4);P(g,'M162 22l5 6 12-15',null,L.sel?'#fff':'#05523a',2.8);P(g,'M120 26L154 64v16H86V64Z','#444');bell(g,106,38,.78,L.call?'#fff':'#111')};
const paint=(g,v)=>{g.fillStyle='#000';g.fillRect(0,0,240,240);
 if(v.t=='home'){if(v.hd)header(g,v);const oy=v.hd?32:0;v.keys.forEach((k,i)=>tile(g,i,k,{mode:v.mode,oy}));if(v.dim){for(let i=0;i<4;i++)if(!v.keys[i].sc&&!v.keys[i].type){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(i%2?122:0,(i>1?106:0)+oy,118,104)}}if(v.mode=='pl'&&v.call){const p=[[120,78],[162,105],[120,132],[78,105]];g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fillStyle='#0a2f8c';g.fill();bell(g,104,90,.8,'#cfe4ff')}
  if(!v.hd)(v.ic||[]).forEach(([n,s])=>stat(g,n,s*30+1,213));if(v.cww)cww(g,v.cww)}
 else if(v.t=='grid'){header(g,v);v.items.forEach((n,i)=>{const x0=i%2?122:0,y0=30+(i>>1)*70;icon(g,(v.off||[]).includes(n)?n+'off':n,x0+36,y0+11,48);if(i==v.sel)box(g,x0+5,y0+4,108,62,3,null,(v.off||[]).includes(n)?'#777':PU,3)})}
 else if(v.t=='list'){header(g,v);v.rows.forEach((r,i)=>row(g,r,i,v));if(v.scr){g.fillStyle=CY;g.fillRect(237,30+210*v.scr[0],3,210*(v.scr[1]-v.scr[0]))}}
 else if(v.t=='offers'){header(g,v);v.rows.forEach((r,i)=>{const y=34+i*103;if(i==v.sel){g.fillStyle=PU;v.act?P(g,`M0 ${y+34}l8 16-8 16Z`,PU):g.fillRect(0,y,4,100)}icon(g,r.ic,12,y+32);box(g,58,y+10,178,80,5,'#000',i==v.sel&&v.act?PU:'#444',2.4);r.l.length>1?r.l.forEach((t,j)=>tx(g,t,64,y+34+j*34,21,CY)):tx(g,r.l[0],64,y+51,20,'#ccc','left',M,150);for(const q of [-1,1])P(g,`M212 ${y+50+q*21}h18l-9 ${q*9}Z`,i==v.sel&&v.act?PU:'#555');if(r.ok){C(g,221,y+50,8,GR);P(g,`M217 ${y+50}l3 3.5 5-6.5`,null,'#fff',2)}})}
 else if(v.t=='text')plain(g,v);else if(v.t=='test')test(g,v);else if(v.t=='saver')tx(g,'RTS',120,120,40,'#ddd','center');
 if(v.pop)pop(g,v.pop);if(v.dimmed){g.fillStyle=`rgba(0,0,0,${v.dimmed})`;g.fillRect(0,0,240,240)}};
const draw=(g,w,h,v)=>{g.save();g.scale(w/240,h/240);if(v.flip){g.translate(240,240);g.rotate(Math.PI)}paint(g,v);g.restore()};
/* figure 7.2 (keypanel mode) and 7.1 (party line mode) of the manual */
const start=()=>({t:'home',mode:'kp',keys:[{a:'N001',c:'pp'},{a:'PL01',c:'pl'},{a:'N004',c:'pp'},{a:'----',c:'null'}],ic:[['i1',0],['xlre',2],['vlo',4],['hsx',5],['phx',6]]});
return {draw,start,icon,IC,ST}})();
