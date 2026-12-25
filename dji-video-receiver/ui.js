/* The displays of the DJI Video Transmitter and Video Receiver, copied from the pictures in the two manuals: transmitter p. 9, receiver p. 9, 10 and 11.
 Words, values and icons are the ones in those pictures. Board: 409 x 818. The same file is in the folders of both devices. */
const TR_UI=tx1=>{const F='"Barlow Semi Condensed",Barlow,Arial,sans-serif',W='#fff',GR='#8f8f8f',GN='#00e071',Y='#ffcd00';
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()},R=(c,x,y,w,h,r,f)=>{rr(c,x,y,w,h,r);c.fillStyle=f;c.fill()};
/* text with capitals h high and w wide, x is the middle */
const t=(c,s,x,y,h,w,f=W)=>{c.save();c.fillStyle=f;c.textAlign='center';c.textBaseline='alphabetic';c.font='600 '+h/.7+'px '+F;c.translate(x,y);c.scale(w/c.measureText(s).width,1);c.fillText(s,0,0);c.restore()};
const pg=(c,p,f)=>{c.beginPath();p.forEach((a,i)=>c[i?'lineTo':'moveTo'](...a));c.closePath();c.fillStyle=f;c.fill()};
const bat=(c,x,y,w,h,l)=>{c.strokeStyle=W;c.lineWidth=l;rr(c,x+l/2,y+l/2,w-l,h-l,10);c.stroke();for(const e of [.23,.6])R(c,x+w,y+h*e,h*.14,h*.18,3,W)};
const bars=(c,x,p,w,y,hs)=>hs.forEach((h,i)=>R(c,x+p*i,y-h,w,h,3,GN));
const opt=(c,y,s,w,on)=>{const f=on?Y:GR;c.strokeStyle=f;c.lineWidth=6;rr(c,20,y+3,368,124,16);c.stroke();t(c,s,204,y+93,57,w,f)};
const ring=(c,s,y,w)=>{for(let i=0;i<60;i++){const a=i/60*2*Math.PI;c.beginPath();c.arc(202,304,67,a+.1,a+.1+2*Math.PI/60+.03);const g=Math.round(12+i/59*243);c.strokeStyle=`rgb(${g},${g},${g})`;c.lineWidth=16;c.stroke()}c.beginPath();c.arc(269,306,8,0,7);c.fillStyle=W;c.fill();t(c,s,204,y,46,w)};
const TX={
home(c,s){const b=s.mode=='b';R(c,31,50,72,62,9,W);pg(c,[[109,81],[129,58],[133,58],[133,107],[129,107],[109,86]],W);bat(c,246,45,129,74,8);t(c,'16.8V',311,102,44,104);
 if(!b){t(c,s.num||'A',204,394,187,129);bars(c,58,61.5,48,634,[20,34,47,61,75]);t(c,'Connected',204,737,57,290)}
 else{t(c,s.num||'A',204,463,187,129);t(c,'1E3M',204,570,56,128);R(c,34,648,341,122,14,Y);t(c,s.auto?'AUTO':'CH1',s.auto?204:200,739,61,s.auto?150:103,'#000');if(!s.auto){pg(c,[[334,673],[351,692],[348,696],[320,696],[317,692]],'#000');pg(c,[[334,745],[351,726],[348,722],[320,722],[317,726]],'#000')}}}};
const RX={
home(c,s){const b=s.mode=='b',d=b?9:0;t(c,'1080P',76,72,45,118);t(c,'24',184,72,45,47);bat(c,282,26,98,50,4.5);t(c,'16.8V',331,68,36,80);
 if(b){t(c,'A',204,399,207,141);t(c,'CH1',204,523,54,93,GR)}else{t(c,'CTRL-'+(s.ctrl||'A'),198,302,71,262,GR);t(c,'CH9',172,513,142,259);c.beginPath();c.arc(346,441,27,0,7);c.fillStyle=GN;c.fill()}
 R(c,37+d,597,123,76,13,GN);t(c,'RX',99+d,657,50,63,'#000');bars(c,187+d,34,28,672,[20,34,48,61,76]);t(c,'35.9Mbps',196+d*.7,767,52,245,GR)},
connect(c,s){t(c,'Connect',203,121,47,170);opt(c,353,'Control',208,!s.sel);opt(c,500,'Broadcast',284,!!s.sel)},
ab(c,s){opt(c,221,'Control A',262,!s.sel);opt(c,500,'Control B',258,!!s.sel)},
link(c){ring(c,'Linking...',494,181)},search(c){ring(c,'Searching...',502,240)}};
const P=tx1?TX:RX;
return {tx:tx1,has:n=>!!P[n],draw(c,w,h,s){s=s||{};c.save();c.fillStyle='#000';c.fillRect(0,0,w,h);c.scale(w/409,h/818);(P[s.scr]||P.home)(c,s);c.restore()},
/* places on the display that open an item: [item, left, top, width, height] in % */
hot:tx1?{c:[['h-vid',5,4,32,12],['h-bat',56,4,40,12],['h-num',22,22,56,30],['h-sig',10,66,80,28]],b:[['h-vid',5,4,32,12],['h-bat',56,4,40,12],['h-num',22,30,56,29],['h-code',22,61,56,12],['h-ch',6,77,88,20]]}
 :{c:[['h-fmt',2,2,52,9],['h-bat',66,2,32,9],['h-ctrl',8,26,84,13],['h-ch',8,42,86,23],['h-sig',6,71,88,26]],b:[['h-fmt',2,2,52,9],['h-bat',66,2,32,9],['h-num',22,20,56,31],['h-chb',30,55,40,11],['h-sig',6,71,88,26]]}}};
const VTX_UI=TR_UI(true),VRX_UI=TR_UI(false);
