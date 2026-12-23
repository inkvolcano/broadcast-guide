/* V-80HD: what the built-in monitor shows and which buttons are lit, from one state object. Used by the 3D model and the practice panel.
   Menu windows, mixer and capture screens follow the pictures in the Reference Manual (pages 11, 28, 49 to 58 and others). Button colours: pages 15 to 91. */
{
const C={off:'#8d9091',white:'#f2f4f4',red:'#ff4040',green:'#00c94a',yellow:'#ffd52b',magenta:'#e24fe0',blue:'#2f63ff',light:'#86d6ff',orange:'#ff9420',purple:'#8a45ff',turq:'#4fe0b8',dark:'#6d7072'};
const pp=()=>({src:'HDMI 1',on:0,pvw:0,h:-40,v:-40,s:null,z:100,sh:'Rectangle',bc:'White',bw:0});
const ASN=[1,2,3,4].map(n=>'HDMI '+n).concat([1,2,3,4].map(n=>'SDI '+n),[1,2,3,4,5,6,7,8].map(n=>'Still '+n));
/* the eight banks as on the screen on page 97 */
const PADC={A:'blue,yellow,red,orange,turq,purple,green,magenta',B:'red,green,green,green,green,red,yellow,yellow',C:'red,blue,red,blue,red,blue,red,blue',D:'red,green,green,green,white,white,white,white',E:'green',F:'white',G:'white',H:'white'};
const start=()=>({pw:1,A:1,B:2,t:0,f:0,op:'PGM/PST',mode:0,row:'',aux:[null,null],tt:'Mix',wt:'Horizontal',dir:0,fade:0,frz:0,as:0,cap:0,ci:0,cs:0,mix:0,busy:0,split:[0,0],vt:['Split V','Split H'],bank:'A',pads:0,
 p:[pp(),pp()],d:[{src:'Still 1',on:0,pvw:0}],mon:1,stills:Array(32).fill(0),asn:ASN.slice(),mem:0,mac:0,am:0,sq:0,sqn:0,saved:{},bt:0,ks:0,
 lab:1,tal:1,ind:1,lay:['Preview','Program'],view:'Multi-View',fc:null,menu:null});
/* a plain tile with the name of the source stands in for every picture */
const HUE=[0,8,205,40,285,165,335,120,225];
const short=n=>n;
function scene(g,x,y,w,h,n){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const [k,i]=String(n).split(' ');g.fillStyle=k=='Still'?'#59616a':k=='SDI'?`hsl(${HUE[+String(n).split(' ').at(-1)]} 22% 28%)`:k=='HDMI'?`hsl(${HUE[+i]} 38% 38%)`:'#2a2f31';g.fillRect(x,y,w,h);g.fillStyle='rgba(255,255,255,.92)';g.font=`700 ${h*.2}px Barlow,Arial`;g.textAlign='center';g.textBaseline='middle';g.fillText(n,x+w/2,y+h*.44);g.restore()}
const wipe=(g,x,y,w,h,p,k)=>{g.beginPath();const a=p*w,b=p*h;if(k=='Vertical')g.rect(x,y,w,b);else if(k=='Upper Left')g.rect(x,y,a,b);else if(k=='Upper Right')g.rect(x+w-a,y,a,b);else if(k=='Lower Left')g.rect(x,y+h-b,a,b);else if(k=='Lower Right')g.rect(x+w-a,y+h-b,a,b);else if(k=='H-Center')g.rect(x+(w-a)/2,y,a,h);else if(k=='V-Center')g.rect(x,y+(h-b)/2,w,b);else g.rect(x,y,a,h)};
const col=c=>({White:'#fff',Yellow:'#ffe03a',Cyan:'#3fe6f2',Green:'#25d04a',Magenta:'#f04cf0',Red:'#ff3b35',Blue:'#3a62ff',Black:'#000'}[c]||'#fff');
function pinp(g,x,y,w,h,p,al){if(!al)return;const s0=p.s??30,F=w*s0/100,Q=h*s0/100,W=F*(p.ch??100)/100,H=Q*(p.cv??100)/100,cx=x+Math.max(W/2,Math.min(w-W/2,w/2+w*p.h/100)),cy=y+Math.max(H/2,Math.min(h-H/2,h/2+h*p.v/100));g.save();g.globalAlpha=al;
 const path=()=>{g.beginPath();if(p.sh=='Circle')g.arc(cx,cy,Math.min(W,H)/2,0,7);else if(p.sh=='Diamond'){g.moveTo(cx,cy-H/2);g.lineTo(cx+W/2,cy);g.lineTo(cx,cy+H/2);g.lineTo(cx-W/2,cy);g.closePath()}else g.rect(cx-W/2,cy-H/2,W,H)};
 g.save();path();g.clip();const z=p.z/100;scene(g,cx-F/2*z,cy-Q/2*z,F*z,Q*z,p.src);g.restore();if(p.bw){path();g.lineWidth=Math.max(1,p.bw*w/480);g.strokeStyle=col(p.bc);g.stroke()}g.restore()}
/* a keyed title: a strip with the name of its source */
function dsk(g,x,y,w,h,al,i,S){if(!al)return;g.save();g.globalAlpha=al;const t=`DSK: ${S.d[i].src}`;g.font=`700 ${h*.09}px Barlow,Arial`;g.textAlign='center';g.textBaseline='middle';const q=g.measureText(t).width+h*.1,Y=y+h*.7;g.fillStyle='#fff';g.fillRect(x+w/2-q/2,Y,q,h*.13);g.fillStyle='#111';g.fillText(t,x+w/2,Y+h*.07);g.restore()}
const bus=(g,x,y,w,h,S,k)=>{const n=S.asn[(k?S.B:S.A)-1],sp=[0,1].find(i=>S.split[i]);
 if(sp!=null){const v=S.vt[sp]=='Split V',c=S.sc?S.sc[sp]:[0,0,0],m=.5+c[0]/100;for(const i of [0,1]){g.save();g.beginPath();const a=i?m:0,q=i?1-m:m,o=a+q/2-.5+c[i+1]/100;v?g.rect(x+a*w,y,q*w,h):g.rect(x,y+a*h,w,q*h);g.clip();scene(g,v?x+o*w:x,v?y:y+o*h,w,h,S.asn[(i?S.B:S.A)-1]);g.restore()}g.fillStyle='#fff';v?g.fillRect(x+w*m-1,y,2,h):g.fillRect(x,y+h*m-1,w,2);return}
 scene(g,x,y,w,h,n)};
const live=S=>S.t>=1?1:0;
function program(g,x,y,w,h,S){const t=S.t;
 if(t>0&&t<1){const from=S.dir?1:0,p=S.dir?1-t:t;bus(g,x,y,w,h,S,from);g.save();
   if(S.tt=='Mix'){g.globalAlpha=p;const o=document.createElement('canvas');o.width=Math.ceil(w);o.height=Math.ceil(h);bus(o.getContext('2d'),0,0,o.width,o.height,S,1-from);g.drawImage(o,x,y,w,h)}else{wipe(g,x,y,w,h,p,S.wt);g.clip();bus(g,x,y,w,h,S,1-from)}g.restore()}else bus(g,x,y,w,h,S,live(S));
 S.p.forEach(p=>pinp(g,x,y,w,h,p,p.on));S.d.forEach((d,i)=>dsk(g,x,y,w,h,d.on,i,S));
 if(S.fade&&S.fc!='N/A'){g.save();g.globalAlpha=S.fade;if(/AUX/.test(S.fc))scene(g,x,y,w,h,S.aux[S.fc.slice(4)-1]);else{g.fillStyle=S.fc=='White'?'#fff':'#000';g.fillRect(x,y,w,h)}g.restore()}}
const F=(z,b=600)=>`${b} ${z}px "Noto Sans","Open Sans",Barlow,"Segoe UI",Arial,sans-serif`,CY='#38c8ff',BG='#18272f',HD='#152424';
/* the coloured mark of each menu; the drawing inside is simplified */
const ICO=n=>n<4?'#007090':n<8?'#0048c0':n<13?'#f04a0c':n<15?'#0a8f46':n==15?'#fff':n<19?'#c4007f':n<21?'#3f2d99':n<23?'#c00a0a':'#5d5c66';
function icon(g,n,x,y,z){const q=z/28;g.save();g.translate(x,y);g.scale(q,q);g.fillStyle=ICO(n);g.beginPath();g.rect(0,0,28,28);g.fill();if(n==15){g.strokeStyle='#d00';g.lineWidth=2;g.strokeRect(1,1,26,26);g.fillStyle='#d00';g.font=F(10,700);g.textAlign='center';g.textBaseline='middle';g.fillText('LIVE',14,14.5);g.restore();return}
 g.strokeStyle=g.fillStyle='#fff';g.lineWidth=2.4;g.lineJoin='round';const L=a=>{g.beginPath();a.forEach(([X,Y],i)=>i?g.lineTo(X,Y):g.moveTo(X,Y));g.closePath()},R=(a,b,c,d,f)=>f?g.fillRect(a,b,c,d):g.strokeRect(a,b,c,d);g.textAlign='center';g.textBaseline='middle';
 if(n==1){L([[6,9],[22,9],[22,15],[19,19],[9,19],[6,15]]);g.stroke()}else if(n==2){L([[7,8],[21,8],[21,13],[7,13]]);g.stroke();L([[14,11],[20,18],[16,18],[16,23],[12,23],[12,18],[8,18]]);g.fill()}else if(n==3){L([[7,6],[21,6],[21,13],[7,13]]);g.stroke();L([[12,11],[16,11],[16,16],[20,16],[14,23],[8,16],[12,16]]);g.fill()}
 else if(n==4){R(5,8,18,12);L([[5,8],[14,8],[20,14],[14,20],[5,20]]);g.fill()}else if(n==5){R(5,8,18,12);R(8,11,5,6,1);R(15,11,5,6,1)}else if(n==6){R(5,8,18,12);R(8,11,7,4,1)}else if(n==7){g.font=F(8.5,700);g.fillText('LOGO',14,14.5)}
 else if(n==8){g.beginPath();g.arc(14,14,8,0,7);g.fill();g.strokeStyle=ICO(8);g.beginPath();g.moveTo(14,14);g.lineTo(19,9);g.stroke()}else if(n==9||n==10){g.beginPath();g.arc(14,11,6,0,7);g.stroke();g.beginPath();g.moveTo(14,14);g.lineTo(14,23);g.stroke()}else if(n==11){L([[5,11],[9,11],[14,7],[14,21],[9,17],[5,17]]);g.fill();g.beginPath();g.arc(14,14,6,-.8,.8);g.stroke()}else if(n==12)for(const [i,h] of [4,10,16,8,12].entries())R(5+i*4,14-h/2,2,h,1);
 else if(n==13){R(6,7,16,14);L([[7,20],[12,12],[16,18],[18,15],[21,20]]);g.fill()}else if(n==14){R(5,7,18,14);L([[11,10],[18,14],[11,18]]);g.fill()}else if(n==16){R(6,7,16,14);R(6,12,16,1.5,1);R(11,7,1.5,6,1);R(16,7,1.5,6,1)}else if(n==17){R(8,6,12,16);R(11,10,6,1.5,1);R(11,14,6,1.5,1)}else if(n==18){for(const X of [6,13,20])R(X,7,2.5,14,1)}
 else if(n==19){g.beginPath();g.rect(7,6,14,16);g.fill();g.fillStyle=ICO(19);g.font=F(12,700);g.fillText('1',14,14.5)}else if(n==20){g.font=F(8,700);g.fillText('FILL',14,8);g.fillText('KEY',14,20)}else if(n==21){R(8,7,4,14,1);R(16,7,4,14,1)}else if(n==22){R(6,12,9,7);R(12,7,10,7)}
 else if(n==24){L([[5,9],[23,9],[21,19],[7,19]]);g.stroke()}else if(n==25){g.beginPath();g.arc(14,14,8,0,7);g.stroke();g.beginPath();g.ellipse(14,14,3.5,8,0,0,7);g.stroke();R(6,13.4,16,1.2,1)}else if(n==26){g.beginPath();g.arc(14,13,7,Math.PI,0);g.lineTo(21,21);g.lineTo(7,21);g.closePath();g.stroke()}else if(n==27){L([[8,6],[17,6],[21,10],[21,22],[8,22]]);g.stroke()}else if(n==23){L([[6,19],[19,9],[22,12],[9,22]]);g.fill()}
 else if(n==28){g.beginPath();g.arc(14,14,5,0,7);g.stroke();for(let i=0;i<8;i++){g.save();g.translate(14,14);g.rotate(i*Math.PI/4);R(-1.6,-9.5,3.2,3.5,1);g.restore()}}
 g.restore()}
const sw=(g,x,y,on)=>{g.lineWidth=1.4;g.strokeStyle=on?CY:'#737373';g.strokeRect(x,y-9.5,62,19);g.fillStyle=on?CY:'#737373';g.fillRect(on?x+19:x,y-9.5,on?43:43,19);g.fillStyle='#111';g.font=F(11,700);g.textAlign='center';g.fillText(on?'ON':'OFF',on?x+40:x+21.5,y+.5)};
const fit=(g,t,x,y,w)=>{const q=g.measureText(t).width;if(q<=w)return g.fillText(t,x,y);g.save();g.translate(x,y);g.scale(w/q,1);g.fillText(t,0,0);g.restore()};
/* one window of 300 dots: title, lines of 40 dots, black gaps of 35 dots */
function menu(g,M){const H=r=>r.gap?35:M.pick?44:r.head&&r!=M.lines[0]?50:40,tot=M.lines.reduce((a,r)=>a+H(r),0),bar=tot>234||M.more,W=bar?285:300;let y=0,cy=0,ch=40;M.lines.forEach(r=>{if(r.cur){cy=y;ch=H(r)}y+=H(r)});const vis=234,off=Math.max(0,Math.min(tot-vis,cy+ch>vis?cy+ch-vis+1:0));
 g.fillStyle='#111214';g.fillRect(0,0,300,272);g.save();g.beginPath();g.rect(0,39,300,233);g.clip();y=39-off;g.textBaseline='middle';
 for(const r of M.lines){const h=H(r);if(!r.gap){if(!r.head){g.fillStyle=BG;g.fillRect(0,y,W,h);g.fillStyle='#24363f';g.fillRect(18,y+h-1,W-18,1)}const Y=y+h/2;g.textAlign='left';if(r.head){g.font=F(16,700);g.fillStyle='#f0f2f2';g.fillText(r.l,20,y+h-20)}
   else{let x=9;if(r.ico){icon(g,r.ico,20,Y-14,28);x=57}g.fillStyle='#e8ecec';g.font=F(16,400);const vw=(()=>{g.font=F(15,400);return r.v?g.measureText(r.v).width:0})();g.font=F(16,400);const right=W-8,ar=r.arrow&&!r.ico,vx=ar?right-17:right;
    fit(g,(r.sub?'- ':'')+r.l,x+(r.sub?5:0),Y,Math.max(70,Math.min(W-x-20,r.sw!=null?W-x-85:vx-x-Math.min(vw,170)-12)));
    if(r.sw!=null)sw(g,right-63,Y,r.sw);else if(r.v){g.fillStyle=r.ed?'#fff':'#9aa5aa';g.font=F(15,400);g.textAlign='right';fit(g,r.v,vx,Y,170)}
    if(r.tick){g.strokeStyle='#3f8cff';g.lineWidth=3.5;g.beginPath();g.moveTo(W-20,Y);g.lineTo(W-16,Y+4.5);g.lineTo(W-9,Y-6);g.stroke()}
    if(ar){g.fillStyle='#5d666a';g.beginPath();g.moveTo(right-6,Y-6);g.lineTo(right,Y);g.lineTo(right-6,Y+6);g.fill()}}
   if(r.cur){g.strokeStyle='#ffdb00';g.lineWidth=2;g.strokeRect(4,y+2,W-8,h-4)}}y+=h}
 g.restore();if(bar){g.fillStyle='#363636';g.fillRect(285,39,15,233);const T=Math.max(tot,vis*(M.more?1.6:1)),q=Math.max(22,vis*vis/T);g.fillStyle='#737373';g.beginPath();g.rect(288.5,40+(vis-q-2)*off/Math.max(1,T-vis),8,q);g.fill()}
 g.fillStyle=HD;g.fillRect(0,0,300,38);g.fillStyle='#27424a';g.fillRect(0,37.5,300,1.5);g.font=F(17.5,700);g.fillStyle='#f0f2f2';const tw=Math.min(240,g.measureText(M.title).width),ic=M.ico?35:0,x0=150-(tw+ic)/2;if(ic)icon(g,M.ico,x0,5,28);g.textAlign='left';fit(g,M.title,x0+ic,19.5,240);
 if(M.strips){let x=300;for(const s of M.strips){strip(g,x,s);x+=60}}
}
/* a question box, in the middle of the screen (pages 9 and 11) */
function dlg(g,D){g.font=F(16,700);const w=Math.max(278,g.measureText(D.t[0]).width+40),h=128,X=240-w/2,Y=72;g.fillStyle='#111214';g.fillRect(X,Y,w,h);g.strokeStyle='#f0f0f0';g.lineWidth=2;g.strokeRect(X+1,Y+1,w-2,h-2);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f0f2f2';D.t.forEach((t,i)=>{g.font=F(i?14:16,i?400:700);fit(g,t,X+w/2,Y+30+i*24,w-24)});
 const b=(t,x,W2,on)=>{g.fillStyle=BG;g.fillRect(x,Y+94,W2,21);g.strokeStyle=on?'#ffdb00':'#2a4a5a';g.lineWidth=2;g.strokeRect(x,Y+94,W2,21);g.fillStyle='#f0f2f2';g.font=F(14,700);g.fillText(t,x+W2/2,Y+105)};if(D.b.length<2)b(D.b[0],X+28,w-56,1);else{b(D.b[0],X+17,102,!D.y);b(D.b[1],X+w-119,102,D.y)}}
/* the fader beside the lines of a sound input or the main mix */
const db=v=>v<=-80?1:v>=0?0:v>=-6?-v/6*.13:v>=-20?.13+(-v-6)/14*.27:v>=-30?.4+(-v-20)/10*.2:Math.min(1,.6+(-v-30)/20*.4);
function strip(g,x,s){g.fillStyle='#111214';g.fillRect(x,0,60,272);g.strokeStyle='#24363f';g.lineWidth=1;g.strokeRect(x+.5,.5,59,271);g.textAlign='center';g.textBaseline='middle';
 if(s.pt){g.font=F(10,600);g.fillStyle='#e8ecec';g.fillText('Send Point',x+30,11);g.fillStyle=CY;g.fillText(s.pt,x+30,33)}else for(const [i,t] of ['Solo','Mute'].entries()){const on=i?s.mute:s.solo;g.fillStyle=on?(i?'#d81f1f':'#1f5fe0'):BG;g.fillRect(x+4,4+i*21.5,52,17);g.strokeStyle='#33474f';g.strokeRect(x+4,4+i*21.5,52,17);g.fillStyle=on?'#fff':'#5d6a70';g.font=F(10.5,600);g.fillText(t,x+30,13+i*21.5)}
 g.fillStyle=BG;g.fillRect(x+7,54,7,182);g.fillRect(x+16,54,7,182);g.fillStyle='#c9d0d2';g.font=F(9.5,600);for(const v of [0,-6,-20,-30,-50])g.fillText(v,x+31,56+db(v)*168);g.strokeStyle='#8a9295';g.beginPath();g.moveTo(x+46,54);g.lineTo(x+46,232);g.stroke();for(let i=0;i<=12;i++){g.fillStyle='#8a9295';g.fillRect(x+43,56+i*14,6,1)}
 const Y=50+(s.v>0?-1:0)+db(s.v)*170+(s.v>=0?18-s.v*1.6:s.v>-6?18*(1+s.v/6):0);g.fillStyle=s.red?'#c33':'#6f6f6f';g.fillRect(x+40.5,Y,11,18);g.fillStyle='#fff';g.fillRect(x+40.5,Y+8,11,1.6);g.fillStyle='#e8ecec';g.font=F(10,600);fit(g,s.n,x+30,246,56);g.fillStyle=BG;g.fillRect(x+2,254,56,16);g.fillStyle='#fff';g.font=F(12.5,600);g.fillText(s.t,x+30,262.5)}
/* page 51: all sounds at once */
function mixer(g,S){g.fillStyle='#111214';g.fillRect(0,0,480,272);g.textAlign='center';g.textBaseline='middle';['All','HDMI/SDI','Audio In','Audio Out','Custom'].forEach((t,i)=>{const x=5+i*58;g.fillStyle=i?BG:'#56656c';g.fillRect(x,4,57,17);g.strokeStyle=i?'#2c3f48':'#ffdb00';g.lineWidth=i?1:2;g.strokeRect(x,4,57,17);g.fillStyle=i?'#5d6a70':'#fff';g.font=F(i==1||i==3?9:11.5,600);g.fillText(t,x+28.5,13)});
 const N='HDMI 1,HDMI 2,HDMI 3,HDMI 4,SDI 1,SDI 2,SDI 3,SDI 4,Audio Player,V.Player,Audio In 1,Audio In 2,Audio In 3/4,USB In,Bluetooth In,Main Bus,AUX 1 Bus,AUX 2 Bus,USB Out,Stream&Record'.split(',');
 N.forEach((n,i)=>{const x=i%10*48,y=27+(i>9?122:0);g.strokeStyle='#24414d';g.lineWidth=1;g.strokeRect(x+.5,y,48,122);g.fillStyle=BG;g.fillRect(x+4,y+4,6,97);g.fillRect(x+12,y+4,6,97);g.fillRect(x+1,y+105,46,16);g.fillStyle='#d5dbdc';g.font=F(9.5,600);for(const [v,q] of [[0,7],[-6,19],[-20,45],[-30,64],[-50,101]])g.fillText(v,x+(v?26:27),y+q);
  g.fillStyle=BG;for(const q of [4,22,39])g.fillRect(x+34,y+q,12,q==39?11:14);const k=S.snd?.[n]||{};g.strokeStyle=k.solo?'#3f8cff':'#c5ccce';g.lineWidth=1.6;g.beginPath();g.moveTo(x+36.5,y+15);g.lineTo(x+43,y+7);g.stroke();g.beginPath();g.arc(x+40,y+30,3.6,Math.PI,0);g.stroke();g.fillStyle=k.solo?'#3f8cff':'#c5ccce';g.fillRect(x+35.6,y+30,2,4);g.fillRect(x+42.4,y+30,2,4);g.fillStyle=k.mute?'#ff3b35':'#c5ccce';g.fillRect(x+35.5,y+43,3,3);g.font=F(8,700);g.fillText('x',x+43,y+44);
  g.fillStyle='#eef1f1';g.font=F(12,600);fit(g,n,x+24-Math.min(44,g.measureText(n).width)/2*0,y+113.5,44)})}
/* page 28 */
const CAPS=['HDMI 1','HDMI 2','HDMI 3','HDMI 4','SDI 1','SDI 2','SDI 3','SDI 4','V.PLAYER','Program','Sub Program','Preview','AUX 1','AUX 2'];
function capture(g,S){g.fillStyle='#000';g.fillRect(0,0,480,272);g.textBaseline='middle';if(S.cap==1){const o=S.ci>15?16:0;g.textAlign='center';for(let i=0;i<16;i++){const x=i%4*120,y=(i>>2)*68,n=o+i+1;if(S.stills[n-1])scene(g,x,y,120,68,'Still '+n);g.strokeStyle='#8a8a8a';g.lineWidth=1;g.strokeRect(x,y,120,68);if(!S.stills[n-1]){g.fillStyle='#fff';g.font=F(16,600);g.fillText('Still '+n,x+60,y+57)}
   if(S.ci==o+i){g.strokeStyle='#ffc400';g.lineWidth=4;g.beginPath();for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]]){const X=x+3+a*114,Y=y+3+b*62,p=a?-1:1,q=b?-1:1;g.moveTo(X+18*p,Y);g.lineTo(X,Y);g.lineTo(X,Y+16*q)}g.stroke()}}}
 else{g.fillStyle='#fff';g.textAlign='left';g.font=F(15,400);g.fillText('Select Capture Source',9,24);g.textAlign='center';CAPS.forEach((n,i)=>{const r=i<4?0:i<9?1:2,k=i-(r?r>1?9:4:0),x=i==8?382:10+k*91.5,y=[53,103,202][r],on=S.cs==i;g.fillStyle=on?CY:'#000';g.fillRect(x,y,91,35);g.strokeStyle=CY;g.lineWidth=2;g.strokeRect(x,y,91,35);g.fillStyle=on?'#111':CY;g.font=F(14,600);fit(g,n,x+45.5,y+18,84)})}}
function draw(g,w,h,S){if(!S||S.A==null)S={...start(),...S};g.save();g.fillStyle='#000';g.fillRect(0,0,w,h);if(!S.pw){g.restore();return}g.scale(w/480,h/272);if(S.cap){capture(g,S);g.restore();return}if(S.mix){mixer(g,S);g.restore();return}
 const lab=(s,x,y,z)=>{if(!S.lab||S.menu)return;g.font=`600 ${z}px "Barlow Semi Condensed",Arial`;g.textAlign='center';g.textBaseline='alphabetic';g.lineWidth=3;g.lineJoin='round';g.strokeStyle='#000';g.strokeText(s,x,y);g.fillStyle='#fff';g.fillText(s,x,y)};
 const preview=(x,y,a,b)=>{bus(g,x,y,a,b,S,1-live(S));S.p.forEach(p=>pinp(g,x,y,a,b,p,p.pvw));S.d.forEach((d,j)=>dsk(g,x,y,a,b,d.pvw,j,S))};
 const mv={'Multi-View':1,'Input-View 1':2,'Input-View 2':3,Program:4,Preview:5}[S.view]??6,ab=S.op=='A/B',onair=ab&&live(S)?S.B:S.A,next=ab&&live(S)?S.A:S.B,mid=S.t>0&&S.t<1;
 const frame=(x,y,a,b,c)=>{g.strokeStyle=c;g.lineWidth=2;g.strokeRect(x+1,y+1,a-2,b-2)};
 if(mv==1){S.lay.forEach((q,i)=>{const x=i*240,t={Preview:'PVW',Program:'PGM','Sub Program':'SUB PGM','DSK Source':'DSK'}[q]||q;if(/Program/.test(q))program(g,x,0,240,136,S);else if(q=='Preview')preview(x,0,240,136);else if(/^AUX/.test(q)){if(S.aux[q[4]-1])scene(g,x,0,240,136,S.aux[q[4]-1])}else if(/^DSK/.test(q))scene(g,x,0,240,136,S.d[0].src);if(q!='Black')lab(t,x+120,129,15)});
  for(let n=1;n<9;n++){const x=(n-1)%4*120,y=136+(n>4?68:0),q=S.asn[n-1];scene(g,x,y,120,68,q);if(S.tal){const c=n==onair||(mid&&n==next)?'#ff2a22':n==next?'#1fdc45':0;if(c)frame(x,y,120,68,c)}
   if(S.ind&&!S.menu){let i=0;for(const [v,c] of [[S.p.some(p=>p.src==q&&(p.on||p.pvw)),C.yellow],[S.d.some(p=>p.src==q&&(p.on||p.pvw)),C.magenta],[S.aux.includes(q),C.green]])if(v){g.fillStyle=c;g.fillRect(x+108,y+4+10*i++,8,8)}}}
  g.strokeStyle='#0a0c0d';g.lineWidth=1.4;g.beginPath();g.moveTo(240,0);g.lineTo(240,136);g.moveTo(0,136);g.lineTo(480,136);g.moveTo(0,204);g.lineTo(480,204);for(const x of [120,240,360]){g.moveTo(x,136);g.lineTo(x,272)}g.stroke()}
 else if(mv==4)program(g,0,0,480,272,S);else if(mv==5)preview(0,0,480,272);
 else{g.fillStyle='#101416';g.fillRect(0,0,480,272);g.fillStyle='#c5ccce';g.font=F(17,600);g.textAlign='center';g.textBaseline='middle';g.fillText(S.view=='N/A'?'':S.view,240,126);g.font=F(13,400);if(mv==2||mv==3)g.fillText('16 pictures, chosen in System > '+S.view+' Layout',240,152)}
 if(S.menu){g.save();if(S.lm&&!S.menu.strips)g.translate(180,0);menu(g,S.menu);g.restore()}if(S.dlg)dlg(g,S.dlg);
 g.restore()}
/* colour of every button and light. A second colour means it blinks between the two. */
function lights(S){if(!S||S.A==null)S={...start(),...S};const L={},P=S.pw,z=(k,v)=>L[k]=P?v:C.dark,o=C.off,lv=live(S),mid=S.t>0&&S.t<1,ab=S.op=='A/B',W=S.op=='Dissolve'||S.op=='PGM/PST(16)';
 for(let n=1;n<9;n++){const v=C.white;let a=v,b=v;if(S.A==n)a=ab?(mid||!lv?C.red:C.green):C.red;if(S.B==n)b=ab?(mid||lv?C.red:C.green):mid?C.red:C.green;if(W){const D=S.op=='Dissolve',f=i=>S.A==i?C.red:S.B==i&&(mid||!D)?(D?[C.red,v]:C.green):v;a=f(n);b=f(n+8)}z('a'+n,a);z('b'+n,b);
  const q=S.asn[n-1],r=S.row,has=q&&q!='N/A'&&(!/^Still/.test(q)||S.stills[q.slice(6)-1])?C.white:o;z('x'+n,r&&r[0]=='p'?(S.p[r[1]-1].src==q?C.yellow:has):r?(S.d[0].src==q?C.magenta:has):S.mode<2?(S.aux[S.mode]==q?C.green:has):S.mode==2?(S.mem==n?C.light:S.saved[n]?C.blue:o):n<6?C.orange:o);
  const pc=PADC[S.bank].split(',');z('pad'+n,C[pc[n-1]||pc[0]])}
 z('mode',S.row?(S.row[0]=='p'?C.yellow:C.magenta):[C.green,C.green,C.blue,C.orange][S.mode]);z('cut',S.ct?C.red:o);z('auto',S.busy?[C.red,o]:o);for(const k of ['trans','exit','sqprev','psetup'])z(k,o);z('inas',S.ia?C.green:o);z('menu',S.mo?C.green:o);z('cap',S.cap?C.red:o);z('alev',S.mix?C.green:o);z('asetup',S.ks?C.green:o);
 for(let i=1;i<5;i++)z('mon'+i,S.mon==i?C.green:o);z('split1',S.split[0]?C.red:o);z('split2',S.split[1]?C.red:o);
 const ly=(n,l)=>{z(n+'pvw',l.pvw?C.green:o);z(n+'pgm',l.on?C.red:o);z(n+'src',S.row==n?(n[0]=='p'?C.yellow:C.magenta):o)};S.p.forEach((p,i)=>ly('p'+(i+1),p));ly('d1',S.d[0]);
 z('fade',o);z('sqon',S.sq?C.green:o);z('sqnext',S.sqn?C.red:o);
 const D='#808486',X='#565a5c',l=(k,v,c)=>L[k]=P&&v?c||C.green:P?D:X;['aux1','aux2','mem','mac'].forEach((k,i)=>l('l_'+k,!S.row&&S.mode==i));l('l_mix',S.tt=='Mix');l('l_wipe',S.tt=='Wipe');l('l_bt',S.bt,'#1f9bff');for(let i=0;i<6;i++)l('sig'+i,0);
 for(let i=0;i<9;i++)L['t'+i]=P&&Math.round(S.f*8)==i?C.green:'#2d3a33';return L}
window.V80={start,draw,lights,C,CAPS,PADC};
}
