/* The touchscreen pages that DJI shows: live view (manual p. 11), control menu (p. 15) and the live view on the front screen (product photo).
 Used on the 3D model and in the practice screen. Drawn on a 1000 x 563 board; positions are measured from those pictures, and so are the texts and numbers.
 The manual prints the live view in dark on white. The icons are white here, as in the product photo. */
const ACTION_UI=(()=>{
const R=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const F=(c,t,x,y,z,al,col,w)=>{c.font=`600 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign=al||'left';c.textBaseline='middle';c.fillStyle=col||'#fff';w?c.fillText(t,x,y,w):c.fillText(t,x,y)};
const dot=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const on=f=>(c,w,h)=>{c.save();c.scale(w/1000,h/563);c.fillStyle='#000';c.fillRect(0,0,1000,563);c.strokeStyle=c.fillStyle='#fff';c.lineCap='round';f(c);c.restore()};
const sdcard=(c,x,y,w,h,z,ink)=>{c.fillStyle='#fff';c.beginPath();c.moveTo(x+w*.3,y);c.lineTo(x+w-5,y);c.quadraticCurveTo(x+w,y,x+w,y+5);c.lineTo(x+w,y+h-5);c.quadraticCurveTo(x+w,y+h,x+w-5,y+h);c.lineTo(x+5,y+h);c.quadraticCurveTo(x,y+h,x,y+h-5);c.lineTo(x,y+h*.28);c.closePath();c.fill();F(c,'SD',x+w/2,y+h*.53,z,'center',ink,w*.72)};
const cam=(c,x,y,w,h,ink)=>{c.fillStyle='#fff';const b=w*.66;R(c,x,y,b,h,6);c.fill();c.beginPath();c.moveTo(x+b+w*.08,y+h/2);c.lineTo(x+w,y+h*.12);c.lineTo(x+w,y+h*.88);c.closePath();c.fill()};
const play=(c,x,y,w,h,ink)=>{c.fillStyle='#fff';R(c,x,y,w,h,8);c.fill();c.fillStyle=ink;c.beginPath();c.moveTo(x+w*.4,y+h*.27);c.lineTo(x+w*.7,y+h/2);c.lineTo(x+w*.4,y+h*.73);c.closePath();c.fill()};
const slide=(c,x,w,y1,k1,y2,k2,ink)=>{for(const [y,q] of [[y1,k1],[y2,k2]]){c.fillStyle='#fff';c.fillRect(x,y-3,w,6);dot(c,q,y,12,ink);dot(c,q,y,8.5,'#fff')}};
/* front screen, 563 x 563. The picture behind the icons is left out, only its colors are kept */
const front=(c,w)=>{c.save();c.scale(w/563,w/563);const g=c.createLinearGradient(0,0,0,563);g.addColorStop(0,'#4a5442');g.addColorStop(.5,'#6b6a45');g.addColorStop(1,'#4a3829');c.fillStyle=g;c.fillRect(0,0,563,563);c.fillStyle=c.strokeStyle='#fff';
 sdcard(c,42,30,57,63,40,'#4a5442');F(c,'40:36',126,63,62,'left','#fff',116);
 c.fillStyle=c.strokeStyle='#fff';c.save();c.translate(402,64);c.scale(.58,.58);icon[6](c,'#56604a');c.restore();
 c.fillStyle=c.strokeStyle='#fff';c.lineWidth=5;R(c,467,39,64,50,9);c.stroke();R(c,455,55,7,18,3);c.fill();R(c,475,46,48,36,4);c.fill();
 play(c,34,258,71,51,'#6b6a45');slide(c,458,72,268,501,297,484,'#6b6a45');cam(c,34,480,75,47);
 F(c,'4K60/RS',281.5,504,62,'center','#fff',191);c.fillStyle='#2c241c';R(c,428,471,107,68,14);c.fill();F(c,'1.0x',481.5,505,58,'center','#fff',82);c.restore()};
const live=on(c=>{sdcard(c,31,35,41,45,28,'#000');F(c,'04:15',90,57,52,'left','#fff',81);
 c.strokeStyle=c.fillStyle='#fff';c.lineWidth=4;R(c,929,40,43,34,6);c.stroke();R(c,920,50,6,15,2);c.fill();R(c,942,46,24,23,2);c.fill();
 play(c,26,262,51,36,'#000');slide(c,921,51,270,953,290,940,'#000');cam(c,26,487,53,34);
 F(c,'1080P30',503,504,52,'center','#fff',130);c.fillStyle='#6d6e70';R(c,892,481,82,48,9);c.fill();F(c,'1.0x',933,505,50,'center','#fff',60)});
/* tile centres and size as on p. 15 */
const X=[143.5,381,618.5,856],Y=[144,388],Z=200,D='#121414';
const icon=[
 c=>{c.beginPath();c.ellipse(0,-20,16.5,20.5,0,0,7);c.fill();c.beginPath();c.moveTo(-43,41);c.lineTo(-43,31);c.bezierCurveTo(-43,0,43,0,43,31);c.lineTo(43,41);c.closePath();c.fill()},
 c=>{R(c,-48,-42,97,84,11);c.fill();F(c,'QS',0,1,74,'center',D,64)},
 c=>{dot(c,0,0,23.5,'#fff');c.lineWidth=8;for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*41,Math.sin(a)*41);c.lineTo(Math.cos(a)*45,Math.sin(a)*45);c.stroke()}},
 c=>{c.beginPath();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;c.lineTo(Math.cos(a)*45,Math.sin(a)*45)}c.closePath();c.moveTo(23,0);c.arc(0,0,22,0,Math.PI*2);c.closePath();c.fill('evenodd')},
 c=>{c.lineWidth=9;R(c,-16,-16,32,32,8);c.stroke();for(const s of [0,Math.PI]){c.save();c.rotate(s);c.beginPath();c.arc(0,0,44,-2.95,-.85);c.stroke();c.beginPath();c.moveTo(-58,-4);c.lineTo(-31,-4);c.lineTo(-45,14);c.closePath();c.fill();c.restore()}},
 c=>{R(c,-42,-9,84,57,9);c.fill();c.lineWidth=9;c.beginPath();c.arc(0,-26,16,Math.PI,0);c.lineTo(16,-14);c.moveTo(-16,-26);c.lineTo(-16,-14);c.stroke();c.fillStyle=D;R(c,-5,10,11,19,3);c.fill()},
 (c,d=D)=>{c.beginPath();c.moveTo(-4,-44);c.lineTo(40,-44);c.quadraticCurveTo(48,-44,48,-36);c.lineTo(48,34);c.quadraticCurveTo(48,42,40,42);c.lineTo(4,42);c.quadraticCurveTo(-6,42,-7,27);c.lineTo(5,19);c.lineTo(-7,10);c.lineTo(-7,0);c.lineTo(-22,-4);c.closePath();c.fill();dot(c,3,-19,7,d);c.lineWidth=7;for(const r of [22,40]){c.beginPath();c.arc(-20,6,r,2.5,3.8);c.stroke()}},
 c=>{R(c,-43,-43,86,86,7);c.fill();dot(c,20,-17,8,D);c.fillStyle=c.strokeStyle=D;c.lineWidth=5;c.lineJoin='round';c.beginPath();c.moveTo(-27,23);c.lineTo(-12,-3);c.lineTo(5,21);c.lineTo(14,8);c.lineTo(23,23);c.closePath();c.fill();c.stroke()}];
const control=on(c=>{for(let i=0;i<8;i++){c.fillStyle=D;R(c,X[i%4]-Z/2,Y[i>>2]-Z/2,Z,Z,46);c.fill();c.save();c.translate(X[i%4],Y[i>>2]);c.fillStyle=c.strokeStyle='#fff';icon[i](c);c.restore()}c.fillStyle='#343536';R(c,425,526,150,12,6);c.fill()});
const T=a=>a.map(([i,x,y,w,h])=>[i,x/10,y/5.63,w/10,h/5.63]);
return {live,front,control,
 /* touch areas in % of the screen: id of the menu item, x, y, w, h */
 liveHot:T([['timeleft',15,15,225,90],['battery',875,15,115,90],['playback',10,235,110,95],['image',880,235,110,95],['mode',10,460,110,90],['params',400,460,205,90],['zoom',865,460,125,90]]),
 controlHot:T(['custom','quick','bright','settings','orient','lock','voice','front'].map((n,i)=>[n,X[i%4]-Z/2,Y[i>>2]-Z/2,Z,Z]))};
})();
