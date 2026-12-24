/* Working copy of the RM-P2580: the control panel, and the monitor on MONITOR OUTPUT 1 while the menu shows. */
{
const $=i=>document.getElementById(i),PDF='https://manuals.jvckenwood.com/download/files/LWT0110-001A.pdf#page=',esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let s=rmStart(),tip=null,sel='',tm=0,bg=null,cuts=null,bk=0,bt=0;
const WIDE=[[73,85,1757,1033]],NAR=[[150,145,1050,205],[1215,95,560,240],[120,540,460,565],[580,540,745,565],[1325,540,460,565]];
const mk=()=>{bg=document.createElement('canvas');bg.width=1911;bg.height=1322;const g=bg.getContext('2d');pPrint(g);for(const k in K9){const [x,y]=K9[k];prr(g,x-KW/2,y-KH/2,KW,KH,9);g.fillStyle='#15181a';g.fill();pCap(g,k)}};
function part(c,[x,y,w,h]){c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(bg,x,y,w,h,0,0,w,h);g.setTransform(1,0,0,1,-x,-y);const lamp=(x,y,w,h,on)=>{if(!on)return;g.shadowColor=PC.on;g.shadowBlur=16;prr(g,x-w/2,y-h/2,w,h,h/2);g.fillStyle=PC.on;g.fill();g.shadowBlur=0};
 for(const k in LED)lamp(...LED[k],34,16,rmLit(s,k)&&(k!='alarm'||!bk));lamp(...SPD[0],32,14,rmLit(s,'sp1'));lamp(...SPD[1],32,14,rmLit(s,'sp2'));for(const k in K9)if(rmLit(s,k)){g.shadowColor=PC.on;g.shadowBlur=14;ptri(g,K9[k]);g.fillStyle=PC.on;g.fill();g.shadowBlur=0}
 pWin(g,0,s);pWin(g,1,s);
 {const [a,b,r]=JOY,d={u:[0,-26],d:[0,26],l:[-26,0],r:[26,0]}[s.joy]||[0,0],o=(q,f,u=0)=>{g.fillStyle=f;g.beginPath();g.arc(a+d[0]*u,b+d[1]*u,q,0,7);g.fill()};o(r,'#1b1e20');o(r-6,'#383d41');o(110,'#2e3236');o(73,'#25292c');o(44,'#4c5156',1);o(29,'#6b7075',1)}
 const e=K9[sel];if(e){g.strokeStyle='#ff5a5f';g.lineWidth=6;prr(g,e[0]-KW/2-5,e[1]-KH/2-5,KW+10,KH+10,12);g.stroke()}}
function paint(){[...$('cv').children].forEach((c,i)=>part(c,cuts[i]))}
function draw(){const want=$('wrap').clientWidth<620?NAR:WIDE;if(cuts!=want){cuts=want;$('cv').className=want==NAR?'nar':'';$('cv').innerHTML=want.map((c,i)=>`<canvas data-i="${i}" role="img" aria-label="Control panel${want.length>1?', part '+(i+1)+' of '+want.length:''}"></canvas>`).join('')}
 paint();clearInterval(bt);bk=0;if(s.alarm)bt=setInterval(()=>{bk^=1;paint()},500);
 const m=s.m&&s.m.k!='cam';$('tv').hidden=!m;if(m){const c=$('tv');rmTv(c.getContext('2d'),c.width,c.height,s)}
 $('mon').textContent='MONITOR OUTPUT 1: '+(!s.pw?'no picture, the unit is off':s.fac?'TURN POWER OFF':s.m?(m?'the menu':'the menu of the camera'):s.mode=='B'?'the picture of the frame switcher':`the picture of camera ${s.cam}`);
 $('pw').textContent='POWER: '+(s.pw?'ON':'OFF');$('md').textContent='DIP switch 1: '+s.mode+' mode';
 const f=tip||['Control panel','Hold MENU to open the menu. Tap a button, or tap the lever on the side you want to tilt it to.',[5,26]];$('tip').innerHTML=`<b>${esc(f[0])}</b><p>${esc(f[1])}</p><p>${[f[2]].flat().map(p=>`<a href="${PDF+p}" target="_blank" rel="noopener">Manual, page ${p}</a>`).join(', ')}</p>`;
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{rm:s}}},'*')}
const later=()=>{clearTimeout(tm);const w=rmWait(s);if(w)tm=setTimeout(()=>{const t=rmTick(s,w[1]);if(t)tip=t;later();draw()},w[0])};
const SEL={menuh:'menu',lock:'set',sets:'set',clearh:'clear'};
function act(a){if(a=='home'){s=rmStart();tip=null;sel=''}else{a=a.split(' ');a.forEach(x=>tip=rmAct(s,x));sel=SEL[a.at(-1)]||a.at(-1)}later();draw()}
function go(k){[s,tip]=rmGo(s,k);sel='';later();draw()}
const hit=(x,y)=>{for(const k in K9)if(Math.abs(x-K9[k][0])<56&&Math.abs(y-K9[k][1])<56)return k;const dx=x-JOY[0],dy=y-JOY[1];if(Math.hypot(dx,dy)<215)return 'j'+(Math.abs(dx)>Math.abs(dy)?dx<0?'l':'r':dy<0?'u':'d')};
const at=e=>{const c=e.target.closest('canvas');if(!c)return;const r=c.getBoundingClientRect(),q=cuts[c.dataset.i];return hit(q[0]+(e.clientX-r.left)/r.width*q[2],q[1]+(e.clientY-r.top)/r.height*q[3])};
let hold=0,held=false;const stop=()=>clearTimeout(hold);$('cv').addEventListener('pointerdown',e=>{const k=at(e);held=false;stop();const h={menu:'menuh',set:s.m?'sets':'lock',clear:'clearh'}[k];if(h&&!(k=='menu'&&s.m))hold=setTimeout(()=>{held=true;act(h)},900)});addEventListener('pointerup',stop);addEventListener('pointercancel',stop);
$('cv').addEventListener('click',e=>{if(held){held=false;return}const k=at(e);if(k)act(k)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});addEventListener('resize',draw);document.fonts?.load?.('600 30px "Barlow Semi Condensed"').then(()=>{mk();draw()});
mk();draw();window.__sim={act,go,hit,get s(){return s},get tip(){return tip}};
}
