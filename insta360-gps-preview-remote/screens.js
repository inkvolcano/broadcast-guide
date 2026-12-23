/* Screens of the GPS Preview Remote (615 x 688), redrawn from Insta360's own pictures: the manual (preview) and the product photo (rec). The camera picture is left out. */
const GRS=(()=>{const W='#fff',FF='"Barlow Semi Condensed","Roboto Condensed",Arial,sans-serif';let g;
const path=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()},box=(x,y,w,h,r,c)=>{path(x,y,w,h,r);g.fillStyle=c;g.fill()},dot=(x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill()},cir=(x,y,r,c,l)=>{g.beginPath();g.arc(x,y,r,0,7);g.strokeStyle=c;g.lineWidth=l;g.stroke()},ln=(p,c,l)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.strokeStyle=c;g.lineWidth=l;g.stroke()},fil=(p,c)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.fillStyle=c;g.fill()};
const tx=(t,x,y,s,al='left',b=600,mw,c=W)=>{g.font=`${b} ${s}px ${FF}`;g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y,mw)};
const cam=(x,y,s,h)=>{box(x-23*s,y-13*s,46*s,32*s,5*s,W);fil([[x-13*s,y-12*s],[x-8*s,y-20*s],[x+8*s,y-20*s],[x+13*s,y-12*s]],W);cir(x,y+3*s,8*s,h,4*s)};
const batt=(x,y,h)=>{g.lineJoin='round';path(x,y-16,48,32,6);g.strokeStyle=W;g.lineWidth=4;g.stroke();box(x+6,y-10,36,20,2,W);box(x+51,y-6,5,12,2,W)};
const card=(x,y,h)=>{path(x,y-17,48,35,6);g.fillStyle=W;g.fill();fil([[x+33,y-18],[x+49,y-18],[x+49,y-6]],h);for(let i=0;i<3;i++)box(x+35,y-4+i*7,12,4,0,h)};
const gps=(x,y)=>{tx('GPS',x,y-9,27,'center',700,48);for(let i=-1;i<2;i++)box(x-6+i*17,y+10,12,9,3,W)};
const S={
preview(){g.fillStyle='#8a8e92';g.fillRect(0,0,615,688);const a=g.createLinearGradient(0,0,0,150);a.addColorStop(0,'#3a3c3e');a.addColorStop(1,'#8a8e92');g.fillStyle=a;g.fillRect(0,0,615,150);
 box(246,16,125,12,6,'#c9cbcd');card(33,101,'#55585b');tx('32:00',94,101,46,'left',600,110);gps(394,101);box(436,65,150,72,36,'#4a4c4f');cam(483,102,.98,'#4a4c4f');batt(515,101);
 box(56,558,504,127,63,'#5c5e61');cam(132,621,1.4,'#5c5e61');box(195,591,3,62,1,'#9a9c9f');tx('16:9/36MP/3s',212,623,48,'left',600,315)},
rec(){g.fillStyle='#141415';g.fillRect(0,0,615,688);box(248,13,125,11,5,'#b4b4b6');card(30,94,'#141415');tx('2h59m',90,94,46,'left',600,136);gps(394,94);box(436,59,150,70,35,'#262628');cam(483,95,.98,'#262628');batt(515,94);
 g.fillStyle='#8a8e92';g.fillRect(0,142,615,382);const k='rgba(45,47,50,.72)';dot(103,452,62,k);cir(103,452,40,W,7);dot(512,314,62,k);ln([[497,299],[527,329]],W,8);fil([[483,285],[508,287],[485,310]],W);fil([[541,343],[516,341],[539,318]],W);dot(512,452,62,k);ln([[500,424],[500,482]],W,7);fil([[504,424],[533,445],[504,466]],W);
 box(151,553,313,111,55,'#ea463c');dot(206,608,42,W);box(193,591,8,34,2,'#ea463c');box(211,591,8,34,2,'#ea463c');tx('00:05',348,610,50,'center',600,112)}};
const spots={preview:[['handle',216,0,185,46],['storage',24,62,196,78],['gps',360,62,70,78],['battery',436,62,152,78],['view',40,170,535,370],['mode',60,560,132,122],['spec',198,560,358,122]],
rec:[['handle',216,0,185,40],['storage',22,56,212,76],['gps',360,56,70,76],['battery',436,56,152,76],['circle',41,390,124,124],['arrows',450,252,124,124],['flag',450,390,124,124],['stop',151,553,313,111]]};
return {spots,draw(c,w,h,s){g=c;const n=S[s&&s.screen]?s.screen:'preview',f=w/615;g.save();g.setTransform(f,0,0,h/688,0,0);g.fillStyle='#050506';g.fillRect(0,0,615,688);path(0,0,615,688,118);g.clip();S[n]();g.restore()}}})();
