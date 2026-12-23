/* Practice panel of the MultiDock. menu.html#model */
{
const $=q=>document.querySelector(q),m=MD_MODELS.find(x=>x.id==location.hash.slice(1))||MD_MODELS[0],G=m.id=='10g';
const S={dr:[1,0,1,1],sw:4,busy:[0,0,0,0],det:[0,0,0,0],t:0,a:1,b:0,say:'Tap a drive bay, or use the buttons under it.',info:null};
const I={bay:['Drive bay','The light is red for a moment when a drive is found, and it flashes while the drive reads or writes.',[7]],eject:['Taking a drive out','Eject the drive on the computer first. The light flashes for a moment and the drive goes off the desktop. Then take it out.',[12]],sw:['Switch on the rear','4: all four bays on USB-C A. 2: bays 1 and 2 on USB-C A, bays 3 and 4 on USB-C B.',[10]],tb:['Thunderbolt','Connect one of the two ports to the computer. The other can take a RAID or another device.',[6]]};
const T=(s,i)=>{S.say=s;S.info=i};
const led=()=>S.dr.map((d,i)=>!!(S.det[i]||(d&&S.busy[i]&&S.t%2)));
const state=()=>({dr:[...S.dr],led:led(),sw:S.sw});
const post=()=>parent.postMessage({sim:{h:Math.ceil($('main').getBoundingClientRect().height)+36,state:state()}},'*');
const blink=i=>{S.det[i]=1;setTimeout(()=>{S.det[i]=0;draw()},900)};
/* which computer sees a bay */
const who=i=>!G?(S.a?'Computer':''):S.sw==4||i<2?(S.a?'Computer A':''):(S.b?'Computer B':'');
const put=i=>{if(S.dr[i]){S.busy[i]=0;S.dr[i]=0;blink(i);T(`Drive ${i+1} ejected and taken out.`,I.eject)}else{S.dr[i]=1;blink(i);T(`Drive in bay ${i+1}. The light is red for a moment: the drive is found.`,I.bay)}draw()};
const rw=i=>{if(!S.dr[i])T(`Bay ${i+1} is empty.`,I.bay);else if(!who(i)&&!S.busy[i])T(`No computer sees bay ${i+1} now.`,G?I.sw:I.tb);else{S.busy[i]^=1;T(S.busy[i]?`The computer reads and writes drive ${i+1}. The light flashes.`:`Drive ${i+1} is at rest.`,I.bay)}draw()};
const set=n=>{S.sw=n;S.busy=S.busy.map((v,i)=>v&&who(i)?1:0);T(n==4?'One dock with four drives. Use USB-C A.':'Two docks with two drives each. USB-C A has bays 1 and 2, USB-C B has bays 3 and 4.',I.sw);draw()};
$('#A').innerHTML=`<div id="bays">${[0,1,2,3].map(i=>`<div class="bay"><button class="fr" data-put="${i}"><i></i></button><b>Bay ${i+1}</b><span class="who"></span><button data-put="${i}" class="t"></button><button data-rw="${i}" class="r"></button></div>`).join('')}</div>
${G?'<fieldset id="sw"><legend>Switch on the rear</legend><button data-sw="2">2</button><button data-sw="4">4</button></fieldset><fieldset><legend>Cables on the rear</legend><button data-pc="a">Computer A on USB-C A</button><button data-pc="b">Computer B on USB-C B</button></fieldset>':'<fieldset><legend>Cable on the rear</legend><button data-pc="a">Computer on Thunderbolt</button></fieldset>'}<div id="say" class="say" aria-live="polite"></div>`;
function draw(){const l=led();document.querySelectorAll('.bay').forEach((e,i)=>{e.classList.toggle('in',!!S.dr[i]);e.classList.toggle('on',l[i]);e.querySelector('.fr').setAttribute('aria-label',S.dr[i]?`Eject drive ${i+1}`:`Put a drive in bay ${i+1}`);e.querySelector('.t').textContent=S.dr[i]?'Eject':'Put in a drive';e.querySelector('.r').textContent=S.busy[i]?'Stop reading':'Read and write';e.querySelector('.r').disabled=!S.dr[i];e.querySelector('.who').textContent=!S.dr[i]?'Empty':who(i)?'On '+who(i):'No computer'});
 document.querySelectorAll('[data-sw]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.sw==S.sw));document.querySelectorAll('[data-pc]').forEach(b=>b.setAttribute('aria-pressed',!!S[b.dataset.pc]));
 $('#say').innerHTML=`<p>${S.say}</p>${S.info?`<p><b>${S.info[0]}</b> ${S.info[1]}</p>${S.info[2].map(n=>`<a href="${MD_DOC}#page=${n}" target="_blank" rel="noopener">Manual page ${n}</a>`).join('')}`:''}`;post()}
document.addEventListener('click',e=>{const q=e.target.closest('button');if(!q)return;const d=q.dataset;if(d.put!=null)put(+d.put);if(d.rw!=null)rw(+d.rw);if(d.sw)set(+d.sw);if(d.pc){S[d.pc]^=1;S.busy=S.busy.map((v,i)=>v&&who(i)?1:0);T(S[d.pc]?'Cable connected.':'Cable out. Eject the drives on the computer before you do this.',G?I.sw:I.tb);draw()}});
const go=g=>{if(g=='sw'&&!G||g=='tb'&&G||!I[g])return false;T('Try it above.',I[g]);draw();document.querySelectorAll('.hot').forEach(x=>x.classList.remove('hot'));(g=='sw'?$('#sw'):g=='tb'?$('[data-pc]').parentNode:$('#bays')).classList.add('hot');return true};
const act=a=>{let x;if(x=/^bay([1-4])$/.exec(a)){put(x[1]-1);return true}if(x=/^rw([1-4])$/.exec(a)){rw(x[1]-1);return true}if(G&&(x=/^sw([24])$/.exec(a))){set(+x[1]);return true}return false};
setInterval(()=>{if(S.busy.some(v=>v)){S.t++;draw()}},380);
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go)go(g.go);if(g?.act)act(g.act)});addEventListener('resize',post);draw();document.fonts?.ready.then(draw);window.__sim={go,act,W:{},state,S};
}
