/* Practice panel of the VMC-1: buttons, knobs, lights, DIP switches. The text "What comes out" follows the manual; levels are only an impression. */
{
const $=s=>document.querySelector(s),B=(a,t,c='b',x='')=>`<button class="${c}" data-a="${a}" ${x}>${t}</button>`;
const VID=['nothing','composite','S-Video','composite and S-Video','composite, copy protected tape'],SND=['nothing','sound','loud sound'],DVS=['nothing','DV','DV, sound with 4 channels'];
const KN=[['bright','BRIGHT','−','+'],['color','COLOR','MIN','MAX'],['hue','HUE','PUR','GRN'],['contrast','CONTRAST','MIN','MAX'],['level','AUDIO LEVEL','MIN','MAX']],DN=['Video Format','NTSC Setup Level','Locked Audio Mode','Audio Format','Audio Mix Mode','Reserved'],DV=[['NTSC','PAL'],['0 IRE','7.5 IRE'],['LOCKED','UNLOCKED'],['48kHz/16bit','32kHz/12bit'],['MAIN','MAIN+SUB'],['','']];
const S={pw:1,md:'an',bars:0,tbc:1,yc:1,agc:1,k:{bright:50,color:50,hue:50,contrast:50,level:35},dip:[0,0,0,0,0,0],ef:[0,0,0,0,0,0],vid:1,snd:1,dv:1,foc:'anin',note:''};
$('#a').innerHTML=`<h3>Front</h3><div class="fr"><div class="p c2"><div class="bt"><b>DV IN</b><small>ANALOG OUT</small>${B('dvin','','sq dv','aria-label="DV IN"')}</div><div class="bt"><b>ANALOG IN</b><small>ANALOG OUT, DV OUT</small>${B('anin','','sq an','aria-label="ANALOG IN"')}</div></div>
<div class="p"><div class="rw r4"><div class="bt"><b>FRAME SYNC</b><i class="ld bl" id="fs"></i></div>${[['tbc','TBC'],['yc','3D Y/C (NTSC)'],['agc','AGC']].map(([a,t])=>`<div class="bt"><b>${t}</b>${B(a,'','sq or',`aria-label="${t}"`)}</div>`).join('')}</div>
<div class="rw r4">${KN.slice(0,4).map(a=>kn(a)).join('')}</div></div><div class="p au"><b>AUDIO LEVEL</b><div class="lv"><i class="ld rd" id="cl"></i>CLIP<i class="ld rd" id="cr"></i><i class="ld gn" id="sl"></i>SIG<i class="ld gn" id="sr"></i><span>L</span><span></span><span>R</span></div>${kn(KN[4],1)}</div></div>
<div class="pr">${B('power','POWER')}${B('bars','Press DV IN and ANALOG IN together')}</div><div id="why" aria-live="polite"></div><h3>What comes out</h3><dl class="out" id="out"></dl><h3>For practice: what is connected</h3><div class="pr" id="pr"></div>
<h3>DIP switches on the bottom</h3><p class="sm">Switch the power off before you change them.</p><div class="dp" id="dp"></div>`;
function kn([id,t,a,b],q){return `<div class="kn">${q===1?'':`<b>${t}</b>`}<span class="k" id="k-${id}"><i></i></span><input type="range" min="0" max="100" data-k="${id}" aria-label="${t}"><small><span>${a}</span><span>${b}</span></small></div>`}
const an=()=>S.pw&&!S.bars&&S.md=='an',prot=()=>S.vid==4;
function leds(){const a=an(),v=S.k.level;const L={kn:+!!a,dv:+(S.pw&&S.md=='dv'&&!S.bars),an:+!!a,tbc:+(a&&S.tbc),yc:+(a&&S.yc&&!S.ef[0]),agc:+(a&&S.agc),fs:+(a&&S.vid>0&&!prot())};L.sg=+(a&&S.snd>0&&v>6);L.cp=+(a&&(S.snd==2&&v>40||S.snd==1&&v>80));return L}
function out(){if(!S.pw)return [['Unit','off']];if(S.bars)return [['Analog outputs 1 and 2','color bars. The knobs do nothing.']];const tv=S.ef[0]?'PAL':'NTSC';
 if(S.md=='dv')return [['Analog outputs 1 and 2',S.dv?`the DV picture (${tv}), on VIDEO and on S-VIDEO`:'nothing: no DV connected'],...S.dv?[['Sound',S.dv==2?S.ef[4]?'half main, half sub channels':'only the two main channels':'the DV sound']]:[],['Corrections','off with DV']];
 const v=S.vid,src=['','composite','S-Video','S-Video (it goes before composite)','composite'][v];if(!v)return [['All outputs','no picture: nothing on the analog input'],...S.snd?[['Sound','the analog sound']]:[]];
 return [['Analog outputs 1 and 2',`${src}, on VIDEO and on S-VIDEO`+(prot()?'. Darker and with less contrast, because of the copy protection':'')],['DV socket',`${tv} in DV, sound ${S.ef[3]?'32 kHz, 12 bit':'48 kHz, 16 bit'}, ${S.ef[2]?'unlocked':'locked'}`],['Sound',!S.snd?'none':leds().cp?'distorted: turn AUDIO LEVEL down':leds().sg?'the analog sound':'turned down'],['Brightness and color separated',v==2||v==3?'not needed: S-Video already is':S.ef[0]?'2D (always with PAL)':S.yc?'3D':'2D'],['Steadied by TBC',S.tbc?'yes, with a small delay':'no']]}
function post(q){const L=leds();for(const [k,l] of [['dvin','dv'],['anin','an'],['tbc','tbc'],['yc','yc'],['agc','agc']]){const b=$(`[data-a="${k}"].sq`);b.classList.toggle('on',!!L[l]);b.setAttribute('aria-pressed',!!L[l])}
 for(const [i,l] of [['fs','fs'],['cl','cp'],['cr','cp'],['sl','sg'],['sr','sg']])$('#'+i).classList.toggle('on',!!L[l]);
 for(const [k] of KN){const e=$('#k-'+k);e.classList.toggle('on',!!L.kn);e.firstElementChild.style.transform=`rotate(${(S.k[k]-50)*3}deg)`;const r=$(`[data-k="${k}"]`);if(document.activeElement!==r||+r.value!==S.k[k])r.value=S.k[k]}
 $('[data-a="power"]').textContent=`POWER: ${S.pw?'on':'off'}`;
 if(!q){const o=VM.by(S.foc);$('#why').innerHTML=`<b>${o.n}</b><p>${o.what}</p>${S.note?`<p class="nt">${S.note}</p>`:''}<p>${o.p.map(p=>`<a href="${VM.url(p)}" target="_blank" rel="noopener">${VM.label(p)}</a>`).join(' ')}</p>`;
  $('#pr').innerHTML=B('in:vid','Analog picture: '+VID[S.vid])+B('in:snd','Analog sound: '+SND[S.snd])+B('in:dv','DV socket: '+DVS[S.dv]);
  $('#dp').innerHTML=S.dip.map((d,i)=>`<div class="d"><span>${i+1}</span><span>${DN[i]}</span><small class="${d?'x':''}">OFF ${DV[i][0]}</small><button data-a="dip:${i}" class="sl${d?' on':''}" aria-pressed="${!!d}" aria-label="DIP switch ${i+1}, ${DN[i]}"><i></i></button><small class="${d?'':'x'}">ON ${DV[i][1]}</small></div>`).join('')}
 $('#out').innerHTML=out().map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
 parent!==window&&parent.postMessage({sim:{h:document.documentElement.scrollHeight,state:{pw:S.pw,k:S.k,dip:S.dip,L}}},'*')}
function act(a){const [k,v,w]=a.split(':');S.note='';const off=()=>{if(!S.pw){S.note='The unit is off.';return 1}};
 if(k=='power'){S.foc='power';S.pw^=1;S.bars=0;if(S.pw)S.ef=[...S.dip]}
 else if(k=='dvin'||k=='anin'){S.foc=k;if(!off()){if(S.bars)S.bars=0;else S.md=k=='dvin'?'dv':'an'}}
 else if(k=='bars'){S.foc='bars';if(!off())S.bars^=1}
 else if(k=='tbc'||k=='yc'||k=='agc'){S.foc=k;if(!off()){if(S.bars)S.note='Color bars are on.';else if(S.md=='dv')S.note='This does nothing with DV input.';else if(k=='yc'&&S.ef[0])S.note='This does nothing with PAL: the unit always uses 2D there.';else S[k]^=1}}
 else if(k in S.k){S.foc=k;S.k[k]=Math.max(0,Math.min(100,v===undefined?50:+v||0));if(S.pw&&(S.md=='dv'||S.bars))S.note=S.bars?'The knobs do not change the color bars.':'The knobs do nothing with DV input.'}
 else if(k=='dip'){const i=+v;if(!(i>=0&&i<6))return;S.foc='dip'+i;if(w!==undefined&&S.dip[i]==+w)S.dip[i]=+w;else S.dip[i]^=1;if(S.pw)S.note='The power is on, so this does nothing yet. Switch the unit off and on again.'}
 else if(k=='in'){const n={vid:5,snd:3,dv:3}[v];if(n)S[v]=(S[v]+1)%n}
 post()}
function go(p){VM.by(p);S.foc=p;S.note=''}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){const a=b.dataset.a;act(a);if(a.startsWith('dip:'))$(`[data-a="${a}"]`).focus();if(a.startsWith('in:'))$(`[data-a="${a}"]`).focus()}});document.addEventListener('input',e=>{const k=e.target.dataset?.k;if(k)act(k+':'+e.target.value)});
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act)act(g.act);if(g.go){go(g.go);post()}});
addEventListener('resize',()=>post(1));window.__sim={act,go,post,S,out,leds};post();document.fonts?.ready.then(()=>post(1));
}
