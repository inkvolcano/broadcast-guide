/* Front panel of the JVC RM-HP250 in millimetres: x from the middle of the unit, y up from the lower edge (0 to 44).
   Every position is measured from JVC's outline drawing on page 33 of the instructions (LST0610-001A). */
const HP={
 btn:{call:[-150.1,28],fas:[-133.7,28],bars:[-133.7,12],f1:[-118.2,28],f2:[-118.2,12],f3:[-21.4,28],f4:[-21.4,12],menu:[-6.5,12],paint:[61.6,28],awb:[85,28],iris:[137.4,12]},
 tally:[-163,26.7,10.6],
 lamp:{sh:[9.6,28],gain:[32.2,28]},
 kn:{icom:[-163,12,5.3],kR:[61.6,12,5.3],kB:[85,12,5.3],mblack:[118.4,17,5.3],kiris:[157.3,17,10.6]},
 enc:{shutter:[9.6,12,6],variable:[32.2,12,6]},
 sw:{step:[43.6,22],wbal:[99.4,22]},
 pw:[186.6,18,15.4,28], rock:[186.6,18,9.7,24.3],
 lcd:[-69.75,22,61.5,14], xlr:[-185.9,16,22.6,27.1]};
/* the print: white lines and words */
function hpPrint(g,o={}){const Y=y=>44-y,W='#e4e8ea';g.save();g.translate(241.5,0);g.lineJoin='round';
 const t=(s,x,y,h,w,al='center',c=W)=>{g.save();const f=h/.7;g.font='600 '+f*10+'px "Barlow Semi Condensed",Arial,sans-serif';g.fillStyle=c;g.textBaseline='alphabetic';g.textAlign=al;g.translate(x,Y(y)+h/2);const m=g.measureText(s).width/10;const k=w?w/m:1;g.scale(k*.1,.1);g.fillText(s,0,0);g.restore()};
 const rr=(x0,x1,y0,y1,r=1.2)=>{const x=x0,y=Y(y1),w=x1-x0,h=y1-y0;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()},ln=(...p)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,Y(y)):g.moveTo(x,Y(y)));g.stroke()};
 g.strokeStyle=W;g.lineWidth=.28;
 rr(-143.2,175.2,2.6,38.5,2);g.stroke();
 for(const [a,b,c,d] of [[-142.3,-125.1,21.3,37.7],[-142.3,-125.1,3.4,20.6],[-124.3,-15.3,3.4,37.7],[-14.5,20.4,3.4,37.7],[21.1,51.3,3.4,37.7],[52,105.6,3.4,37.7],[106.4,130.4,3.4,37.7],[131.2,174.3,3.4,37.7]]){rr(a,b,c,d,.9);g.stroke()}
 /* words */
 t('TALLY',-162.8,34.1,2.1,8.2);t('CALL',-150,34.1,2.1,6.8);t('INTERCOM',-151.1,6.1,2.1,14.4);t('LEVEL',-151.2,3.2,2.1,8.4);ln([-174.3,17],[-172.5,17],[-172.5,12.3],[-170,12.3]);
 t('FULL AUTO',-133.6,33.9,2.1,14.8);t('BARS',-133.6,17.7,2.1,7.3);
 t('F1',-118.3,33.9,2.1,3);t('F2',-118.3,17.7,2.1,3);t('F3',-21.4,33.9,2.1,3);t('F4',-21.4,17.7,2.1,3);
 g.lineWidth=.55;ln([-113.8,35.7],[-93.1,35.7],[-93.1,35]);ln([-114,8.2],[-93.1,8.2],[-93.1,9]);ln([-25.7,35.7],[-46.6,35.7],[-46.6,35]);ln([-25.4,8.2],[-46.6,8.2],[-46.6,9]);
 g.lineWidth=.3;for(const [s,x,a,b] of [['MENU/SHUTTER',2.8,-9,14.6],['GAIN',36.1,32.2,39.9],['WHITE',73.1,68.2,78.3],['MASTER BLACK',118.4,107.4,129.4],['IRIS',152.9,149.9,155.9]]){rr(a,b,32.7,36,.25);g.fillStyle=W;g.fill();t(s,x,34.35,2,b-a-1.4,'center','#0c0d0e')}
 t('SHUTTER',9.6,21.7,2.1,12.8);t('PUSH-ON',9.6,18.95,1.5,9.4);t('MENU',-6.6,17.7,2.1,7.9);t('DOWN',3.7,5.6,1.5,6.3);t('UP',13.7,5.6,1.5,2.7);
 t('VARIABLE',32.2,21.7,2.1,13.1);t('PUSH-ON',32.2,18.95,1.5,9.4);t('DOWN',26.4,5.6,1.5,6.3);t('UP',36.3,5.6,1.5,2.7);
 t('STEP',43.6,29.9,2.1,7);t('HIGH',43.6,26.9,1.5,5);t('MID',48.8,22,1.5,3.6);t('LOW',43.6,16.8,1.5,4.6);
 t('PAINT',61.6,34,2.1,8);t('AUTO',84.8,33.8,2.1,7.5);t('R',56,18.1,2.1);t('B',79.5,18.1,2.1);
 t('W.BAL',99.4,29.9,2.1,8.4);t('B',99.4,26.8,1.5);t('A',103.6,22,1.5);t('PRESET',99,17,1.5,8.1);
 t('AUTO',140,20.9,1.9,7.4);t('MANU',140,18,1.9,7.9);t('CLOSE',148.5,5.4,1.5,6.9);t('OPEN',166,5.4,1.5,5.7);
 g.lineWidth=.35;for(const y of [20.3,17.2]){g.beginPath();g.rect(132.6,Y(y)-.1,3,.5);g.moveTo(133.2,Y(y)-.1);g.lineTo(133.2,Y(y)-.9);g.lineTo(135,Y(y)-.9);g.lineTo(135,Y(y)-.1);g.stroke()}for(const a of [-.9,-.3,.3,.9])ln([134.1+a*.8,18.6],[134.1+a*1.5,19.3]);
 g.lineWidth=.6;ln([-2.4,12],[3.5,12]);ln([61.6,24],[61.6,19.2]);ln([68.3,12],[78.3,12]);
 t('POWER',186.4,34.7,2.4,12.6);t('I',198.4,25.5,2.2);t('O',198.4,10.5,2.2);t('REMOTE CONTROL UNIT  RM-HP250',153.7,40.9,2.7,90);
 g.fillStyle=W;const dot=(x,y,r)=>{g.beginPath();g.arc(x,Y(y),r,0,7);g.fill()};
 for(const k in HP.kn){const [x,y,r]=HP.kn[k];for(let i=0;i<11;i++){const a=(-150+i*30)*Math.PI/180,q=k=='kiris'?11.7:6.2;dot(x+q*Math.sin(a),y+q*Math.cos(a),k=='kiris'?.55:.5)}}
 g.restore()}
/* words on the frame of the LCD */
function hpFrame(g){const Y=y=>44-y;g.save();g.translate(241.5,0);g.fillStyle='#e4e8ea';g.font='600 30px "Barlow Semi Condensed",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';for(const [s,y] of [['SHUTTER',31],['GAIN',12.9]]){g.save();g.translate(-69.7,Y(y));g.scale(.1,.1);g.fillText(s,0,0);g.restore()}
 for(const x of [-93,-46.6])for(const [y,d] of [[30.9,-1],[13.2,1]]){g.beginPath();g.moveTo(x-1.1,Y(y-d*.9));g.lineTo(x+1.1,Y(y-d*.9));g.lineTo(x,Y(y+d));g.closePath();g.strokeStyle='#e4e8ea';g.lineWidth=.35;g.stroke()}g.restore()}
/* the two lines of the LCD, on a grid of 20 characters */
function hpLcd(g,x,y,w,h,s){const L=hpLines(s),bl=s.set['6B']!='OFF',on=s.pw;g.fillStyle=!on?'#39401f':bl?'#a9c51d':'#6f7a3a';g.fillRect(x,y,w,h);if(!on)return;const cw=w*.95/20,ch=h*.8/2,c=+s.set['6A']||0;g.fillStyle=`rgba(22,30,8,${.86+c*.026})`;g.textBaseline='middle';g.textAlign='center';g.font='600 '+ch*.86+'px "Courier New",Courier,monospace';
 L.forEach((l,r)=>{for(let i=0;i<l.length&&i<20;i++)if(l[i]!=' ')g.fillText(l[i],x+w*.025+cw*(i+.5),y+h*.1+ch*(r+.54),cw*1.06)})}
