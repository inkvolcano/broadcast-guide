/* Control panel of the JVC RM-P2580, seen from above. Every position is measured from the drawings on pages 5 and 34 of JVC's
   instructions (LWT0110-001A). Units: 1/6.243 mm. x from the left edge plus 12, y from the back plus 28, front edge at 1296. */
const PX=6.243,PC={case:'#2c3033',hood:'#303437',key:'#474c50',ink:'#f1f3f3',front:'#7d8183',dark:'#0d0f10',on:'#fff3c4'};
const KW=103,KH=97;
const K9={menu:[220,270,'MENU',1],set:[350,270,'SET'],auto:[1320,270,'AUTO',1],f1:[1437,270,'F-1',1],f2:[1557,270,'F-2',1],f3:[1675,270,'F-3',1],
 speed:[350,656,'SPEED'],close:[230,775,'CLOSE'],open:[469,775,'OPEN'],near:[230,892,'NEAR'],far:[469,892,'FAR'],wide:[230,1012,'WIDE'],tele:[469,1012,'TELE'],
 n1:[688,653,'1'],n2:[805,653,'2'],n3:[924,653,'3'],n4:[688,775,'4'],n5:[805,775,'5'],n6:[924,775,'6'],n7:[688,895,'7'],n8:[805,895,'8'],n9:[924,895,'9'],clear:[688,1011,'CLEAR'],n0:[805,1011,'0\n/HOME'],enter:[924,1011,'ENTER'],
 camera:[1097,653,'CAMERA',1],position:[1214,653,'POSI-\nTION',1],opt1:[1097,775,'OPTION\n1',1],opt2:[1214,775,'OPTION\n2',1],pan:[1097,895,'AUTO\nPAN',1],patrol:[1214,895,'AUTO\nPATROL',1],minus:[1097,1011,'–',1],plus:[1214,1011,'+',1]};
const LED={power:[556,178],alarm:[556,235],lock:[556,292]},SPD=[[235,633],[235,666]],JOY=[1554,824,148],WIN=[[618,193,180,119],[815,193,338,119]],DG=[[667,744],[866,942,1021,1097]];
const ARW={up:[1554,645,0],right:[1730,825,1],down:[1551,1001,2],left:[1378,825,3]};
const prr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const pt=(g,s,x,y,h,w,al='center',c=PC.ink)=>{g.save();g.font='600 '+h*1.42+'px "Barlow Semi Condensed",Arial,sans-serif';g.fillStyle=c;g.textAlign=al;g.textBaseline='alphabetic';const m=g.measureText(s).width;g.translate(x,y+h/2);if(w)g.scale(w/m,1);g.fillText(s,0,0);g.restore()};
const ptri=(g,[x,y])=>{g.beginPath();g.moveTo(x-42,y-39);g.lineTo(x-15,y-39);g.lineTo(x-42,y-13);g.closePath()};
/* a key cap with its words */
function pCap(g,k){const [x,y,s,t]=K9[k],L=s.split('\n');g.fillStyle=PC.key;g.fillRect(x-KW/2+4,y-KH/2+4,KW-8,KH-8);
 if(/^\d$/.test(s))pt(g,s,x,y,31);else if(k=='minus'||k=='plus'){g.fillStyle=PC.ink;g.fillRect(x-16,y+1,32,6);if(k=='plus')g.fillRect(x-3,y-13,6,32)}
 else if(k=='n0'){pt(g,'0',x,y-14,29);pt(g,'/HOME',x,y+22,18,71)}else L.forEach((l,i)=>pt(g,l,x,y+(i-(L.length-1)/2)*27+(L.length>1?10:1),18,{MENU:62,SET:41,AUTO:s=='AUTO'?60:54,'F-1':31,'F-2':32,'F-3':32,SPEED:73,CLOSE:74,OPEN:61,NEAR:61,FAR:43,WIDE:56,TELE:55,CLEAR:73,ENTER:72,CAMERA:85,'POSI-':58,TION:51,OPTION:82,PAN:39,PATROL:80,1:9,2:12}[l]));
 if(t){ptri(g,K9[k]);g.fillStyle='#202426';g.fill();g.strokeStyle=PC.ink;g.lineWidth=1.6;g.stroke()}}
/* everything that is printed on the case */
function pPrint(g){const I=PC.ink,ln=(...p)=>{g.beginPath();for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.stroke()},poly=(...p)=>{g.beginPath();for(let i=0;i<p.length;i+=2)i?g.lineTo(p[i],p[i+1]):g.moveTo(p[i],p[i+1]);g.closePath();g.stroke()};
 g.fillStyle=PC.case;g.fillRect(0,0,1911,1322);g.fillStyle=PC.hood;g.fillRect(73,28,1757,474);g.strokeStyle=I;g.lineWidth=4;g.lineJoin='round';
 prr(g,115,93,1675,295,10);g.stroke();
 pt(g,'REMOTE CONTROL UNIT RM-P2580',1732,119,18,505,'right');pt(g,'SETUP',286,197,18,72);pt(g,'IRIS',347,776,20,54);pt(g,'FOCUS',347,874,20,97);pt(g,'AF',347,909,19,33);pt(g,'ZOOM',347,1014,20,84);
 g.lineWidth=2.5;for(const [a,b] of [[169,245],[407,330]]){const d=a<b?1:-1;poly(b,193,a,193,a,205,a+12*d,205,a+21*d,197,b,197)}
 for(const [x,d] of [[309,-1],[387,1]])poly(x,892,x,921,x+20*d,906);
 g.fillStyle=PC.dark;prr(g,487,155,701,183,8);g.fill();g.lineWidth=4;g.stroke();
 pt(g,'POWER',554,202,17,80);pt(g,'ALARM',554,259,17,78);pt(g,'KEY LOCK',554,317,17,112);pt(g,'CAMERA',713,180,16,94);pt(g,'POSITION',993,180,16,104);
 g.lineWidth=2.2;for(const [a,b] of [[847,931],[1140,1055]]){const d=a<b?1:-1;poly(b,175,a,175,a,186,a+12*d,186,a+18*d,179,b,179)}
 for(const w of WIN){prr(g,...w,8);g.fillStyle='#08090a';g.fill();g.lineWidth=3.5;g.stroke()}
 for(const k in LED){prr(g,LED[k][0]-19,LED[k][1]-10,38,20,10);g.fillStyle='#23272a';g.fill();g.lineWidth=3;g.stroke()}
 g.lineWidth=2.5;for(const [x0,x1,t,a,b,w] of [[130,570,'LENS',297,401,98],[586,1314,'CAMERA/POSITION',784,1123,327],[1334,1775,'PAN/TILT',1468,1643,167]]){
  for(const q of [0,5])  {g.beginPath();g.moveTo(a-43,553+q);g.lineTo(x0+q+8,553+q);g.arcTo(x0+q,553+q,x0+q,565+q,8);g.lineTo(x0+q,1089-q);g.arcTo(x0+q,1097-q,x0+q+8,1097-q,8);g.lineTo(x1-q-8,1097-q);g.arcTo(x1-q,1097-q,x1-q,1089-q,8);g.lineTo(x1-q,565+q);g.arcTo(x1-q,553+q,x1-q-8,553+q,8);g.lineTo(b+43,553+q);g.stroke()}
  for(const [e,d] of [[a,-1],[b,1]])poly(e,547,e+30*d,547,e+43*d,553,e+43*d,558,e+30*d,567,e,567);pt(g,t,(a+b)/2,558,28,w)}
 g.lineWidth=3;for(const k in ARW){const [x,y,r]=ARW[k];g.save();g.translate(x,y);g.rotate(r*Math.PI/2);poly(0,-25,42,18,40,24,32,22,25,11,-25,11,-32,22,-40,24,-42,18);g.restore()}
 for(const [x,y] of SPD){prr(g,x-18,y-9,36,18,9);g.fillStyle='#23272a';g.fill();g.stroke()}}
/* seven-segment characters, as drawn on page 34 */
const SEG={0:'abcdef',1:'bc',2:'abdeg',3:'abcdg',4:'bcfg',5:'acdfg',6:'acdefg',7:'abc',8:'abcdefg',9:'abcdfg',A:'abcefg',P:'abefg',H:'bcefg',F:'aefg',' ':''};
function pDigit(g,x,y,ch,dot,all){const S={a:[-13,-40,19,-40],b:[23,-36,18,-5],c:[17,4,11,34],d:[-22,38,10,38],e:[-25,34,-21,4],f:[-20,-5,-15,-36],g:[-17,-1,13,-1]};g.save();g.translate(x,y);g.lineCap='round';g.lineWidth=7;
 for(const k in S){const o=SEG[ch]?.includes(k);if(!o&&!all)continue;g.strokeStyle=o?PC.on:'#1b1e20';g.beginPath();g.moveTo(S[k][0],S[k][1]);g.lineTo(S[k][2],S[k][3]);g.stroke()}
 if(dot||all){g.fillStyle=dot?PC.on:'#1b1e20';g.beginPath();g.arc(29,35,5,0,7);g.fill()}g.restore()}
/* window i (0 camera, 1 position); the text ends at the right */
function pWin(g,i,s){const t=s.pw?rmShow(s)[i]:'',C=[];for(const c of t)c=='.'?C[C.length-1][1]=1:C.push([c,0]);DG[i].forEach((x,n)=>{const c=C[C.length-DG[i].length+n]||[' ',0];pDigit(g,x,253,c[0],c[1],1)})}
