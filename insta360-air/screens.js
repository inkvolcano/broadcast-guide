/* The one app screen of the Insta360 Air that Insta360 shows (720 x 1480): Settings, About Insta360, redrawn from the page "FAQ: Camera". */
const IAS=(()=>{const F='Roboto,"Noto Sans",Arial,sans-serif',R=['Serial number','Firmware version','Software version','Buy Insta360 Air','Contact us'];let g;
const ln=(p,c,l)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.strokeStyle=c;g.lineWidth=l;g.stroke()},tx=(t,x,y,s,al='left',b=400,c='#111')=>{g.font=`${b} ${s}px ${F}`;g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y)};
const spots={about:[['back',14,62,64,60],...R.map((_,i)=>[['serial','firmware','software','buy','contact'][i],20,374+i*84.5,680,78])]};
return {spots,draw(c,w,h){g=c;g.save();g.setTransform(w/720,0,0,h/1480,0,0);g.fillStyle='#fff';g.fillRect(0,0,720,1480);g.fillStyle='#000';g.fillRect(0,0,720,42);tx('17:46',40,23,27,'left',400,'#ddd');tx('98%',612,23,27,'left',400,'#ddd');
 g.fillStyle='#ffd204';g.fillRect(0,42,720,327);ln([[45,82],[36,91],[45,100]],'#222',4);tx('Insta360',50,300,54,'left',700,'#2b2b2b');
 R.forEach((t,i)=>{const y=413+i*84.5;tx(t,35,y,27);ln([[35,y+41],[720,y+41]],'#e3e3e3',2);if(i==1||i>2)ln([[688,y-10],[699,y],[688,y+10]],'#a9a9a9',4)});tx('2.2.3',667,582,24,'right');
 g.fillStyle='#f1f1f1';g.fillRect(0,1396,720,84);for(const x of [145,156,167])ln([[x,1424],[x,1449]],'#555',3);g.strokeStyle='#555';g.lineWidth=3;g.strokeRect(345,1424,24,24);ln([[564,1424],[551,1436],[564,1448]],'#555',3);g.restore()}}})();
