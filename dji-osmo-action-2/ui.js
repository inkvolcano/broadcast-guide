/* The touchscreen pages that DJI's manual draws: the live view (p. 11) and the two pages of the swipe-down menu (p. 12).
 Used on the 3D model and in the practice screen. Drawn on a 1000 x 951 board (446 x 424 pixels). Positions, texts and numbers are measured from those pictures. */
const ACTION_UI=(()=>{
const BH=951;
const R=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const F=(c,t,x,y,z,al,col,w)=>{c.font=`600 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign=al||'left';c.textBaseline='middle';c.fillStyle=col||'#fff';w?c.fillText(t,x,y,w):c.fillText(t,x,y)};
const dot=(c,x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const on=f=>(c,w,h)=>{c.save();c.scale(w/1000,h/BH);c.fillStyle='#000';c.fillRect(0,0,1000,BH);c.strokeStyle=c.fillStyle='#fff';c.lineCap='round';f(c);c.restore()};
/* the area between the two bars holds the picture of the camera; the manual leaves it white, here it is grey */
const live=on(c=>{const K='#3e3a39';c.fillStyle='#8b9092';c.fillRect(0,210,1000,530);c.fillStyle=K;c.fillRect(0,0,1000,211);c.fillRect(0,740,1000,211);
 c.fillStyle='#fff';c.beginPath();c.moveTo(72,58);c.lineTo(118,58);c.quadraticCurveTo(125,58,125,65);c.lineTo(125,125);c.quadraticCurveTo(125,133,118,133);c.lineTo(60,133);c.quadraticCurveTo(53,133,53,125);c.lineTo(53,78);c.closePath();c.fill();F(c,'SD',89,97,50,'center',K,50);
 F(c,'04:15',158,95,88,'left','#fff',144);F(c,'89%',716,95,82,'left','#fff',120);
 c.strokeStyle='#fff';c.lineWidth=8;R(c,872,65,92,60,14);c.stroke();c.fillStyle='#fff';R(c,861,82,9,26,4);c.fill();R(c,900,75,54,40,6);c.fill();
 dot(c,91,475,70,'#fff');c.fillStyle=K;R(c,45,445,91,58,12);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(80,456);c.lineTo(108,474);c.lineTo(80,492);c.closePath();c.fill();
 dot(c,912,475,70,'#fff');c.fillStyle=K;for(const [y,q] of [[457,919],[491,896]]){c.fillStyle=K;c.fillRect(864,y-4,92,8);dot(c,q,y,14,K)}
 c.fillStyle='#fff';R(c,45,828,70,56,8);c.fill();c.beginPath();c.moveTo(120,856);c.lineTo(138,832);c.lineTo(138,880);c.closePath();c.fill();
 F(c,'1080P30',158,856,88,'left','#fff',232);c.fillStyle='#6d6c6c';R(c,811,816,149,82,18);c.fill();F(c,'1.0x',885,856,84,'center','#fff',106)});
/* tile corners and size as on p. 12 */
const X=[57,528],Y=[112,506],TW=413,TH=337,D='#121414',I='#e6e6e6';
const icon={
 screen:c=>{R(c,-74,-74,148,16,8);c.fill();R(c,-74,58,148,16,8);c.fill();c.fillRect(-74,-49,148,98);c.fillStyle=D;c.beginPath();c.moveTo(-54,22);c.lineTo(-29,-6);c.lineTo(-13,6);c.lineTo(14,-20);c.lineTo(54,22);c.closePath();c.fill()},
 storage:c=>{c.beginPath();c.moveTo(-60,-82);c.lineTo(46,-82);c.quadraticCurveTo(54,-82,54,-74);c.lineTo(54,-8);c.lineTo(69,6);c.quadraticCurveTo(74,10,74,16);c.lineTo(74,74);c.quadraticCurveTo(74,81,66,81);c.lineTo(-60,81);c.quadraticCurveTo(-68,81,-68,73);c.lineTo(-68,-74);c.quadraticCurveTo(-68,-82,-60,-82);c.fill();c.fillStyle=D;for(const x of [-49,-17,15])R(c,x,-64,16,54,4),c.fill()},
 lock:c=>{R(c,-80,-18,160,94,12);c.fill();c.lineWidth=15;c.lineCap='butt';c.beginPath();c.moveTo(-37,-31);c.lineTo(-37,-49);c.arc(-11,-49,26,Math.PI,0);c.lineTo(15,-31);c.stroke();c.fillStyle=D;R(c,-19,13,18,31,3);c.fill()},
 settings:c=>{c.beginPath();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;c.lineTo(Math.cos(a)*84,Math.sin(a)*84)}c.closePath();c.moveTo(38,0);c.arc(0,0,38,0,Math.PI*2);c.closePath();c.fill('evenodd')},
 pro:c=>{R(c,-81,-69,162,138,12);c.fill();F(c,'PRO',1,2,102,'center',D,122)},
 orient:c=>{c.lineWidth=14;R(c,-27,-27,54,54,8);c.stroke();for(const s of [0,Math.PI]){c.save();c.rotate(s);c.beginPath();c.arc(0,0,73,.05,2.5);c.stroke();c.beginPath();c.moveTo(94,3);c.lineTo(54,3);c.lineTo(74,-23);c.closePath();c.fill();c.restore()}},
 voice:c=>{c.beginPath();c.moveTo(-35,14);c.arc(-35,14,67,Math.PI*.75,Math.PI*1.25);c.closePath();c.fill();c.beginPath();c.moveTo(11,-72);c.lineTo(54,-72);c.quadraticCurveTo(66,-72,66,-60);c.lineTo(66,58);c.quadraticCurveTo(66,70,54,70);c.lineTo(6,70);c.quadraticCurveTo(-10,70,-10,54);c.lineTo(-10,43);c.quadraticCurveTo(10,43,12,18);c.lineTo(-13,18);c.lineTo(-13,0);c.lineTo(-30,0);c.quadraticCurveTo(-37,-3,-34,-9);c.lineTo(-5,-64);c.quadraticCurveTo(0,-72,11,-72);c.fill();dot(c,7,-29,11,D)},
 bright:c=>{dot(c,0,0,37,I);c.lineWidth=13;for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*63,Math.sin(a)*63);c.lineTo(Math.cos(a)*74,Math.sin(a)*74);c.stroke()}}};
/* order: upper left, lower left, lower right, upper right, as numbered in the manual */
const PG=[['screen','storage','settings','lock'],['pro','orient','bright','voice']],AT=[[0,0],[0,1],[1,1],[1,0]];
const page=n=>on(c=>{dot(c,450,57,16,n?'#393939':'#fff');dot(c,549,57,16,n?'#fff':'#393939');PG[n].forEach((id,i)=>{const [a,b]=AT[i];c.fillStyle=D;R(c,X[a],Y[b],TW,TH,56);c.fill();c.save();c.translate(X[a]+TW/2,Y[b]+TH/2);c.fillStyle=c.strokeStyle=I;icon[id](c);c.restore()});c.fillStyle='#393939';R(c,393,898,214,17,8);c.fill()});
const T=a=>a.map(([i,x,y,w,h])=>[i,x/10,y/BH*100,w/10,h/BH*100]);
const hot=n=>T(PG[n].map((id,i)=>[id,X[AT[i][0]],Y[AT[i][1]],TW,TH]));
return {live,control:page(0),control2:page(1),
 /* touch areas in % of the screen: id of the menu item, x, y, w, h */
 liveHot:T([['timeleft',30,35,285,125],['battery',700,35,280,125],['playback',15,400,155,150],['image',835,400,155,150],['params',30,795,375,125],['zoom',795,795,180,125]]),
 controlHot:hot(0),control2Hot:hot(1)};
})();
