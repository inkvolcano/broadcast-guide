/* The front screen as in DJI's product photo (see sources). The photo was taken during a recording. Its picture is left out, only a plain background is kept.
 Drawn on a 563 x 563 board; positions are measured from that photo. */
const ACTION1_UI=(()=>{
const F=(c,t,x,y,z,al,w)=>{c.font=`600 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign=al;c.textBaseline='middle';c.fillStyle='#fff';c.fillText(t,x,y,w)};
const R=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const front=(c,w,h)=>{c.save();c.scale(w/563,h/563);const g=c.createLinearGradient(0,0,0,563);g.addColorStop(0,'#2c5684');g.addColorStop(.55,'#4d7294');g.addColorStop(1,'#7d8b97');c.fillStyle=g;c.fillRect(0,0,563,563);
 c.fillStyle='#d3151a';c.beginPath();c.arc(45,43,22,0,7);c.fill();F(c,'08:03 / 76:15',77,44,58,'left',244);
 c.fillStyle='#fff';R(c,494,21,52,41,4);c.fill();c.fillRect(482,31,8,21);
 c.strokeStyle='#fff';c.lineWidth=6;c.lineJoin='round';R(c,23,504,44,36,4);c.stroke();c.beginPath();c.moveTo(70,518);c.lineTo(81,508);c.lineTo(81,537);c.lineTo(70,527);c.closePath();c.stroke();
 F(c,'4K / 60',549,526,56,'right',129);c.restore()};
return {front}})();
