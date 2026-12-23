/* Draws the DKP-4016 display (576 x 172 dots) and the keypad legends. Used by the 3D model and by menu.html. */
var KPLCD=(()=>{
const COL={un:'#80bfff',pp:'#008080',pl:'#ff80ff',ifb:'#ff5050',sl:'#b3ff66',rly:'#b300b3',iso:'#bfbf00',auto:'#f6efa0',upl:'#8080c0',ifsl:'#c06000',rem:'#e23a32',amber:'#ffb000',cam:'#fba3f3',lite:'#a13fb5',ext:'#ff8a1e',dir:'#66e01c',td:'#ff8a35',aud:'#1b5fdc',ifo:'#fb5a33',tel:'#f3e97a',off:'#101214'};
const mono='"Share Tech Mono","DejaVu Sans Mono",Menlo,Consolas,monospace',sans='Barlow,Arial,sans-serif';
/* names and colours as in figure 6, p. 40 */
const start=()=>{const e=n=>Array(n).fill(['----','un']);return {big:true,keys:[['RGUE','pp'],['BASE','pl'],['ANC1','ifb'],['CAM2','iso'],...e(4),['UPL1','upl'],['CRIT','sl'],['RLY1','rly'],['STUD','ifsl'],...e(4)].map(([a,c])=>({a,c})),icons:['spk','hs']}};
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
 const old=st.kp32;let c=k.bg||COL[k.c]||COL.un;if(k.hide)c='#0b0d0f';
 g.fillStyle=old?'#050505':c;const q=5;g.beginPath();g.moveTo(x+1+q,y);g.lineTo(x+w-1-q,y);g.lineTo(x+w-1,y+q);g.lineTo(x+w-1,y+h-q);g.lineTo(x+w-1-q,y+h);g.lineTo(x+1+q,y+h);g.lineTo(x+1,y+h-q);g.lineTo(x+1,y+q);g.fill();
 g.fillStyle=old?'#46ff4d':k.hide?'#9fb0b4':'#15181a';const t=k.txt??k.a,z=t.length>6?13:t.length>5?16:21;g.font='500 '+z+'px '+mono;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x+w/2,y+h/2+(k.db!=null?-4:1));
 if(k.db!=null){g.font='600 11px '+sans;g.fillText(k.db,x+w/2,y+h/2+11);g.fillStyle='#000';g.fillRect(x+7,y+h-12,58,6);g.fillStyle='#16a02b';g.fillRect(x+7,y+h-12,58*(k.f??.9),6)}
 if(k.ov){g.fillStyle=k.ov=='star'?'#ffd400':'#111';g.font='700 17px '+sans;g.fillText({star:'★',minus:'−',plus:'+',lock:'▪',chime:'♪'}[k.ov]||k.ov,x+w-11,y+12)}
 if(k.listen){g.fillStyle='#19e03a';g.fillRect(x+3,y,w-6,6)}if(k.talk){g.fillStyle='#f0141c';g.fillRect(x+3,y+h-6,w-6,6)}if(k.green){g.fillStyle='#19a52e';g.fillRect(x+3,y+h-6,w-6,6)}}
/* one display: 8 keys above, 8 below, icons, menu and callers between them */
function draw(g,W,H,st){const y0=58,bh=56,mid=86;g.save();g.setTransform(W/576,0,0,H/172,0,0);g.fillStyle='#020304';g.fillRect(0,0,576,172);g.textBaseline='middle';
 if(st.saver){g.fillStyle='#7de3ec';g.font='500 22px '+mono;g.textAlign='center';g.fillText(st.saver,288,86);g.restore();return}
 for(let r=0;r<2;r++)for(let i=0;i<8;i++)cell(g,i*72,r*114,58,st.keys[r*8+i],st);
 if(st.menu){if(st.crumb){g.fillStyle='#8fe6d2';g.font='500 14px '+mono;g.textAlign='left';let s=st.crumb;while(g.measureText(s).width>566&&s.includes('|'))s='…|'+s.replace(/^…\|/,'').split('|').slice(1).join('|');g.fillText(s,10,y0+13)}
  const y=y0+38;st.menu.forEach((m,i)=>{if(!m)return;const x=(st.play&&i>1?306+(i-2)*98:i*144)+10;g.font='500 17px '+mono;g.textAlign='left';const tw=g.measureText(m.t).width;if(m.hi){g.fillStyle='#f6f8f8';g.fillRect(x-4,y-12,tw+8,24)}g.fillStyle=m.hi?'#050505':'#f4f7f7';g.fillText(m.t,x,y+1)});g.restore();return}
 let x=8;for(const n of st.icons||[]){icon(g,n,x,mid-14,1,n=='hs'?'R':'F');x+=n.endsWith('Mute')?64:40}
 if(st.cww){const w=126,X=576-w-6,e=st.cww.length?st.cww:[{t:'(no calls)',s:'old'}],rh=17;g.fillStyle='#b9a3dc';g.fillRect(X-16,mid-rh*1.5-1,16,rh*3+2);g.fillStyle='#fff';g.font='700 12px '+sans;g.textAlign='center';['C','W','W'].forEach((c,i)=>g.fillText(c,X-8,mid+(i-1)*rh));const at=Math.max(0,Math.min((st.cwwAt||0)-1,e.length-3));for(let i=0;i<3;i++){const q=e[at+i];g.fillStyle=!q?'#d5d8da':{new:'#fff',sel:'#28d5e6',talk:'#1fd03c',old:'#a9aeb1'}[q.s];g.fillRect(X,mid-rh*1.5+i*rh,w,rh-1);if(q){g.fillStyle='#0c0f10';g.textAlign='left';g.font='600 14px '+mono;g.fillText((e.indexOf(q)+1)+': '+q.t,X+5,mid+(i-1)*rh)}}}
 else if(st.vol){const w=132,X=576-w-6;g.fillStyle='#fff';g.beginPath();g.roundRect(X,mid-22,w,44,4);g.fill();g.fillStyle='#15181a';g.font='600 15px '+sans;g.textAlign='left';g.fillText(st.vol.n+(st.vol.db?': '+st.vol.db:''),X+7,mid-10);const G=g.createLinearGradient(X+8,0,X+w-8,0);G.addColorStop(0,'#17a62c');G.addColorStop(.6,'#f2e500');G.addColorStop(1,'#e8232a');g.fillStyle='#000';g.fillRect(X+7,mid+3,w-14,13);g.fillStyle=G;g.fillRect(X+7,mid+3,(w-14)*st.vol.f,13)}
 g.restore()}
/* keypad legends: [id, small left, small right, main] */
const KEYS={side:[['menu2','','','MENU'],['fwd','','','FWD'],['back','','','BACK'],['upg3','','','UPG3'],['upg4','','','UPG4']],
 pad:[[['k1','1','TYPE','LOC'],['k2','2','AFK','↑'],['k3','3','UPG2','UPG1']],[['k4','4','←←','←'],['k5','5','INFO','MENU'],['k6','6','→→','→']],[['k7','7','','COPY'],['k8','8','VM','↓'],['k9','9','','PAGE']],[['clr','*','DROP','CLR'],['shift','0','','SHIFT'],['sel','#','DIAL','SEL']]]};
const LIGHT={blue:'#4aa3ff',white:'#ffffff'};
function arrow(g,cx,cy,l,d){g.beginPath();const [x,y]={'↑':[0,-1],'↓':[0,1],'←':[-1,0],'→':[1,0]}[d];g.moveTo(cx-x*l,cy-y*l);g.lineTo(cx+x*l,cy+y*l);const a=l*.62;g.moveTo(cx+x*l-(x?x*a:a),cy+y*l-(x?a:y*a));g.lineTo(cx+x*l,cy+y*l);g.lineTo(cx+x*l-(x?x*a:-a),cy+y*l-(x?-a:y*a));g.stroke()}
function legend(g,W,H,key,st){const c=LIGHT[st&&st.kp]||'#eef1f1';g.fillStyle='#0d0e10';g.fillRect(0,0,W,H);g.fillStyle=g.strokeStyle=c;g.textBaseline='middle';g.lineWidth=H*.055;g.lineCap='round';const [,n,s0,m]=key,s=s0,f=(z,b=600)=>b+' '+z+'px "Barlow Semi Condensed",'+sans;
 if(!n){g.font=f(H*.52);g.textAlign='center';g.fillText(m,W/2,H/2+2);return}
 g.font=f(H*.27,700);g.textAlign='left';g.fillText(n,W*.07,H*.24);if(/[←→]/.test(s)){arrow(g,W*.42,H*.24,W*.1,s[0]);arrow(g,W*.72,H*.24,W*.1,s[0])}else{g.font=f(H*.27);g.textAlign='right';g.fillText(s,W*.95,H*.24)}
 if(/[↑↓←→]/.test(m))arrow(g,W/2,H*.65,H*.19,m);else{g.font=f(H*.38);g.textAlign='center';g.fillText(m,W/2,H*.68)}}
return {draw,start,KEYS,legend,COL}})();
