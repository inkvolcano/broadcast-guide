/* Status picture for the working copy of the KA-AS790G: our own drawing, not a screen of the adapter. */
{
const F='"Barlow Semi Condensed",Barlow,sans-serif';
function drawScreen(g,W,H,s){g.save();g.fillStyle='#14181a';g.fillRect(0,0,W,H);g.textBaseline='middle';
 const t=(x,y,z,c,p=26,a='left')=>{g.font=`600 ${p}px ${F}`;g.fillStyle=c;g.textAlign=a;g.fillText(z,x,y)},C='#eef2f1',D='#a9b4b3';
 [['LINK','link'],['ASI OUT','asiled'],['POWER','power']].forEach(([n,i],q)=>{const x=150+q*300;t(x,64,n,C,30,'center');g.beginPath();g.arc(x,126,30,0,7);g.fillStyle=s.led[i]?'#4be36c':'#39423f';g.fill();g.strokeStyle='#6b7376';g.lineWidth=3;g.stroke();t(x,184,s.led[i]?'lit':'dark',D,24,'center')});
 g.strokeStyle='#3c4648';g.lineWidth=2;g.beginPath();g.moveTo(34,222);g.lineTo(W-34,222);g.stroke();
 t(34,262,'ASI OUT gives',D);t(270,262,s.out?'a DVB-ASI signal':'no signal',s.out?'#86d3d1':'#ffe37a');
 t(34,314,'Video',D);t(270,314,s.out?`${s.out.n}, MPEG2, ${s.out.r} Mbps ${s.out.v}`:'-',C);t(34,366,'Sound',D);t(270,366,s.out?'MPEG1 Layer 2, 384 kbps':'-',C);g.restore()}
globalThis.drawScreen=drawScreen}
