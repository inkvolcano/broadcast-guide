/* Practice panel of the PWS-100 and PWS-100MG1: lamps and the On/Standby button. Sources: PWS-100 Operation Guide p. 16 to 19, PWS-100MG1 Operation Manual p. 13, 14 and 17. */
{const $=i=>document.getElementById(i),G=/mg1/.test(location.hash),w=(a,b)=>G?b:a,URL=w('https://archive.org/download/manualzilla-id-6787808/6787808.pdf','https://www.adorama.com/col/productManuals/SOPWS100MG1.pdf')+'#page=';
document.querySelectorAll('[data-m]').forEach(b=>b.hidden=!G);
const GR='#2fae12',RD='#ff2a1c',BL='#1f63e0',OR='#ff8a00',LED={'#2fae12':'#54e02a','#1f63e0':'#3a86ff'};
/* st: none (no power cord), standby, boot, on, down */
const S={st:'on',was:false,t0:0,sys:'',acc:false,line:true,hw:{}};let last='';
const ROWS=[['On/Standby',['stby']],['SYSTEM',['system']],['ACCESS',['access']],['FAN',[1,2,3,4,5].map(n=>'fan'+n)],['POWER',['psul1','psul2']],['TEMP',['temp1']],...(G?[['Drives 1 to 12',Array.from({length:12},(_,i)=>'hdd'+(i+1))]]:[])];
$('lamps').innerHTML=ROWS.map(([n,k])=>`<div>${n}<span>${k.map(q=>`<i data-l="${q}"></i>`).join('')}</span></div>`).join('');
const size=()=>parent.postMessage({sim:{h:$('wrap').offsetHeight+2}},'*');
const say=(h,x,...p)=>{$('tip').innerHTML=`<b>${h}</b><p>${x}</p><p>${p.map(n=>`<a href="${URL+n}" target="_blank" rel="noopener">Manual, page ${n}</a>`).join(' ')}</p>`;size()};
const now=()=>performance.now()/1000,blink=hz=>Math.floor((now()-S.t0)*hz*2)%2==0,F=w(16,13),B=w(17,13);
function lit(){const l={stby:S.st=='none'?'':S.st=='standby'?RD:GR};if(S.st=='none'||S.st=='standby')return l;l.system=S.st=='boot'||S.st=='down'?(blink(1)?GR:''):S.sys=='warn'?(blink(1)?OR:''):S.sys=='err'?(blink(4)?RD:''):GR;if(S.st!='on')return l;if(S.acc)l.access=BL;if(S.hw.fan)l.fan3=RD;if(S.hw.psu)l.psul1=RD;if(S.hw.temp)l.temp1=RD;if(S.hw.hdd)l.hdd6=RD;return l}
function tick(){if(S.st=='boot'&&now()-S.t0>4){S.st='on';say('The unit is on','The On/Standby lamp and the SYSTEM lamp are green.',F)}if(S.st=='down'&&now()-S.t0>3){S.st='standby';S.was=true;say('Standby','The On/Standby lamp is red. You can disconnect the power cord now. To turn the unit on again, hold the button for three seconds.',F,w(19,17))}
 const l=lit(),line=S.st=='on'&&S.line,j=JSON.stringify([l,line]);if(j!=last){last=j;document.querySelectorAll('[data-l]').forEach(e=>{const c=l[e.dataset.l]||'';e.style.background=LED[c]||c;e.style.borderColor=c?'#fff':''});parent.postMessage({sim:{state:{l,line}}},'*')}}
const clear=()=>{S.sys='';S.hw={};S.acc=false},boot=()=>{clear();S.st='boot';S.t0=now();say('The unit starts up','The SYSTEM lamp flashes green once a second. The manual does not say how long it takes. This copy takes four seconds.',F)};
const nopow=()=>say('There is no power','Connect the power cord first.',F),need=f=>{if(S.st!='on'){clear();S.st='on'}f();tick()};
const A={
cord(){if(S.st!='none')return say('The power cord is connected already',S.st=='standby'?'The unit is in standby.':'The unit is on.',F);S.st='standby';S.was=false;say('Standby','The On/Standby lamp turns red. Press the button to turn the unit on.',F)},
nocord(){if(S.st=='none')return nopow();if(S.st!='standby')return say('Go to standby first','If the power stops while the unit works, you can lose data. Hold the On/Standby button for two seconds, then disconnect the cord. This copy keeps the unit on.',w(19,17));S.st='none';say('The power cord is disconnected','All lamps are out.',F)},
press(){if(S.st=='none')return nopow();if(S.st=='standby')return S.was?say('Hold the button longer','The unit was on before. Hold the button for three seconds or longer to turn it on again.',F):boot();say('A short press does nothing now','The unit is on. Hold the button for two seconds to go to standby.',F)},
hold2(){if(S.st=='none')return nopow();if(S.st=='standby')return S.was?say('Hold it a little longer','To turn the unit on again, hold the button for three seconds or longer.',F):boot();if(S.st!='on')return;clear();if(G){S.st='down';S.t0=now();say('The unit goes to standby','The SYSTEM lamp flashes green once a second. The manual does not say how long it takes. This copy takes three seconds.',F)}else{S.st='standby';S.was=true;say('Standby','The On/Standby lamp is red. You can disconnect the power cord now. To turn the unit on again, hold the button for three seconds.',F,19)}},
hold3(){if(S.st=='standby')return boot();A.hold2()},
access(){need(()=>{S.acc=!S.acc;say(S.acc?'The unit uses the storage':'The storage is not in use',S.acc?'The ACCESS lamp is blue.':'The ACCESS lamp is out.',F)})},
line(){need(()=>{S.line=!S.line;say('The front panel LED is '+(S.line?'on':'off'),w('On the real unit you set it in the web GUI menu.','On the real unit you set it with 001: LINE LED on the Settings page of the Maintenance screen.')+' See it on the 3D model.',F)})},
warn(){need(()=>{S.sys='warn';S.t0=now();say('There is a warning','The SYSTEM lamp flashes orange once a second. Take off the front panel to look at the lamps behind it.',F)})},
err(){need(()=>{S.sys='err';S.t0=now();say('There is an error','The SYSTEM lamp flashes red four times a second. Take off the front panel to look at the lamps behind it.',F)})},
ok(){need(()=>{clear();say('No fault','The SYSTEM lamp is green.',F)})},
boot(){boot()},
hw(v){need(()=>{S.hw={[v]:1};const X={fan:['A fan has failed','The FAN lamp of that fan turns red. Here it is the third one, as an example.',B],psu:['A power supply unit has failed','The POWER lamp of that unit turns red. Here it is the first one, as an example.',B],temp:['It is too hot inside','The TEMP lamp turns red.',w(17,14)],hdd:['A warning for a drive','The lamp of that drive turns red. Here it is drive 6, as an example. When a drive fails, its lamp goes out.',14]}[v];say(X[0],X[1]+' You see these lamps when the front panel is off.',X[2])})}};
const act=a=>{const [c,v]=String(a).split(':');A[c]?.(v);tick()};
/* a jump from the page first puts the unit in a state in which the item makes sense */
function go(g){if(g=='press'){clear();S.st='standby';S.was=false}else if(g=='cord'){S.st='none'}else if(g=='nocord'){S.st='standby'}else if(g=='hold2'){clear();S.st='on'}else if(g=='access')S.acc=false;act(g)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});addEventListener('resize',size);
say('The unit is on','Try the On/Standby button, or choose a fault and see which lamp shows it.',F);setInterval(tick,60);tick();document.fonts?.ready?.then(size);window.__sim={act,go,S,lit}}
