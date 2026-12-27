/* Practice copy of the AK-HVF70: buttons, dial, menus and what the screen shows, as described on pages 7 to 12. */
(()=>{
const $=q=>document.querySelector(q),M=HVF70_MENUS,mi=id=>M.findIndex(m=>m.id==id),key=(m,f)=>m.id+'.'+f.n,KN=['BRIGHT','CONTRAST','PEAKING'];
const V0={};for(const m of M)for(const f of m.f)if(!f.show)V0[key(m,f)]=f.d;
const s={on:true,V:V0,U:{a:85,b:85,ct:0},m:null,pp:0,fir:0,kn:null,fnS:0,fs:'',tr:0,tg:0,up:0,ext:0,msg:['Practice viewfinder','Press MENU to open the menu. Turn SELECT to move, press it to choose. The picture is plain grey, as in the manual.']};
const v=(m,n)=>s.V[m+'.'+n],set=(m,n,x)=>s.V[m+'.'+n]=x,say=(a,b)=>s.msg=[a,b||''];let tK,tF,tM;
const uk=(q,f)=>q.id=='MARKER'?(f.n=='ZONE'?'a':'b'):'ct',ut=(q,f,n)=>q.id=='MARKER'?`USER${n}%`:'USER'+n;
const shown=(q,f,x,n)=>x=='USER'?ut(q,f,n??s.U[uk(q,f)]):String(x);
const page=()=>{const m=s.m;if(m.pg<0)return {t:'MAIN MENU',cur:m.i,rows:M.map(q=>({n:q.id}))};const q=M[m.pg];return {t:q.id,cur:m.i,edit:m.edit?(m.edit.n!=null?'b':'g'):0,rows:q.f.map((f,i)=>({n:f.n,s:f.s,gap:f.gap,v:f.show?f.d:i==m.i&&m.edit?shown(q,f,m.edit.x,m.edit.n):shown(q,f,s.V[key(q,f)])}))}};
const tell=()=>{const m=s.m;if(m.pg<0)say(M[m.i].id,M[m.i].w);else{const f=M[m.pg].f[m.i];say(M[m.pg].id+': '+f.n,f.w)}};
const store=()=>{const m=s.m,e=m.edit,q=M[m.pg],f=q.f[m.i];if(e.n!=null)s.U[uk(q,f)]=e.n;s.V[key(q,f)]=e.x;m.edit=null};
/* the menu goes away after 2 minutes; the value that you see then is kept */
const life=()=>{clearTimeout(tM);if(s.m)tM=setTimeout(()=>{if(s.m?.edit)store();s.m=null;say('Menu closed','It goes away after 2 minutes without a press. The value on the screen is kept.');draw()},120000)};
const menu=()=>{s.kn=null;s.fnS=0;s.fs='';if(!s.m){s.m={pg:-1,i:0};tell()}else if(s.m.edit){s.m.edit=null;say('Cancelled','MENU leaves the old value as it was.')}else if(s.m.pg<0){s.m=null;say('Menu closed')}else{s.m={pg:-1,i:s.m.pg};tell()}};
const press=()=>{const m=s.m;if(!m){say('SELECT dial',s.fir?'Turn it to change how easily an edge turns red.':'It works in the menu. Press MENU first.');return}
 if(m.pg<0){s.m={pg:m.i,i:0};tell();return}const q=M[m.pg],f=q.f[m.i];if(f.show){say(f.n,f.w);return}
 if(!m.edit){m.edit={x:s.V[key(q,f)]};say(f.n+': value is green','Turn SELECT to choose, press it to store. MENU cancels.');return}
 if(m.edit.x=='USER'&&m.edit.n==null){m.edit.n=s.U[uk(q,f)];say('USER: value is light blue',q.id=='MARKER'?'Turn SELECT for 80 to 100 %, press it to store.':'Turn SELECT for 0 to 63, press it to store.');return}
 store();say(f.n+': stored',f.w)};
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const turn=d=>{const m=s.m;if(!m){say('SELECT dial',s.fir?'Sensitivity of FOCUS-IN-RED changed. The manual gives no numbers for it, and there are no edges in the plain picture here.':'It works in the menu, and for the sensitivity of FOCUS-IN-RED.');return}
 if(m.pg<0){m.i=cl(m.i+d,0,M.length-1);tell();return}const q=M[m.pg],f=q.f[m.i],e=m.edit;if(!e){m.i=cl(m.i+d,0,q.f.length-1);tell();return}
 if(e.n!=null){const [a,b]=q.id=='MARKER'?[80,100]:[0,63];e.n=cl(e.n+d,a,b)}else if(f.r)e.x=cl(e.x+d,...f.r);else e.x=f.o[cl(f.o.indexOf(e.x)+d,0,f.o.length-1)]};
const WF={SCAN:'Goes between normal and underscan.',WFM:'Shows or hides the waveform.',MARKER:'Shows or hides the marker of the MARKER menu.','PIXEL TO PIXEL':'Enlarges the centre of the picture. P-P is at the top left. It is off again after the power has been off.','FOCUS-IN-RED':'Shows in red which part of the picture is in focus. Turn SELECT to change the sensitivity. It is off again after the power has been off.','CROSS HATCH':'Shows or hides the grid.',MONO:'Goes between colour and black and white.',UNDEF:'This button has no job.'};
let hl='HIGH';
const cyc=(m,n,a,b)=>{const x=v(m,n)==a?b:a;set(m,n,x);return x};
const job=n=>({SCAN:()=>cyc('VIDEO CONFIG','SCAN','NORMAL','UNDER'),WFM:()=>cyc('SYSTEM CONFIG','WFM','OFF','ON'),MARKER:()=>cyc('MARKER','MARKER','OFF','ON'),'PIXEL TO PIXEL':()=>(s.pp=!s.pp)?'ON':'OFF','FOCUS-IN-RED':()=>(s.fir=!s.fir)?'ON':'OFF','CROSS HATCH':()=>{const c=v('MARKER','CROSS HATCH');if(c!='OFF')hl=c;set('MARKER','CROSS HATCH',c=='OFF'?hl:'OFF');return c=='OFF'?'ON':'OFF'},MONO:()=>cyc('VIDEO CONFIG','MONO','OFF','ON')}[n]);
const fn=i=>{if(s.m){say('F'+(i+1),'Close the menu first in this practice copy. The manual does not say what the button does while the menu is open.');return}const n=v('FUNCTION','FUNCTION'+(i+1)),d=v('FUNCTION','FUNCTION DISPLAY');s.kn=null;clearTimeout(tF);tF=setTimeout(()=>{s.fnS=0;s.fs='';draw()},2000);
 if(d=='ON2'&&!s.fnS){s.fnS=1;s.fs='';say(`F${i+1}: ${n}`,'With ON2 the job is done at the second press.');return}
 const r=job(n)?.();if(d!='OFF'){s.fnS=1;s.fs=r?n+' '+r:''}say(`F${i+1}: ${n}${r?' '+r:''}`,WF[n])};
const knob=i=>{if(s.m){say(KN[i]+' knob','Close the menu first in this practice copy.');return}s.fnS=0;s.fs='';s.kn=i;clearTimeout(tK);tK=setTimeout(()=>{s.kn=null;draw()},2000);say(KN[i]+' knob',['Brightness of the picture in the viewfinder.','Contrast of the picture in the viewfinder.','Strength of the sharpened edges in the viewfinder.'][i]+' The level is on the screen for about 2 seconds. The value 51 is the example in the manual, which does not give the lowest and highest value.')};
const power=()=>{s.on=!s.on;s.m=s.kn=null;s.fnS=0;s.fs='';if(!s.on)s.pp=s.fir=0;say(s.on?'On':'Off',s.on?'The green POWER lamp is on.':'PIXEL TO PIXEL and FOCUS-IN-RED are now off; the menu settings stay.')};
const act=a=>{if(a=='pw')return power();if(a=='on'){if(!s.on)power();return}const t=/^(tr|tg|up|ext)([01]?)$/.exec(a);if(t){s[t[1]]=t[2]?+t[2]:s[t[1]]?0:1;say(...{tr:['Red tally','The outer lamps above and below the screen light.'],tg:['Green tally','The middle lamps above and below the screen light.'],up:['Up tally lamp','The large lamp on the rear. SYSTEM CONFIG, UP TALLY LAMP is now '+v('SYSTEM CONFIG','UP TALLY LAMP')+'.'],ext:['EXT lamp','It lights while the lens extender is used.']}[t[1]]);return}
 if(!s.on){say('The viewfinder is off','Set POWER to ON.');return}
 if(a=='x'){s.m=s.kn=null;s.fnS=0;s.fs=''}else if(a=='z')s.pp=s.fir=0;else if(a=='menu')menu();else if(a=='sel')press();else if(a=='s+')turn(1);else if(a=='s-')turn(-1);else if(/^f[123]$/.test(a))fn(+a[1]-1);else if(/^k[123]$/.test(a))knob(+a[1]-1);
 else if(a[0]=='F'){s.m=null;s.fnS=0;set('FUNCTION','FUNCTION1',a.slice(2));fn(0)}else if(a[0]=='='){const [m,n,x]=a.slice(1).split('~');set(m,n,/^SHARPNESS [HV]$/.test(n)?+x:x)}};
const go=q=>{const [m,a,b]=String(q).split('|');if(!s.on)power();if(m=='m'){s.kn=null;s.fnS=0;s.fs='';s.m={pg:+a,i:+b||0};tell()}else if(m=='act')a.split(',').forEach(act)};
const view=()=>{const W=n=>v('MARKER',n),u=(x,k)=>x=='OFF'?'':x=='USER'?s.U[k]+'%':x,D={on:s.on,pp:!!s.pp,film:v('VIDEO CONFIG','GAMMA SELECT')=='FILM',hatch:W('CROSS HATCH')=='OFF'?'':W('CROSS HATCH'),size:W('SIZE'),wfm:v('SYSTEM CONFIG','WFM')=='ON'?v('SYSTEM CONFIG','WFM POSITION'):''};
 if(W('MARKER')=='ON')D.mark={a:u(W('ZONE'),'a'),b:u(W('4:3'),'b'),c:W('CENTER')=='ON',back:W('BACK')};if(s.kn!=null)D.kn={n:KN[s.kn],v:51};if(s.fnS)D.fn={names:[1,2,3].map(i=>v('FUNCTION','FUNCTION'+i)),st:s.fs};if(s.m)D.menu=page();return D};
const B=(a,t,o='')=>`<button data-a="${a}" ${o}>${t}</button>`;
function draw(){const D=view();HVF70_DRAW($('#c').getContext('2d'),1024,600,D);const r=s.on&&s.tr?'r':'',g=s.on&&s.tg?'g':'',L=`<i class="${r}"></i><i class="${g}"></i><i class="${r}"></i>`;$('#t1').innerHTML=L;$('#t2').innerHTML=`<em class="${s.on&&s.ext?'on':''}">EXT</em>`+L;
 const at=document.activeElement?.dataset?.a;$('#f').innerHTML=B('pw',`<i class="led ${s.on?'on':''}"></i>POWER`)+B('menu','MENU')+B('s-','↺<small>SELECT</small>','aria-label="Turn SELECT counterclockwise"')+B('sel','Press<small>SELECT</small>')+B('s+','↻<small>SELECT</small>','aria-label="Turn SELECT clockwise"');
 $('#k').innerHTML=B('f1','F1')+B('f2','F2')+B('f3','F3')+B('k1','BRIGHT')+B('k2','CONTRAST')+B('k3','PEAKING');$('#x').innerHTML=B('tr','Red tally',`aria-pressed="${!!s.tr}"`)+B('tg','Green tally',`aria-pressed="${!!s.tg}"`)+B('up','Up tally',`aria-pressed="${!!s.up}"`)+B('ext','Lens extender',`aria-pressed="${!!s.ext}"`);
 $('#s').innerHTML=`<b>${s.msg[0]}</b>${s.msg[1]}`;if(at)document.querySelector(`[data-a="${at}"]`)?.focus({preventScroll:true});life();
 const u=s.on&&s.up?{HIGH:2,LOW:1,OFF:0}[v('SYSTEM CONFIG','UP TALLY LAMP')]:0;try{parent.postMessage({sim:{h:document.documentElement.offsetHeight,state:JSON.parse(JSON.stringify({D,on:s.on,tr:!!r,tg:!!g,up:u,ext:!!(s.on&&s.ext)}))}},'*')}catch(e){}}
let R,T0,used=0;const end=()=>{clearInterval(R);clearTimeout(T0)};
addEventListener('pointerdown',e=>{const a=e.target.closest('[data-a]')?.dataset.a;used=0;end();if(/^s[+-]$/.test(a))T0=setTimeout(()=>{used=1;R=setInterval(()=>{act(a);draw()},90)},420)});for(const t of ['pointerup','pointercancel'])addEventListener(t,end);
addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;if(used){used=0;return}act(b.dataset.a);draw()});addEventListener('contextmenu',e=>e.target.closest('[data-a]')&&e.preventDefault());
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act){g.act.split(',').forEach(act);draw()}if(g?.go){go(g.go);draw()}});addEventListener('resize',()=>draw());
window.__sim={s,act,go,view,draw,M};draw();document.fonts?.ready.then(()=>draw());
})();
