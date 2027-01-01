/* The display of the HBP-2X, as in the photo on page 43 of the user guide: two channel names, two level bars, a dotted line and signal bars. The channel names are our own examples. s.none = menu, not pictured, so nothing is drawn. */
function hxLcd(g,w,h,s={}){const z=w/128,Y='#ffe81a';g.setTransform(1,0,0,1,0,0);g.fillStyle='#07090c';g.fillRect(0,0,w,h);if(s.none)return;g.setTransform(z,0,0,z,0,0);
 const R=(x,y,a,b)=>{g.fillStyle=Y;g.fillRect(x,y,a,b)},v=s.v||{1:.5,2:.5},T=(t,x,y,a)=>{g.fillStyle=Y;g.font='500 13px Barlow,Arial,sans-serif';g.textAlign=a;g.textBaseline='middle';g.fillText(t,x,y)};
 const bar=(x,y,q)=>{R(x,y-5,1.2,10);R(x+57,y-5,1.2,10);R(x,y-.6,58,1.2);R(x,y-2.2,Math.max(1,58*q),4.4)};T('Channel 1',5,8,'left');bar(5,22,v[1]);for(let x=5;x<123;x+=2.6)R(x,31.5,1.4,1);bar(65,41,v[2]);T('Channel 2',123,55,'right');for(let i=0;i<5;i++)R(5+i*2.6,49-i*1.5,1.6,2+i*1.5);
 if(s.lim){g.font='600 8px Barlow,Arial,sans-serif';g.textAlign='right';g.fillText('LIM',124,7)}}
