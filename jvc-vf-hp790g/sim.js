/* Working copy of the menus and buttons of the VF-HP790G and VF-HP840U. Rules from LST1110-001C, pages 3 to 12, and LST0662-001B, pages 7 to 17. */
{
const $=i=>document.getElementById(i),cv=$('c'),M=(/m=(\w+)/.exec(location.hash)||[])[1]||'790',A=M=='790',URL=urlOf(M),OFF=offOf(M);cv.width=1024;cv.height=768;const g=cv.getContext('2d');
document.querySelectorAll('[data-m]').forEach(e=>e.hidden=e.dataset.m!=M);
const TREE=menuOf(M),ALL={};for(const t of TREE)for(const i of t.s){i.v=i.d;ALL[t.n+'>'+i.n]=i;ALL[i.n]=i;i.tab=t}
const V=n=>ALL[n].v,CH='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-./[] ',cam={on:true,b:0,c:0,p:0,stat:true,one:false,fa:false,tally:'',sw:'ON',sdi:'HD'};let nav=null,say='';
const sdi=()=>A&&V('INPUT SOURCE')=='SDI',cin=()=>V('ASPECT TYPE')=='CINEMA';
/* why an item shows ---- */
function dead(i){const n=i.n,t=i.tab.n;if(A){if((t=='MARKER SETTING'||n=='FOCUS ASSIST'||n=='LEVEL'||n=='ZEBRA'||n=='BLACK&WHITE')&&!sdi())return 'With INPUT SOURCE on VF, set this in the menu of the camera';if(n=='SDI RETURN'&&sdi())return 'SDI RETURN only works while INPUT SOURCE is VF';if((n=='FRAME RATE'||n=='FORMAT')&&V('INPUT SIGNAL')=='AUTO')return n+' only works while INPUT SIGNAL is MANUAL';if(n=='ASPECT[SD]'&&!(sdi()&&cam.sdi=='SD'))return 'ASPECT[SD] only works with an SD signal on SDI INPUT';if(n=='PEAKING FREQ.'&&cam.fa)return 'PEAKING FREQ. does not work while focus assist is on'}
 if(/^(TOP|BOTTOM)/.test(n)&&(V('ZEBRA')=='OFF'||(A&&!sdi())))return n+' only works while ZEBRA is on';if(/2$/.test(n)&&V('ZEBRA')=='1PATTERN')return n+' only works with 2PATTERNS';return 0}
const opts=i=>i.n=='RATIO'?(cin()?i.o.slice(4):i.o.slice(0,4)):i.n=='FORMAT'?(!A&&V('INPUT SIGNAL')=='RGB'?[V('FRAME RATE')=='60'?'480I':'576I']:i.o.filter(x=>x!=(V('FRAME RATE')=='60'?'576I':'480I')&&(!A||sdi()||!/^[45]/.test(x)))):i.n=='POSITION'&&!/2.35|1.85/.test(V('RATIO'))?['CENTER']:i.o;
const fix=()=>{for(const n of ['RATIO','POSITION','FORMAT']){const i=ALL[n],o=opts(i);if(!o.includes(i.v))i.v=o[0]}};
function view(){if(!cam.on)return {off:true};const v={src:sdi()?'sdi':'vf',bri:1+cam.b*.05,con:1+cam.c*.05,bl:A?.55+.045*ALL['BACK LIGHT'].o.indexOf(V('BACK LIGHT')):1,bw:(!A||sdi())&&V('BLACK&WHITE')=='B&W'};
 if(cam.stat&&!cam.one){if(!A||sdi())v.mk={r:V('RATIO').split('+'),top:V('POSITION')!='CENTER',on:V('ASPECT MARKER')=='ON',type:V('TYPE'),safe:V('SAFETY ZONE')=='ON'?parseInt(V('SIZE'))/100:0};if(V('CAMERA NAME')=='ON'&&!nav)v.name=V('NAME EDIT').trimEnd()}
 if(nav){if(nav.t==null)v.menu={title:'MAIN MENU',rows:[...TREE.map((t,j)=>({n:t.n+'..',cur:nav.i==j})),{n:'EXIT',cur:nav.i==4}]};else{const t=TREE[nav.t];v.menu={title:t.n,rows:[...t.s.map((i,j)=>({n:i.n,sub:!!i.sub,v:dead(i)?'----':i.v,cur:nav.i==j,hi:nav.i==j&&nav.e?(i.name?nav.c:-2):-1})),{n:'PAGE BACK',cur:nav.i==t.s.length}]}}}
 return v}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),pg=t=>pagesOf(t,M).map(x=>`<a href="${URL}#page=${x+OFF}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
const cur=()=>nav&&nav.t!=null?TREE[nav.t].s[nav.i]:null;
function tip(){let h='';const i=cur();
 if(!cam.on)h=`<b>The camera is off</b><p>The viewfinder has no power button. It goes on and off with the camera.</p><p>${pg('hood')}</p>`;
 else if(i){const d=dead(i),o=optT(i);h=`<b>${esc(i.n)}</b><p>${esc(i.what)}</p><p>Choices: ${esc(o)}</p>${d?`<p><mark>${esc(d)}.</mark></p>`:i.w?`<p>${esc(i.w)}</p>`:''}<p>${nav.e?'The value blinks. Turn the MENU dial to change it and press it to keep it. ':'Press the MENU dial to change it. '}${pg(i.t)}</p>`}
 else if(nav&&nav.t!=null)h=`<b>PAGE BACK</b><p>Goes back to the main menu.</p><p>${pg(TREE[nav.t].t)}</p>`;
 else if(nav){const t=TREE[nav.i];h=t?`<b>${t.n}</b><p>${esc(t.what)}</p>${t.w?`<p>${esc(t.w)}</p>`:''}<p>${pg(t.t)}</p>`:`<b>EXIT</b><p>Closes the menu.</p><p>${pg('screens')}</p>`}
 else h=`<b>${sdi()?'Picture of SDI INPUT':'Picture of the camera'}</b><p>Hold STATUS for one second to open the menu.${A&&!sdi()?' The markers of the camera picture come from the camera itself, so this copy does not draw them.':''}</p><p>BRIGHT ${cam.b}, CONTRAST ${cam.c}, PEAKING ${cam.p} steps from the middle.</p>`;
 $('tip').innerHTML=(say?`<p><mark>${esc(say)}.</mark></p>`:'')+h}
let raf=0,last,ph=true;const post=v=>parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(v)),on:cam.on,ty:cam.on?cam.tally:'',ph,sw:cam.sw}}},'*');setInterval(()=>{if(cam.on&&cam.tally=='CALL'){ph=!ph;post(last)}else ph=true},500);function draw(){fix();const v=last=view();raf=raf||requestAnimationFrame(()=>{raf=0;drawScreen(g,1024,768,last)});tip();post(v);document.querySelectorAll('[data-ty]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ty==cam.tally));document.querySelectorAll('[data-sw]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sw==cam.sw))}
const change=(i,d)=>{const o=opts(i);i.v=o[(Math.max(0,o.indexOf(i.v))+d+o.length)%o.length]};
const reset=()=>{for(const t of TREE)for(const i of t.s)i.v=i.d;say='All menu settings are back to the factory settings'};
const NEEDS='The manual does not picture it, so this copy does not draw it';
function turn(d){if(!nav){say='The MENU dial works in the menus';return}const i=cur();if(nav.e){if(i.name){const a=[...i.v.padEnd(6)];a[nav.c]=CH[(CH.indexOf(a[nav.c])+d+CH.length)%CH.length];i.v=a.join('')}else change(i,d);return}const n=nav.t==null?5:TREE[nav.t].s.length+1;nav.i=(nav.i+d+n)%n}
function press(){if(!nav){say='A short press does nothing here'+(A?'. Hold the dial for one second to open the menu of the camera':'');return}
 if(nav.t==null){if(nav.i==4)nav=null;else nav={t:nav.i,i:0,e:false,c:0};return}const i=cur();if(!i){nav={t:null,i:nav.t};return}
 if(nav.e){if(i.name){if(++nav.c>5){nav.e=false;nav.c=0}}else{nav.e=false;if(i.n=='MENU RESET'&&i.v=='EXECUTE')reset();if(i.n=='ZEBRA'&&i.v!='OFF')say='The zebra pattern shows in the picture. '+NEEDS}return}
 const q=dead(i);if(q){say=q;return}nav.e=true;nav.c=0}
function act(a){say='';const n=a.indexOf(':'),c=n<0?a:a.slice(0,n),v=n<0?undefined:a.slice(n+1);
 if(c=='power'){cam.on=v?v=='ON':!cam.on;nav=null;cam.one=false;cam.stat=true;draw();return}if(c=='close'){cam.on=true;nav=null;draw();return}
 if(c=='tallyset'){cam.on=true;nav=null;cam.tally=v=='OFF'?'':v;draw();return}if(c=='tally'){cam.tally=cam.tally==v?'':v.replace('!','');if(cam.tally=='PVW')say='Only the lamps on the front light, in green';if(cam.tally=='CALL')say='The lamps on the front blink in red';draw();return}
 if(c=='sw'){cam.sw=v;say=v=='OFF'?'The large lamp at the rear stays dark now. The lamps on the front still work':'';draw();return}
 if(!cam.on){say='The camera is off';draw();return}
 switch(c){
 case 'turn':turn(+v);break;case 'press':press();break;
 case 'hold':say=A?(sdi()?'The menu of the camera needs INPUT SOURCE on VF':'Opens the menu of the camera, which the guide of the GY-HM790 shows'):'The manual gives no function for holding the dial';break;
 case 'status':if(nav)nav=null;else{cam.stat=!cam.stat;say=cam.stat?'The markers and the name show again':'The markers and the name are hidden'}break;
 case 'menu':if(nav)nav=null;else{nav={t:null,i:0};cam.one=false}break;
 case 'one':if(nav){say='1:1 does not work while a menu is open';break}if(A&&sdi()&&cam.sdi=='SD'){say='1:1 does not work with an SD signal on SDI INPUT';break}cam.one=!cam.one;say=cam.one?'1:1 is on: every pixel of the signal shows as it is, and the markers and the name are hidden. This copy does not change the size of the picture':'1:1 is off';break;
 case 'focus':cam.fa=!cam.fa;say=cam.fa?`Focus assist is on and marks the sharp parts of the picture in ${A&&!sdi()?'colour':V('FOCUS ASSIST').toLowerCase()}. PEAKING does not work now. ${NEEDS}`:'Focus assist is off';break;
 case 'dial':{const [k,d]=v.split(',');if(k=='p'&&cam.fa){say='PEAKING does not work while focus assist is on';break}cam[k]=Math.max(-5,Math.min(5,cam[k]+ +d));if(k=='p')say='Peaking changes how sharp the outlines are. '+NEEDS;break}
 case 'sdi':cam.sdi=v;say='The example signal on SDI INPUT is now '+v;break;
 case 'set':{const q=v.lastIndexOf('=');ALL[v.slice(0,q)].v=v.slice(q+1);break}
 }draw()}
function go(path){cam.on=true;say='';const [t,n]=path.split('>'),ti=TREE.findIndex(x=>x.n==t),it=ALL[path];if(ti<0||(n&&!it)){draw();return}if(!it)nav={t:null,i:ti};else{nav={t:ti,i:TREE[ti].s.indexOf(it),e:false,c:0};if(A&&dead(it)&&it.tab.n!='VIDEO FORMAT'&&!sdi()){ALL['INPUT SOURCE'].v='SDI';say='INPUT SOURCE is now SDI, because this item only works there'}}draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',()=>act(!cam.on?'power:ON':nav?'press':'menu'));cv.addEventListener('wheel',e=>{if(nav){e.preventDefault();act('turn:'+(e.deltaY>0?1:-1))}},{passive:false});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'turn:-1',ArrowDown:'turn:1',ArrowLeft:'turn:-1',ArrowRight:'turn:1',Escape:'status',Enter:'press',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('30px "Share Tech Mono"').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return nav}};
}
