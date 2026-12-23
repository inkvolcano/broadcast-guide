/* The touchscreen pages that DJI shows: control center (manual p. 21), storage (p. 18) and the live view on the front screen (product photo).
 Used on the 3D model and in the practice screen. Drawn on a 1000 x 563 board; positions are measured from those pictures, and so are the texts and numbers. */
const ACTION_UI=(()=>{
const R=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const F=(c,t,x,y,z,al,col,w)=>{c.font=`600 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign=al||'left';c.textBaseline='middle';c.fillStyle=col||'#fff';w?c.fillText(t,x,y,w):c.fillText(t,x,y)};
const dot=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const on=f=>(c,w,h)=>{c.save();c.scale(w/1000,h/563);c.fillStyle='#000';c.fillRect(0,0,1000,563);c.strokeStyle=c.fillStyle='#fff';c.lineCap='round';f(c);c.restore()};
/* front screen, 563 x 563. The picture behind the icons is left out, only its blue is kept */
const face=c=>{const g=c.createLinearGradient(0,0,0,563);g.addColorStop(0,'#183d6e');g.addColorStop(1,'#4a7dbb');c.fillStyle=g;R(c,0,0,563,563,12);c.fill();c.fillStyle=c.strokeStyle='#fff';
 R(c,35,36,60,41,8);c.fill();dot(c,81,50,20,'#1d4376');dot(c,81,50,16,'#fff');dot(c,81,50,11,'#1d4376');dot(c,81,50,5,'#fff');F(c,'1h03m',118,57,54,'left','#fff',123);
 c.lineWidth=5;R(c,470,33,59,44,9);c.stroke();c.fillStyle='#fff';R(c,478,40,43,30,4);c.fill();R(c,462,46,6,18,3);c.fill();
 R(c,33,258,67,46,7);c.fill();c.fillStyle='#234c82';c.beginPath();c.moveTo(60,270);c.lineTo(79,281);c.lineTo(60,292);c.closePath();c.fill();
 c.fillStyle='#fff';for(const [y,x] of [[267,504],[294,488]]){c.fillRect(462,y-3,69,6);dot(c,x,y,13,'#2a548b');dot(c,x,y,9.5,'#fff')}
 c.fillStyle='#fff';R(c,33,483,46,43,6);c.fill();c.beginPath();c.moveTo(84,504);c.lineTo(104,486);c.lineTo(104,523);c.closePath();c.fill();dot(c,115,506,3,'#fff');
 F(c,'4K30/RS/UW',281,506,60,'center','#fff',266);c.fillStyle='#3a5274';R(c,450,473,83,66,14);c.fill();F(c,'1.0x',491.5,506,46,'center','#fff',62)};
const front=(c,w)=>{c.save();c.scale(w/563,w/563);face(c);c.restore()};
const live=on(c=>{c.translate(218.5,0);face(c)});
/* tile centres and size as on p. 21 */
const X=[143.5,381,618.5,856],Y=[144,388],Z=200,D='#121414';
const icon=[
 c=>{c.beginPath();c.ellipse(0,-20,16.5,20.5,0,0,7);c.fill();c.beginPath();c.moveTo(-43,41);c.lineTo(-43,31);c.bezierCurveTo(-43,0,43,0,43,31);c.lineTo(43,41);c.closePath();c.fill()},
 c=>{R(c,-48,-42,97,84,11);c.fill();F(c,'QS',0,1,74,'center',D,64)},
 c=>{dot(c,0,0,23.5,'#fff');c.lineWidth=8;for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*41,Math.sin(a)*41);c.lineTo(Math.cos(a)*45,Math.sin(a)*45);c.stroke()}},
 c=>{c.beginPath();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;c.lineTo(Math.cos(a)*45,Math.sin(a)*45)}c.closePath();c.moveTo(23,0);c.arc(0,0,22,0,Math.PI*2);c.closePath();c.fill('evenodd')},
 c=>{c.lineWidth=9;R(c,-16,-16,32,32,8);c.stroke();for(const s of [0,Math.PI]){c.save();c.rotate(s);c.beginPath();c.arc(0,0,44,-2.95,-.85);c.stroke();c.beginPath();c.moveTo(-58,-4);c.lineTo(-31,-4);c.lineTo(-45,14);c.closePath();c.fill();c.restore()}},
 c=>{R(c,-42,-9,84,57,9);c.fill();c.lineWidth=9;c.beginPath();c.arc(0,-26,16,Math.PI,0);c.lineTo(16,-14);c.moveTo(-16,-26);c.lineTo(-16,-14);c.stroke();c.fillStyle=D;R(c,-5,10,11,19,3);c.fill()},
 c=>{c.beginPath();c.moveTo(-4,-44);c.lineTo(40,-44);c.quadraticCurveTo(48,-44,48,-36);c.lineTo(48,34);c.quadraticCurveTo(48,42,40,42);c.lineTo(4,42);c.quadraticCurveTo(-6,42,-7,27);c.lineTo(5,19);c.lineTo(-7,10);c.lineTo(-7,0);c.lineTo(-22,-4);c.closePath();c.fill();dot(c,3,-19,7,D);c.lineWidth=7;for(const r of [22,40]){c.beginPath();c.arc(-20,6,r,2.5,3.8);c.stroke()}},
 c=>{R(c,-43,-43,86,86,7);c.fill();dot(c,20,-17,8,D);c.fillStyle=c.strokeStyle=D;c.lineWidth=5;c.lineJoin='round';c.beginPath();c.moveTo(-27,23);c.lineTo(-12,-3);c.lineTo(5,21);c.lineTo(14,8);c.lineTo(23,23);c.closePath();c.fill();c.stroke()}];
const control=on(c=>{for(let i=0;i<8;i++){c.fillStyle=D;R(c,X[i%4]-Z/2,Y[i>>2]-Z/2,Z,Z,46);c.fill();c.save();c.translate(X[i%4],Y[i>>2]);c.fillStyle=c.strokeStyle='#fff';icon[i](c);c.restore()}c.fillStyle='#343536';R(c,425,526,150,12,6);c.fill()});
const ringed=(c,x,y,a,col)=>{c.lineCap='butt';c.lineWidth=14;c.strokeStyle=col;c.beginPath();c.arc(x,y,98,0,7);c.stroke();c.strokeStyle='#fff';c.beginPath();c.arc(x,y,98,-Math.PI/2,-Math.PI/2+a*Math.PI/180);c.stroke()};
const storage=on(c=>{dot(c,468,28,10,'#343536');dot(c,530,28,10,'#fff');F(c,'2024.07.03 02:30 PM',499.5,103,50,'center','#8e9090',339);
 c.save();R(c,50,151,290,352,27);c.clip();c.fillStyle='#17191a';c.fillRect(50,151,290,352);c.fillStyle='#262829';c.fillRect(50,151,290,88);c.restore();F(c,'Internal',195,195,46,'center','#8e9090',120);ringed(c,195,371,44,'#474849');F(c,'8.0GB',195,344,50,'center','#fff',96);F(c,'47.8GB',195,394,34,'center','#7b7d7e',78);
 c.strokeStyle='#ffcb00';c.lineWidth=6;R(c,376,154,284,346,25);c.stroke();c.save();R(c,387,166,262,323,15);c.clip();c.fillStyle='#313638';c.fillRect(387,166,262,323);c.fillStyle='#ffcb00';c.fillRect(387,166,262,73);c.restore();F(c,'SD Card',518,203,46,'center','#000',119);ringed(c,518,363,71,'#5c5d60');F(c,'2.5GB',518,352,50,'center','#fff',95);F(c,'14.7GB',518,401,34,'center','#8a8c8d',74);
 c.fillStyle='#17191a';R(c,697,151,253,352,27);c.fill();F(c,'Storage',823,325,46,'center','#fff',118);c.fillStyle='#343536';R(c,432,528,135,12,6);c.fill()});
const T=a=>a.map(([i,x,y,w,h])=>[i,x/10,y/5.63,w/10,h/5.63]);
return {live,front,control,storage,
 /* touch areas in % of the screen: id of the menu item, x, y, w, h */
 liveHot:T([['timeleft',236,15,240,85],['battery',663,15,100,85],['playback',236,235,105,95],['image',663,235,100,95],['mode',236,460,105,90],['params',362,460,290,90],['zoom',663,460,100,90]]),
 controlHot:T(['custom','quick','bright','settings','orient','lock','voice','front'].map((n,i)=>[n,X[i%4]-Z/2,Y[i>>2]-Z/2,Z,Z])),
 storageHot:T([['internal',50,151,290,352],['card',373,151,290,352],['format',697,151,253,352]])};
})();
