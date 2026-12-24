/* The one page of the Nano S app that Insta360 shows (720 x 1558): the shooting page, redrawn from the picture on the product page and
   straightened. The 360 picture behind the buttons is left out: a plain blue background stands in for it. */
const NSS=(()=>{const F='Roboto,"Noto Sans",Arial,sans-serif';let g;
const rr=(x,y,w,h,r,c)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();if(c){g.fillStyle=c;g.fill()}},ln=(p,c,l)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.strokeStyle=c;g.lineWidth=l;g.lineCap='round';g.lineJoin='round';g.stroke()},ci=(x,y,r,c,s,l)=>{g.beginPath();g.arc(x,y,r,0,7);if(c){g.fillStyle=c;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=l;g.stroke()}},tx=(t,x,y,s,b=600,c='#fff')=>{g.font=`${b} ${s}px ${F}`;g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y)};
const spots={shoot:[['back',6,68,76,84],['battery',300,118,120,50],['help',630,62,80,80],['photo',168,1210,90,96],['video',262,1210,90,96],['live',356,1210,96,96],['live2',456,1210,92,96],['album',92,1366,96,96],['shutter',290,1340,140,146],['filter',478,1366,90,96],['settings',592,1366,96,96]]};
return {spots,draw(c,w,h){g=c;g.save();g.setTransform(w/720,0,0,h/1558,0,0);const b=g.createLinearGradient(0,0,0,1558);b.addColorStop(0,'#12609a');b.addColorStop(.25,'#2f86cf');b.addColorStop(1,'#4a94d6');g.fillStyle=b;g.fillRect(0,0,720,1558);
 ln([[52,92],[36,112],[52,132]],'#fff',6);tx('Insta360',360,92,32,500);rr(338,126,42,20,4);g.strokeStyle='#fff';g.lineWidth=3;g.stroke();rr(342,130,34,12,2,'#fff');g.fillStyle='#fff';g.fillRect(382,131,4,10);ci(670,102,24,'#fff');tx('?',670,104,34,700,'#1b6eb2');
 rr(150,1206,420,104,52,'rgba(52,86,118,.72)');
 rr(190,1240,46,36,6,'#fff');g.fillStyle='#fff';g.fillRect(202,1233,22,10);ci(213,1258,9,'#fff','#4c6c8b',5);
 rr(284,1242,34,34,5,'#9fb6cb');g.beginPath();g.moveTo(320,1259);g.lineTo(333,1246);g.lineTo(333,1272);g.closePath();g.fillStyle='#9fb6cb';g.fill();
 rr(382,1234,44,24,5,'#9fb6cb');tx('LIVE',404,1247,15,700,'#4c6c8b');g.beginPath();g.ellipse(404,1262,21,14,0,.35,1.15);g.strokeStyle='#9fb6cb';g.lineWidth=3;g.stroke();g.beginPath();g.ellipse(404,1262,21,14,0,1.99,2.79);g.stroke();tx('360',404,1278,13,700,'#9fb6cb');
 rr(484,1232,36,52,5);g.strokeStyle='#9fb6cb';g.lineWidth=4;g.stroke();tx('LIVE',502,1255,14,700,'#9fb6cb');ci(502,1276,3,'#9fb6cb');
 ci(140,1414,30,'#6a7f78');ci(360,1413,64,'#fff');ci(360,1413,56,'#fbd800');
 ln([[508,1398],[540,1434]],'#fff',5);for(const [x,y,s] of [[510,1428,6],[538,1398,7],[526,1388,4]]){ln([[x-s,y],[x+s,y]],'#fff',3);ln([[x,y-s],[x,y+s]],'#fff',3)}
 [[1398,652],[1414,628],[1430,648]].forEach(([y,x])=>{ln([[620,y],[660,y]],'#fff',4);ln([[x,y-7],[x,y+7]],'#fff',4)});g.restore()}}})();
