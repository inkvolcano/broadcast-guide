/* Front of the JVC RM-LP55. Every position is measured in JVC's dimension drawing on page 21 of the instructions (LST0301-001A).
   x and y are points of that drawing, 7.39 to the millimetre: x from 31 to 733 (95 mm), y from 501 down to 1941 (195 mm). */
const LP={S:7.39,CX:382,CY:1221,
 arrow:{'menu+':[232,1019,1],'menu-':[232,1122,-1],'f1+':[332,1019,1],'f1-':[332,1122,-1],'f2+':[432,1019,1],'f2-':[432,1122,-1]},
 sq:{enter:[531,1121,42,36],file:[232,1226,42,36],wbal:[332,1226,42,36],gain:[432,1226,42,36],shutter:[531,1226,42,36],'focus-':[241,1366,43,45],'focus+':[523,1366,43,45],'zoom-':[241,1514,43,45],'zoom+':[523,1514,43,45],irisbtn:[521,1647,42,36]},
 kn:{fs:[382,1351],zs:[382,1499],kR:[242,1647],kB:[382,1647],mb:[279,1795],ir:[485,1795]},
 led:{paint:207,gain:291,shutter:376,iris:460,op:561},ledY:912,
 plate:[160,958,604,1890],disp:[96,575,668,841],strip:[163,867,601,928],lcd:[175,668,590,755]};
const FONT='"Barlow Semi Condensed",Arial,sans-serif',INK='#1d1e20';
function lpTxt(g,s,x,y,h,w,al){g.save();g.font='600 '+h/.7+'px '+FONT;g.fillStyle=INK;g.textAlign='center';g.textBaseline='alphabetic';const m=g.measureText(s).width;g.translate(x,y+h/2);if(w&&m>0)g.scale(w/m,1);g.fillText(s,0,0);g.restore()}
const lpRR=(g,x0,y0,x1,y1,r)=>{g.beginPath();g.moveTo(x0+r,y0);g.arcTo(x1,y0,x1,y1,r);g.arcTo(x1,y1,x0,y1,r);g.arcTo(x0,y1,x0,y0,r);g.arcTo(x0,y0,x1,y0,r);g.closePath()};
/* the grey plate with the buttons and knobs */
function lpPlate(g){g.fillStyle='#d2ccb8';g.fillRect(...LP.plate.slice(0,2),444,932);const C='#a9abb1',cell=(...a)=>{lpRR(g,...a,6);g.fillStyle=C;g.fill()};
 for(const [a,b] of [[186,279],[286,378],[386,478],[485,578]]){cell(a,981,b,1160);cell(a,1167,b,1264)}cell(186,1271,578,1411);cell(186,1419,578,1558);cell(186,1568,451,1707);cell(186,1715,378,1861);
 g.beginPath();g.moveTo(465,1568);g.arcTo(578,1568,578,1861,6);g.arcTo(578,1861,386,1861,6);g.arcTo(386,1861,386,1715,6);g.arcTo(386,1715,459,1715,6);g.arcTo(459,1715,459,1568,8);g.arcTo(459,1568,470,1568,6);g.closePath();g.fillStyle=C;g.fill();
 for(const [s,x,y,w] of [['MENU',232,1071,64],['FUNC1',332,1071,72],['FUNC2',432,1071,72],['ENTER',531,1051,72],['/SET',531,1073,46],['FILE',232,1183,46],['W.BAL',332,1183,66],['GAIN',432,1183,52],['SHUTTER',531,1183,86],['FOCUS',382,1286,76],['NEAR',240,1319,60],['FAR',523,1319,42],['SLOW',322,1397,50],['FAST',438,1397,42],['ZOOM',382,1433,66],['WIDE',240,1466,56],['TELE',523,1466,54],['SLOW',322,1544,50],['FAST',438,1544,42],['WHITE PAINT',311,1582,138],['R',197,1604,11],['B',335,1604,11],['IRIS',521,1581,42],['AUTO/MANU',521,1603,100],['MASTER BLACK',279,1730,168],['IRIS',485,1730,42],['CLOSE',425,1841,58],['OPEN',542,1841,48]])lpTxt(g,s,x,y,15,w);
 for(const k in LP.kn){const [x,y]=LP.kn[k];for(let i=0;i<11;i++){const a=(-150+i*30)*Math.PI/180;g.beginPath();g.arc(x+51*Math.sin(a),y-51*Math.cos(a),3.4,0,7);g.fillStyle=INK;g.fill()}}}
/* the plate around the LCD */
function lpDisp(g){g.fillStyle='#bcb4b0';g.fillRect(...LP.disp.slice(0,2),572,266);lpRR(g,126,638,638,786,18);g.fillStyle='#96979b';g.fill();lpTxt(g,'RM-LP55',599,596,15,94);lpTxt(g,'REMOTE CONTROL UNIT',514,619,15,257);
 g.strokeStyle=INK;g.lineWidth=2.2;for(const [a,b,c,d] of [[175,231,321,376],[388,444,534,589]]){g.beginPath();g.moveTo(a,795);g.lineTo(a,807);g.lineTo(b,807);g.moveTo(c,807);g.lineTo(d,807);g.lineTo(d,795);g.stroke()}lpTxt(g,'FUNC 1',276,807,15,80);lpTxt(g,'FUNC 2',489,807,15,82)}
/* the strip with the five lights */
function lpStrip(g){g.fillStyle='#bcb6a6';g.fillRect(...LP.strip.slice(0,2),438,61);for(const [s,x,w] of [['W.PAINT',206,60],['GAIN',290,37],['SHUTTER',374,71],['IRIS MANU',458,78],['OPERATE',559,70]])lpTxt(g,s,x,888,14,w)}
/* 2 lines of 16 characters */
function lpLcd(g,x,y,w,h,s){const L=lpLines(s),c=(s.rot?.con||0)*.07,on=s.pw;g.fillStyle=on?'#8d9c88':'#7f8c7b';g.fillRect(x,y,w,h);const cw=w/16.3,ch=h/2.12;for(let r=0;r<2;r++)for(let i=0;i<16;i++){const X=x+w*.01+cw*i,Yy=y+h*.03+(ch+h*.005)*r;g.fillStyle=`rgba(30,40,26,${.05+Math.max(0,c)*.25})`;g.fillRect(X+cw*.05,Yy,cw*.9,ch*.96);const t=(L[r]||'')[i];if(t&&t!=' '){g.fillStyle=`rgba(18,24,16,${Math.min(1,.85+c)})`;g.font='600 '+ch*.86+'px "Courier New",Courier,monospace';g.textAlign='center';g.textBaseline='middle';g.fillText(t,X+cw/2,Yy+ch*.52,cw)}}}
