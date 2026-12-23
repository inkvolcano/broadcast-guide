/* Practice copy of the Speed Editor, Editor Keyboard and Replay Editor: one flat drawing per panel, keys from models.js. */
{
const $=q=>document.querySelector(q),E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'),m=ED[location.hash.slice(1)]||ED.se,K=Object.fromEntries(m.K.map(q=>[q.id,q])),B=n=>m.by[n].id,ek=m.id=='ek',re=m.id=='re',se=m.id=='se';
const URL_=re?ED_DOC.re:ED_DOC.dr,GE=ek?[['tap','Press'],['hold','Hold'],['fn','With Fn'],['fn2','Tap Fn, then hold Fn']]:[['tap','Press'],['dbl','Double press'],['hold','Hold'],...(se?[['dh','Double press and hold']]:[])],GN=Object.fromEntries(GE);if(ek)GE.splice(1,0,['dbl','Double press']);GN.dbl='Double press';
const PARTS=ek?{l:['Editing keys',[-1,79]],m:['Letter keys',[80,376]],r:['Numbers and dial',[378,585]]}:re?{l:['Speed and editing',[-1,128]],r:['Cameras, replay and dial',[126,381.5]]}:{a:['',[-1,246]]};
const part=x=>Object.keys(PARTS).find(p=>x>=PARTS[p][1][0]&&x<=PARTS[p][1][1]-(re&&p=='l'?6:0))||Object.keys(PARTS)[0];
const S={g:'tap',pt:ek?'m':re?'r':'a',hot:'',held:'',keys:{},dial:ek?'':'Jog',shtl:0,speed:100,fr:0,num:'',ftc:0,cams:0,info:'',turn:0,say:''};
const FPS=25,T0=[1,10,10,10],toF=t=>((t[0]*60+t[1])*60+t[2])*FPS+t[3],tcs=f=>{f=Math.max(0,f);const s=Math.floor(f/FPS);return[s/3600,s/60%60,s%60,f%FPS].map(v=>String(Math.floor(v)).padStart(2,'0')).join(':')};S.fr=toF(T0);
/* keys whose light stays on until the next press */
const STAY=(se?['Snap','Live overwrite','Video only','Audio only']:ek?[]:['Live speed','Auto sting','Select sting','Video only','Audio only','Single clip','Multi source','Snap','Full view','M/V view','Input view']);
const DIALS=re?['Slow dial','Jog','Scroll']:['Shuttle','Jog','Scroll'],CH=['Cut','Dissolve','Transition'];
if(se)S.keys[B('Snap')]=true;
const link=p=>`<a href="${URL_}#page=${p}" target="_blank" rel="noopener">Manual, page ${p}</a>`,say=(h,l,p)=>S.info=`<h2>${E(h)}</h2>${l.filter(Boolean).map(x=>`<p>${E(x)}</p>`).join('')}${p?link(p):''}`;
const DT=()=>({Shuttle:'Shuttle: the further you turn, the faster it plays.',Jog:'Jog: frame by frame.',Scroll:re?S.shtl?'Shuttle: the further you turn, the faster, up to 64 times.':'Scroll: fast, for long clips.':'Scroll: in seconds instead of frames.','Slow dial':'Slow: very slow, frame by frame.'})[S.dial]||'No dial key is on. Press SHTL, JOG or SCRL.';
const press=(id,g=S.g)=>{const q=K[id];if(!q)return false;S.pt=part(q.x);S.hot=id;const L=[],n=q.n,h=S.held&&S.held!=id?K[S.held]:null;S.held='';let p=q.p,t=q[g],head=g=='tap'?n:`${n}: ${GN[g].toLowerCase()}`;
 if(h&&re){const c=/^Camera (\d)$/.exec(n),s=/^(\d) seconds$/.exec(h.n),s2=/^(\d) seconds$/.exec(n);
  if(c&&s){S.hot=id;say(`${h.n} + ${n}`,[`On air: starts camera ${c[1]} ${s[1]} seconds before the point of interest.`,`In an edit: adds ${s[1]} seconds of camera ${c[1]} to the timeline.`],68);draw();return true}
  if(c&&h.n=='Cameras 9 to 16'){say(`Camera ${+c[1]+8}`,[`Picks camera ${+c[1]+8}, as printed on the front of the key.`],70);draw();return true}
  if(s2&&h.n=='Go to POI'){say('Preroll',[`Jumps to ${s2[1]} seconds before the point of interest.`],66);draw();return true}
  if(s2&&h.n=='Set speed'){say('Set speed',[`Plays the clip at ${s2[1]}0% speed.`],69);draw();return true}
  if(s2&&h.n=='Speed position'){say('Speed position',['Moves the speed keyframe with the percentage key you pressed.'],69);draw();return true}}
 if(re&&/^Title/.test(n)&&S.keys[B('Select sting')]&&g=='tap'){say('Stinger '+n.slice(-1),[`Picks stinger ${n.slice(-1)}. It gets a green border in the auto stingers window.`,'Press SEL STING again to get the titles back.'],69);draw();return true}
 if(!t){const o=ED.mode(q).filter(([k])=>k!=g);say(head,[`The manual gives no function for this with “${GN[g].toLowerCase()}”.`,`Try: ${o.map(x=>x[1].toLowerCase()).join(', ')}.`],p);if(g=='tap')S.g='tap';draw();return true}
 if(g=='hold'||g=='dh'){S.held=id;S.turn=0;L.push(re&&/seconds$/.test(n)?'Now press a camera key.':n=='Cameras 9 to 16'?'Now press a camera key.':n=='Go to POI'?'Now press a time key.':n=='Picture in picture'?'Now use the dial buttons.':['Speed position','Set speed'].includes(n)?'Now use the dial buttons, or press a percentage key.':'You are holding the key. Now use the dial buttons.')}
 if(g=='dbl'&&re&&n=='Scroll'){S.dial='Scroll';S.shtl=1}
 else if(g=='tap'){
  if(DIALS.includes(n)){S.dial=n;S.shtl=0}
  if(STAY.includes(n)){S.keys[id]=!S.keys[id];L.push(S.keys[id]?'It is on now, and lit.':'It is off again.')}
  if(se&&n=='Live overwrite'&&S.keys[id])L.push('Next: hold a camera key and turn the dial.');
  if(re&&n=='Set POI'){S.keys[id]=true}if(re&&n=='Run'){S.keys[id]=true;delete S.keys[B('Cue')];L.push('The key is lit while your replay plays.')}if(re&&n=='Dump')delete S.keys[B('Run')];
  if(ek){const d={'Double zero':'00',Period:'.',Minus:'-',Plus:'+'}[n]||/^Number (\d)$/.exec(n)?.[1];
   if(n=='Frames or timecode'){S.ftc=!S.ftc;S.num='';L.push(S.ftc?'Now set to frames.':'Now set to timecode.')}
   else if(d){if(S.num.length<11)S.num=/[-+]/.test(d)?d:S.num+d}
   else if(n=='Enter')t=enter(L)||t,p=990;
   else if(n=='Duration enter'&&S.num){L.push(/^[-+]/.test(S.num)?`Makes the clip or transition ${S.num[0]=='+'?'longer':'shorter'} by what you typed.`:'Uses the number you typed.');S.num=''}}}
 if(g=='dbl'&&re){if(n=='Set POI')delete S.keys[id];if(n=='Dump')delete S.keys[B('Run')]}
 say(head,[t,...L],p);draw();return true};
/* number pad: only what the rules on pp. 990 and 991 cover */
const enter=L=>{let s=S.num,g=/^[-+]/.exec(s)?.[0]||'';s=s.replace(/^[-+]/,'');S.num='';if(!s){L.push('Type a timecode on the number pad first.');return''}
 if(S.ftc){if(!/^\d+$/.test(s)){L.push('In frames mode, type a whole number.');return''}if(!g){L.push('Type + or \u2212 before the number of frames.');return''}S.fr+=(g=='-'?-1:1)*+s;return`Goes ${+s} frames ${g=='-'?'back':'forward'}.`}
 const o=ED.tc(s);if(!o){L.push('The rules in the manual do not cover this one.');return''}const v=o.map(x=>+(x||0));if(v[3]>=FPS||v[1]>59||v[2]>59||v[0]>23){L.push('That is not a valid timecode at 25 frames per second.');return''}
 if(g){S.fr=Math.max(0,S.fr+(g=='-'?-1:1)*toF(v));return`Goes ${g=='-'?'back':'forward'} by ${v.map(x=>String(x).padStart(2,'0')).join(':')}.`}
 const c=tcs(S.fr).split(':').map(Number);S.fr=toF(o.map((x,i)=>x==null?c[i]:+x));return`Goes to ${tcs(S.fr)}. Parts you did not type stay the same.`};
const turn=d=>{const w=d>0?'right':'left';if(S.held){const q=K[S.held];say(`${q.n}: dial to the ${w}`,[q.hold&&S.g!='dh'?q.hold:q.dh||q.hold],q.p);S.hot='';draw();return}
 if(S.shtl||S.dial=='Shuttle')S.fr=Math.max(0,S.fr+d*FPS*4);else if(S.dial)S.fr=Math.max(0,S.fr+d*(S.dial=='Scroll'?FPS:1));S.hot='dial'+m.id;say(`Dial to the ${w}`,[DT()],re?59:se?962:979);draw()};
const speed=v=>{S.speed=v;S.hot='fader';if(!S.keys[B('Live speed')])say('Speed fader',['The fader does nothing yet. Press LIVE SPEED first.'],68);else say('Speed fader',[`Plays at ${v}% speed.`,v==0?'The JOG light is on: now you move the picture with the dial.':'It moves in steps of 5%. All the way up is 100%, all the way down is 0%.'],49);draw()};
const act=id=>{if(id=='dial'+m.id){turn(1);return true}if(id=='fader'){S.pt='l';speed(S.speed);return true}if(id=='fnkey')return true;if(!K[id]){const r={bt:['Bluetooth button',['Press it with the battery switch on. A blue light flashes, and your computer can find the panel.'],5]}[id];if(!r)return false;S.hot='';say(...r);draw();return true}return press(id)};
const go=h=>{const r=jump(h);return r!==false};
const jump=h=>{S.held='';const [a,b,c]=h.split(':');if(a=='part'){if(!PARTS[b])return false;S.pt=b;S.hot='';say(PARTS[b][0]||m.n,['Pick how you press, then tap a key.'],0);draw();return}if(a=='k'){if(c&&!GN[c])return false;S.g=c||'tap';return press(b,S.g)}if(a=='dial'){S.pt=part(m.dial[0]);turn(1);return}if(a=='fader'){S.pt='l';if(!S.keys[B('Live speed')])S.keys[B('Live speed')]=true;speed(50);return}if(a=='num'){S.pt='r';S.g='tap';S.ftc=0;S.num=b;S.hot=B('Enter');say('Typed '+b.replace('-','\u2212'),['Press ENTER to go there.'],990);draw();return}if(a=='combo'){if(!press(b,'hold'))return false;return c?press(c,'tap'):true}return false};
const lit=()=>{const k={...S.keys};const fz=re&&k[B('Live speed')]&&S.speed==0;if(S.dial&&!(re&&k[B('Live speed')]&&!fz&&k[B('Run')]))k[m.by[S.dial].id]=true;if(fz)k[B('Jog')]=true;return k};
const state=()=>({keys:lit(),live:re&&!!S.keys[B('Live speed')],speed:S.speed}),post=()=>{try{parent.postMessage({sim:{h:document.documentElement.scrollHeight,state:state()}},'*')}catch(e){}};
const svg=()=>{const [x0,x1]=PARTS[S.pt][1],on=lit(),o=[`<rect class="bd" x="0" y="0" width="${m.W}" height="${ek?163:m.H}" rx="${ek?6:13}"/>`,...m.wells.map(w=>`<rect class="wl" x="${w[0]-1}" y="${w[1]-1}" width="${w[2]-w[0]+2}" height="${w[3]-w[1]+2}" rx="1.6"/>`)];
 for(const q of m.K){if(part(q.x)!=S.pt)continue;const c=ED.COL[q.col],ink=q.col=='w'?'#1d1f21':'#fff',w=q.w-.8,h=q.h-.8,L=q.t.split('\n'),fit=(s,f)=>Math.min(f,(w-2)/(s.length*.5)).toFixed(2),big=/^[^A-Z]{1,2}$/.test(q.t),has=q[S.g];
  const ty=(q.sec?1.4:0)+(q.f?-1.6:0)+(q.led?.8:0);
  o.push(`<g class="${q.col}${on[q.id]?' on':''}${S.hot==q.id?' hot':''}${S.held==q.id?' held':''}" data-k="${q.id}" role="button" tabindex="0" aria-label="${E(q.n)}" transform="translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})"><g${has?'':' class="none"'}><rect class="c" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="1.6" fill="${c}"/>${q.led?`<rect class="led" x="-2" y="-7.6" width="4" height="1.1" rx=".3"/>`:''}${q.t?L.map((s,i)=>`<text style="fill:${ink};font-size:${big?5:fit(s,3.2)}px" y="${((i-(L.length-1)/2)*3.1+ty+(big?1.7:1.1)).toFixed(2)}">${E(s)}</text>`).join(''):''}${q.f?`<text class="f" style="fill:${ink};font-size:${fit(q.f,2.7)}px" y="7.6">${q.f=='='?'\u2261':E(q.f)}</text>`:''}${q.sec?`<text style="fill:${ink};text-anchor:start;font-size:${/^F\d/.test(q.sec)?2.6:2.8}px" x="${-w/2+1}" y="${-h/2+3}">${E(q.sec)}</text>`:''}</g></g>`)}
 if(re&&S.pt=='l'){const [x,y]=m.px(195,839),k=y+30-60*S.speed/100,lv=S.keys[B('Live speed')];o.push(`<g data-k="fader" role="button" tabindex="0" aria-label="Speed fader" class="${S.hot=='fader'?'hot':''}"><rect class="c" x="${x-15}" y="${y-41}" width="30" height="82" rx="2" fill="#0a0b0c"/><rect x="${x-6.8}" y="${y-35.6}" width="2.6" height="71" fill="#000"/>${Array.from({length:16},(_,i)=>`<rect x="${x+4}" y="${(y-33.6+i*4.46).toFixed(1)}" width="6.8" height="1" fill="${lv&&15-i<=Math.round(S.speed/100*15)?'#ff3127':'#6a7274'}"/>`).join('')}<rect x="${x-10.8}" y="${k-10}" width="10.6" height="20" rx="1.4" fill="#3b3e41" stroke="#8a9496" stroke-width=".4"/></g>`)}
 const [dx,dy,a,b]=m.dial;if(part(dx)==S.pt)o.push(`<g data-k="dial${m.id}" role="button" tabindex="0" aria-label="Search dial" class="${S.hot=='dial'+m.id?'hot':''}"><circle class="dl c" cx="${dx}" cy="${dy}" r="29.6"/><circle class="dl" cx="${dx}" cy="${dy}" r="25"/><circle cx="${dx+a}" cy="${dy-b}" r="7" fill="#08090a" stroke="#5b6567" stroke-width=".5"/></g>`);
 const y1=ek?164:m.H+1;return`<svg class="ap" viewBox="${x0} -1 ${x1-x0} ${y1+1}" style="--w:${Math.round((x1-x0)*(ek&&S.pt=='l'||re&&S.pt=='l'?2.6:3.2))}px;max-width:${Math.round((x1-x0)*4.6)}px" role="group" aria-label="${E(m.n+' '+PARTS[S.pt][0])}">${o.join('')}</svg>`};
let last='';const draw=()=>{const A=$('#A'),sc=A.scrollLeft,f=document.activeElement?.dataset,fk=f?.k,fb=f?.b;
 $('#ge').innerHTML='<span class="lb">How you press:</span>'+GE.map(([k,n])=>`<button data-b="g:${k}" aria-pressed="${S.g==k}">${n}</button>`).join('');
 $('#md').hidden=se;$('#md').innerHTML=Object.entries(PARTS).map(([k,[n]])=>`<button data-b="p:${k}" aria-pressed="${S.pt==k}">${n}</button>`).join('');
 $('#ct').innerHTML=`<span class="lb">Dial:</span><button data-b="t:-1" aria-label="Turn the dial left">\u21ba Left</button><button data-b="t:1" aria-label="Turn the dial right">Right \u21bb</button><output>${tcs(S.fr)}</output>`+(re?`<label class="lb" for="fd">Speed fader</label><input id="fd" type="range" min="0" max="100" step="5" value="${S.speed}"><output>${S.speed}%</output>`:'')+(ek?`<span class="lb">Typed (${S.ftc?'frames':'timecode'}):</span><output>${E(S.num.replace('-','\u2212'))||'nothing'}</output>`:'');
 A.innerHTML=svg();A.scrollLeft=last==S.pt?sc:0;if(S.hot&&last!=S.pt){const e=document.querySelector(`[data-k="${S.hot}"]`);if(e&&A.scrollWidth>A.clientWidth){const r=e.getBoundingClientRect(),q=A.getBoundingClientRect();A.scrollLeft+=r.left+r.width/2-q.left-q.width/2}}last=S.pt;
 const e=fk?document.querySelector(`[data-k="${fk}"]`):fb?document.querySelector(`[data-b="${fb}"]`):null;e?.focus({preventScroll:true});$('#hi').textContent=(A.scrollWidth>A.clientWidth+4?'Swipe sideways to see more keys. ':'')+'Dimmed keys have no function in the manual for the way you press now. The time shown is only practice, at 25 frames per second.';$('#say').innerHTML=S.info;post()};
document.addEventListener('click',e=>{const k=e.target.closest('[data-k]'),b=e.target.closest('[data-b]')?.dataset.b;if(k)act(k.dataset.k);if(b){const [a,v]=b.split(':');if(a=='g'){S.g=v;S.held='';draw()}if(a=='p'){S.pt=v;draw()}if(a=='t')turn(+v)}});
document.addEventListener('input',e=>{if(e.target.id=='fd'){speed(+e.target.value);$('#fd').focus()}});
document.addEventListener('keydown',e=>{const k=e.target.closest?.('[data-k]');if(k&&(e.key=='Enter'||e.key==' ')){e.preventDefault();act(k.dataset.k)}});
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go)go(g.go);if(g?.act)act(g.act)});addEventListener('resize',draw);
say(m.n,['Pick how you press, then tap a key. The dial has its own buttons.'],re?58:se?961:992);draw();document.fonts?.ready.then(draw);window.__sim={act,go,state,W:{},S};
}
