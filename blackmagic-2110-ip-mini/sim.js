/* Practice talkback buttons (manual pp. 41 and 44) and the setup program. */
{
const $=q=>document.querySelector(q),m=IPM.find(x=>x.id==decodeURIComponent(location.hash.slice(1)))||IPM[0],pg=m.p+1,DBL=450;
let tab=m.bi?'k':'w',down=false,latch=false,last=0,used=false,dir={h:'',m:''},say='Press TALK to speak. Press it twice quickly to keep the microphone on.';
const S=()=>({mic:down||latch,latch,...dir}),post=()=>parent.postMessage({sim:{h:Math.ceil($('main').getBoundingClientRect().height)+36,state:S()}},'*');
const draw=()=>{$('#tabs').hidden=!m.bi;$('#A').hidden=tab!='k';$('#B').hidden=tab!='w';document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab==tab));
 $('#mic').textContent=latch?'On, stays on':down?'On while you hold TALK':'Off';$('#hl').textContent=dir.h||'Not changed';$('#ml').textContent=dir.m||'Not changed';$('#say').textContent=say;$('[data-k=t]').classList.toggle('dn',down);$('#h').checked=down;post()};
const press=()=>{const t=performance.now();down=true;used=false;if(t-last<DBL){latch=!latch;last=0;say=latch?'Pressed twice: the microphone stays on until you press TALK twice again.':'Pressed twice: the microphone is no longer kept on.'}else{last=t;say=latch?'The microphone is on. Press TALK twice to end this.':'The microphone is on while you hold TALK.'}draw()},
 release=()=>{if(!down)return;down=false;if(used)last=0;if(!latch&&!/twice/.test(say))say='The microphone is off.';draw()},
 lev=u=>{if(down){used=true;dir.m=u?'Higher':'Lower';say=`Hold TALK and press ${u?'+':'−'}: the microphone level goes ${u?'up':'down'}.`}else{dir.h=u?'Higher':'Lower';say=`Press ${u?'+':'−'}: the headset level goes ${u?'up':'down'}.`}draw()};
$('#pg').innerHTML=`<a href="https://documents.blackmagicdesign.com/UserManuals/Blackmagic2110IPConvertersManual.pdf#page=${pg}" target="_blank" rel="noopener">Manual page ${pg}</a>`;
const T=$('[data-k=t]');T.onpointerdown=e=>{T.setPointerCapture?.(e.pointerId);press()};T.onpointerup=T.onpointercancel=release;T.onkeydown=e=>{if((e.key==' '||e.key=='Enter')&&!e.repeat){e.preventDefault();press()}};T.onkeyup=e=>{if(e.key==' '||e.key=='Enter')release()};T.oncontextmenu=e=>e.preventDefault();
$('#h').onchange=e=>{if(e.target.checked){down=true;used=true;say='TALK is held down: the microphone is on. Now press − or +.';draw()}else release()};
$('[data-k="-"]').onclick=()=>lev(0);$('[data-k="+"]').onclick=()=>lev(1);
const W=SETUP_WIN($('#B'),IPM_WIN(m),()=>post()),go=g=>{if(g=='talk'&&m.bi){tab='k';draw();return true}tab='w';const ok=W.go(g.replace('setup:',''));draw();return ok},
 act=a=>{if(!m.bi)return false;tab='k';if(a=='talk'){press();setTimeout(release,900)}else if(a=='minus'||a=='plus')lev(a=='plus');else return false;draw();return true};
$('#tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b){tab=b.dataset.tab;draw()}};
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go)go(g.go);if(g?.act)act(g.act)});addEventListener('resize',post);draw();document.fonts?.ready.then(post);window.__sim={go,act,W,state:S};
}
