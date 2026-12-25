/* Working front panel (manual pp. 7-9) and Audio Monitor Setup (pp. 11-14). */
{
const $=q=>document.querySelector(q),m=AMM.find(x=>x.id==decodeURIComponent(location.hash.slice(1)))||AMM[0],IN=AM_INPUTS(m);let S={...AM_START},hp=false,hv=42,sv=42,say='Press a button or turn the knob.',W=null,hold=0;
const NAME={SDI:'SDI','AES/EBU':'AES/EBU, the digital XLR input','10G':'10G, the network stream','Analog':'analog, the two XLR inputs',HiFi:'HiFi, the red and white sockets'};
const post=()=>{const c=$('#lcd');AM_LCD(c.getContext('2d'),c.width,c.height,S,m);parent.postMessage({sim:{h:Math.ceil($('main').getBoundingClientRect().height)+36,state:{am:{...S}}}},'*')};
const draw=()=>{S.vol=hp?hv:sv;if(W)S.meter=W.V.meter;for(const r of ['L','R'])$('#m'+r).innerHTML=[...Array(27)].map((_,i)=>`<i class="${i<S[r]?i<16?'g':i<24?'o':'r':''}"></i>`).join('');$('#sc').className=S.meter>1?'st':'';$('#sc').innerHTML=AM_METERS[S.meter][1].map(([t,x])=>`<span style="left:${x*100}%">${t}</span>`).join('');
 for(const [k,on] of [['soloL',S.solo=='L'],['soloR',S.solo=='R'],['mute',S.mute]])$(`[data-k=${k}]`).classList.toggle('lit',on);$('#say').textContent=say;$('#hp').checked=hp;post()};
const press=k=>{
 if(k=='soloL'||k=='soloR'){const q=k.slice(-1);S.solo=S.solo==q?'':q;say=S.solo?`Solo ${q=='L'?'left':'right'}: you hear only the ${q=='L'?'left':'right'} channel. The meters still show both.`:'Back to stereo.'}
 else if(k=='up'||k=='down'){if(S.inp!='SDI')say='These buttons step through the sound channels in the SDI signal. Press INPUT until the display says SDI.';else{const n=Math.max(0,Math.min(m.v6?7:31,S.ch+(k=='up'?1:-1)));say=n==S.ch?`This is the ${n?'last':'first'} pair. The manual does not say what the real monitor does here.`:`You hear channels ${n*2+1} and ${n*2+2} of the SDI signal.`;S.ch=n}}
 else if(k=='input'){S.inp=IN[(IN.indexOf(S.inp)+1)%IN.length];S.ch=0;say=`Input: ${NAME[S.inp]}.`+(/SDI|10G/.test(S.inp)||m.v6?'':' The HDMI output shows black video.')}
 else if(k=='mute'){S.mute=!S.mute;say=S.mute?'Speakers and headphones are off. The meters and the outputs keep working.':'The sound is back.'}
 else if(k=='vup'||k=='vdn'){const d=k=='vup'?6:-6,v=Math.max(0,Math.min(100,(hp?hv:sv)+d));if(hp)hv=v;else sv=v;if(d>0&&S.mute){S.mute=false;say='Louder. This also ends the mute.'}else say=`${d>0?'Louder':'Softer'}: the volume of the ${hp?'headphones':'speakers'}.`}
 else if(k=='hp'){hp=!hp;say=hp?'Headphones connected: the speakers are silent. The knob now sets the headphones.':'Headphones out: the speakers work again.'}
 else return false;draw();return true};
$('#pnl').classList.toggle('grey',!m.g3);{const w=AM_WIN(m);if(w)W=SETUP_WIN($('#B'),w,()=>{if(W)draw()})}
$('#B').addEventListener('click',e=>{if(e.target.closest('[data-r=reset]')){S={...AM_START};hv=sv=42;draw()}});
document.querySelectorAll('[data-k]').forEach(b=>{b.onclick=()=>press(b.dataset.k);if(/^(up|down)$/.test(b.dataset.k)){const end=()=>{clearInterval(hold);hold=0};b.onpointerdown=()=>{end();const t=performance.now();hold=setInterval(()=>performance.now()-t>450&&press(b.dataset.k),110)};b.onpointerup=b.onpointerleave=b.onpointercancel=end}});
$('#hp').onchange=()=>press('hp');$('#pg').innerHTML=(m.v6?[5,6,7]:[7,8,9]).map(p=>`<a href="${m.v6?AM_OLD:AM_DOC}#page=${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join('');
const go=g=>{if(g=='keys')return true;const ok=!!W&&W.go(g.replace('setup:',''));draw();if(ok)$('#B').scrollIntoView({block:'nearest'});return ok};
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go)go(g.go);if(g?.act)press(g.act)});addEventListener('resize',post);draw();document.fonts?.ready.then(post);window.__sim={go,act:press,W,state:()=>({...S,hp,say})};
}
