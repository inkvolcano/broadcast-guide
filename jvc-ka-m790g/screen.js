/* Status picture for the working copy of the KA-M790G: our own drawing, not a screen of the adapter. */
{
const F='"Barlow Semi Condensed",Barlow,sans-serif';
function drawScreen(g,W,H,s){g.save();g.fillStyle='#14181a';g.fillRect(0,0,W,H);g.textBaseline='middle';
 const box=(x,y,w,h,f,l)=>{g.beginPath();g.roundRect(x,y,w,h,10);g.fillStyle=f;g.fill();if(l){g.strokeStyle=l;g.lineWidth=2;g.stroke()}},t=(x,y,z,c,p=26,a='left')=>{g.font=`600 ${p}px ${F}`;g.fillStyle=c;g.textAlign=a;g.fillText(z,x,y)},C='#eef2f1',D='#a9b4b3';
 const lit=s.ty=='PVW'?'#2fd060':s.ty=='PGM'||(s.ty=='CALL'&&s.ph)?'#ff3a26':'#e4e8e2';
 t(34,40,'KA-M790G on the camera',C,30);t(W-34,40,'Control unit',C,30,'right');
 box(34,70,390,316,'#22282a','#4a5557');box(W-264,70,230,316,'#22282a','#4a5557');
 box(56,92,150,62,lit);t(228,123,'Tally lamp',C);
 box(56,176,62,62,s.call=='press'?'#ff3a26':s.call=='on'?'#35d566':'#c3c9c4');t(228,207,'CALL button',C);
 t(56,276,'Power from',D);t(228,276,!s.on?'off':s.psel=='RM'?'control unit':'camera side',C);
 t(56,314,'Microphone',D);t(228,314,s.mic,C);t(56,352,'Level',D);for(let i=0;i<9;i++){g.fillStyle=i<s.level?'#86d3d1':'#445053';g.fillRect(228+i*18,342,12,20)}
 const x=W-242;t(x,110,'Power',D);t(x+186,110,s.rcu?'on':'off',C,26,'right');t(x,154,'TALLY',D);const r=s.call=='press'&&s.link&&s.ph;box(x+126,136,60,36,r?'#ff3a26':'#59605f');
 const ln=(y,a,c)=>{g.strokeStyle=c;g.fillStyle=c;g.lineWidth=4;g.beginPath();g.moveTo(436,y);g.lineTo(W-276,y);g.stroke();const e=a>0?W-276:436;g.beginPath();g.moveTo(e+a*2,y);g.lineTo(e-a*14,y-9);g.lineTo(e-a*14,y+9);g.fill()},n='#445053';
 t(530,96,'signals',D,22,'center');ln(123,-1,s.link&&s.ty!='OFF'?'#86d3d1':n);t(530,180,'call',D,22,'center');ln(207,1,s.link&&s.call=='press'?'#ff3a26':n);t(530,250,'power',D,22,'center');ln(276,-1,s.on&&s.psel=='RM'?'#ffe37a':n);t(530,326,'voice',D,22,'center');ln(352,1,s.link&&s.mic=='ON'?'#86d3d1':n);
 g.restore()}
globalThis.drawScreen=drawScreen}
