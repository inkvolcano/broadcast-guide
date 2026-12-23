/* Working copy of the RM-LP250S / RM-LP250M front panel, drawn in two halves. */
{
const $=i=>document.getElementById(i),PDF='https://www.adorama.com/col/productManuals/JVRMLP250S.pdf#page=',mdl=/s$/.test(location.search)?'s':'m',cv=[$('a'),$('b')];
let s=lpStart(mdl),sel=null;const CUT=[[84,1255],[1262,1870]],SX=521;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function paint(c,[y0,y1]){const W=c.width=SX*2,H=c.height=(y1-y0)*2,g=c.getContext('2d');g.scale(2,2);g.fillStyle='#17181a';g.fillRect(0,0,W,H);g.translate(-53.5,-y0);
 g.fillStyle='#e6eaea';for(const [x,y] of [[311,136],[315.5,1817]]){g.beginPath();g.arc(x,y,12,0,7);g.fill()}
 g.fillStyle='#0a0b0c';g.beginPath();g.moveTo(65,156);g.lineTo(560,156);g.lineTo(545,370);g.lineTo(80,370);g.fill();lpText(g,'CONNECTED CAM STUDIO',314,345,24,'#c5c9cc',340);
 for(const n in LP.disp){const [x,y,w,h]=LP.disp[n];g.save();g.translate(x-w/2,y-h/2);g.beginPath();g.rect(0,0,w,h);g.clip();lpScreen(g,n,w,h,s);g.restore()}
 for(const k in LP.knobs){const [x,y]=LP.knobs[k];g.fillStyle=lpRing(s,k);g.beginPath();g.arc(x,y,45,0,7);g.fill();g.fillStyle='#0d0e0f';g.beginPath();g.arc(x,y,40,0,7);g.fill();g.fillStyle='#232628';g.beginPath();g.arc(x,y,25,0,7);g.fill()}
 for(const k in LP.keys){const [x,y,w,h,r]=LP.keys[k];g.fillStyle=LCOL[lpKey(s,k)];rr(g,x-w/2,y-h/2,w,h,r);g.fill()}
 {const [x,y,r]=LP.pad;g.fillStyle='#d5d2d2';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#eceaea';g.beginPath();g.arc(x,y,r*.5,0,7);g.fill()}
 {const [x,y,w,h,r]=LP.tally;g.fillStyle=s.tally?'#f5304a':'#d8d8dc';rr(g,x-w/2,y-h/2,w,h,r);g.fill()}
 for(let i=0;i<10;i++){const [x,y,w,h,r]=LP.led(i);g.fillStyle=10-i<=s.leds?'#f0e6e8':'#3c4244';rr(g,x-w/2,y-h/2,w,h,r);g.fill()}
 {const [x,y,w,h]=LP.ctl;if(mdl=='m'){g.fillStyle='#b3231c';g.fillRect(x-w/2,y-h/2,w,h);g.fillStyle='#0e0f10';g.fillRect(x-52,y-112,102,225);g.strokeStyle='#33373a';for(let i=0;i<18;i++){g.beginPath();g.moveTo(x-52,y-106+i*12.5);g.lineTo(x+50,y-106+i*12.5);g.stroke()}}
  else{g.fillStyle='#0c0d0e';g.fillRect(x-w/2,y-h/2,w,h);const d=(s.leds-7)*-9;for(const [r,c] of [[80,'#17191a'],[74,'#25282a'],[42,'#0c0d0e'],[29,'#2c3032']]){g.fillStyle=c;g.beginPath();g.arc(x,y+d,r,0,7);g.fill()}}}
 if(sel){const e=LP.keys[sel]||LP.disp[sel];g.strokeStyle='#fff';g.lineWidth=4;if(e){rr(g,e[0]-e[2]/2-5,e[1]-e[3]/2-5,e[2]+10,e[3]+10,8);g.stroke()}else if(LP.knobs[sel]){g.beginPath();g.arc(...LP.knobs[sel],51,0,7);g.stroke()}else if(sel=='pad'){g.beginPath();g.arc(LP.pad[0],LP.pad[1],80,0,7);g.stroke()}else if(sel=='ctl'){const [x,y,w,h]=LP.ctl;g.strokeRect(x-w/2-4,y-h/2-4,w+8,h+8)}}}
function draw(){paint(cv[0],CUT[0]);paint(cv[1],CUT[1]);const f=sel?lpFn(s,sel):['Front panel','Tap a button, knob or display to see what it does. The screens start as in JVC\'s photo.',mdl=='m'?14:12];
 let x='';if((s.menu||s.shift||s.user)&&sel)x='JVC does not picture the screens in this state. The names come from the table in the manual; the device may word them differently.';else if(s.cam!=1||s.moved)x='Values that the camera would send stay empty.';
 $('tip').innerHTML=`<b>${esc(f[0])}</b><p>${esc(f[1])}</p>${x?`<p class="n">${x}</p>`:''}<p><a href="${PDF+f[2]}" target="_blank" rel="noopener">Manual, page ${f[2]}</a></p>`;
 $('sh').setAttribute('aria-pressed',!!s.shift);parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{lp:s}}},'*')}
function act(a){const m=mdl=='m';if(a=='home'){s=lpStart(mdl);sel=null;return draw()}
 if(a=='up'||a=='down'){s.leds=Math.max(0,Math.min(10,s.leds+(a=='up'?1:-1)));s.moved=1;s.auto=0;sel='ctl';return draw()}
 if(a!='user')s.user=0;if(a=='user'){s.user=!s.user;sel='B13';return draw()}
 if(a=='M1')s.menu=0;else if(a=='M2')s.menu=1;else if(a=='M3'||a=='K5'&&!s.menu)s.full=!s.full;else if(a=='M7')s.shift=!s.shift;else if(m&&!s.shift&&/^M[456]$/.test(a)){s.cam=+a[1]-3}else if(a=='B11'&&!(s.shift&&!m))s.auto=!s.auto;else if(a=='B13'&&s.shift)s.tally=!s.tally;
 sel=a;draw()}
/* go: menu, shift and control, such as 1|0|K4 */
function go(p){s=lpStart(mdl);const [a,b,c]=String(p).split('|');s.menu=+a||0;s.shift=+b||0;sel=c||null;if(c=='user'){s.user=1;sel='B13'}draw()}
const hit=(x,y)=>{for(const k in LP.keys){const [a,b,w,h]=LP.keys[k];if(Math.abs(x-a)<w/2+5&&Math.abs(y-b)<h/2+5)return k}for(const k in LP.knobs){const [a,b]=LP.knobs[k];if(Math.hypot(x-a,y-b)<50)return k}if(Math.hypot(x-LP.pad[0],y-LP.pad[1])<78)return 'pad';const [cx,cy,cw,ch]=LP.ctl;if(Math.abs(x-cx)<cw/2&&Math.abs(y-cy)<ch/2)return y<cy?'up':'down';if(Math.abs(x-324)<26&&y>1410&&y<1670)return 'led';if(Math.abs(x-LP.tally[0])<142&&Math.abs(y-LP.tally[1])<18)return 'tally';
 for(const k in LP.disp){const [a,b,w,h]=LP.disp[k];if(Math.abs(x-a)<w/2&&Math.abs(y-b)<h/2){if(k=='b9')return ['B9','B10','B11','B13'][Math.min(3,Math.floor((y-b+h/2)/(h/4)))];return k}}return null};
cv.forEach((c,i)=>c.addEventListener('click',e=>{const r=c.getBoundingClientRect(),h=hit((e.clientX-r.left)/r.width*SX+53.5,CUT[i][0]+(e.clientY-r.top)/r.height*(CUT[i][1]-CUT[i][0]));if(!h)return;if(/^(d\d|main|rec|blk|id|iris|led|tally)$/.test(h)){sel=h;draw()}else act(h)}));
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});addEventListener('resize',draw);document.fonts?.load?.('600 20px "Share Tech Mono"').then(draw);
draw();window.__sim={act,go,hit,get s(){return s}};
}
