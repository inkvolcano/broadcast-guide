/* Problem solver: search by symptom, get the maker's own fix with its page in the manual.
   Load after kit.js, then the guide's fixes.js, which calls Fixes({...}). Format: CONVENTIONS.md, "Problem solver".
   Draws its own section above Known quirks and draws it again when the kit rebuilds the page (model switch).
   The site loads this file too, for FIX.find: the same search over every device. */
{
const e=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* [label on the button, what people type (English and Dutch), what the fix is called, what it must not be called]. Only for finding: the fix itself always comes from the manual. */
const NOT='not|no|cant|cannot|doesnt|wont|isnt|never|nothing|lost|loss|missing|disappears?|stops?|fails?|failed|unable|niet|geen|weg',
SYM=[
 ['No picture',`no (picture|image|video|signal|output)|(black|blank|empty|dark) (screen|picture|image|monitor|viewfinder)|(picture|image|video|screen|monitor|viewfinder|display) .{0,18}(${NOT}|black|blank|gone)|nothing on .{0,12}(screen|monitor|display)|geen (beeld|signaal|video)|(zwart|leeg) (beeld|scherm)|(beeld|scherm) .{0,18}(niet|zwart|weg|leeg)`,
  `no (picture|image|video|signal|output|input signal)|(picture|image|video|screen|monitor|viewfinder|display|lcd) .{0,40}\\b(${NOT}|black|blank|empty|goes out|goes off)|black (screen|picture|image)|nothing .{0,24}(screen|display|monitor)|loss of video|no .{0,20}(picture|image|video)`,'sound|audio|record|menu|tally|\\bfit\\b|cut off'],
 ['Picture looks wrong','(picture|image|video|beeld) .{0,14}(bad|wrong|strange|distort\\w*|dark|bright|donker|licht|slecht|raar|vervormd|rolls?|jumps?|flicker\\w*|freez\\w*|frozen|stutter\\w*|hangt|noisy)|too (dark|bright)|te (donker|licht)|snow|noise in the picture|ruis|stripes?|strepen|lines',
  '(picture|image|video|screen|subject|colou?rs?) .{0,40}(dark|light|bright|distort|nois|strange|wrong|cut off|roll|jump|flicker|freez|stutter|uneven|blur|rough|white|stretch|band|stripe|flash|shak|unsteady|dim|soft|low|fit|size|interrupt|break|unstable|unnatural)|snow|stripe|flicker|bright spots?|black spots?|white spots?','sound|audio|no picture|button|switch|light on'],
 ['Colors are wrong','colou?rs?|tint|white ?balance|wit ?balans|kleur(en)?|too (blue|green|red|yellow|orange)|te (blauw|groen|rood|geel|oranje)','colou?rs?|white ?balance|awb|tint|hue|black ?balance|abb','color bar|connector'],
 ['Out of focus','focus(sing)?|blurr?y?|unsharp|not sharp|scherp(stel\\w*)?|onscherp|wazig','focus|blur|sharp|back ?focus|flange|\\baf\\b',''],
 ['No sound',`no (sound|audio)|(sound|audio|mic\\w*|speakers?|headphones?|headset) .{0,18}(${NOT}|dead)|(${NOT}|dont) .{0,10}(hear|sound)|silent|geen (geluid|audio)|(hoor|hoort) .{0,12}(niets|niks|geen)|geluid .{0,14}(niet|weg)`,
  `no (sound|audio|voice)|(sound|audio|voice|mic\\w*|speakers?|headphones?|headset|earphones?) .{0,40}\\b(${NOT}|muted|silent|low|quiet)|(${NOT}) .{0,30}(sound|audio|hear|heard)`,'hum|buzz|noise|distort'],
 ['Sound is noisy or distorted','hum|buzz\\w*|hiss\\w*|crackl\\w*|distort\\w*|feedback|squeal|howl\\w*|echo|(noise|noisy) .{0,14}(sound|audio)|(sound|audio) .{0,14}(noise|noisy|bad|distort\\w*|drops?|clicks?)|brom|ruis|kraak\\w*|galm|rondzingen|piept?','hum|buzz|hiss|crackl|distort|feedback|squeal|howl|echo|sidetone|drop ?outs?|(sound|audio|volume|level|mic\\w*) .{0,40}(nois|low|quiet|loud|high|weak|break|interrupt|skip|uneven|delay|choppy)|noise|crosstalk|click','picture|image|video|screen'],
 ['No tally','tally|on ?air light|red (light|lamp)|rode lamp','tally|on ?air',''],
 ['Does not turn on',`power|(${NOT}|dont) .{0,10}(turn|switch|power|start|boot|come)s? ?(on|up)?|dead|start ?up|(gaat|wil) niet (aan|uit)|(start|doet) (niet|niets|niks)|stroom|turns? off|shuts? (down|off)|valt uit|gaat uit|reboots?|restarts?`,
  `(turn|switch|power|start|boot|shut|charg)\\w* .{0,14}\\b(on|off|up|down|itself)|power|does not (start|boot|charge)|is dead|restarts?|reboots?|fuse|start ?up`,'phantom|picture|tally|record|remote camera|zoom'],
 ['Battery','batter(y|ies)|accus?|batterij(en)?|charg(e|es|ing)|laadt|opladen|adapter','batter(y|ies)|charg(e|es|ing|er)|adapter',''],
 ['Does not record or play',`record\\w*|play ?back|plays?|clips?|opnemen|opname|neemt .{0,8}op|afspelen|dropped frames`,'record|play|clip|dropped frames|relay|thumbnail|footage','recorder is not|playlist|audio player'],
 ['Card or drive','(sd|p2|sxs|memory|cf|cfast|cfexpress|xqd) ?card|cards?|drives?|disks?|ssd|media|storage|format(ting)?|kaart(je)?|schijf|geheugenkaart','cards?|media|drives?|disks?|ssd|p2|sxs|xqd|memory|storage|usb (memory|flash|drive|stick)|data .{0,20}(sav|writ|read|cop)','signal format|scene memory|multimedia|preset memory'],
 ['Buttons or controls do not work',`(button|key|knob|menu|dial|touch|control|switch|joystick|panel|fader)s? .{0,18}(${NOT}|dead|stuck|locked|frozen)|(${NOT}|dont) .{0,10}(respond|react|operate|work)\\w*|unresponsive|frozen|locked|stuck|knop(pen)? .{0,14}niet|reageert niet|doet niets|werkt niet|vastgelopen|vergrendeld`,
  `(button|key|knob|menu|dial|touch|control|switch|joystick|panel|fader|setting|operation|item|function|encoder|lever)s? .{0,40}\\b(${NOT}|locked|disabled|gray|grey)|not (respond|react|operat|work|accept)\\w*|react|respond|can ?no?t be (operated|set|changed|selected|controlled|used)|locked|frozen|operate`,'network|web|ip address|sound|picture'],
 ['Remote control or camera connection','remote|rcp|ccu|ptz|pan|tilt|joystick|preset|lanc|rs-?422|visca|camera control|control unit|afstandsbediening|zoom','remote|rcp|ccu|rop|ocp|msu|pan|tilt|zoom|preset|visca|rs-?422|lanc|control(ler)?|commander|camera .{0,24}(connect|respond|found|control)|serial|fiber|optical|link',''],
 ['Network or web page','network|netwerk|ip|ip address|ethernet|lan|web ?(page|browser|site|interface)?|browser|wi-?fi|bluetooth|internet|log ?in|password|wachtwoord|dhcp|dante|ping|pair(ing)?|koppelen|app','network|ip address|\\bip\\b|ethernet|\\blan\\b|web|browser|wi-?fi|bluetooth|internet|log ?in|password|dhcp|dante|gigabit|subnet|pair|smartphone|\\bapp\\b|access point|certificate|server|ftp|connect to',''],
 ['Streaming','stream\\w*|rtmp|srt|ndi|rtsp|youtube|facebook|go live|uitzenden','stream|rtmp|\\bsrt\\b|\\bndi\\b|rtsp|youtube|facebook|\\bcdn\\b|server|broadcast',''],
 ['Intercom',`intercom|headset|belt ?pack|party ?line|talk\\w*|call|crew|regie|(hear|talk to) .{0,12}(anyone|crew|director)`,'intercom|headset|belt ?pack|party ?line|talk|call|station|antenna|transceiver|short light|channel|sidetone|null',''],
 ['Sync or timecode','sync\\w*|gen ?lock|reference|referentie|time ?code|tijdcode|word ?clock|clock','sync|gen ?lock|reference|time ?code|word ?clock|clock|\\btc\\b|phase','lip'],
 ['Too hot, or the fan','hot|heat|overheat\\w*|temperature|fan|warm|heet|ventilator|koel\\w*','hot|heat|temperature|\\bfan\\b|cool',''],
 ['Lens or iris','lens|iris|zoom|diafragma|objectief|\\bnd\\b|extender','lens|iris|zoom|\\bnd\\b|extender|aperture|servo|filter',''],
 ['Update','update|firmware|upgrade|version|versie|bijwerken','updat|firmware|upgrad|version',''],
];
const norm=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'').replace(/\s+/g,' ').trim(),
 rx=s=>s?new RegExp('(^|[^a-z0-9])(?:'+s+')(?![a-z0-9])'):null,/* fix names match on the start of a word */ rs=s=>s?new RegExp('(^|[^a-z0-9])(?:'+s+')'):null,
 S=SYM.map(([n,say,is,not])=>({n,say:rx(say),is:rs(is),not:rs(not)})),
 STOP=new Set('i im a an the my our your is are be it its there this that of on in at to for with and or when what why how do does did have has get gets help me we you can could please problem problems error message fix solve wrong work works working een de het mijn is er op in van met wat waarom hoe ik heb krijg probleem storing fout melding werkt doet not no cant wont doesnt dont isnt geen niet from any'.split(' ')),
 low=x=>x._t??=norm(x.n)+(x.k?' , '+norm(x.k):''),causes=x=>x._c??=norm(x.do.flat().join(' ')),is=(s,x)=>s.is.test(low(x))&&!s.not?.test(low(x));
function read(q){const s=norm(q),all=s.split(/[^a-z0-9+/.-]+/).map(w=>w.replace(/^[-./]+|[-./]+$/g,'')).filter(Boolean),sy=S.filter(y=>y.say.test(s)||norm(y.n)==s);return {s,all,words:all.filter(w=>!STOP.has(w)&&w.length>1),sy}}
/* colors and lights: Dutch words, and the names that makers use for the same light */
const LAMP=['light','led','lamp','indicator'],ALT={rood:['red'],rode:['red'],groen:['green'],groene:['green'],geel:['yellow'],gele:['yellow'],oranje:['orange','amber'],orange:['orange','amber'],amber:['amber','orange'],blauw:['blue'],blauwe:['blue'],paars:['purple'],wit:['white'],knippert:['blink','flash'],knipperen:['blink','flash'],blinking:['blink','flash'],blinks:['blink','flash'],flashing:['blink','flash'],flashes:['blink','flash'],accu:['battery','batteries'],batterij:['battery','batteries'],scherm:['screen','display'],kabel:['cable'],kaart:['card'],knop:['button']};
for(const w of [...LAMP,'lights','leds','lampje','lampjes','ledje'])ALT[w]=LAMP;
const start1=(t,w)=>(' '+t.replace(/[^a-z0-9+/.-]+/g,' ')+' ').includes(' '+(w.length>4?w.replace(/(ing|ed|es|s|en)$/,''):w)),
 starts=(t,w)=>start1(t,w)||!!ALT[w]?.some(a=>start1(t,a));
function score(r,x){const t=low(x),c=causes(x);let v=0;
 r.sy.forEach((y,i)=>{if(is(y,x))v=Math.max(v,6-i*.4);else if(y.is.test(c)&&r.sy.length==1)v=Math.max(v,.9)});
 const W=r.words,n=W.filter(w=>starts(t,w)).length,m=W.filter(w=>!starts(t,w)&&starts(c,w)).length;
 if(W.length)v+=(n*4+m*1.3)/W.length*(r.sy.length?.6:1);
 if(r.s.length>3&&t.includes(r.s))v+=5;if(W.some(w=>/\d/.test(w)&&w.length>2&&t.includes(w)))v+=8;return v}
/* the fixes that fit, best first */
function find(q,items){const r=typeof q=='string'?read(q):q;if(!r.all.length)return [];const l=items.map(x=>({x,s:score(r,x)})).sort((a,b)=>b.s-a.s),top=l[0]?.s||0;return top<1.2?[]:l.filter(y=>y.s>=Math.max(1.2,top*.45))}
const chips=items=>S.map(y=>[y.n,items.filter(x=>is(y,x)).length]).filter(c=>c[1]).map(c=>c[0]);
window.FIX={read,find,chips,SYM:S};

const css=`.fx{border-top:6px solid var(--stage)}.fx>p{margin-top:10px}.fx-q{display:block;margin-top:18px;font-weight:600}.fx-q input{display:block;width:min(560px,100%);min-height:50px;margin-top:6px;border:2px solid var(--ink);border-radius:4px;background:var(--bg);color:var(--ink);padding:0 12px;font:inherit;font-weight:400}
.fx-q input::placeholder{color:var(--mut);opacity:1}
.fx-b{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.fx-b button{min-height:44px;border:0;border-radius:4px;background:var(--soft);color:var(--ink);padding:0 13px;font:inherit;font-weight:600;cursor:pointer}.fx-b [aria-pressed=true]{background:var(--ink);color:var(--bg)}
.fx-l{margin-top:18px;border-top:3px solid var(--ink)}.fx-l details{border-bottom:1px solid var(--line);scroll-margin-top:16px}.fx-l summary{min-height:48px;padding:11px 34px 11px 0;font-weight:600;font-size:18px;line-height:1.35;cursor:pointer;list-style:none;position:relative}.fx-l summary::-webkit-details-marker{display:none}
.fx-l summary::after{content:"";position:absolute;right:8px;top:18px;width:9px;height:9px;border:solid currentColor;border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}.fx-l [open] summary::after{transform:translateY(5px) rotate(225deg)}
.fx-l summary small{display:inline-block;border:1px solid var(--mut);border-radius:4px;padding:0 7px;font-size:14px;margin-inline-start:8px;color:var(--mut)}.fx-l summary:hover{text-decoration:underline;text-underline-offset:3px}
.fx-d{padding:0 0 18px;display:grid;gap:10px;max-width:78ch}.fx-c{background:var(--soft);border-radius:4px;padding:10px 12px}.fx-c span{display:block;color:var(--mut)}.fx-c b{display:block;font-weight:600}.fx-d .pg{font-size:15px}.fx-d .pg a{display:inline-flex;align-items:center;min-height:32px;font-weight:600;margin-inline-end:10px}.fx-n{padding:16px 0;color:var(--mut)}`;
let F=null,put=0,ask='',want='';
const dir=()=>window.__dir||location.pathname.split('/').filter(x=>x&&!/\.html$/.test(x)).pop(),mod=()=>document.querySelector('[data-model][aria-pressed=true]')?.dataset.model;
const mine=()=>{const m=mod(),me=dir();return (F?.items||[]).filter(x=>!x.m||x.m.includes(m)||x.m.includes(me)||!m&&!F.pages)};
FIX.mine=mine;
/* p is the page of the PDF, so the link opens right there. A document without pages gives its own link in u. */
const url=(x,p)=>F.man[x.s||0][1]+'#page='+p;
const card=(x,open)=>`<details id="fix-${e(x.id)}" ${open?'open':''}><summary>${e(x.n)}${x.msg?'<small>Message</small>':''}</summary><div class="fx-d">${x.do.map(([a,b])=>`<div class="fx-c">${a?`<span>${e(a)}</span>`:''}${b?`<b>${e(b)}</b>`:''}</div>`).join('')}${x.do.every(d=>!d[1])?'<p>The manual explains this message but gives no fix.</p>':''}<div class="pg">${x.u?`<a href="${e(x.u[1])}" target="_blank" rel="noopener">${e(x.u[0])}</a>`:(x.p||[]).map(p=>`<a href="${e(url(x,p))}" target="_blank" rel="noopener">Manual, page ${p}</a>`).join('')}${F.man.length>1?e(F.man[x.s||0][0]):''}</div></div></details>`;
function list(){const all=mine(),box=document.querySelector('#fixes .fx-l');if(!box)return;const l=ask.trim()?find(ask,all).map(y=>y.x):all;
 box.innerHTML=l.length?l.map((x,i)=>card(x,x.id==want||!!ask.trim()&&!i)).join(''):'<p class="fx-n">The manual has no fix for that. Try other words, or empty the box to see everything it does cover.</p>';
 document.querySelectorAll('#fixes .fx-b button').forEach(b=>b.setAttribute('aria-pressed',b.textContent==ask))}
function draw(){
 const src=document.querySelector('#quirks')||document.querySelector('#sources');if(!F||!document.querySelector('#app')||!src||document.querySelector('#fixes'))return;
 if(!put){put=1;const s=document.createElement('style');s.textContent=css;document.head.append(s)}
 const all=mine(),c=chips(all),el=document.createElement('section'),names=F.man.map(m=>m[0]+(m[2]?', '+m[2]:'')).join('; ');ask='';el.className='band fx';el.id='fixes';
 el.innerHTML=`<h2>Problem solver</h2>${all.length?`<p>What the maker says to do when something goes wrong, from the manual and in our own words.${F.note?' '+e(F.note):''}</p><label class="fx-q">What goes wrong?<input type="search" autocomplete="off" placeholder="No picture, no sound, or the message you see"></label>${c.length>1?`<div class="fx-b">${c.map(n=>`<button aria-pressed="false">${e(n)}</button>`).join('')}</div>`:''}<div class="fx-l"></div>`
  :`<p>${e(F.none||(F.items?.length?'The manual lists problems and fixes for other models in this guide, but none for this one.':'We found no troubleshooting section and no list of error messages in the manual of this device ('+names+'). So there are no fixes to show.'))}</p>`}`;
 src.before(el);list();const q=el.querySelector('input');if(!q)return;q.oninput=()=>{ask=q.value;want='';list()};
 el.addEventListener('click',v=>{const b=v.target.closest('.fx-b button');if(b){ask=q.value=ask==b.textContent?'':b.textContent;want='';list()}});
}
/* open one fix: used by the site and by the search in the guide */
FIX.open=id=>{let n=0;const go=()=>{const s=document.querySelector('#fixes');if(!s)return n++<30&&setTimeout(go,150);want=id;ask='';const q=s.querySelector('input');if(q)q.value='';list();document.getElementById('fix-'+id)?.scrollIntoView({block:'start'})};go()};
window.Fixes=f=>{F=window.__fixes=f;draw()};
if(document.documentElement&&!window.CATALOG)new MutationObserver(draw).observe(document.documentElement,{childList:true,subtree:true});
}
