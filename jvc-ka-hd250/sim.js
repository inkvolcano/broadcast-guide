/* Working copy of the rear controls of the KA-HD250. Rules from LST0445-001B-H, pages 7, 8 and 13. */
{
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d'),st={mic:'OFF',level:5,press:false,src:'RM',tally:'OFF',cam:true,ph:true};let cur=null,say='';cv.style.cursor='default';
const ID={};for(const t of SET)for(const i of t.s)ID[i.id]=i;
const pg=p=>p.map(x=>`<a href="${URLM}#page=${x}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' '),on=()=>st.src!='OFF',link=()=>st.src=='RM';
const EX={OFF:['No tally','The TALLY lamp is dark.'],PGM:['On air','The lamp lights red. The control unit has selected this camera.'],PVW:['Preview','The lamp lights green. This camera is in stand-by.']};
const state=()=>({on:on(),cam:{},link:link(),src:st.src,mic:st.mic,level:st.level,tl:link()&&st.cam?st.tally:'OFF',cl:!on()?'':st.press?'red':st.cam?'green':'amber',ph:st.ph}),post=()=>parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:state()}},'*');
function draw(){const s=state();drawScreen(g,900,420,s);const i=ID[cur],e=cur=='tally'&&EX[st.tally],v=i&&(cur=='mic'?st.mic:cur=='level'?st.level+' (example)':cur=='call'?{red:'pressed, red',green:'green',amber:'amber, the camera is off'}[s.cl]||'dark':'');
 $('tip').innerHTML=(say?`<p><mark>${say}</mark></p>`:'')+(i?`<b>${i.n}${v?': '+v:''}</b><p>${i.what}</p><p>${pg(i.p)}</p>`:e?`<b>${e[0]}</b><p>${e[1]}</p><p>${pg([8])}</p>`:`<b>KA-HD250</b><p>Use a control or send an example signal to see what the lamps do.</p><p>${pg([8])}</p>`);
 document.querySelectorAll('[data-s]').forEach(b=>{const [k,x]=b.dataset.s.split('=');b.setAttribute('aria-pressed',String(k=='cam'?st.cam:k=='press'?st.press==(x=='1'):st[k]==x))});post()}
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
setInterval(()=>{if(link()&&st.press&&!calm){st.ph=!st.ph;drawScreen(g,900,420,state());post()}else if(!st.ph){st.ph=true;drawScreen(g,900,420,state());post()}},500);
const why=()=>!on()?'There is no power. Use the RM-P210 or DC INPUT.':!link()?'The RM-P210 is not connected, so no signals arrive.':'';
function act(a){say='';const [c,x]=a.split(':');
 if(c=='power'){st.src=on()?'OFF':'RM';st.press=false;cur=null}if(c=='on'){st.src='RM';st.cam=true}if(c=='close')cur=null;
 if(c=='src'){st.src=x;st.press=false;cur=null;say=x=='RM'?'The RM-P210 needs about 30 seconds before you can use it.':x=='DC'?'Use DC INPUT only when no RM-P210 is connected. Switch everything off before you connect it.':why()}
 if(c=='cam'){st.cam=!st.cam;cur='call'}
 if(c=='mic'){st.mic=x;cur='mic';say=why()}if(c=='level'){st.level=Math.max(0,Math.min(9,st.level+ +x));cur='level'}
 if(c=='call'){cur='call';st.press=on()&&x=='press';say=st.press&&link()?'The TALLY lamp on the RM-P210 blinks until you let go.':x=='press'?why():''}
 if(c=='tally'){st.tally=x;cur='tally';if(x!='OFF')say=why()}
 draw()}
function go(p){say='';const n=p.split('>')[1];cur=Object.keys(ID).find(i=>ID[i].n==n)||null;draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',draw);document.fonts?.ready.then(draw);draw();window.__sim={act,go,st,ALL:Object.fromEntries(SET.flatMap(t=>t.s.map(i=>[t.n+'>'+i.n,i]))),get m(){return cur}};
}
