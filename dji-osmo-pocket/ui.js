/* The one touchscreen picture that the manual draws: the camera view (p. 7). Used on the 3D model and in the practice screen. Drawn on a 1000 x 836 board, positions read from the vector drawing. */
const POCKET_UI=(()=>{
const live=(c,w,h)=>{c.save();c.scale(w/1000,h/836);c.fillStyle='#3e3a39';c.fillRect(0,0,1000,836);c.fillStyle='#7f8587';c.fillRect(14,158,970,524);
 const G='#c9cbca';c.fillStyle=G;c.fillRect(35,42,110,86);c.fillRect(62,26,56,20);c.fillStyle='#3e3a39';c.beginPath();c.arc(90,84,18,0,7);c.fill();
 c.fillStyle=G;c.fillRect(846,42,108,86);c.fillRect(826,62,22,46);c.fillStyle='#3e3a39';c.fillRect(856,51,30,66);
 c.fillStyle='#a2a5a5';c.fillRect(16,158,28,524);c.fillStyle='#3e3a39';c.fillRect(16,378,28,76);
 const g=c.createLinearGradient(0,290,0,432);g.addColorStop(0,'#8b8e8e');g.addColorStop(.5,'#f2f3f3');g.addColorStop(1,'#8b8e8e');c.fillStyle=g;c.fillRect(907,290,74,142);c.fillStyle='#8b8e8e';for(let i=1;i<10;i++)c.fillRect(907,290+i*14.2,64,3);
 c.fillStyle=G;c.beginPath();c.moveTo(882,706);c.lineTo(954,706);c.lineTo(954,806);c.lineTo(851,806);c.lineTo(851,738);c.closePath();c.fill();c.font='600 66px "Barlow Semi Condensed",Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#3e3a39';c.fillText('SD',903,762);c.restore()};
return {live,liveHot:[['format',1,1,20,17],['battery',80,1,19,17],['card',82,82,17,17]]};
})();
