/* Working copy of the RM-LP25 front panel, drawn in two halves. */
{
const $=i=>document.getElementById(i),PDF='https://manuals.jvckenwood.com/download/files/LST0594-001A.pdf#page=',cv=[$('a'),$('b')],CUT=[[29,1590],[1590,3050]],VW=1024;
let s=lqStart(),sel=null,tip=null,hold='';const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bg=document.createElement('canvas');const mkbg=()=>{bg.width=1024;bg.height=3021;const g=bg.getContext('2d');g.translate(-33,-29);lqPrint(g)};mkbg();
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function paint(c,[y0,y1]){c.width=VW;c.height=y1-y0;const g=c.getContext('2d');g.drawImage(bg,0,y0-29,1024,y1-y0,0,0,1024,y1-y0);g.translate(-33,-y0);const dot=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 for(const x of [131,959])for(const y of [88,2992])dot(x,y,17,'#dfe6e6');
 for(const x of LQ.guards){g.fillStyle='#090a0b';rr(g,x-20,262,40,148,8);g.fill();g.strokeStyle='#4a4f53';g.lineWidth=3;g.stroke()}
 {const [x,y]=LQ.lock;g.fillStyle='#050606';g.fillRect(x-40,y-23,80,46);g.fillStyle='#6a7075';g.fillRect(x-14+[-24,0,24][s.lock],y-18,28,36)}
 for(const k in LQ.sq){const [x,y]=LQ.sq[k];g.fillStyle='#0a0b0c';g.fillRect(x-46,y-46,92,92);g.fillStyle=LQC[lqLight(s,k)];rr(g,x-37,y-37,74,74,8);g.fill()}
 for(const k in LQ.ov){const [x,y]=LQ.ov[k],l=lqLight(s,k);g.fillStyle='#1a1d1f';rr(g,x-37,y-27,74,54,26);g.fill();g.fillStyle=l?LQC[l]:'#8b979c';rr(g,x-31,y-21,62,42,20);g.fill()}
 const kn=(x,y,r,a,c)=>{dot(x,y,r+8,'#1c1e20');dot(x,y,r,'#3a3e41');dot(x,y,r-10,c);g.strokeStyle='#fff';g.lineWidth=7;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r-4)*Math.sin(a),y-(r-4)*Math.cos(a));g.stroke()};
 for(const k in LQ.kn){const [x,y,,c]=LQ.kn[k];kn(x,y,52,(s.rot[k]||0)*.42,c)}
 {const [x,y,w,h]=LQ.disp;g.fillStyle='#0a0c0d';rr(g,x-w/2,y-h/2,w,h,24);g.fill();const [a,b,q,z]=LQ.win;lqSeg(g,a-q/2,b-z/2,q,z,lqDisp(s),'#58f07a')}
 {const [x,y]=LQ.mode;g.fillStyle='#07080a';rr(g,x-26,y-30,52,60,8);g.fill();g.strokeStyle='#d5dadb';g.lineWidth=13;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x,y+[-30,0,30][s.mode]);g.stroke();dot(x,y+[-30,0,30][s.mode],10,'#f2f4f4')}
 {const [x,y,w,h]=LQ.tally;g.fillStyle=['#2a2e31','#f5304a','#3ce05a'][s.tally];g.fillRect(x-w/2,y-h/2,w,h)}
 {const [x,y,w,h]=LQ.base;g.fillStyle='#0c0d0e';rr(g,x-w/2,y-h/2,w,h,30);g.fill();const [,,a,b]=LQ.slot;g.fillStyle='#000';rr(g,x-a/2,y-b/2,a,b,58);g.fill();const Y=y-(s.lev-4)*35;dot(x,Y,192,'#1c1e20');dot(x,Y,184,'#111315');g.strokeStyle='#e8ecec';g.lineWidth=5;for(let i=0;i<7;i++){const t=(-225+i*45)*Math.PI/180;dot(x+68*Math.cos(t),Y+68*Math.sin(t),i==3?7:5,'#e8ecec')}g.beginPath();g.arc(x,Y,50,0,7);g.stroke();const t=s.mb*.42;g.lineWidth=9;g.beginPath();g.moveTo(x+14*Math.sin(t),Y-14*Math.cos(t));g.lineTo(x+40*Math.sin(t),Y-40*Math.cos(t));g.stroke()}
 if(sel){const e=LQ.sq[sel]||LQ.ov[sel]||LQ.kn[sel]||{lock:LQ.lock,mode:LQ.mode,display:LQ.disp,tally:LQ.tally}[sel];if(e){g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.arc(e[0],e[1],sel=='display'?150:74,0,7);g.stroke()}}}
function draw(){paint(cv[0],CUT[0]);paint(cv[1],CUT[1]);const f=tip||['Front panel','Press OPERATE first. The lights then show what a connected GY-HD250 offers: green is available, orange is chosen. Tap the upper or lower half of the iris lever to move it, and the left or right half of a knob to turn it.',7];
 $('tip').innerHTML=`<b>${esc(f[0])}</b><p>${esc(f[1])}</p><p><a href="${PDF+f[2]}" target="_blank" rel="noopener">Manual, page ${f[2]}</a></p>`;$('st').setAttribute('aria-pressed',hold=='store');$('cl').setAttribute('aria-pressed',hold=='clear');
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{lq:s}}},'*')}
function act(a){if(a=='store'||a=='clear'){hold=hold==a?'':a;sel=null;tip=[a=='store'?'Hold for two seconds':'Hold with BARS',a=='store'?'Now tap a SCENE FILE button to store the current settings in it.':'Now tap a SCENE FILE button to empty it.',a=='store'?19:20];return draw()}
 if(a=='home'){s=lqStart();sel=tip=null;hold='';return draw()}let d=1;if(/[+-]$/.test(a)&&!/^g-/.test(a)){d=a.endsWith('+')?1:-1;a=a.slice(0,-1)}sel=a;tip=lqAct(s,a,/^sc/.test(a)?hold:'',d);if(/^sc/.test(a))hold='';draw()}
/* go: control, with the panel switched on. "x!" only marks the control */
function go(k){s=lqStart();s.op=1;hold='';if(k=='operate')s.op=0;if(/^kW/.test(k))s.wb='wM';if(/^kB/.test(k))s.bpaint=1;if(k=='kGamma')s.gamma=1;if(k=='kDetail')s.detail=1;if(/^(wpaint|awhite)$/.test(k))s.wb='wA';if(k=='bpaint')s.bpaint=0;if(k=='kPre')s.mode=1;if(k=='store'||k=='clear'){if(k=='clear')lqAct(s,'sc1','store');return act(k)}
 if(k=='lock0'){tip=['LOCK','OFF: every control works.',7];sel='lock';return draw()}if(/^(lock|mode)\d/.test(k)){const n=+k.at(-1);k=k.slice(0,-1);if(k=='lock'){s.lock=n-1}else s.mode=(n+2)%3}act(k)}
const near=(l,x,y,r,q=r)=>{for(const k in l)if(Math.abs(x-l[k][0])<r&&Math.abs(y-l[k][1])<q)return k},hit=(x,y)=>{const k=near(LQ.sq,x,y,50)||near(LQ.ov,x,y,56,50);if(k)return k;const n=near(LQ.kn,x,y,64);if(n)return n+(x<LQ.kn[n][0]?'-':'+');const L=LQ.lever,Y=L[1]-(s.lev-4)*35;if(Math.hypot(x-L[0],y-Y)<75)return 'mblack'+(x<L[0]?'-':'+');if(Math.abs(x-L[0])<195&&Math.abs(y-L[1])<360)return y<Y?'lever+':'lever-';
 if(Math.abs(x-545)<62&&Math.abs(y-336)<70)return 'lock';if(Math.abs(x-403)<90&&Math.abs(y-2415)<95)return 'mode';if(Math.abs(x-328)<145&&Math.abs(y-2143)<85)return 'display';if(Math.abs(x-286)<70&&Math.abs(y-2655)<45)return 'tally'};
cv.forEach((c,i)=>c.addEventListener('click',e=>{const r=c.getBoundingClientRect(),h=hit((e.clientX-r.left)/r.width*1024+33,CUT[i][0]+(e.clientY-r.top)/r.height*(CUT[i][1]-CUT[i][0]));if(h)act(h)}));
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});addEventListener('resize',draw);document.fonts?.load?.('600 34px "Barlow Semi Condensed"').then(()=>{mkbg();draw()});
draw();window.__sim={act,go,hit,get s(){return s},get tip(){return tip}};
}
