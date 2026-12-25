/* Status picture for the working copy of the KA-HD250: our own drawing, not a screen of the adapter. */
{
const F='"Barlow Semi Condensed",Barlow,sans-serif';
function drawScreen(g,W,H,s){g.save();g.fillStyle='#14181a';g.fillRect(0,0,W,H);g.textBaseline='middle';
 const box=(x,y,w,h,f,l)=>{g.beginPath();g.roundRect(x,y,w,h,10);g.fillStyle=f;g.fill();if(l){g.strokeStyle=l;g.lineWidth=2;g.stroke()}},t=(x,y,z,c,p=26,a='left')=>{g.font=`600 ${p}px ${F}`;g.fillStyle=c;g.textAlign=a;g.fillText(z,x,y)},C='#eef2f1',D='#a9b4b3';
 t(34,40,'KA-HD250',C,30);t(W-34,40,'RM-P210',C,30,'right');box(34,70,390,316,'#22282a','#4a5557');box(W-264,70,230,316,'#22282a','#4a5557');
 g.beginPath();g.arc(88,123,28,0,7);g.fillStyle=s.tl=='PVW'?'#2fd060':s.tl=='PGM'?'#ff3a26':'#3a4346';g.fill();t(140,123,'TALLY lamp',C);
 box(57,176,62,62,s.cl=='red'?'#ff3a26':s.cl=='green'?'#35d566':s.cl=='amber'?'#ffb02e':'#59605f');t(140,207,'CALL button',C);
 t(56,276,'Power from',D);t(228,276,!s.on?'off':s.src=='RM'?'RM-P210':'DC INPUT',C);t(56,314,'Microphone',D);t(228,314,s.mic,C);t(56,352,'Level',D);for(let i=0;i<9;i++){g.fillStyle=i<s.level?'#86d3d1':'#445053';g.fillRect(228+i*18,342,12,20)}
 const x=W-242;t(x,110,'Power',D);t(x+186,110,s.src=='RM'?'on':'off',C,26,'right');t(x,154,'TALLY',D);box(x+126,136,60,36,s.cl=='red'&&s.link&&s.ph?'#ff3a26':'#59605f');
 const ln=(y,a,c)=>{g.strokeStyle=c;g.fillStyle=c;g.lineWidth=4;g.beginPath();g.moveTo(436,y);g.lineTo(W-276,y);g.stroke();const e=a>0?W-276:436;g.beginPath();g.moveTo(e+a*2,y);g.lineTo(e-a*14,y-9);g.lineTo(e-a*14,y+9);g.fill()},n='#445053';
 t(530,96,'tally',D,22,'center');ln(123,-1,s.tl!='OFF'?'#86d3d1':n);t(530,180,'call',D,22,'center');ln(207,1,s.link&&s.cl=='red'?'#ff3a26':n);t(530,250,'power',D,22,'center');ln(276,-1,s.on&&s.src=='RM'?'#ffe37a':n);t(530,326,'voice',D,22,'center');ln(352,1,s.link&&s.mic=='ON'?'#86d3d1':n);g.restore()}
globalThis.drawScreen=drawScreen}
