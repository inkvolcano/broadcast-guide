/* Working copy of the small screen and four buttons. The menus come from menus.js (MENU) of each guide:
   item = { id, n, p, o:[choices] or r:[lowest, highest, unit], d: default, sub:1 = own sub-menu moved with < and >, inv:1 = < raises the value,
            act:1 = action, text:1 = the text line, key = same setting as that id, no:1 = the screen's short form is not pictured, lcd:{ choice: pictured form }, opts = text for the menu list }
   MENU may also give: status(V, page) = the four lines of Input Status, pages = how many ENTER steps through there, sayStatus, enterStatus, flowAll(V) = the whole signal table, extra(V, menu id) */
{
try{const t=parent.document.documentElement.dataset.theme;if(t)document.documentElement.dataset.theme=t}catch(e){}
const M=MENU.menus,$=i=>document.getElementById(i),V={};const key=it=>it.key||it.id;let m=0,i=-1,sub=0,at=0,sp=0,note='',dirty=0,tm;
const reset=()=>{for(const it of M.flatMap(x=>x.items))V[key(it)]=it.d??null};reset();
const cur=()=>i<0?null:M[m].items[i];
// Text on the value line: only what the manual pictures, or its own wording where that fits the 16 letters of the screen.
const val=(it,v=V[key(it)])=>v==null?'':it.r?v+it.r[2]:it.o?it.o[v]:v;
const lcdVal=it=>{const v=V[key(it)];if(it.act||v==null)return '';if(it.lcd?.[v])return it.lcd[v];const s=String(val(it));return it.no||s.length>16?null:s};
function lines(){const it=cur();if(m==0&&MENU.status)return MENU.status(V,sp);if(m==0)return [['Input Status',1],[MENU.first],['H:ED 480p59.94'],[V.fmt==5?'D:HD 1080i59.94':'']];
 if(!it)return [[M[m].n,1],[''],[''],['']];return [[M[m].n],[it.n.length>16?'':it.n,!sub],[lcdVal(it)||'',sub&&!it.text,it.text&&sub?at:-1],['']]}
const pic=()=>!sub&&!dirty&&MENU.pic[lines().map(l=>l[0]).join('/')];
function say(){const it=cur();if(m==0&&MENU.sayStatus)return [note||MENU.sayStatus,'Press ▶ for the next menu.'];if(m==0)return ['The formats behind S and H are the example that the manual pictures on page 3, not a real input.','Press ▶ for the next menu.'];
 if(!it&&!M[m].items.length)return [M[m].what,'Press ◀ or ▶ for another menu.'];if(!it)return [M[m].n+'. Press ENTER to go in, ◀ or ▶ for another menu.'];
 if(it.act)return [note||it.what];const long=it.n.length>16?[`The manual calls this setting ${it.n}. That is longer than the 16 letters of the screen, and the manual does not show the short form, so its line is empty here.`]:[];const v=V[key(it)],a=[...long,v==null?'No value shown, because the manual does not say which one is set at the factory.':'Set to: '+val(it)+(v===it.d?' (default)':'')+'.'];
 if(it.text)return [...a,note||(sub?'ENTER moves to the next letter, and from the last one back to the first. BACK leaves.':'Press ENTER to go in. The first letter is then highlighted.')];
 if(lcdVal(it)==null)a.push('The value line is empty here. The manual does not show how the 16 letter screen writes this one.');
 a.push(sub?(it.r?`◀ ${it.inv?'raises':'lowers'} and ▶ ${it.inv?'lowers':'raises'} the value, from ${it.r[0]} to ${it.r[1]}${it.r[2]}. Press BACK when you are done.`:`Press ◀ or ▶ for another choice (${v==null?'':v+1+' of '}${it.o.length}${v==null?' in total':''}), BACK when you are done.`):it.sub?'Press ENTER to go in and choose.':'Press ENTER for the next choice.');return a}
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function flow(){if(MENU.flowAll)return MENU.flowAll(V);const o=MENU.find('sdi').o,by=V.duc?'the HDMI input':'the SDI input',w=v=>v==2?(V.tpg?'the test pattern':`the scaler (fed by ${by})`):v?'the HDMI input':'the SDI input',o2=w(V.sdi);
 return [['SDI OUTPUT 1',V.loop?'the SDI input, as a loop copy':'the same as SDI OUTPUT 2: '+o2],['SDI OUTPUT 2',o2],['HDMI OUTPUT',w(V.hdmi)],[V.tpg==null?'Scaler makes':'Scaler/TPG makes',MENU.find('fmt').o[V.fmt]+(V.tpg?', '+MENU.find('pat').o[V.pat]:'')],...(MENU.flow?.(V)||[])]}
function draw(){const L=lines();$('lcd').innerHTML=L.map(([t,h,c],n)=>{let s=t.padEnd(16);if(c>=0)return `<div>${esc(s.slice(0,c))}<b>${esc(s[c])}</b>${esc(s.slice(c+1))}</div>`;return `<div class="${h?'h':''}">${n==0&&dirty?esc(s.slice(0,15))+'<b>S</b>':esc(s)}</div>`}).join('');$('lcd').setAttribute('aria-label',L.map(l=>l[0]).filter(Boolean).join(', ')||'Empty screen');
 const pg=pic();$('pic').textContent=pg?`Pictured in the manual on page ${pg}.`:'The manual does not picture this screen. The layout follows the ones it does picture.';
 $('extra').innerHTML=MENU.extra?.(V,M[m].id)||'';
 $('say').innerHTML=say().map(t=>`<p>${esc(t)}</p>`).join('');$('flow').innerHTML=flow().map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join('');post()}
function post(){parent.postMessage({sim:{h:$('w').offsetHeight+30,state:{lcd:lines(),s:!!dirty}}},'*')}
function set(it,v){V[key(it)]=v;clearTimeout(tm);dirty=0;if(V.save==0||it.id=='save'){dirty=1;tm=setTimeout(()=>{dirty=0;draw()},10000)}}
function press(k){const it=cur(),step=k=='left'?-1:k=='right'?1:0,lim=(v,n)=>Math.max(0,Math.min(n-1,v));note='';
 if(step){if(sub&&it.text)note='◀ and ▶ change this letter on the real converter. The manual does not list the letters or their order, so the text stays the same here.';
  else if(sub){const v=V[key(it)],n=it.r?Math.max(Math.min(it.r[0],it.r[1]),Math.min(Math.max(it.r[0],it.r[1]),v+(it.inv?-step:step))):v==null?0:lim(v+step,it.o.length);if(n!=v)set(it,n)}
  else if(it)i=lim(i+step,M[m].items.length);else m=lim(m+step,M.length)}
 else if(k=='back'){if(sub)sub=0;else i=-1}
 else if(k=='enter'){if(!it){if(M[m].items.length)i=0;else if(MENU.pages&&m==0)sp=(sp+1)%MENU.pages;else note=MENU.enterStatus||''}
  else if(it.id=='def'){reset();m=sp=0;i=-1;clearTimeout(tm);dirty=0}
  else if(it.act)note=it.done;
  else if(it.text){if(sub)at=(at+1)%V[key(it)].length;else{sub=1;at=0}}
  else if(it.sub)sub=1;
  else set(it,V[key(it)]==null?0:(V[key(it)]+1)%it.o.length)}
 draw()}
document.querySelector('.keys').addEventListener('click',e=>{const k=e.target.closest('button')?.dataset.k;if(k)press(k)});
addEventListener('keydown',e=>{const k={ArrowLeft:'left',ArrowRight:'right',Escape:'back'}[e.key];if(k){e.preventDefault();press(k)}});
addEventListener('message',e=>{const g=e.source==parent&&e.data?.guide;if(!g)return;if(g.act)press(g.act);if(g.go){const [a,b]=g.go.split('|');m=Math.max(0,M.findIndex(x=>x.id==a));i=b?M[m].items.findIndex(x=>x.id==b):-1;sub=0;note='';draw()}});
draw();new ResizeObserver(post).observe($('w'));
}
