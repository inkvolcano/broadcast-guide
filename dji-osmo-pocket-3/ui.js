/* The two touchscreen pictures that the manual draws: live view (p. 15) and control menu (p. 16). Used on the 3D model and in the practice screen. */
const POCKET_UI=(()=>{
const R=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const F=(c,t,x,y,z,al,col)=>{c.font=`600 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign=al||'left';c.textBaseline='middle';c.fillStyle=col||'#fff';c.fillText(t,x,y)};
/* drawn on a 1000 x 565 board */
const on=f=>(c,w,h)=>{c.save();c.scale(w/1000,h/565);c.fillStyle='#000';c.fillRect(0,0,1000,565);c.strokeStyle=c.fillStyle='#fff';c.lineCap='round';f(c);c.restore()};
const live=on(c=>{
 c.fillStyle='#fff';c.beginPath();c.moveTo(42,28);c.lineTo(76,28);c.quadraticCurveTo(84,28,84,36);c.lineTo(84,84);c.quadraticCurveTo(84,92,76,92);c.lineTo(32,92);c.quadraticCurveTo(24,92,24,84);c.lineTo(24,46);c.closePath();c.fill();F(c,'SD',54,63,32,'center','#000');F(c,'20m22s',108,62,60);
 c.lineWidth=5;R(c,900,36,66,50,10);c.stroke();c.fillStyle='#fff';c.fillRect(924,46,32,30);R(c,889,50,10,22,4);c.fill();
 c.fillStyle='#8d9092';R(c,878,190,92,192,46);c.fill();c.fillStyle='#fff';F(c,'+',924,232,54,'center');F(c,'1.0x',924,294,40,'center');F(c,'–',924,346,54,'center');
 c.lineWidth=8;R(c,50,254,48,48,12);c.stroke();c.beginPath();c.arc(74,278,11,0,7);c.stroke();for(let i=0;i<4;i++){c.beginPath();c.arc(74,278,45,i*Math.PI/2-.36,i*Math.PI/2+.36);c.stroke()}
 c.fillStyle='#fff';R(c,30,484,62,56,9);c.fill();c.beginPath();c.moveTo(98,512);c.lineTo(122,488);c.lineTo(122,536);c.closePath();c.fill();
 F(c,'1080P30',516,512,62,'center');
 c.fillStyle='#fff';R(c,906,486,46,54,11);c.fill();c.strokeStyle='#000';c.lineWidth=5;c.beginPath();c.arc(929,513,13,.5,2.7);c.stroke();c.beginPath();c.arc(929,513,13,3.6,5.8);c.stroke();c.strokeStyle='#fff';c.lineWidth=7;for(const x of [896,962]){c.beginPath();c.moveTo(x,496);c.lineTo(x,530);c.stroke()}});
/* tile centres and size as on p. 16 */
const X=[139,380,621,862],Y=[137,378],Z=204;
const icon=[
 c=>{c.beginPath();c.arc(0,-22,18,0,7);c.fill();c.beginPath();c.moveTo(-45,42);c.quadraticCurveTo(-45,8,0,8);c.quadraticCurveTo(45,8,45,42);c.closePath();c.fill()},
 c=>{c.beginPath();c.arc(0,0,19,0,7);c.fill();c.lineWidth=9;c.beginPath();c.arc(0,0,40,-2.6,1.4);c.stroke();c.beginPath();c.arc(0,0,40,1.75,2.9);c.stroke();c.beginPath();c.moveTo(-50,8);c.lineTo(-28,10);c.lineTo(-41,-10);c.closePath();c.fill()},
 c=>{c.beginPath();c.arc(0,0,25,0,7);c.fill();c.lineWidth=9;for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*42,Math.sin(a)*42);c.lineTo(Math.cos(a)*48,Math.sin(a)*48);c.stroke()}},
 c=>{c.beginPath();c.arc(0,-18,13,0,7);c.fill();c.beginPath();c.moveTo(-28,25);c.quadraticCurveTo(-26,4,0,4);c.quadraticCurveTo(26,4,28,25);c.closePath();c.fill();c.lineWidth=8;for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){c.beginPath();c.moveTo(a*46,b*26);c.lineTo(a*46,b*46);c.lineTo(a*26,b*46);c.stroke()}},
 c=>{c.beginPath();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;c.lineTo(Math.cos(a)*48,Math.sin(a)*48)}c.closePath();c.moveTo(22,0);c.arc(0,0,22,0,Math.PI*2);c.closePath();c.fill('evenodd')},
 c=>{c.fillStyle='#777b7d';R(c,-46,-42,34,48,5);c.fill();c.fillStyle='#fff';R(c,-8,-42,50,84,7);c.fill();c.fillStyle='#121414';c.beginPath();c.moveTo(-3,10);c.lineTo(9,-10);c.lineTo(17,0);c.lineTo(22,-5);c.lineTo(33,10);c.closePath();c.fill();c.beginPath();c.arc(33,-11,4,0,7);c.fill();c.lineWidth=8;c.beginPath();c.arc(-14,12,28,1.6,3.3);c.stroke()},
 c=>{c.beginPath();c.arc(20,-41,10,0,7);c.fill();c.lineWidth=13;c.lineJoin='round';const l=(...p)=>{c.beginPath();p.forEach(q=>c.lineTo(...q));c.stroke()};l([8,-22],[-6,8],[14,20],[8,42]);l([-6,8],[-18,24],[-36,42]);c.lineWidth=9;l([8,-22],[-14,-20],[-22,-4]);l([8,-20],[18,-6],[34,-10])},
 c=>{c.fillStyle='#777b7d';for(const s of [-1,1]){c.save();c.rotate(s*.75);R(c,-15,-52,30,24,6);c.fill();c.restore()}c.fillStyle='#fff';R(c,-19,-50,38,32,8);c.fill();R(c,-17,-12,34,58,8);c.fill();c.fillStyle='#121414';c.beginPath();c.arc(0,-34,12,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(0,-34,6,0,7);c.fill()}];
const control=on(c=>{for(let i=0;i<8;i++){c.fillStyle='#121414';R(c,X[i%4]-Z/2,Y[i>>2]-Z/2,Z,Z,36);c.fill();c.save();c.translate(X[i%4],Y[i>>2]);c.fillStyle=c.strokeStyle='#fff';icon[i](c);c.restore()}c.fillStyle='#3a3c3d';R(c,414,521,172,15,7);c.fill()});
return {live,control,
 /* touch areas in % of the screen: id of the menu item, x, y, w, h */
 liveHot:[['storage',1,2,28,17],['smart',1,40,14,19],['mode',1,83,14,16],['battery',87,2,12,17],['zoom',86,32,13,37],['rotate',87,83,12,16],['params',38,83,27,16]],
 controlHot:['custom','capture','bright','ft','settings','orient','speed','gimbal'].map((n,i)=>[n,(X[i%4]-Z/2)/10,(Y[i>>2]-Z/2)/5.65,Z/10,Z/5.65])};
})();
