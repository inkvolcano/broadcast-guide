/* Working copy of the menus and buttons of the VF-HP900G. Rules from B5A-3500-20, pages 10, 11, 14 to 19 and 23. */
{
const $=i=>document.getElementById(i),cv=$('c');cv.width=1600;cv.height=1000;const g=cv.getContext('2d');
const TREE=menuOf(),ALL={};for(const t of TREE)for(const i of t.s){i.v=i.d??null;ALL[t.n+'>'+i.n]=i;ALL[i.n]=ALL[i.n]||i;i.tab=t}
ALL['Function>Zoom'].path=1;const Z=ALL['Function>Zoom'],WF=ALL['Waveform>Waveform'],V=n=>ALL[n].v;
const INP=['Camera','SDI','HDMI'],SIG={Camera:['Camera','','1080i59.94Hz'],SDI:['SDI','LevelA','1080p59.94Hz'],HDMI:['HDMI','','1080p60Hz']};
const cam={on:true,sw:'CAMERA',inp:'Camera',px:0,py:0,axis:'vertical',tally:false};let fn={...FN0},nav=null,asg=null,say='',t1=0;
const rows=t=>t.s.filter(i=>!i.only||i.only.includes(cam.inp)),live=()=>cam.on&&cam.sw!='OFF'&&!(cam.sw=='DC IN'&&cam.inp=='Camera');
const val=i=>i.v==null?'':i.v+(i.u||'');
const NODRAW='This copy does not draw it, because the manual does not picture it';
const DRAWN=/^(Brightness|Contrast|Chroma|Phase|Back Light|Marker Aspect|Safety Marker|Marker Color|Marker Mat\.|Thickness|Scan|Aspect|Check Field|Zoom|Color Bar|Image Flip|OSD Timer|Small Tally|Large Tally|Reset|Volume|User Log|Freeze)$/;
function view(){if(!cam.on||cam.sw=='OFF')return {off:true};const n=k=>(V(k)-ALL[k].d)/50,v={src:1,scan:V('Scan'),aspect:V('Aspect'),zoom:+Z.v.slice(1),px:cam.px,py:cam.py,field:V('Check Field'),flip:V('Image Flip'),bar:V('Color Bar')=='Off'?0:parseInt(V('Color Bar'))/100,bri:n('Brightness'),con:Math.max(.2,1+n('Contrast')*.6),sat:Math.max(0,1+n('Chroma')),hue:n('Phase')*45,bl:1+n('Back Light')*.5,ma:V('Marker Aspect'),sm:V('Safety Marker'),mc:V('Marker Color'),mat:V('Marker Mat.'),th:+V('Thickness')};
 if(nav){const t=TREE[nav.t],R=rows(t),c=nav.r??-1,o=Math.max(0,Math.min(R.length-8,c-7));v.menu={title:t.n,tab:nav.t,edit:nav.e,more:R.length>8,st:SIG[cam.inp],rows:R.slice(o,o+8).map((i,j)=>({n:i.n,v:val(i),cur:j+o==c}))}}
 return v}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),pg=p=>[p].flat().map(x=>`<a href="${URLM}#page=${x+OFF}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
const cur=()=>nav&&nav.r!=null?rows(TREE[nav.t])[nav.r]:null;
function tip(){let h='';const i=cur();
 if(cam.sw=='OFF')h=`<b>Power switch on OFF</b><p>The power is cut. Set the switch at the rear to CAMERA or DC IN.</p><p>${pg(11)}</p>`;
 else if(!cam.on)h=`<b>Standby</b><p>The lamp of the standby button is orange. Press the button to switch the viewfinder on.</p><p>${pg(10)}</p>`;
 else if(asg)h=`<b>Function menu of ${asg.k}: ${esc(asg.l[asg.i])}</b><p>Turn the VOL./MENU/SET knob to pick a function and press it to keep it. This menu is not pictured in the manual, so this copy only names it here.</p><p>${pg(15)}</p>`;
 else if(i)h=`<b>${esc(i.n)}</b><p>${esc(i.what)}</p>${optT(i)?`<p>${i.r?'From':'Choices:'} ${esc(optT(i))}</p>`:''}${i.w?`<p>${esc(i.w)}</p>`:''}<p>${nav.e?'Turn the knob to change it and press it to keep it. ':'Press the knob to change it. '}${pg(i.p)}</p>`;
 else if(nav){const t=TREE[nav.t];h=`<b>${t.n}</b><p>${t.what}</p><p>Turn the VOL./MENU/SET knob to pick a menu and press it to go in. ${pg([...new Set([14,...t.p])])}</p>`}
 else h=`<b>Input: ${cam.inp}</b><p>Press the VOL./MENU/SET knob for the menu. ${V('Scan')=='Zoom'?`Scan is on Zoom, so the knob now moves the picture (${cam.axis}). Press it to change between vertical and horizontal.`:'Turn it for the volume.'}</p><p>F1 ${fn.F1}, F2 ${fn.F2}, F3 ${fn.F3}, F4 ${fn.F4}, F5 ${fn.F5}, F6 ${fn.F6}, F7 ${fn.F7}</p>`;
 $('tip').innerHTML=(say?`<p><mark>${esc(say)}.</mark></p>`:'')+h}
const lit=k=>{const f=fn[k];if(/^CAM/.test(f))return false;const i=ALL[f];return i.o[0]=='Off'?i.v!='Off':i.v!=i.d};
let raf=0,last;function draw(){const v=last=view();raf=raf||requestAnimationFrame(()=>{raf=0;drawScreen(g,1600,1000,last)});tip();document.querySelectorAll('[data-sw]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sw==cam.sw));$('tal').setAttribute('aria-pressed',cam.tally);
 const T=n=>cam.tally&&cam.sw!='OFF'&&cam.on?{Off:0,Low:.45,High:1}[V(n)]:0;parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(v)),on:cam.on,pw:cam.sw!='OFF',sw:cam.sw,ts:T('Small Tally'),tl:T('Large Tally'),led:['F1','F2','F3','F4'].map(k=>cam.on&&cam.sw!='OFF'&&lit(k))}}},'*')}
const wait=()=>{clearTimeout(t1);const s=parseInt(V('OSD Timer'));t1=setTimeout(()=>{if(nav||asg){nav=asg=null;draw()}},s*1000)};
const note=i=>{if(!DRAWN.test(i.n)&&i.v!=i.d)say=`${i.n}: ${val(i)}. ${NODRAW}`;else if(i.n=='Volume')say='Volume: '+i.v;else if(i.n=='Freeze')say='Freeze: '+i.v+'. The example picture does not move';else if(/Tally/.test(i.n)&&!cam.tally)say='The lamp lights when the camera sends a tally. Use the button Tally from the camera below'};
const change=(i,d)=>{if(i.r)i.v=Math.max(i.r[0],Math.min(i.r[1],i.v+d));else{let n=i.v==null?(d>0?0:i.o.length-1):i.o.indexOf(i.v)+d;i.v=i.o[Math.max(0,Math.min(i.o.length-1,n))]}note(i)};
const reset=()=>{for(const t of TREE)for(const i of t.s)i.v=i.d??null;cam.px=cam.py=0;fn={...FN0};nav=null;say='All settings are back to the factory settings'};
function turn(d){if(asg){asg.i=(asg.i+d+asg.l.length)%asg.l.length;return}
 if(nav){if(nav.r==null)nav.t=Math.max(0,Math.min(5,nav.t+d));else if(nav.e)change(cur(),d);else nav.r=Math.max(0,Math.min(rows(TREE[nav.t]).length-1,nav.r+d));return}
 if(V('Scan')=='Zoom'){const k=cam.axis=='vertical'?'py':'px';cam[k]=Math.max(-1,Math.min(1,cam[k]+d*(k=='py'?1:1)*.1));return}
 change(ALL.Volume,d);say='Volume: '+V('Volume')+'. The viewfinder shows its audio control screen, which the manual does not picture'}
function press(){if(asg){fn[asg.k]=asg.l[asg.i];say=asg.k+' is now '+fn[asg.k];asg=null;return}
 if(!nav){if(V('Scan')=='Zoom')cam.axis=cam.axis=='vertical'?'horizontal':'vertical';else nav={t:0,r:null,e:false};return}
 if(nav.r==null){nav.r=0;return}if(nav.e){nav.e=false;if(cur().n=='Reset'&&V('Reset')=='On')reset()}else nav.e=true}
function fkey(k,d){const f=fn[k];if(/^CAM/.test(f)){say=f+' works a function of the camera. The manual of the camera explains it';return}
 const i=ALL[f=='Backlight'?'Back Light':f];if(i.only&&!i.only.includes(cam.inp)){say=i.n+' does not work with the input '+cam.inp;return}
 if(i.r){change(i,d||0);say=`${i.n}: ${val(i)}`;return}i.v=i.o[(i.o.indexOf(i.v)+1)%i.o.length];note(i);say=say||`${i.n}: ${val(i)}`}
function act(a){say='';const n=a.indexOf(':'),c=n<0?a:a.slice(0,n),v=n<0?undefined:a.slice(n+1);wait();
 if(c=='sw'){cam.sw=v;nav=asg=null;if(v=='DC IN')say='The power now comes from DC IN';draw();return}
 if(c=='close'){if(cam.sw=='OFF')cam.sw='CAMERA';cam.on=true;nav=asg=null;draw();return}
 if(c=='tally'){cam.tally=v?v=='ON':!cam.tally;if(cam.tally&&V('Large Tally')=='Off'&&V('Small Tally')=='Off')say='Both tally lamps are Off in the menu System, as they leave the factory. Set Large Tally or Small Tally to Low or High';draw();return}
 if(cam.sw=='OFF'){say='The power switch at the rear is on OFF';draw();return}
 if(c=='power'){cam.on=v?v=='ON':!cam.on;nav=asg=null;draw();return}
 if(!cam.on){say='The viewfinder is in standby';draw();return}
 switch(c){
 case 'input':nav=asg=null;cam.inp=v||INP[(INP.indexOf(cam.inp)+1)%3];break;
 case 'turn':turn(+v);break;case 'press':press();break;case 'menu':asg=null;nav=nav?null:{t:0,r:null,e:false};break;
 case 'exit':if(asg)asg=null;else if(nav){if(nav.e)nav.e=false;else if(nav.r!=null)nav.r=null;else nav=null}else say='EXIT works in the menus';break;
 case 'cammenu':nav=asg=null;say='Opens the menu of the camera on this screen. The four arrow buttons work it. The guide of the GY-HC900 shows that menu';break;
 case 'f':{const [k,d]=v.split(',');if(nav)nav=null;asg=null;fkey(k,+d);break}
 case 'hold':{nav=null;const l=+v[1]>4?FB:FA;asg={k:v,l,i:l.indexOf(fn[v])};break}
 case 'set':{const q=v.lastIndexOf('='),i=ALL[v.slice(0,q)],x=v.slice(q+1);i.v=i.r?+x:x;note(i);break}
 }draw()}
function go(path){cam.on=true;if(cam.sw=='OFF')cam.sw='CAMERA';say='';asg=null;const [t,n]=path.split('>'),ti=TREE.findIndex(x=>x.n==t),it=ALL[path];if(ti<0||(n&&!it)){draw();return}if(it&&it.only&&!it.only.includes(cam.inp))cam.inp=it.only[0];nav={t:ti,r:it?rows(TREE[ti]).indexOf(it):null,e:false};wait();draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',()=>act(cam.sw=='OFF'?'sw:CAMERA':cam.on?'press':'power:ON'));
cv.addEventListener('wheel',e=>{if(nav){e.preventDefault();act('turn:'+(e.deltaY>0?1:-1))}},{passive:false});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'turn:-1',ArrowDown:'turn:1',ArrowLeft:'turn:-1',ArrowRight:'turn:1',Escape:'exit',Enter:'press'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('700 20px Barlow').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return nav}};
}
