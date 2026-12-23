/* The touchscreen pages that the manual draws: live view (p. 11), shooting mode (p. 11), shooting parameters (p. 14) and the two pages of the control center (p. 15).
 Used on the 3D model and in the practice screen. Drawn on a 1000 x 565 board; positions, texts and numbers are read from those pictures. */
const OSMO3602_UI=(()=>{
const R=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const F=(c,t,x,y,z,al,col,w)=>{c.font=`600 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign=al||'left';c.textBaseline='middle';c.fillStyle=col||'#fff';w?c.fillText(t,x,y,w):c.fillText(t,x,y)};
const dot=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const on=f=>(c,w,h)=>{c.save();c.scale(w/1000,h/565);c.fillStyle='#000';c.fillRect(0,0,1000,565);c.strokeStyle=c.fillStyle='#fff';c.lineCap='round';f(c);c.restore()};
const video=(c,x,y,s,col)=>{c.fillStyle=col||'#fff';R(c,x,y,45*s,41*s,7*s);c.fill();c.beginPath();c.moveTo(49*s+x,20*s+y);c.lineTo(61*s+x,5*s+y);c.quadraticCurveTo(67*s+x,3*s+y,67*s+x,9*s+y);c.lineTo(67*s+x,32*s+y);c.quadraticCurveTo(67*s+x,38*s+y,61*s+x,36*s+y);c.closePath();c.fill()};
const globe=(c,x,y,r,lw,col)=>{dot(c,x,y,r,col);c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();c.strokeStyle='#000';c.lineWidth=lw;for(const v of [0,1]){c.beginPath();c.ellipse(x,y,v?r*1.35:r*.46,v?r*.46:r*1.35,0,0,7);c.stroke()}c.restore()};
const live=on(c=>{
 R(c,45,29,54,65,8);c.fill();dot(c,72,53,20,'#000');dot(c,72,53,14.5,'#fff');F(c,'1h40m',127,62,56,'left','#fff',130);
 R(c,36,256,72,53,8);c.fill();c.fillStyle='#000';c.beginPath();c.moveTo(63,269);c.lineTo(84,282);c.lineTo(63,296);c.closePath();c.fill();
 globe(c,72,503,32,5,'#fff');
 c.strokeStyle='#fff';c.lineWidth=5;R(c,886,36,66,52,9);c.stroke();c.fillStyle='#fff';R(c,955,50,6,24,3);c.fill();F(c,'100',919,63,43,'center','#fff',50);
 for(const [y,x] of [[267,936],[297,917]]){c.fillStyle='#fff';c.fillRect(890,y-3,73,6);dot(c,x,y,14,'#000');dot(c,x,y,10.5,'#fff')}
 F(c,'8K30/W',500,504,60,'center','#fff',161);
 c.lineWidth=5.5;for(const s of [0,Math.PI]){c.save();c.translate(926,503);c.rotate(s);c.beginPath();c.arc(0,0,31,-2.75,-.35);c.stroke();c.beginPath();c.moveTo(22,-6);c.lineTo(41,-6);c.lineTo(32,8);c.closePath();c.fill();c.restore()}});
const mode=on(c=>{
 c.fillStyle='#17191a';R(c,246,29,507,80,18);c.fill();c.fillStyle='#f4f4f4';R(c,251,34,249,70,15);c.fill();F(c,'360°',376,70,54,'center','#0b0c0c',82);F(c,'Single Lens',628,70,54,'center','#9d9fa0',208);
 F(c,'Panoramic Video',500,200,62,'center','#fff',362);
 const g=(a,b,y0,y1)=>{const q=c.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q};
 c.fillStyle=g('#8c8c8c','#5c5c5c',325,435);c.beginPath();c.moveTo(161,325);c.quadraticCurveTo(222,337,283,325);c.quadraticCurveTo(291,325,291,333);c.lineTo(291,427);c.quadraticCurveTo(291,435,283,435);c.quadraticCurveTo(222,423,161,435);c.quadraticCurveTo(153,435,153,427);c.lineTo(153,333);c.quadraticCurveTo(153,325,161,325);c.closePath();c.fill();c.fillStyle='#1c1c1c';dot(c,256,359,13,'#1c1c1c');c.beginPath();c.moveTo(167,416);c.lineTo(199,364);c.lineTo(224,398);c.lineTo(234,385);c.lineTo(256,416);c.closePath();c.fill();
 globe(c,517,379,93,11,'#cfcfcf');
 c.fillStyle=g('#8c8c8c','#5c5c5c',307,443);c.beginPath();c.moveTo(792,315);c.bezierCurveTo(745,335,752,400,790,410);c.lineTo(860,410);c.quadraticCurveTo(872,398,874,383);c.bezierCurveTo(830,396,786,368,792,315);c.closePath();c.fill();R(c,781,410,84,10,5);c.fill();R(c,798,420,64,10,5);c.fill();R(c,760,432,84,11,5);c.fill();c.beginPath();c.moveTo(843,306);c.quadraticCurveTo(847,328,867,331);c.quadraticCurveTo(847,335,843,357);c.quadraticCurveTo(839,335,820,331);c.quadraticCurveTo(839,328,843,306);c.closePath();c.fill();
 c.fillStyle='#343536';R(c,435,525,129,15,7);c.fill()});
const params=on(c=>{
 c.fillStyle='#15171b';for(const x of [17,506]){R(c,x,44,467,99,24);c.fill()}c.fillStyle='#343536';R(c,429,11,132,15,7);c.fill();
 video(c,220,74,1,'#d0d2d2');F(c,'Resolution',496,195,56,'center','#d0d2d2',212);F(c,'Wide',740,95,56,'center','#d0d2d2',98);
 F(c,'6K',332,279,84,'center','#fff',74);F(c,'8K',496,279,84,'center','#f5c61a',74);c.fillStyle='#2b2d2e';c.fillRect(39,347,923,8);
 for(const [t,x,q] of [['24',70,'#6f7172'],['25',282,'#fff'],['30',494,'#f5c61a'],['48',707,'#fff'],['50',922,'#6f7172']])F(c,t,x,425,84,'center',q,70);
 F(c,'Recommended FPS (50 Hz):25',495,507,56,'center','#d0d2d2',577);dot(c,937,474,30,'#000');c.strokeStyle='#d0d2d2';c.lineWidth=5;c.beginPath();c.arc(937,474,27,0,7);c.stroke();F(c,'i',937,475,40,'center','#d0d2d2')});
/* tile centres and size as on p. 16 */
const X=[148,383,617,851],Y=[165,399],Z=201,D='#121414';
const icon1=[
 c=>{dot(c,-2,-27,19,'#fff');c.fillStyle='#fff';c.beginPath();c.moveTo(-50,43);c.quadraticCurveTo(-54,6,2,6);c.lineTo(10,6);c.lineTo(10,43);c.closePath();c.fill();dot(c,34,25,33,D);dot(c,34,25,27,'#fff');c.fillStyle=D;c.fillRect(18,21,32,8);c.fillRect(30,9,8,32)},
 c=>{R(c,-48,-42,97,84,11);c.fill();F(c,'QS',0,1,74,'center',D,64)},
 c=>{R(c,-43,-51,86,102,19);c.fill();c.fillStyle=D;[[-23,-28,17],[-10,-33,14],[0,-38,30],[12,-33,14],[24,-28,17]].forEach(([x,y,h])=>{R(c,x-3.5,-28-h/2,7,h,3);c.fill()});F(c,'MIC',0,16,56,'center',D,70)},
 c=>{c.beginPath();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;c.lineTo(Math.cos(a)*49,Math.sin(a)*49)}c.closePath();c.moveTo(23,0);c.arc(0,0,23,0,Math.PI*2);c.closePath();c.fill('evenodd')},
 c=>{c.lineWidth=9;R(c,-16,-16,32,32,8);c.stroke();for(const s of [0,Math.PI]){c.save();c.rotate(s);c.beginPath();c.arc(0,0,44,-2.95,-.85);c.stroke();c.beginPath();c.moveTo(-58,-4);c.lineTo(-31,-4);c.lineTo(-45,14);c.closePath();c.fill();c.restore()}},
 c=>{R(c,-42,-9,84,57,9);c.fill();c.lineWidth=9;c.beginPath();c.arc(0,-26,16,Math.PI,0);c.lineTo(16,-14);c.moveTo(-16,-26);c.lineTo(-16,-14);c.stroke();c.fillStyle=D;R(c,-5,10,11,19,3);c.fill()},
 c=>{R(c,-48,-42,97,84,11);c.fill();c.fillStyle=D;for(const x of [-37,37])for(const y of [-30,-10,10,30]){R(c,x-5,y-5.5,10,11,3);c.fill()}c.beginPath();c.moveTo(0,-29);c.lineTo(20,0);c.lineTo(0,29);c.lineTo(-20,0);c.closePath();c.fill()},
 c=>{c.save();c.rotate(-.5);c.lineWidth=11;for(const [x,y] of [[-25,-22],[-11,-35],[4,-37],[19,-29]]){c.beginPath();c.moveTo(x,y);c.lineTo(x*.8,10);c.stroke()}R(c,-26,-6,46,50,16);c.fill();c.lineWidth=12;c.beginPath();c.moveTo(14,30);c.lineTo(38,4);c.stroke();c.restore();c.strokeStyle='#9b9d9d';c.lineWidth=8;for(const r of [20,38]){c.beginPath();c.arc(22,-20,r,-1.35,-.25);c.stroke()}}],
icon2=[
 c=>{c.fillStyle='#9b9d9d';c.beginPath();c.arc(-13,-11,24,Math.PI/2,-Math.PI/2);c.closePath();c.fill();c.beginPath();c.arc(13,-11,24,-Math.PI/2,Math.PI/2);c.closePath();c.fill();c.fillStyle='#fff';R(c,-10,-53,20,68,4);c.fill();c.lineWidth=7;c.beginPath();c.arc(-6,-11,38,2.4,-1.75);c.stroke();c.beginPath();c.arc(6,-11,38,-1.4,.74);c.stroke();R(c,-43,21,86,41,9);c.fill();F(c,'OFF',0,43,36,'center',D,50)},
 c=>{c.beginPath();c.moveTo(-4,-44);c.lineTo(40,-44);c.quadraticCurveTo(48,-44,48,-36);c.lineTo(48,34);c.quadraticCurveTo(48,42,40,42);c.lineTo(4,42);c.quadraticCurveTo(-6,42,-7,27);c.lineTo(5,19);c.lineTo(-7,10);c.lineTo(-7,0);c.lineTo(-22,-4);c.closePath();c.fill();dot(c,3,-19,7,D);c.lineWidth=7;for(const r of [22,40]){c.beginPath();c.arc(-20,6,r,2.5,3.8);c.stroke()}},
 c=>{dot(c,0,8,45,'#fff');c.strokeStyle=D;c.lineWidth=8;c.beginPath();c.moveTo(0,-14);c.lineTo(0,12);c.lineTo(15,20);c.stroke();c.strokeStyle='#fff';c.lineWidth=8;c.beginPath();c.moveTo(-14,-47);c.quadraticCurveTo(0,-51,14,-47);c.stroke();c.strokeStyle='#9b9d9d';c.beginPath();c.moveTo(37,-34);c.lineTo(41,-30);c.stroke()},
 /* twist shot: a camera on a stick with two turn arrows */
 c=>{c.save();c.rotate(Math.PI/4);c.fillStyle='#cfd1d1';R(c,-51,-24,58,50,8);c.fill();dot(c,-23,1,17,D);dot(c,-23,1,10,'#cfd1d1');c.fillStyle='#9b9d9d';R(c,42,-7,20,15,5);c.fill();c.restore();c.lineCap='butt';for(const [q,l] of [[D,19],['#fff',9]]){c.strokeStyle=q;c.lineWidth=l;c.beginPath();c.moveTo(-28,46);c.quadraticCurveTo(6,48,18,26);c.stroke();c.beginPath();c.moveTo(38,-26);c.quadraticCurveTo(48,-4,28,14);c.stroke()}c.fillStyle='#fff';c.beginPath();c.moveTo(4,30);c.lineTo(22,8);c.lineTo(32,34);c.closePath();c.fill()},
 c=>{for(const [x,y,s] of [[-30,-27,1],[31,1,-1]]){dot(c,x,y,28,'#fff');c.fillStyle='#fff';R(c,x+s*8-8,y+30,16,26,5);c.fill();c.fillStyle=D;c.save();c.translate(x-s*15,y+7);c.rotate(-s*.35);c.beginPath();c.ellipse(0,0,8,12,0,0,7);c.fill();c.restore()}},
 c=>{dot(c,0,0,26,'#fff');c.lineWidth=8;for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*42,Math.sin(a)*42);c.lineTo(Math.cos(a)*49,Math.sin(a)*49);c.stroke()}},
 c=>{c.beginPath();c.moveTo(-18,-48);c.lineTo(32,-48);c.quadraticCurveTo(41,-48,41,-40);c.lineTo(41,40);c.quadraticCurveTo(41,48,33,48);c.lineTo(-33,48);c.quadraticCurveTo(-41,48,-41,40);c.lineTo(-41,-2);c.lineTo(-29,-14);c.lineTo(-29,-38);c.quadraticCurveTo(-29,-48,-18,-48);c.closePath();c.fill();c.fillStyle=D;for(const x of [-13,5,23]){R(c,x-4,-34,9,20,3);c.fill()}},
 c=>{c.beginPath();c.moveTo(-43,-24);c.lineTo(-22,-24);c.lineTo(10,-44);c.quadraticCurveTo(17,-46,17,-38);c.lineTo(17,38);c.quadraticCurveTo(17,46,10,44);c.lineTo(-22,24);c.lineTo(-43,24);c.quadraticCurveTo(-48,24,-48,17);c.lineTo(-48,-17);c.quadraticCurveTo(-48,-24,-43,-24);c.closePath();c.fill();c.lineWidth=7;for(const [r,a] of [[14,.8],[31,.95]]){c.beginPath();c.arc(20,0,r,-a,a);c.stroke()}}];
const page=(ic,n)=>on(c=>{dot(c,461,33,12.5,n?'#343536':'#fff');dot(c,539,33,12.5,n?'#fff':'#343536');for(let i=0;i<8;i++){c.fillStyle=D;R(c,X[i%4]-Z/2,Y[i>>2]-Z/2,Z,Z,46);c.fill();c.save();c.translate(X[i%4],Y[i>>2]);c.fillStyle=c.strokeStyle='#fff';ic[i](c);c.restore()}c.fillStyle='#343536';R(c,436,524,129,14,7);c.fill()});
const T=a=>a.map(([i,x,y,w,h])=>[i,x/10,y/5.65,w/10,h/5.65]),tiles=a=>T(a.map((n,i)=>[n,X[i%4]-Z/2,Y[i>>2]-Z/2,Z,Z]));
return {live,mode,params,control:page(icon1,0),control2:page(icon2,1),
 /* touch areas in % of the screen: id of the menu item, x, y, w, h */
 liveHot:T([['storageleft',15,12,260,100],['playback',15,232,120,100],['mode',15,453,115,100],['battery',865,12,125,100],['image',865,232,125,100],['params',330,453,340,100],['viewswitch',865,453,125,100]]),
 modeHot:T([['lens360',251,34,249,70],['single',503,34,245,70],['modepick',60,150,880,350]]),
 paramsHot:T([['prerec',17,44,467,99],['fov',506,44,467,99],['res',60,165,880,170],['fps',30,366,850,100],['recfps',180,472,630,75]]),
 controlHot:tiles(['custom','quick','wmic','settings','orient','lock','editing','gesture']),
 control2Hot:tiles(['protect','voice','timer','twist','earbuds','bright','store','volume'])};
})();
