/* Lights and DJI GO camera view of the first DJI Osmo Mobile.
 Lights: tables on p. 10 and 11. View: redrawn from the picture on p. 15, 1000 x 562, texts and values as printed there. The city drawing behind it is left out.
 s: cam and sys = [color, pattern], t = blink clock. Patterns: solid, blink, slow, fast, pulse, cycle */
const OM1_UI=(()=>{
const DIM='#2c2f31',COL={yellow:[255,210,31],green:[59,209,106],red:[255,59,59],blue:[70,130,255]},BASE=[44,47,49];
const led=(c,w,h,s={},f='sys')=>{let [col,p]=s[f]||[],t=s.t||0,a=1;if(p=='cycle'){col=['green','yellow','red'][Math.floor(t/12)%3];p='pulse'}
 if(!COL[col]){c.fillStyle=DIM;c.fillRect(0,0,w,h);return}
 if(p=='fast')a=t%2?0:1;if(p=='blink')a=Math.floor(t/2)%2?0:1;if(p=='slow')a=Math.floor(t/4)%2?0:1;if(p=='pulse')a=.5+.5*Math.cos(t/12*2*Math.PI);
 c.fillStyle='rgb('+COL[col].map((v,i)=>Math.round(BASE[i]+(v-BASE[i])*a)).join()+')';c.fillRect(0,0,w,h)};
/* both lights side by side, with their names */
const panel=(c,w,h,s={})=>{c.clearRect(0,0,w,h);[['cam','Camera status'],['sys','System status']].forEach(([f,n],i)=>{const x=w*(.27+i*.46);c.save();c.beginPath();c.ellipse(x,h*.36,h*.1,h*.17,0,0,7);c.clip();led(c,w,h,s,f);c.restore();c.lineWidth=h*.02;c.strokeStyle='#8a8f90';c.beginPath();c.ellipse(x,h*.36,h*.1,h*.17,0,0,7);c.stroke();c.font=`600 ${h*.17}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#eef2f2';c.fillText(n,x,h*.76)})};
const O='#ffffff',el=(c,x,y,a,b,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.stroke()};
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
/* ---- camera view ---- */
const F=(c,t,x,y,z,col=O,al='center',w)=>{c.font=`600 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;w?c.fillText(t,x,y,w):c.fillText(t,x,y)};
const poly=(c,p,f)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();f?c.fill():c.stroke()},line=(c,...p)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()},dot=(c,x,y,r)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const INK='#3b3736';
/* the gimbal icon, 33 x 40, centered */
const gim=(c,x,y,k,col)=>{c.save();c.translate(x,y);c.scale(k,k);c.strokeStyle=col;c.lineWidth=2.4;c.lineJoin='round';line(c,[-15,-19.5],[-7,-19.5],[-7,6],[-15,6]);c.strokeRect(-7,-10.5,6,9);line(c,[-1,-6],[7,-6]);c.strokeRect(7,-10.5,8.5,9);line(c,[15.5,-1.5],[12,11],[.5,14.5]);c.strokeRect(-15,11,15,7.5);c.restore()};
const cam=(c,x,y)=>{rr(c,x-20,y-9,40,25,4);c.stroke();c.save();c.fillStyle=BG(x);c.fillRect(x-10.5,y-11,21,4);c.restore();line(c,[x-12.5,y-9],[x-9,y-15.5],[x+9,y-15.5],[x+12.5,y-9])};
let BG=()=>'#55585a';
const view=(c,w,h)=>{c.setTransform(w/1000,0,0,h/562,0,0);c.lineJoin='miter';c.lineCap='butt';
 /* plain ground, darker at both sides as in the picture */
 c.fillStyle='#e4e6e6';c.fillRect(0,0,1000,562);let g=c.createLinearGradient(0,0,148,0);g.addColorStop(0,'#434546');g.addColorStop(.5,'#606263');g.addColorStop(1,'#e4e6e6');c.fillStyle=g;c.fillRect(0,0,148,562);g=c.createLinearGradient(855,0,1000,0);g.addColorStop(0,'#e4e6e6');g.addColorStop(.6,'#606263');g.addColorStop(1,'#434546');c.fillStyle=g;c.fillRect(855,0,145,562);
 /* photo and video switch */
 c.fillStyle='#3f4142';rr(c,20,5,53,95,26.5);c.fill();c.fillStyle=O;dot(c,46.6,31.5,22);c.fillStyle=INK;c.fillRect(37,26.5,19,14);poly(c,[[41,27],[43,23.5],[50.4,23.5],[52.4,27]],1);c.fillStyle=O;dot(c,46.6,33,5);c.fillStyle=INK;dot(c,46.6,33,3);c.fillStyle='#c9cccc';rr(c,35.5,69.5,15.5,13,1.5);c.fill();poly(c,[[52,76],[58,70],[58,82]],1);
 c.strokeStyle=c.fillStyle=O;c.lineWidth=2.4;
 rr(c,24.5,152.5,42.5,26.5,2);c.stroke();dot(c,33.6,159,2.9);poly(c,[[30.5,174.5],[37.5,166],[42,170.5],[50.5,158.5],[61,174.5]],1);c.lineWidth=2;line(c,[77,158.5],[82,166],[77,173.5]);
 c.lineWidth=2.4;c.beginPath();c.arc(53,276,38,0,7);c.stroke();dot(c,53,276,33.6);
 /* front and rear camera */
 cam(c,44.6,418);c.lineWidth=2.2;for(const q of [0,Math.PI]){c.beginPath();c.arc(44.6,419,8,q+.35,q+2.4);c.stroke();c.save();c.translate(44.6,419);c.rotate(q+.2);c.fillStyle=O;poly(c,[[4.4,1],[11.6,1],[8.2,-4.4]],1);c.restore()}
 c.lineWidth=2.4;rr(c,24.5,516.5,39,27.5,2);c.stroke();poly(c,[[40,523.5],[50,530.2],[40,537]],1);
 /* metering and ActiveTrack */
 c.fillStyle=INK;c.fillRect(107,483.5,64,64);c.fillStyle=O;dot(c,139,515.5,3.9);c.lineWidth=2.6;for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){c.beginPath();c.moveTo(139+a*19.5,515.5+b*8);c.arcTo(139+a*19.5,515.5+b*19.5,139+a*8,515.5+b*19.5,5);c.lineTo(139+a*8,515.5+b*19.5);c.stroke()}
 /* connection: Bluetooth sign with waves */
 c.strokeStyle=c.fillStyle=INK;c.lineWidth=3;line(c,[115.5,22],[131,37.5],[124.2,44],[124.2,17],[131,23.5],[115.5,39]);poly(c,[[131.5,30.5],[134.5,27.4],[134.5,33.6]],1);for(const r of [7.5,13.5]){c.beginPath();c.arc(131,30.5,r,-.72,.72);c.stroke()}
 /* gimbal battery */
 c.strokeStyle=c.fillStyle=INK;c.lineWidth=1.8;c.fillRect(790,27,2.4,7);c.strokeRect(793.5,23.5,21.5,14);c.fillRect(797,23.5,18,14);F(c,'80%',843,31,20,INK,'center',40);
 poly(c,[[893.5,20.5],[902.5,20.5],[899,28],[903,28],[894,41],[896,32],[890.5,32]],1);c.strokeStyle='#e4e6e6';c.lineWidth=2.4;line(c,[889,22.4],[903.5,38.5]);c.strokeStyle=INK;c.lineWidth=2;line(c,[887.6,23.4],[902.4,39.6]);
 c.strokeStyle=c.fillStyle=O;c.lineWidth=2.4;line(c,[955.4,8.5],[976,27.5],[970,27.5],[970,46.5],[960.5,46.5],[960.5,36.5],[950.3,36.5],[950.3,46.5],[940.8,46.5],[940.8,27.5],[934.8,27.5],[955.4,8.5]);
 cam(c,955.4,196.5);c.beginPath();c.arc(955.4,198,8.2,0,7);c.stroke();gim(c,955.4,356,1,O);
 {const p=[];for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2;for(const [d,r] of [[-.27,14.5],[-.2,20],[.2,20],[.27,14.5]])p.push([955.4+Math.cos(a+d)*r,524+Math.sin(a+d)*r])}c.strokeStyle=O;c.lineWidth=2.4;c.lineJoin='round';poly(c,p);c.beginPath();c.arc(955.4,524,6,0,7);c.stroke()}
 c.setTransform(1,0,0,1,0,0)};
/* touch areas in % of the view: id of the menu item, x, y, w, h */
const hot=[['v-switch',16,2,61,101],['v-mode',18,144,70,44],['v-shutter',10,234,86,85],['v-flip',18,396,54,46],['v-play',18,508,52,44],['v-track',104,480,70,71],['v-conn',110,8,42,46],['v-bat',784,10,84,42],['v-flash',878,10,38,42],['v-home',930,4,52,48],['v-cam',930,174,52,46],['v-gim',930,330,52,52],['v-set',930,500,52,50]].map(([i,x,y,w,h])=>[i,x/10,y/5.62,w/10,h/5.62]);
return {led,panel,view,hot}})();
