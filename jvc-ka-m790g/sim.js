/* Working copy of the switches of the KA-M790G. Rules from LST1109-001A, pages 7, 12 and 13. */
{
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d'),st={mic:'OFF',level:5,call:'',psel:'RM',tally:'OFF',cam:true,rcu:true,ph:true};let cur=null,say='';cv.style.cursor='default';
const ID={};for(const t of SET)for(const i of t.s)if(i.id)ID[i.id]={...i};
const pg=p=>p.map(x=>`<a href="${URLM}#page=${x+OFF}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
const pow=()=>st.cam&&(st.psel=='BATT.'||st.rcu),link=()=>pow()&&st.rcu;
const EX={OFF:['No signal','The tally lamp is dark.',[7]],PGM:['Program tally','The lamp lights red. This camera is on air.',[7,13]],PVW:['Preview tally','The lamp lights green. This camera is next in preview.',[7,13]],CALL:['Call from the control unit','The lamp blinks red. The control unit calls you.',[7,13]]};
let raf=0;function draw(){raf=raf||requestAnimationFrame(()=>{raf=0;const s=state();drawScreen(g,900,420,s)});
 const i=ID[cur],e=cur=='tally'&&EX[st.tally],v=i&&(cur=='call'?(st.call=='press'?'pressed, lit red':st.call=='on'?'released, lit green':''):cur=='level'?st.level+' (example)':st[cur]);
 $('tip').innerHTML=(say?`<p><mark>${say}</mark></p>`:'')+(i?`<b>${i.n}${v?': '+v:''}</b><p>${i.what}</p><p>${pg(i.p)}</p>`:e?`<b>${e[0]}</b><p>${e[1]}</p><p>${pg(e[2])}</p>`:`<b>KA-M790G</b><p>Move a switch or send an example signal to see what happens.</p><p>${pg([7])}</p>`);
 document.querySelectorAll('[data-s]').forEach(b=>{const [k,x]=b.dataset.s.split('=');b.setAttribute('aria-pressed',String(k=='cam'||k=='rcu'?st[k]:st[k]==x))});post()}
const state=()=>{const l=link(),p=pow();return{on:p,cam:{},link:l,rcu:st.rcu,psel:st.psel,mic:st.mic,level:st.level,ty:l?st.tally:'OFF',call:p?st.call:'',ph:st.ph}},post=()=>parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:state()}},'*');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
setInterval(()=>{const l=link();if(l&&(st.tally=='CALL'||st.call=='press')&&!calm){st.ph=!st.ph;drawScreen(g,900,420,state());post()}else if(!st.ph){st.ph=true;drawScreen(g,900,420,state());post()}},500);
const why=()=>!st.cam?'The camera is off, so the adapter does nothing.':!pow()?'No power: POWER SELECT is on RM and the control unit is off.':!link()?'The control unit is off, so no signals arrive.':'';
function act(a){say='';const n=a.indexOf(':'),c=n<0?a:a.slice(0,n),x=n<0?undefined:a.slice(n+1);
 if(c=='power'||c=='cam'){st.cam=!st.cam;st.call='';cur=null;say=why()}if(c=='rcu'){st.rcu=!st.rcu;st.call='';cur=null;say=why()||'The control unit works about 10 seconds after you switch it on.'}
 if(c=='on'){st.cam=st.rcu=true}if(c=='close')cur=null;
 if(c=='mic'){st.mic=x;cur='mic';say=why()}if(c=='level'){st.level=Math.max(0,Math.min(9,st.level+ +x));cur='level'}
 if(c=='psel'){cur='psel';if(x!=st.psel){if(st.cam)say='On the real adapter, switch the camera off before you move this switch.';st.psel=x;if(!pow()&&st.cam)say=why()}}
 if(c=='call'){cur='call';if(!link()){st.call='';say=why()}else{st.call=x=='press'?'press':'on';if(x=='press')say='The TALLY lamp on the control unit blinks.'}}
 if(c=='tally'){st.tally=x;cur='tally';if(x!='OFF')say=why()||'For this, Tally System in the Others menu of the camera must be on Studio.'}
 draw()}
function go(p){say='';const n=p.split('>')[1];cur=Object.keys(ID).find(i=>ID[i].n==n)||null;draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',draw);document.fonts?.ready.then(draw);draw();window.__sim={act,go,st,ALL:Object.fromEntries(SET.flatMap(t=>t.s.filter(i=>i.id).map(i=>[t.n+'>'+i.n,i]))),get m(){return cur}};
}
