/* The one touchscreen picture that the manual draws: the camera view (p. 6). Used on the 3D model and in the practice screen. Drawn on a 1000 x 917 board, positions read from the vector drawing. */
const POCKET_UI=(()=>{
const F=(c,t,x,y,z,al)=>{c.font=`600 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign=al||'left';c.textBaseline='middle';c.fillStyle='#e4e5e5';c.fillText(t,x,y)};
const live=(c,w,h)=>{c.save();c.scale(w/1000,h/917);c.fillStyle='#6d7274';c.fillRect(0,0,1000,917);c.fillStyle='#000';c.fillRect(0,0,1000,168);c.fillRect(0,732,1000,185);
 F(c,'80%',632,90,104);c.fillStyle='#b9bbbb';c.fillRect(860,37,124,98);c.fillRect(838,61,22,50);c.fillStyle='#000';c.fillRect(873,49,32,74);
 c.fillStyle='#b9bbbb';c.fillRect(17,791,95,91);c.beginPath();c.moveTo(121,822);c.lineTo(154,802);c.lineTo(154,872);c.lineTo(121,852);c.closePath();c.fill();
 F(c,'1080/48',174,834,104);F(c,'56:56',616,834,104);
 c.fillStyle='#b9bbbb';c.beginPath();c.moveTo(888,772);c.lineTo(970,772);c.lineTo(970,888);c.lineTo(853,888);c.lineTo(853,806);c.closePath();c.fill();c.font='600 76px "Barlow Semi Condensed",Arial,sans-serif';c.textAlign='center';c.fillStyle='#000';c.fillText('SD',912,836);c.restore()};
return {live,liveHot:[['battery',61,1,38,16],['format',0,81,52,18],['card',60,81,39,18]]};
})();
