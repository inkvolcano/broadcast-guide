/* Practice panel of the Roland VC-30HD: front buttons and lights, rear switches, and the window of VC-30HD RCS as page 31 pictures it. */
{
const $=s=>document.querySelector(s),B=(a,t,c='b',x='')=>`<button class="${c}" data-a="${a}" ${x}>${t}</button>`;
const VI=['i.LINK<br>THRU','HDMI','HDMI<br>+AUDIO','COMPO-<br>NENT','S-VIDEO','VIDEO'],OU=['HDV','DV','MPEG-2'],AI=['RCA','XLR'];
/* sources: text, kind (h = HD or progressive, s = 480i/576i, x = not usable) */
const SRC={il:[['nothing'],['HDV','h'],['DV','s'],['MPEG-2','h']],hd:[['nothing'],['1080i','h'],['480i','s'],['protected (HDCP)','x']],co:[['nothing'],['1080i','h'],['720p','h'],['480i','s']],sv:[['nothing'],['NTSC','s'],['PAL','s']],vi:[['nothing'],['NTSC','s'],['PAL','s']]},SN=['il','hd','hd','co','sv','vi'],
 NM={il:'i.LINK, front',hd:'HDMI',co:'Component',sv:'S-Video',vi:'Video (composite)',rca:'RCA sound',xlr:'XLR sockets, rear'},RCA=['nothing','sound','loud sound'],XLR=['nothing','analog sound','loud analog sound','digital sound','digital sound and timecode'];
const S={pw:1,v:1,o:0,a:0,sens:50,sel:0,auto:1,il:0,hd:1,co:0,sv:0,vi:0,rca:1,xlr:0,rcs:0,preset:3,unit:0,rate:0,sync:0,src:1,fix:0,foc:'vin',note:'',sw:'',all:0};let bl=0,blink=0,tm=0;
$('#a').innerHTML=`<h3>Front</h3><div class="fr"><div class="p"><div class="hd">VIDEO<br>INPUT${B('vin','','rb','aria-label="VIDEO INPUT, hold one second"')}</div><div class="l6" id="l0"></div></div><div class="p"><div class="hd">OUTPUT<br>FORMAT${B('out','','rb','aria-label="OUTPUT FORMAT, hold one second"')}</div><div class="l3" id="l1"></div></div><div class="p"><div class="hd">AUDIO<br>INPUT${B('ain','','rb','aria-label="AUDIO INPUT, hold one second"')}</div><div class="l2" id="l2"></div><label class="sn">SENS<input type="range" id="sens" min="0" max="100" aria-label="SENS"></label></div></div>
<div class="pr">${B('all','Hold all three buttons, 5 seconds')}${B('wait','Wait four hours')}</div><h3>Rear</h3><div class="pr" id="rr"></div><div id="why" aria-live="polite"></div><h3>What comes out</h3><dl class="out" id="out"></dl><h3>For practice: what is connected</h3><div class="pr" id="pr"></div>
<h3>Computer program VC-30HD RCS</h3><p class="sm">The window as the manual pictures it on page 31. The manual only explains the bit rate, so the rest does nothing here.</p><div class="sc"><div id="rcs"></div></div>`;
const vs=()=>SRC[SN[S.v]][S[SN[S.v]]],good=()=>S.v==0||S.o==2||(vs()[1]=='s'?S.o==1:S.o==0),found=()=>vs()[1]&&vs()[1]!='x';
const aes=()=>S.a==1&&S.sel,ain=()=>S.a==0?S.rca:S.sel?S.xlr>2?1:0:S.xlr<3?S.xlr:0;
const sig=()=>ain()>0&&(aes()||S.sens>8),peak=()=>!aes()&&(ain()==2&&S.sens>35||ain()==1&&S.sens>80);
function out(){if(!S.pw)return [['Unit','off']];if(!found())return [['i.LINK OUT and USB',S[SN[S.v]]==3&&SN[S.v]=='hd'?'nothing: protected HDMI does not work':`nothing: no signal on ${NM[SN[S.v]]}`]];
 if(!S.v)return [['i.LINK OUT and USB',`${vs()[0]}, passed on as it came in`]];if(!good())return [['i.LINK OUT and USB',`nothing: ${vs()[0]} cannot become ${OU[S.o]}. Choose ${vs()[1]=='s'?'DV':'HDV'} or MPEG-2.`]];
 const hi=S.rcs&&S.o==2&&[2,3,5,6,7].includes(S.preset),snd=S.v==1?'the sound of HDMI':ain()?aes()?'the digital sound from AES/EBU':S.a?'the sound from the XLR sockets':'the sound from the RCA sockets':'no sound';
 return [['i.LINK OUT',`${OU[S.o]} from ${vs()[0]}, with ${snd}`],['USB',hi?'nothing: 35 or 50 Mbps is chosen in the program':'the same as i.LINK OUT'],...S.sel&&S.xlr==4?[['Timecode','from the TIMECODE socket']]:[]]}
const GN='#4fe04a',OF='#24402a';
function leds(){const L={},f=bl%2;blink=0;if(!S.pw)return L;if(S.all){blink=1;if(f)for(const k of S.all==1?['v0','v1','v2','v3','v4','v5','o0','o1','o2']:['a0','a1','pk','sg'])L[k]=1;return L}
 const b=(c)=>{if(!c)return 1;blink=1;return f?1:0};L['v'+S.v]=b(S.sw=='vin'||!found());L['o'+S.o]=b(S.sw=='out'||found()&&!good());L['a'+S.a]=b(S.sw=='ain'||aes()&&!ain());if(peak())L.pk=1;if(sig())L.sg=1;return L}
function why(){const o=V3.by(S.foc);return `<b>${o.n}</b><p>${o.what}</p>${S.note?`<p class="nt">${S.note}</p>`:''}<p>${o.p.map(p=>`<a href="${V3.url(p)}" target="_blank" rel="noopener">${V3.label(p)}</a>`).join(' ')}</p>`}
/* the program window, 820 x 598 dots */
const px=(x,y,w,h)=>`left:${x/8.2}%;top:${y/5.98}%;width:${w/8.2}%;height:${h/5.98}%;`;
function rcs(L){const t=(s,x,y,w=300)=>`<span style="${px(x,y-9,w,18)}">${s}</span>`,g=(s,x,y,w,h)=>`<fieldset style="${px(x,y,w,h)}">${s?`<b>${s}</b>`:''}</fieldset>`,sk=(x,y,w,h)=>`<i class="sk" style="${px(x,y,w,h)}"></i>`,bt=(s,x,y,w,h,d=0)=>`<button data-a="rcs:btn" class="wb${d?' d':''}" style="${px(x,y,w,h)}">${s}</button>`,
 ra=(a,on,s,x,y,w,sq)=>`<button class="ra${sq?' sq':''}${on?' on':''}" data-a="${a}" aria-pressed="${!!on}" style="${px(x,y-10,w,20)}"><i></i>${s}</button>`,ld=(k,x,y)=>`<i class="ld" style="${px(x-5,y-5,10,10)}background:${L[k]?k=='pk'?'#ff2a22':GN:'#6b6d6e'}"></i>`,lt=(s,x,y,w)=>`<span class="wt" style="${px(x,y-9,w,18)}">${s}</span>`,bx=(x,y,w,h)=>`<i class="bx" style="${px(x,y,w,h)}"></i>`,hd=(a,b,x,w)=>`<b class="wh" style="${px(x,60,w,40)}">${a}<br>${b}</b><i class="bn" style="${px(x+(a=='AUDIO'?19:a=='VIDEO'?20:21),106,27,27)}"></i>`;
 $('#rcs').innerHTML=`<div class="tt" style="${px(12,10,796,26)}">VC-30HD RCS</div><button class="wb" data-a="rcs:btn" style="${px(787,13,20,20)}" aria-label="Close, as pictured">✕</button><i class="pn" style="${px(26,46,770,110)}"></i><b class="vn" style="${px(38,87,90,22)}">VC-30HD</b><b class="vc" style="${px(38,114,92,36)}">VIDEO<br>CONVERTER</b>${bx(135,57,243,91)}${bx(383,57,181,91)}${bx(569,57,216,91)}${hd('VIDEO','INPUT',139,66)}${hd('OUTPUT','FORMAT',387,76)}${hd('AUDIO','INPUT',573,66)}
 ${ld('v0',223,77)}${ld('v1',223,104)}${ld('v2',223,130)}${ld('v3',304,77)}${ld('v4',304,104)}${ld('v5',304,130)}${ld('o0',483,77)}${ld('o1',483,104)}${ld('o2',483,130)}${ld('a0',657,104)}${ld('a1',657,130)}${ld('pk',729,104)}${ld('sg',729,130)}
 ${lt('i.LINK',237,71,50)}${lt('THRU',237,85,50)}${lt('HDMI',237,104,50)}${lt('HDMI',237,124,50)}${lt('+AUDIO',233,138,55)}${lt('COMPO',316,71,55)}${lt('-NENT',316,85,55)}${lt('S-VIDEO',316,104,60)}${lt('VIDEO',316,130,50)}${lt('HDV',497,79,50)}${lt('DV',497,104,40)}${lt('MPEG-2',497,130,60)}${lt('RCA',671,104,40)}${lt('XLR',671,130,40)}${lt('PEAK',742,104,42)}${lt('SIG',742,130,40)}
 ${sk(26,180,469,23)}${t('ver:1.031&nbsp; id:…',29,191)}${sk(26,216,469,82)}<b class="tc" style="${px(66,224,345,62)}">00:00:00:00</b>${g('VC-30HD Connection',511,179,284,119)}${t('In',528,207,20)}${t('Out',521,235,28)}${[[551,195],[553,223]].map(([x,y])=>`<i class="cb" style="${px(x,y,221,22)}">USB オーディオ デバイス<u>▼</u></i>`).join('')}${bt('Connect',553,260,149,25)}${bt('Scan',720,260,54,25)}
 ${t('Video Format',28,317)}${sk(26,327,217,25)}${t('-',39,341,20)}${t('IEEE1394 Format',263,317)}${sk(256,327,387,25)}${t('-',269,341,20)}${t('Audio Gain',673,317,80)}<i class="cb" style="${px(666,325,69,24)}">100</i><i class="sp" style="${px(735,326,17,25)}">▲<br>▼</i>
 ${g('Preset',26,370,388,205)}${V3.by('rcs/preset').o.map((s,i)=>ra('preset:'+i,S.preset==i,s,35,389+i*23.8,370)).join('')}${g('IEEE1394 Unit Type',427,370,214,49)}${ra('rcs:unit',!S.unit,'Camera',443,394,80)}${ra('rcs:unit',S.unit,'Recorder',530,394,90)}${g('Default Frame Rate',427,434,214,43)}${ra('rcs:rate',!S.rate,'59.94Hz',443,460,80)}${ra('rcs:rate',S.rate,'50Hz',530,460,70)}${g('',427,488,214,87)}${ra('rcs:sync',S.sync,'IEEE1394 Sync Operation',440,505,195,1)}${ra('rcs:src',S.src,'IEEE1394 Audio SRC',440,531,195,1)}${ra('rcs:fix',S.fix,'IEEE1394 Format Fix',440,556,195,1)}
 ${bt('TC',664,411,122,28)}${bt('Write to FlashROM',664,444,122,28,1)}${bt('Factory Reset',664,475,122,28,1)}${bt('Exit',664,545,122,28)}`}
function post(q){const L=leds(),l=(k,s)=>`<span><i style="background:${L[k]?k=='pk'?'#ff2a22':GN:OF}"></i>${s}</span>`;$('#l0').innerHTML=VI.map((s,i)=>l('v'+i,s)).join('');$('#l1').innerHTML=OU.map((s,i)=>l('o'+i,s)).join('');$('#l2').innerHTML=l('a0','RCA')+l('pk','PEAK')+l('a1','XLR')+l('sg','SIG');
 if(!q){$('#sens').value=S.sens;$('#rr').innerHTML=B('power',`POWER: ${S.pw||S.slp?'ON':'OFF'}`)+B('sel',`AUDIO IN: ${S.sel?'AES/EBU TIMECODE':'ANALOG'}`);$('#why').innerHTML=why();$('#out').innerHTML=out().map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  $('#pr').innerHTML=['il','hd','co','sv','vi'].map(k=>B('in:'+k,`${NM[k]}: ${SRC[k][S[k]][0]}`)).join('')+B('in:rca',`${NM.rca}: ${RCA[S.rca]}`)+B('in:xlr',`${NM.xlr}: ${XLR[S.xlr]}`);rcs(L)}
 parent!==window&&parent.postMessage({sim:{h:document.documentElement.scrollHeight,state:{pw:S.pw,sens:S.sens,sel:S.sel,L}}},'*')}
const later=(f,t)=>{clearTimeout(tm);tm=setTimeout(()=>{f();post()},t)};
function act(a){const [k,v]=a.split(':');S.note='';const bz=S.all&&['vin','out','ain','all'].includes(k);
 if(bz)S.note='The buttons do nothing while all lights flash.';
 else if(k in {vin:1,out:1,ain:1}){S.foc=k;if(!S.pw)S.note='The unit is off.';else{const [q,n]={vin:['v',6],out:['o',3],ain:['a',2]}[k];S[q]=(S[q]+1)%n;S.sw=k;later(()=>S.sw='',1100)}}
 else if(k=='all'){S.foc='auto';if(!S.pw)S.note='The unit is off.';else{S.auto^=1;S.all=S.auto?2:1;S.note=S.auto?'AUTO OFF works again: the AUDIO INPUT lights flash.':'AUTO OFF is off: the VIDEO INPUT and OUTPUT FORMAT lights flash.';later(()=>S.all=0,5000)}}
 else if(k=='wait'){S.foc='auto';const any=['il','hd','co','sv','vi','rca','xlr'].some(q=>S[q]);if(!S.pw)S.note='The unit is off.';else if(!S.auto)S.note='AUTO OFF is off, so the unit stays on.';else if(any)S.note='There is still a signal, so the unit stays on. Disconnect everything first.';else{S.pw=0;S.slp=1;S.note='The unit switched itself off. Slide POWER to OFF and then to ON again.'}}
 else if(k=='power'){S.foc='power';if(S.slp){S.slp=0;S.pw=0}else S.pw^=1;S.all=0;S.sw=''}
 else if(k=='sel'){S.foc='sel';S.sel^=1}
 else if(k=='sens'){S.foc='sens';S.sens=Math.max(0,Math.min(100,v===undefined?S.sens+15>100?0:S.sens+15:+v||0))}
 else if(k=='in'){if(SRC[v])S[v]=(S[v]+1)%SRC[v].length;else if(v=='rca')S.rca=(S.rca+1)%3;else if(v=='xlr')S.xlr=(S.xlr+1)%5}
 else if(k=='preset'){S.foc='rcs/preset';S.preset=+v;S.rcs=1}
 else if(k=='rcs'){V3.by('rcs/'+v);S.foc='rcs/'+v;if(v!='btn'&&v in S)S[v]^=1}
 post()}
function go(p){V3.by(p);S.foc=p;S.note=''}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});$('#sens').addEventListener('input',e=>act('sens:'+e.target.value));
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act)act(g.act);if(g.go){go(g.go);post()}});
setInterval(()=>{if(blink){bl++;post(1)}},400);addEventListener('resize',()=>post(1));window.__sim={act,go,post,S,out,leds};post();document.fonts?.ready.then(()=>post(1));
}
