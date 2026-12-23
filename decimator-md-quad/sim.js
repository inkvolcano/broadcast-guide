/* Working copy of the MENU dial, the button and the lights of the MD-QUAD. Settings from menus.js. */
{
try{const t=parent.document.documentElement.dataset.theme;if(t)document.documentElement.dataset.theme=t}catch(e){}
const $=i=>document.getElementById(i),{SET,HEX,all}=MENU,SRC=['None','SD','HD','3G'],CN=['off','green','red','orange'];let V,sub=0,r=0,pw=1,tm,note='';const inp=[0,0,0,0];
const reset=()=>{V={};for(const i in SET)V[i]=SET[i].per?Array(4).fill(SET[i].d):SET[i].d;sub=0};reset();
const cur=()=>r==1?all[1]:all[r]?null:SET[sub+'|'+r];
const get=()=>{if(r==1)return sub;const s=cur(),v=s&&V[sub+'|'+r];if(!s?.per)return v;const w=V['0|8'];return w?v[w-1]:v.every(x=>x==v[0])?v[0]:null};
const leds=()=>{if(r==0)return inp;const s=cur(),v=get();return s&&v!=null?s.c(v):[0,0,0,0]};
const COL=['#2a0508','#2fe05a','#ff3b2e','#ffa02b'],esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const dots=c=>`<span class="l" role="img" aria-label="${c.map((x,i)=>`LED ${i+1} ${CN[x]}`).join(', ')}">${c.map(x=>`<i class="c${x}"></i>`).join('')}</span>`;
function panel(){const L=leds(),X=124,Y=48,R=36;let h=`<g data-a="btn"><circle cx="50" cy="48" r="13" fill="#3b0509"/><circle cx="50" cy="48" r="10" fill="#e2505c"/></g><text x="50" y="24">BUTTON</text><circle cx="${X}" cy="${Y}" r="${R}" fill="#1565a8"/>`;
 for(let n=0;n<16;n++){const a=Math.PI-n*Math.PI/8,x=X+Math.cos(a)*29,y=Y-Math.sin(a)*29;h+=`<g data-r="${n}"><circle cx="${x}" cy="${y}" r="5.7" fill="${n==r?'#0a3259':'transparent'}"/><text x="${x}" y="${y+.4}" class="${n==r?'on':''}">${HEX[n]}</text></g>`}
 h+=`<g transform="rotate(${180+r*22.5} ${X} ${Y})"><circle cx="${X}" cy="${Y}" r="17" fill="#e0303c"/><path d="M${X-13} ${Y-2}h16v-4l11 6l-11 6v-4h-16z" fill="#7e0c15"/></g><text x="${X}" y="6">MENU</text>`;
 [['LED1',50],['LED2',78],['LED3',106],['LED4',134]].forEach(([t,x],i)=>{h+=`<circle cx="${x}" cy="97" r="6" fill="${COL[L[i]]}" stroke="#4a060b" stroke-width="1.5"/><text x="${x}" y="111" style="font-size:7px">${t}</text>`});
 h+=`<circle cx="18" cy="97" r="6" fill="${COL[pw]}" stroke="#4a060b" stroke-width="1.5"/><text x="20" y="111" style="font-size:7px">POWER</text>`;$('panel').innerHTML=h}
const name=(s,v)=>s.o[v]=='Custom'?`Custom layout, number ${v+1}`:s.o[v];
function say(){const s=cur(),v=get(),at=`MENU at ${HEX[r]}`,where=r==0||r==1||r==14?at:`${at}, menu subset ${sub}`;
 if(r==0)return [all[0].n,where,all[0].what,'Choose below what comes in, and see the lights change.'];if(r==14)return [all[14].n,where,note||all[14].what];
 if(!s)return ['Reserved',where,'This position has no setting in menu subset 1. The manual does not say what the lights do here.'];
 return [s.n,where,note||s.what,v==null?'The inputs have different settings. The manual does not say what the lights show then, so they are off here. The button starts at the first choice.':`Now: ${name(s,v)}${v===s.d?' (default)':''}.`]}
function flow(){const g=i=>name(SET[i],V[i]),n=V['0|3'],tp=V['0|15'];return [['HDMI and SDI OUTPUT',tp?`Test pattern ${g('0|13')}`:n?`Video Source ${n}`:`Multi-View with ${V['0|6']+1} ${V['0|6']?'windows':'window'}`],['Output format',tp||!n?g('0|5'):'not described for one source'],['Layout',g('0|7')],['Multi-View sound',g('0|4')],['Audio test signal',g('0|12')],['Names (UMD)',V['0|9'].map((x,i)=>`${i+1} ${x?'on':'off'}`).join(', ')],['Audio meters',V['0|10'].map((x,i)=>`${i+1}: ${SET['0|10'].o[x]}`).join('. ')]]}
function draw(){panel();const [n,w,...l]=say(),s=cur(),v=get();$('say').innerHTML=`<b>${esc(n)}</b>`+[w,...l].map(t=>`<p>${esc(t)}</p>`).join('');
 $('list').innerHTML=s?s.o.map((o,i)=>`<div class="${i===v?'cur':''}">${dots(s.c(i))}<span>${esc(name(s,i))}${i==s.d?' <small>default</small>':''}</span></div>`).join(''):r==0?SRC.map((o,i)=>`<div>${dots([i,0,0,0]).replace(/<i class="c0"><\/i>/g,i?'':'$&').replace(/(<i[^>]*><\/i>)+/,m=>m.slice(0,m.indexOf('</i>')+4))}<span>${o} on that input</span></div>`).join(''):'';
 const c=$('list').querySelector('.cur');if(c)$('list').scrollTop=c.offsetTop-90;
 const G=V['1|6'];$('extra').innerHTML=r==0?[0,1,2,3].map(i=>`<div class="fmt"><span>Input ${i+1}</span>${SRC.map((f,j)=>`<button data-i="${i}" data-f="${j}" aria-pressed="${inp[i]==j}">${f}</button>`).join('')}</div>`).join(''):sub==1&&r==6?`<h2>GPI socket, configuration ${G+1}</h2><p>Connect a pin to ground to switch its function on. Pins 4 and 5 are the serial input. The table on page 7 calls this configuration ${G}.</p><dl>${MENU.PINS[G].map(([p,n,w])=>`<dt>${p}. ${n}</dt><dd>${w}</dd>`).join('')}</dl>`:'';
 $('flow').innerHTML=flow().map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join('');post()}
function post(){parent.postMessage({sim:{h:$('w').offsetHeight+30,state:{r,led:leds(),pw}}},'*')}
function saved(){pw=2;clearTimeout(tm);tm=setTimeout(()=>{pw=1;draw()},3000)}
function act(a){note='';if(a=='cw')r=(r+1)%16;else if(a=='ccw')r=(r+15)%16;else if(a=='btn'){const s=cur(),v=get();
  if(r==14){reset();saved();note='All settings are back to their defaults.'}
  else if(r==0)note='';else if(s){const n=v==null?0:(v+1)%s.o.length,i=sub+'|'+r;if(r==1)sub=n;else if(s.per){const w=V['0|8'];V[i]=V[i].map((x,j)=>!w||w==j+1?n:x)}else V[i]=n;saved()}}
 draw()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]'),n=e.target.closest('[data-r]'),f=e.target.closest('[data-f]');if(a)act(a.dataset.a);else if(n){r=+n.dataset.r;note='';draw()}else if(f){inp[f.dataset.i]=+f.dataset.f;draw()}});
addEventListener('keydown',e=>{const k={ArrowLeft:'ccw',ArrowRight:'cw'}[e.key];if(k){e.preventDefault();act(k)}});
addEventListener('message',e=>{const g=e.source==parent&&e.data?.guide;if(!g)return;if(g.act)act(g.act);if(g.go){const [a,b]=g.go.split('|');if(a!='x')sub=+a;r=+b;note='';draw()}});
draw();new ResizeObserver(post).observe($('w'));
}
