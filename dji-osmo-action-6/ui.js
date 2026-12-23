/* The touchscreen pages that the manual draws: live view (p. 15), shooting parameters (p. 16), control center (p. 18) and storage (p. 20).
 Used on the 3D model and in the practice screen. Drawn on a 1000 x 563 board; positions are measured from those pictures, and so are the texts and numbers. */
const ACTION_UI=(()=>{
const R=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const F=(c,t,x,y,z,al,col,w)=>{c.font=`600 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign=al||'left';c.textBaseline='middle';c.fillStyle=col||'#fff';w?c.fillText(t,x,y,w):c.fillText(t,x,y)};
const dot=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const on=f=>(c,w,h)=>{c.save();c.scale(w/1000,h/563);c.fillStyle='#000';c.fillRect(0,0,1000,563);c.strokeStyle=c.fillStyle='#fff';c.lineCap='round';f(c);c.restore()};
const video=(c,x,y,s,col)=>{c.fillStyle=col||'#fff';R(c,x,y,45*s,41*s,7*s);c.fill();c.beginPath();c.moveTo(49*s+x,20*s+y);c.lineTo(61*s+x,5*s+y);c.quadraticCurveTo(67*s+x,3*s+y,67*s+x,9*s+y);c.lineTo(67*s+x,32*s+y);c.quadraticCurveTo(67*s+x,38*s+y,61*s+x,36*s+y);c.closePath();c.fill()};
const live=on(c=>{
 R(c,36,40,58,39,8);c.fill();dot(c,82,52,20,'#000');dot(c,82,52,15,'#fff');dot(c,82,52,10,'#000');dot(c,82,52,5,'#fff');F(c,'1h53m',115,59,54,'left','#fff',116);
 R(c,35,262,64,48,8);c.fill();c.fillStyle='#000';c.beginPath();c.moveTo(59,275);c.lineTo(78,286);c.lineTo(59,297);c.closePath();c.fill();
 video(c,35,487,1);
 c.lineWidth=5;R(c,891,41,63,46,9);c.stroke();c.fillStyle='#fff';R(c,955,55,7,18,3);c.fill();F(c,'100',922,65,38,'center','#fff',46);
 c.fillStyle='#fff';for(const [y,x] of [[273,936],[298,920]]){c.fillRect(896,y-3,64,6);dot(c,x,y,13,'#000');dot(c,x,y,9.5,'#fff')}
 F(c,'F2.8',960,402,52,'right');F(c,'4K30/RS/W',500,511,60,'center','#fff',232);
 c.lineWidth=2.5;R(c,898,485,61,57,15);c.stroke();F(c,'1x',928,513,44,'center')});
const params=on(c=>{
 c.fillStyle='#333536';R(c,451,25,102,11,5);c.fill();c.fillStyle='#17191a';for(const [x,w] of [[35,315],[384,236],[654,314]]){R(c,x,59,w,84,18);c.fill()}
 video(c,169,86,.75,'#d0d2d2');
 c.strokeStyle='#e4e6e6';c.lineWidth=4;R(c,484,81,18,40,5);c.stroke();c.fillStyle='#4a4d4e';c.fill();c.strokeStyle='#a9abab';R(c,505,99,16,22,5);c.stroke();c.beginPath();c.arc(508,95,14,-1.3,-.1);c.stroke();
 F(c,'RS',750,102,42,'center','#d0d2d2');F(c,'Wide',854,102,42,'center','#d0d2d2');c.fillStyle='#4a4d4e';c.fillRect(792,85,3,34);
 F(c,'2.7K/4:3',221,281,74,'center','#fff',226);F(c,'4K/16:9',502,281,74,'center','#ffc800',206);F(c,'4K/4:3',760,281,74,'center','#fff',183);
 const g=c.createLinearGradient(220,0,785,0);g.addColorStop(0,'#0000');g.addColorStop(.5,'#5a5c5d');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(220,348,565,6);
 [['48',160],['50',333],['60',503],['100',685],['120',880]].forEach(([t,x])=>F(c,t,x,419,74,'center',t=='60'?'#ffc800':'#fff',t.length>2?92:67));
 c.strokeStyle='#c8caca';c.lineWidth=4;c.beginPath();c.arc(947,509,20,0,7);c.stroke();F(c,'i',947,510,30,'center','#c8caca')});
/* tile centres and size as on p. 18 */
const X=[150,383,617,851],Y=[165,399],Z=201,D='#121414';
const icon=[
 c=>{dot(c,-2,-27,19,'#fff');c.fillStyle='#fff';c.beginPath();c.moveTo(-50,43);c.quadraticCurveTo(-54,6,2,6);c.lineTo(10,6);c.lineTo(10,43);c.closePath();c.fill();dot(c,34,25,33,D);dot(c,34,25,27,'#fff');c.fillStyle=D;c.fillRect(18,21,32,8);c.fillRect(30,9,8,32)},
 c=>{R(c,-48,-42,97,84,11);c.fill();F(c,'QS',0,1,74,'center',D,64)},
 c=>{c.save();c.rotate(-.5);c.lineWidth=11;for(const [x,y] of [[-25,-22],[-11,-35],[4,-37],[19,-29]]){c.beginPath();c.moveTo(x,y);c.lineTo(x*.8,10);c.stroke()}R(c,-26,-6,46,50,16);c.fill();c.lineWidth=12;c.beginPath();c.moveTo(14,30);c.lineTo(38,4);c.stroke();c.restore();c.strokeStyle='#9b9d9d';c.lineWidth=8;for(const r of [20,38]){c.beginPath();c.arc(22,-20,r,-1.35,-.25);c.stroke()}},
 c=>{c.beginPath();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;c.lineTo(Math.cos(a)*49,Math.sin(a)*49)}c.closePath();c.moveTo(23,0);c.arc(0,0,23,0,Math.PI*2);c.closePath();c.fill('evenodd')},
 c=>{c.lineWidth=9;R(c,-16,-16,32,32,8);c.stroke();for(const s of [0,Math.PI]){c.save();c.rotate(s);c.beginPath();c.arc(0,0,44,-2.95,-.85);c.stroke();c.beginPath();c.moveTo(-58,-4);c.lineTo(-31,-4);c.lineTo(-45,14);c.closePath();c.fill();c.restore()}},
 c=>{R(c,-42,-9,84,57,9);c.fill();c.lineWidth=9;c.beginPath();c.arc(0,-26,16,Math.PI,0);c.lineTo(16,-14);c.moveTo(-16,-26);c.lineTo(-16,-14);c.stroke();c.fillStyle=D;R(c,-5,10,11,19,3);c.fill()},
 c=>{c.beginPath();c.moveTo(-4,-44);c.lineTo(40,-44);c.quadraticCurveTo(48,-44,48,-36);c.lineTo(48,34);c.quadraticCurveTo(48,42,40,42);c.lineTo(4,42);c.quadraticCurveTo(-6,42,-7,27);c.lineTo(5,19);c.lineTo(-7,10);c.lineTo(-7,0);c.lineTo(-22,-4);c.closePath();c.fill();dot(c,3,-19,7,D);c.lineWidth=7;for(const r of [22,40]){c.beginPath();c.arc(-20,6,r,2.5,3.8);c.stroke()}},
 c=>{c.fillStyle='#9b9d9d';R(c,-49,-54,98,22,8);c.fill();R(c,-49,22,98,22,8);c.fill();c.fillStyle=D;c.fillRect(-52,-43,104,76);c.fillStyle='#fff';R(c,-49,-35,98,59,8);c.fill();c.fillStyle=D;c.beginPath();c.moveTo(-31,11);c.lineTo(-10,-20);c.lineTo(6,2);c.lineTo(16,-9);c.lineTo(32,11);c.closePath();c.fill()}];
const control=on(c=>{dot(c,461,32,12.5,'#fff');dot(c,540,32,12.5,'#343536');for(let i=0;i<8;i++){c.fillStyle=D;R(c,X[i%4]-Z/2,Y[i>>2]-Z/2,Z,Z,46);c.fill();c.save();c.translate(X[i%4],Y[i>>2]);c.fillStyle=c.strokeStyle='#fff';icon[i](c);c.restore()}c.fillStyle='#343536';R(c,436,524,129,14,7);c.fill()});
const storage=on(c=>{dot(c,469,28,10,'#343536');dot(c,530,28,10,'#fff');F(c,'2025.09.11',425,95,46,'center','#8e9090',170);F(c,'20:23',612,95,46,'center','#8e9090',90);
 for(const [x,w,t,v,a,b,col] of [[47,292,'Internal','50.0GB','#ffde66','#d9ae1c','#0b0b0b'],[373,290,'SD Card','119.0GB','#5e6166','#33363a','#b9bbbd']]){const g=c.createLinearGradient(0,152,0,506);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;R(c,x,152,w,354,28);c.fill();const i=c.createLinearGradient(0,238,0,502);i.addColorStop(0,'#1f2123');i.addColorStop(1,'#0a0b0b');c.fillStyle=i;R(c,x+4,238,w-8,264,24);c.fill();F(c,t,x+w/2,197,46,'center',col);c.strokeStyle='#474849';c.lineWidth=17;c.beginPath();c.arc(x+w/2,372,97,0,7);c.stroke();F(c,v,x+w/2,352,46,'center','#fff',126);F(c,v,x+w/2,402,31,'center','#7b7d7e',84)}
 c.fillStyle='#17191a';R(c,697,152,254,354,28);c.fill();F(c,'Format',824,330,46,'center','#cfd1d1');c.fillStyle='#343536';R(c,449,531,102,11,5);c.fill()});
const T=a=>a.map(([i,x,y,w,h])=>[i,x/10,y/5.63,w/10,h/5.63]);
return {live,params,control,storage,
 /* touch areas in % of the screen: id of the menu item, x, y, w, h */
 liveHot:T([['storage',15,15,235,95],['playback',15,235,115,100],['mode',15,460,115,95],['battery',865,15,125,95],['image',865,235,125,95],['aperture',835,360,155,75],['params',330,465,340,90],['zoom',865,460,125,95]]),
 paramsHot:T([['prerec',35,59,315,84],['aspect',384,59,236,84],['eis',654,59,314,84],['res',60,225,880,110],['fps',60,365,880,105]]),
 controlHot:T(['custom','quick','gesture','settings','orient','lock','voice','front'].map((n,i)=>[n,X[i%4]-Z/2,Y[i>>2]-Z/2,Z,Z])),
 storageHot:T([['internal',47,152,292,354],['card',373,152,290,354],['format',697,152,254,354]])};
})();
