/* The touchscreen pages that the manual draws: live view (p. 13), shooting parameters (p. 14), control center (p. 16) and storage (p. 18).
 Used on the 3D model and in the practice screen. Drawn on a 1000 x 563 board; positions are measured from those pictures, and so are the texts and numbers. */
const NANO_UI=(()=>{
const R=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const F=(c,t,x,y,z,al,col,w)=>{c.font=`600 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign=al||'left';c.textBaseline='middle';c.fillStyle=col||'#fff';w?c.fillText(t,x,y,w):c.fillText(t,x,y)};
const dot=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const on=f=>(c,w,h)=>{c.save();c.scale(w/1000,h/563);c.fillStyle='#000';c.fillRect(0,0,1000,563);c.strokeStyle=c.fillStyle='#fff';c.lineCap='round';f(c);c.restore()};
const video=(c,x,y,s,col)=>{c.fillStyle=col||'#fff';R(c,x,y,45*s,41*s,7*s);c.fill();c.beginPath();c.moveTo(49*s+x,20*s+y);c.lineTo(61*s+x,5*s+y);c.quadraticCurveTo(67*s+x,3*s+y,67*s+x,9*s+y);c.lineTo(67*s+x,32*s+y);c.quadraticCurveTo(67*s+x,38*s+y,61*s+x,36*s+y);c.closePath();c.fill()};
const live=on(c=>{
 R(c,35,43,75,40,10);c.fill();dot(c,90,63,19,'#000');dot(c,90,63,14,'#fff');dot(c,90,63,9,'#000');F(c,'3h15m',127,63,57,'left','#fff',126);
 R(c,37,256,71,52,9);c.fill();c.fillStyle='#000';c.beginPath();c.moveTo(63,269);c.lineTo(85,282);c.lineTo(63,295);c.closePath();c.fill();
 video(c,37,479,1.12);
 c.lineWidth=5;R(c,883,38,70,51,10);c.stroke();c.fillStyle='#fff';R(c,955,52,8,20,3);c.fill();F(c,'100',918,64,44,'center','#fff',52);
 for(const [y,x] of [[268,932],[296,915]]){c.fillStyle='#fff';c.fillRect(887,y-3,73,6);dot(c,x,y,14,'#000');dot(c,x,y,10.5,'#fff')}
 F(c,'4K60/RS/W',499,502,60,'center','#fff',233)});
const params=on(c=>{
 c.fillStyle='#333536';R(c,436,29,129,14,7);c.fill();c.fillStyle='#17191a';for(const [x,w] of [[27,282],[693,281]]){R(c,x,33,w,106,24);c.fill()}
 video(c,138,64,.95);
 F(c,'RS',766,87,50,'center','#d0d2d2');F(c,'Wide',876,87,50,'center','#d0d2d2');c.fillStyle='#4a4d4e';c.fillRect(808,64,3,46);
 F(c,'Resolution',496,115,50,'center','#d0d2d2',208);
 F(c,'2.7k/4:3',210,225,84,'center','#fff',228);F(c,'4k/16:9',496,225,84,'center','#ffc800',205);F(c,'4k/4:3',757,225,84,'center','#fff',182);
 c.fillStyle='#4a4d4e';c.fillRect(46,302,899,6);
 [['24',178],['25',335],['30',492],['48',650],['50',810]].forEach(([t,x])=>F(c,t,x,385,84,'center',t=='30'?'#ffc800':'#fff',68));
 F(c,'Recommended FPS (60 Hz) : 50',496,496,55,'center','#d0d2d2',590);
 c.strokeStyle='#c8caca';c.lineWidth=5;c.beginPath();c.arc(930,508,26,0,7);c.stroke();F(c,'i',930,509,38,'center','#c8caca')});
/* tile centres and size as on p. 16 */
const X=[150,383,616,850],Y=[165,399],Z=200,D='#121414';
const icon=[
 c=>{dot(c,-2,-27,19,'#fff');c.fillStyle='#fff';c.beginPath();c.moveTo(-50,43);c.quadraticCurveTo(-54,6,2,6);c.lineTo(10,6);c.lineTo(10,43);c.closePath();c.fill();dot(c,34,25,33,D);dot(c,34,25,27,'#fff');c.fillStyle=D;c.fillRect(18,21,32,8);c.fillRect(30,9,8,32)},
 c=>{R(c,-48,-50,97,45,11);c.fill();dot(c,24,-27,14,D);c.lineWidth=9;R(c,-44,14,89,33,8);c.stroke()},
 c=>{R(c,-43,-51,86,102,20);c.fill();c.strokeStyle=D;c.lineWidth=6;for(const [x,l] of [[-26,3],[-13,7],[0,11],[13,7],[26,3]]){c.beginPath();c.moveTo(x,-29-l);c.lineTo(x,-29+l);c.stroke()}F(c,'MIC',0,15,52,'center',D,68)},
 c=>{c.beginPath();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;c.lineTo(Math.cos(a)*49,Math.sin(a)*49)}c.closePath();c.moveTo(23,0);c.arc(0,0,23,0,Math.PI*2);c.closePath();c.fill('evenodd')},
 c=>{dot(c,0,0,26,'#fff');c.lineWidth=8;for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*42,Math.sin(a)*42);c.lineTo(Math.cos(a)*48,Math.sin(a)*48);c.stroke()}},
 c=>{R(c,-42,-9,84,57,9);c.fill();c.lineWidth=9;c.beginPath();c.arc(0,-26,16,Math.PI,0);c.lineTo(16,-14);c.moveTo(-16,-26);c.lineTo(-16,-14);c.stroke();c.fillStyle=D;R(c,-5,10,11,19,3);c.fill()},
 c=>{c.beginPath();c.moveTo(-4,-44);c.lineTo(40,-44);c.quadraticCurveTo(48,-44,48,-36);c.lineTo(48,34);c.quadraticCurveTo(48,42,40,42);c.lineTo(4,42);c.quadraticCurveTo(-6,42,-7,27);c.lineTo(5,19);c.lineTo(-7,10);c.lineTo(-7,0);c.lineTo(-22,-4);c.closePath();c.fill();dot(c,3,-19,7,D);c.lineWidth=7;for(const r of [22,40]){c.beginPath();c.arc(-20,6,r,2.5,3.8);c.stroke()}},
 c=>{R(c,-53,-43,69,64,9);c.fill();c.beginPath();c.moveTo(24,-20);c.lineTo(46,-36);c.quadraticCurveTo(52,-38,52,-32);c.lineTo(52,8);c.lineTo(24,8);c.closePath();c.fill();c.fillStyle=D;R(c,-28,-1,95,54,16);c.fill();c.fillStyle='#fff';R(c,-20,7,79,39,12);c.fill();F(c,'AUTO',19,27,38,'center',D,66)}];
const control=on(c=>{dot(c,460,33,12.5,'#fff');dot(c,538,33,12.5,'#343536');for(let i=0;i<8;i++){c.fillStyle=D;R(c,X[i%4]-Z/2,Y[i>>2]-Z/2,Z,Z,46);c.fill();c.save();c.translate(X[i%4],Y[i>>2]);c.fillStyle=c.strokeStyle='#fff';icon[i](c);c.restore()}c.fillStyle='#343536';R(c,436,524,129,14,7);c.fill()});
const storage=on(c=>{dot(c,460,32,12.5,'#343536');dot(c,540,32,12.5,'#fff');
 for(const [x,w,t,v,t2,e] of [[46,289,'Nano','52.3G','107.6',Math.PI/2],[371,289,'SD Card','31.5G','116.1',0]]){const m=x+w/2,g=c.createLinearGradient(0,96,0,469);g.addColorStop(0,'#6a6d71');g.addColorStop(.25,'#4a4c4f');g.addColorStop(1,'#33363a');c.fillStyle=g;R(c,x,96,w,373,26);c.fill();const i=c.createLinearGradient(0,187,0,465);i.addColorStop(0,'#1f2123');i.addColorStop(1,'#0a0b0b');c.fillStyle=i;R(c,x+5,187,w-10,277,22);c.fill();F(c,t,m,143,48,'center');
  c.strokeStyle='#474849';c.lineWidth=18;c.beginPath();c.arc(m,328,95,0,7);c.stroke();c.strokeStyle='#ffce2e';c.beginPath();c.arc(m,328,95,-Math.PI/2,e);c.stroke();F(c,v,m,310,54,'center','#fff',100);F(c,t2,m,365,38,'center','#7b7d7e')}
 for(const [y,h,a] of [[96,170,['Export to','SD card']],[301,168,['Storage']]]){c.fillStyle='#17191a';R(c,694,y,260,h,28);c.fill();a.forEach((t,i)=>F(c,t,824,y+h/2+(i-(a.length-1)/2)*48,48,'center','#cfd1d1'))}
 c.fillStyle='#343536';R(c,437,526,128,14,7);c.fill()});
const T=a=>a.map(([i,x,y,w,h])=>[i,x/10,y/5.63,w/10,h/5.63]);
return {live,params,control,storage,
 /* touch areas in % of the screen: id of the menu item, x, y, w, h */
 liveHot:T([['storage',15,15,250,95],['playback',15,235,115,100],['mode',15,455,120,95],['battery',855,15,130,95],['image',860,235,125,95],['params',345,450,310,100]]),
 paramsHot:T([['prerec',27,33,282,106],['eis',693,33,281,106],['res',60,170,880,115],['fps',60,325,880,115]]),
 controlHot:T(['custom','button','wmic','settings','bright','lock','voice','auto'].map((n,i)=>[n,X[i%4]-Z/2,Y[i>>2]-Z/2,Z,Z])),
 storageHot:T([['internal',46,96,289,373],['card',371,96,289,373],['export',694,96,260,170],['format',694,301,260,168]])};
})();
