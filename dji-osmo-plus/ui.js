/* Lights and DJI GO camera view of the DJI Osmo+.
 Lights: tables on p. 11 and 12. View: redrawn from the picture on p. 16, 1000 x 563, texts and values as printed there. The city picture behind it is left out.
 s: cam and sys = [color, pattern], t = blink clock. Patterns: solid, blink, slow, fast, pulse, alt, two */
const OSMO_UI=(()=>{
const DIM='#2c2f31',COL={yellow:[255,210,31],green:[59,209,106],red:[255,59,59],blue:[70,130,255]},BASE=[44,47,49];
const led=(c,w,h,s={},f='sys')=>{let [col,p]=s[f]||[],t=s.t||0,a=1;if(p=='alt')col=Math.floor(t/2)%2?'red':'green';if(p=='two')a=[0,2].includes(t%10)?1:0;
 if(!COL[col]){c.fillStyle=DIM;c.fillRect(0,0,w,h);return}
 if(p=='fast')a=t%2?0:1;if(p=='blink')a=Math.floor(t/2)%2?0:1;if(p=='slow')a=Math.floor(t/4)%2?0:1;if(p=='pulse')a=.5+.5*Math.cos(t/12*2*Math.PI);
 c.fillStyle='rgb('+COL[col].map((v,i)=>Math.round(BASE[i]+(v-BASE[i])*a)).join()+')';c.fillRect(0,0,w,h)};
/* both lights side by side, with their names */
const panel=(c,w,h,s={})=>{c.clearRect(0,0,w,h);[['cam','Camera status'],['sys','System status']].forEach(([f,n],i)=>{const x=w*(.27+i*.46);c.save();c.beginPath();c.ellipse(x,h*.36,h*.1,h*.17,0,0,7);c.clip();led(c,w,h,s,f);c.restore();c.lineWidth=h*.02;c.strokeStyle='#8a8f90';c.beginPath();c.ellipse(x,h*.36,h*.1,h*.17,0,0,7);c.stroke();c.font=`600 ${h*.17}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#eef2f2';c.fillText(n,x,h*.76)})};
const O='#ffffff',el=(c,x,y,a,b,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.stroke()};
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const F=(c,t,x,y,z,col=O,al='center',w)=>{c.font=`600 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;w?c.fillText(t,x,y,w):c.fillText(t,x,y)};
const poly=(c,p,f)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();f?c.fill():c.stroke()},line=(c,...p)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()},dot=(c,x,y,r)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const TX='#ffffff',T2='#d5d7d7',DK='#4d4f50';
const view=(c,w,h)=>{c.setTransform(w/1000,0,0,h/563,0,0);c.lineJoin='miter';c.lineCap='butt';
 c.fillStyle='#e4e6e6';c.fillRect(0,0,1000,563);c.fillStyle='#878888';c.fillRect(0,0,126,563);c.fillRect(873,0,127,563);
 /* photo and video switch */
 c.strokeStyle=c.fillStyle=O;c.lineWidth=1.2;rr(c,38.5,51.5,37,73,18.5);c.stroke();c.fillRect(46.5,61.5,22,14);poly(c,[[51.5,62],[54,58.5],[61,58.5],[63.5,62]],1);c.fillStyle='#878888';dot(c,57.4,68,3.6);c.fillStyle=O;dot(c,57.4,68,1.7);dot(c,57.4,107,17.4);c.fillStyle=DK;c.fillRect(48,99.5,13.5,14.5);poly(c,[[62.5,106.7],[67.5,100.5],[67.5,113]],1);
 /* video mode */
 c.fillStyle=O;rr(c,37.5,193.5,30,19.5,2);c.fill();c.fillStyle='#878888';for(let i=0;i<8;i++){c.fillRect(39.3+i*3.5,195,1.9,2.1);c.fillRect(39.3+i*3.5,209.6,1.9,2.1)}c.fillRect(38.7,198.3,27.6,10);F(c,'AUTO',52.5,203.6,10.5,O,'center',26);c.strokeStyle=O;c.lineWidth=1.3;line(c,[81,196],[74.5,203.3],[81,210.6]);
 c.lineWidth=1.8;c.beginPath();c.arc(58,308,26,0,7);c.stroke();c.fillStyle='#a9adac';dot(c,58,308,23.6);
 c.fillStyle=O;c.lineWidth=1.3;for(const [y,x] of [[410,62.4],[420,52.4],[430,62.4]]){line(c,[42,y],[x-5,y]);line(c,[x+5,y],[73,y]);dot(c,x,y,3)}
 c.lineWidth=1.2;rr(c,40.5,502.8,33.5,25.5,1.5);c.stroke();poly(c,[[51.5,509],[63.5,515.6],[51.5,522.2]],1);
 /* information bar */
 c.fillStyle='rgba(125,126,126,.95)';rr(c,231.5,22.5,536,53,7);c.fill();for(const [a,b,x] of [['ISO:','100',283],['','1/25',347.5],['f:','2.8',396.5],['EV:','0',452],['','JPEG 453',523.5],['','89%',610.5]]){c.font='600 17px "Barlow Semi Condensed",Arial,sans-serif';c.textAlign='left';c.textBaseline='middle';const wa=c.measureText(a).width,wb=c.measureText(b).width;c.fillStyle=T2;c.fillText(a,x-(wa+wb)/2,52);c.fillStyle=O;c.fillText(b,x-(wa+wb)/2+wa,52)}
 c.strokeStyle=c.fillStyle=O;c.lineWidth=1.2;c.strokeRect(578,43,12,18);c.fillRect(581,38.4,6,3);c.fillRect(578,47,12,14);dot(c,664,60,1.8);c.lineWidth=2.3;for(const q of [6,11,16]){c.beginPath();c.arc(664,61,q,-2.4,-.74);c.stroke()}
 c.lineWidth=1;line(c,[693.5,22.5],[693.5,75.5]);c.fillStyle=c.strokeStyle=T2;c.fillRect(707,49,13,11);c.lineWidth=1.6;c.beginPath();c.moveTo(709.5,47);c.lineTo(709.5,44);c.arc(713.5,44,4,Math.PI,0);c.stroke();F(c,'AE',738.5,52,17,T2);
 /* focus or metering, and zoom */
 c.fillStyle='rgba(118,119,119,.95)';rr(c,178,94,38.4,38,2);c.fill();c.strokeStyle=O;c.lineWidth=1.3;for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]])line(c,[197.2+a*11,113+b*3],[197.2+a*11,113+b*11.4],[197.2+a*3,113+b*11.4]);
 c.fillStyle='#757676';rr(c,178,213,38.4,216.5,5);c.fill();c.fillStyle='#666767';c.fillRect(178,323.5,38.4,60);rr(c,178,330,38.4,99.5,5);c.fill();c.strokeStyle='#9a9b9b';c.lineWidth=1;line(c,[178,323.5],[216.4,323.5]);F(c,'T',197.2,271,16);F(c,'W',197.2,381,16);
 /* recording status bar */
 c.fillStyle='rgba(125,126,126,.95)';rr(c,367.5,476,255,52.7,7);c.fill();F(c,'00:00:00 | 01:25:45',454,503,17,O,'center',152);c.strokeStyle=c.fillStyle=O;c.lineWidth=1;line(c,[541.5,476],[541.5,528.7]);rr(c,553.6,491.5,7.4,14,3.7);c.fill();c.lineWidth=1.3;c.beginPath();c.arc(557.3,502.5,6,0,Math.PI);c.stroke();line(c,[557.3,508.5],[557.3,513.5],[553,513.5],[561.6,513.5]);c.lineWidth=1.5;for(let i=0;i<9;i++)line(c,[573+i*3.4,514],[573+i*3.4,509.5-i*2.1]);
 /* home, camera, gimbal, settings */
 c.fillStyle=O;poly(c,[[935,17],[955,36],[948,36],[948,53],[939,53],[939,42],[931,42],[931,53],[922,53],[922,36],[915,36]],1);
 c.fillRect(917,259,36,21);poly(c,[[924,259.5],[928.5,253.5],[941.5,253.5],[946,259.5]],1);c.strokeStyle='#878888';c.lineWidth=1.8;c.beginPath();c.arc(935,270,8.4,0,7);c.stroke();
 dot(c,935,377,12.6);c.fillStyle='#878888';c.fillRect(921,362,2.4,30);c.fillRect(925.6,362,1.4,30);c.fillStyle=O;c.fillRect(923,366,2.4,21);c.fillStyle='#878888';c.beginPath();c.ellipse(934.6,377,4.6,9.4,0,0,7);c.fill();c.fillStyle=O;for(let i=0;i<6;i++)c.fillRect(931.6,370.6+i*2.4,6,1.2);c.beginPath();c.ellipse(935,395,5.8,3.4,0,0,7);c.fill();
 {const p=[];for(let i=0;i<6;i++){const a=i*Math.PI/3-1.3;for(const [d,q] of [[-.34,13.4],[-.2,18.6],[.2,18.6],[.34,13.4]])p.push([935+Math.cos(a+d)*q,501+Math.sin(a+d)*q])}c.fillStyle=c.strokeStyle=O;c.lineWidth=2;c.lineJoin='round';poly(c,p,1);poly(c,p);c.fillStyle='#878888';dot(c,935,501,7.4)}
 c.setTransform(1,0,0,1,0,0)};
/* touch areas in % of the view: id of the menu item, x, y, w, h */
const hot=[['v-info',231,22,537,54],['v-toggle',30,46,54,82],['v-mode',30,186,60,34],['v-shutter',28,278,60,60],['v-param',34,400,48,40],['v-play',32,494,50,42],['v-rec',367,476,256,53],['v-set',910,478,50,46],['v-gim',910,356,50,48],['v-cam',908,246,54,44],['v-home',908,10,54,48],['v-focus',174,90,46,46],['v-zoom',174,213,46,217]].map(([i,x,y,w,h])=>[i,x/10,y/5.63,w/10,h/5.63]);
return {led,panel,view,hot}})();
