/* Front panel of the UltraStudio 4K Mini (manual p. 33) and Desktop Video Setup (pp. 18-30). */
{
const $=q=>document.querySelector(q),m=UST.find(x=>x.id==decodeURIComponent(location.hash.slice(1)))||UST[0],P=m.id=='4k-mini';let S={pg:'home',i:0,meter:0,back:'audio'},say='',W=null;
const TXT={home:'This is the home screen. Press MENU for the settings, or VIDEO or AUDIO to go straight to those.',menu:'The menu is open. It holds most settings of Desktop Video Setup. The manual does not show this page.',video:'You are at the video settings. The manual does not show this page.',audio:'You are at the audio settings. The manual shows only one page of them: Audio Meters.',meters:'Turn the knob to a meter type and press SET.'};
const post=()=>{if(P){const c=$('#lcd');US_LCD(c.getContext('2d'),c.width,c.height,S)}parent.postMessage({sim:{h:Math.ceil($('main').getBoundingClientRect().height)+36,state:{lcd:{...S}}}},'*')};
const draw=()=>{$('#say').textContent=say||TXT[S.pg];$('#mt').hidden=S.pg!='audio';post()};
const press=k=>{if(!P)return false;say='';
 if(k=='menu'){S.pg=S.pg=='home'?'menu':S.pg=='meters'?'audio':'home'}
 else if(k=='vid')S.pg='video';else if(k=='aud')S.pg='audio';
 else if(k=='meters'){S.pg='meters';S.i=S.meter}
 else if(k=='kup'||k=='kdn'){if(S.pg=='meters'){S.i=Math.max(0,Math.min(3,S.i+(k=='kup'?1:-1)));say=US_METERS[S.i]+'. Press SET to choose it.'}else say=S.pg=='home'?'The manual does not say what the knob does on the home screen.':'The knob scrolls through the options of this page.'}
 else if(k=='set'){if(S.pg=='meters'){S.meter=S.i;say=US_METERS[S.i]+' is chosen. Press MENU to go back.'}else say=S.pg=='home'?'The manual does not say what SET does on the home screen.':'SET opens the marked option or confirms it.'}
 else if(k=='b1'||k=='b2')say='The manual does not describe this button.';else return false;draw();return true};
$('#A').hidden=!P;W=SETUP_WIN($('#B'),US_WIN(m),()=>W&&post());
document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>press(b.dataset.k));$('#mt').onclick=()=>press('meters');$('#pg').innerHTML=[33].map(p=>`<a href="${DV_DOC}#page=${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join('');
const go=g=>{if(/^p:/.test(g)){if(!P)return false;const q=g.slice(2);say='';S.pg=q;if(q=='meters')S.i=S.meter;draw();$('#A').scrollIntoView({block:'nearest'});return true}const ok=W.go(g.replace('setup:',''));if(ok)$('#B').scrollIntoView({block:'nearest'});post();return ok};
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go)go(g.go);if(g?.act)press(g.act)});addEventListener('resize',post);draw();document.fonts?.ready.then(post);window.__sim={go,act:press,W,state:()=>({...S,say})};
}
