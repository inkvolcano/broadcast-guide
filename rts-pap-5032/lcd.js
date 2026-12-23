/* Draws the PAP-5032 display (576 x 172 dots) and the keypad legends, made from the KP-series version. Used by the 3D model and by menu.html. */
var PAPLCD=(()=>{
const COL={yel:'#fff200',un:'#80bfff',pp:'#008080',pl:'#ff80ff',ifb:'#ef3239',sl:'#b3ff66',rly:'#b300b3',iso:'#bfbf00',auto:'#f6efa0',upl:'#8080c0',ifsl:'#c06000',rem:'#e23a32',amber:'#ffb000',cam:'#fba3f3',lite:'#a13fb5',ext:'#ff8a1e',dir:'#66e01c',td:'#ff8a35',aud:'#1b5fdc',ifo:'#fb5a33',tel:'#f3e97a',off:'#101214'};
const mono='"Share Tech Mono","DejaVu Sans Mono",Menlo,Consolas,monospace',sans='Barlow,Arial,sans-serif';
/* Names, colours and minus marks as in the figures on p. 46 of the manual. src = the program source of an IFB, no = no output port. */
const start=()=>{const e=()=>Array.from({length:4},()=>({a:'----',c:'un'})),p=(...l)=>l.map(a=>({a,c:'pp'})),f=(...l)=>l.map(([a,o])=>({a,c:'ifb',...o}));return {big:true,omneo:1,icons:['spk','hp'],let:{spk:'F',hp:'B'},keys:[...p('N001','N003','N005','N007'),...e(),...f(['IF05'],['IF06'],['IF07',{src:'N006'}],['IF08',{no:1}]),...e(),...p('N002','N004','N006','N008'),...e(),...f(['IF01'],['IF02'],['IF03',{src:'N006'}],['IF04',{no:1}]),...e()]}};
function icon(g,n,x,y,s=1,letter='F'){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=g.fillStyle='#f4f4ee';g.lineWidth=2;const F=(t,a,b,z,c)=>{g.fillStyle=c||'#f4f4ee';g.font='700 '+z+'px '+sans;g.textAlign='center';g.textBaseline='middle';g.fillText(t,a,b)};
 if(n=='spk'){g.beginPath();g.moveTo(1,9);g.lineTo(6,9);g.lineTo(15,1);g.lineTo(15,27);g.lineTo(6,19);g.lineTo(1,19);g.fill();g.beginPath();g.arc(14,14,12,-Math.PI/2,Math.PI/2);g.stroke();F(letter,11,14.5,12,'#000')}
 if(n=='mic'){g.beginPath();g.roundRect(6,0,11,17,5.5);g.fill();F(letter,11.5,9,11,'#000');g.beginPath();g.arc(11.5,11,9,0,Math.PI);g.stroke();g.fillRect(10.5,20,2,5);g.fillRect(4,25,15,2.5)}
 if(n=='hp'||n=='hs'){g.beginPath();g.arc(13,14,11,Math.PI*1.02,Math.PI*1.98);g.stroke();g.fillRect(0,13,5,9);g.fillRect(21,13,5,9);F(letter,13,15,13);if(n=='hs'){g.beginPath();g.arc(15,20,7,0,Math.PI*.6);g.stroke();g.fillRect(9,25,5,2.5)}}
 if(n=='omneo'){g.fillRect(0,9,28,14);g.fillRect(4,23,20,3);g.fillRect(9,26,10,3);g.fillStyle='#000';for(let i=0;i<6;i++)g.fillRect(4+i*3.6,9,1.4,8);F('OMNEO',14,4.5,8.5)}
 if(n=='afk'){g.fillStyle='#f2c500';g.fillRect(0,2,30,24);F('AFK',15,14.5,13,'#000')}
 if(n=='tone'){F('TONE',17,9,11);F(letter,17,20,11)}
 if(n=='hot'){g.fillStyle='#e0342b';g.fillRect(0,2,34,24);F('HOT',17,9,10);F('MIC',17,20,10)}
 if(n=='fs'){g.fillStyle='#ffc400';g.fillRect(0,2,30,24);F('FS',20,9,10,'#000');g.fillStyle='#222';g.fillRect(4,14,17,8)}
 if(n.endsWith('Mute')){g.fillStyle='#e8323a';g.beginPath();g.roundRect(0,0,58,28,4);g.fill();F({micMute:'MIC',hdstMute:'HDST',spkMute:'SPKR',mtxMute:'MTX'}[n],37,9,12);F('MUTE',37,21,12);g.fillStyle='#fff';icon2(g,n)}
 g.restore()}
const icon2=(g,n)=>{g.save();g.translate(3,3);g.scale(.75,.8);g.beginPath();if(n=='micMute'){g.roundRect(6,0,10,16,5);g.fill();g.fillRect(10,16,2,8);g.fillRect(5,24,12,2)}else{g.strokeStyle='#fff';g.lineWidth=3;g.arc(11,13,9,Math.PI,0);g.stroke();g.fillRect(0,12,5,9);g.fillRect(17,12,5,9)}g.restore()};
function cell(g,x,y,h,k,st){const w=72;
 if(k.sp){g.fillStyle='#d98f95';g.fillRect(x+1,y+8,14,h-9);g.fillStyle='#fff';g.font='700 11px '+sans;g.textAlign='center';g.textBaseline='middle';[...k.sp[0]].forEach((c,i)=>g.fillText(c,x+8,y+18+i*13));for(const i of [0,1]){g.fillStyle='#ffecc9';g.fillRect(x+16,y+8+i*24.5,w-18,23);g.fillStyle='#1b1510';g.font='600 14px '+mono;g.textAlign='left';g.fillText(k.sp[1+i],x+21,y+20+i*24.5)}return}
 const old=st.kp32;let c=k.bg||COL[k.c]||COL.un;if(k.hide)c='#0b0d0f';
 g.fillStyle=old?'#050505':c;const q=5;g.beginPath();g.moveTo(x+1+q,y);g.lineTo(x+w-1-q,y);g.lineTo(x+w-1,y+q);g.lineTo(x+w-1,y+h-q);g.lineTo(x+w-1-q,y+h);g.lineTo(x+1+q,y+h);g.lineTo(x+1,y+h-q);g.lineTo(x+1,y+q);g.fill();
 g.fillStyle=old?'#46ff4d':k.hide?'#9fb0b4':'#15181a';const t=k.txt??k.a,z=t.length>6?13:t.length>5?16:21;g.font='500 '+z+'px '+mono;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x+w/2,y+h/2+(k.db!=null?-4:1));
 if(k.db!=null){g.font='600 11px '+sans;g.fillText(k.db,x+w/2,y+h/2+11);if(k.bar){g.fillStyle='#000';g.fillRect(x+7,y+h-12,58,6);g.fillStyle='#16a02b';g.fillRect(x+7,y+h-12,58*(k.f??.9),6)}}
 if(k.ov){g.fillStyle=k.ov=='star'?'#ffd400':'#111';g.font='700 17px '+sans;g.fillText({star:'★',minus:'−',plus:'+',lock:'▪',chime:'♪'}[k.ov]||k.ov,x+w-11,y+12)}
 if(k.no){g.strokeStyle='#fff';g.lineWidth=1.5;g.strokeRect(x+w-16,y+h-14,10,10);g.fillStyle='#fff';g.fillRect(x+w-14,y+h-10,6,2)}if(k.listen){g.fillStyle='#19e03a';g.fillRect(x+3,y,w-6,6)}if(k.talk){g.fillStyle='#f0141c';g.fillRect(x+3,y+h-6,w-6,6)}if(k.green){g.fillStyle='#19a52e';g.fillRect(x+3,y+h-6,w-6,6)}}
/* side 0 = left display, 1 = right display */
function draw(g,W,H,st,side){const big=st.big,LH=big?172:90;g.save();g.setTransform(W/576,0,0,H/LH,0,0);g.fillStyle='#020304';g.fillRect(0,0,576,LH);
 if(st.saver){g.fillStyle='#7de3ec';g.font='500 22px '+mono;g.textBaseline='middle';g.textAlign='center';if(!side)g.fillText(st.saver,288,LH/2);g.restore();return}
 const ky=big?[0,114]:[33],kh=big?58:57,n=big?2:1;for(let r=0;r<n;r++)for(let i=0;i<8;i++)cell(g,i*72,ky[r],kh,st.keys[r*16+side*8+i],st);
 const y0=big?58:0,bh=big?56:33,mid=big?y0+bh/2:16;g.textBaseline='middle';
 if(st.menu){if(st.crumb&&big&&!side){g.fillStyle='#8fe6d2';g.font='500 14px '+mono;g.textAlign='left';let s=st.crumb;while(g.measureText(s).width>566&&s.includes('|'))s='…|'+s.replace(/^…\|/,'').split('|').slice(1).join('|');g.fillText(s,6,y0+13)}
  const y=big&&st.crumb!==undefined?y0+38:mid;for(let i=0;i<4;i++){const m=st.menu[side*4+i];if(!m)continue;const x=i*144+4;g.font='500 '+(m.w>1?17:Math.min(17,1.62*138/Math.max(1,m.t.length+(m.ar?2:0))))+'px '+mono;g.textAlign='left';const tw=g.measureText(m.t).width,ax=m.ar?15:0;if(m.ar){g.fillStyle='#7cf08a';g.beginPath();g.moveTo(x+2,y-6);g.lineTo(x+12,y);g.lineTo(x+2,y+6);g.fill()}if(m.hi){g.fillStyle='#f6f8f8';g.fillRect(x+ax,y-12,tw+8,24)}g.fillStyle=m.hi?'#050505':m.lab?'#9fb8ba':'#f4f7f7';g.fillText(m.t,x+ax+4,y+1);if(m.sc){g.fillStyle='#8fe6d2';g.beginPath();g.moveTo(x+ax+tw+13,y-3);g.lineTo(x+ax+tw+18,y-10);g.lineTo(x+ax+tw+23,y-3);g.fill();g.beginPath();g.moveTo(x+ax+tw+13,y+3);g.lineTo(x+ax+tw+18,y+10);g.lineTo(x+ax+tw+23,y+3);g.fill()}}
  if(0){g.fillStyle='#8fe6d2';g.font='600 12px '+sans;g.textAlign='right';g.fillText(st.more,570,big?y0+13:mid)}g.restore();return}
 if(!side){let x=big?540:538;if(st.omneo)icon(g,'omneo',x,mid-15);x=6;for(const n of st.left||[]){icon(g,n,x,mid-14,1,st.tone||'');x+=42}
  if(st.meter)for(let i=0;i<5;i++){g.fillStyle='#19c23a';const h=st.meter[i]*(bh-8);g.fillRect(200+i*14,y0+bh-4-h,10,h)}}
 else{let x=8;for(const n of st.icons||[]){const m=n.endsWith('Mute');icon(g,n,x,mid-14,big?1:.95,(st.let||{})[n]||'F');x+=m?64:34}
  if(st.cww){const w=150,X=576-w-6,e=st.cww.length?st.cww:[{t:'(no calls)',s:'old'}],rh=big?17:11;g.fillStyle='#b9a3dc';g.fillRect(X-16,mid-rh*1.5-1,16,rh*3+2);g.fillStyle='#fff';g.font='700 '+(big?12:9)+'px '+sans;g.textAlign='center';['C','W','W'].forEach((c,i)=>g.fillText(c,X-8,mid+(i-1)*rh));const at=Math.max(0,Math.min((st.cwwAt||0)-1,e.length-3));for(let i=0;i<3;i++){const q=e[at+i];g.fillStyle=!q?'#d5d8da':{new:'#fff',sel:'#28d5e6',talk:'#1fd03c',old:'#a9aeb1'}[q.s];g.fillRect(X,mid-rh*1.5+i*rh,w,rh-1);if(q){g.fillStyle='#0c0f10';g.textAlign='left';g.font='600 '+(big?14:10)+'px '+mono;g.fillText((e.indexOf(q)+1)+': '+q.t,X+5,mid+(i-1)*rh)}}}
  else if(st.vol){const w=160,X=576-w-6;g.fillStyle='#fff';g.beginPath();g.roundRect(X,mid-(big?22:15),w,big?44:30,4);g.fill();g.fillStyle='#15181a';g.font='600 '+(big?16:12)+'px '+sans;g.textAlign='left';g.fillText(st.vol.n+(st.vol.db?': '+st.vol.db:''),X+8,mid-(big?10:7));const G=g.createLinearGradient(X+8,0,X+w-8,0);G.addColorStop(0,'#17a62c');G.addColorStop(.6,'#f2e500');G.addColorStop(1,'#e8232a');g.fillStyle='#000';g.fillRect(X+8,mid+(big?3:3),w-16,big?13:8);g.fillStyle=G;g.fillRect(X+8,mid+(big?3:3),(w-16)*st.vol.f,big?13:8)}
  if(st.note){g.fillStyle='#f4f7f7';g.font='500 16px '+mono;g.textAlign='left';g.fillText(st.note,130,mid)}}
 g.restore()}
/* keypad legends: [id, small left, small right, main] */
const KEYS={side:[['menu2','','','MENU'],['fwd','','','FWD'],['back','','','BACK'],['upg1','','','UPG1'],['upg2','','','UPG2']],
 pad:[[['k1','1','','PGM'],['k2','2','LVOL','↑'],['k3','3','','IFB']],[['k4','4','←←','←'],['k5','5','INFO','MENU'],['k6','6','→→','→']],[['k7','7','','COPY'],['k8','8','','↓'],['k9','9','LSTN','PAGE']],[['clr','*','','CLR'],['shift','0','','SHIFT'],['sel','#','','SEL']]]};
const LIGHT={blue:'#4aa3ff',white:'#ffffff'};
function arrow(g,cx,cy,l,d){g.beginPath();const [x,y]={'↑':[0,-1],'↓':[0,1],'←':[-1,0],'→':[1,0]}[d];g.moveTo(cx-x*l,cy-y*l);g.lineTo(cx+x*l,cy+y*l);const a=l*.62;g.moveTo(cx+x*l-(x?x*a:a),cy+y*l-(x?a:y*a));g.lineTo(cx+x*l,cy+y*l);g.lineTo(cx+x*l-(x?x*a:-a),cy+y*l-(x?-a:y*a));g.stroke()}
function legend(g,W,H,key,st,pb){const c=LIGHT[st&&st.kp]||'#eef1f1';g.fillStyle='#0d0e10';g.fillRect(0,0,W,H);g.fillStyle=g.strokeStyle=c;g.textBaseline='middle';g.lineWidth=H*.055;g.lineCap='round';const [,n,s0,m]=key,s=pb&&n=='9'?'LSTN':s0,f=(z,b=600)=>b+' '+z+'px "Barlow Semi Condensed",'+sans;
 if(!n){g.font=f(H*.52);g.textAlign='center';g.fillText(m,W/2,H/2+2);return}
 g.font=f(H*.27,700);g.textAlign='left';g.fillText(n,W*.07,H*.24);if(/[←→]/.test(s)){arrow(g,W*.42,H*.24,W*.1,s[0]);arrow(g,W*.72,H*.24,W*.1,s[0])}else{g.font=f(H*.27);g.textAlign='right';g.fillText(s,W*.95,H*.24)}
 if(/[↑↓←→]/.test(m))arrow(g,W/2,H*.65,H*.19,m);else{g.font=f(H*.38);g.textAlign='center';g.fillText(m,W/2,H*.68)}}
return {draw,start,KEYS,legend,COL}})();
