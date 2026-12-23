/* Practice panel of the Micro Color, Micro and Mini Panel. menu.html#model */
{
const $=q=>document.querySelector(q),m=RP.find(q=>q.id==location.hash.slice(1))||RP[0],mc=m.id=='micro-color',E=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'),st=document.createElement('style');st.textContent=CP_CSS+'.say .ky{}';document.head.append(st);
const S={mode:'prim',off:0,sh:'',pal:'',keys:{},hot:'',info:null,wipe:0};
const ALL=[...m.keys,...(m.top||[]),...(m.soft||[])],K=Object.fromEntries(ALL.map(q=>[q.id,q])),N=Object.fromEntries([...m.knobs,...(m.sknobs||[])].map(q=>[q.id,q])),B={};for(const q of m.balls){B[q.id]=[q,0];B[q.ring]=[q,1]}
const ORD=['lift','liftr','gam','gamr','gain','gainr'],cur=()=>mc&&S.sh?S.sh:S.off?'offset':S.mode,role=()=>{const l=RP_MODE[cur()][1],r={};ORD.forEach((i,j)=>r[i]=l[j].replace(/^(Lift|Gamma|Gain|Shadow|Midtone|Highlight) (color|level)$/,'$1 $2'));if(mc&&S.keys.cursor)r.gain='Cursor';if(S.wipe)r.gainr='Wipe';return r};
const LG={toggle:['offset','log','viewer','play','hlite','cursor','bypass','disable'],excl:0};
const P=mc?RP_MODE.prim[2]:0,pg=q=>q.p;
const link=(p)=>`<a href="${m.doc}#page=${p}" target="_blank" rel="noopener">Manual, page ${p}</a>`;
const say=(h,b,p)=>S.info=`<h2>${E(h)}</h2>${b}${p?link(p):''}`;
const nm={prim:'Primary',log:'Log',offset:'Offset',up:'Shift Up with the Windows palette',dn:'Shift Down with the Sizing palette'};
const lights=()=>{S.keys.offset=S.off?K.offset.l:0;if(K.log)S.keys.log=S.mode=='log'?'white':0;if(mc){S.keys.up=S.sh=='up'?'green':0;S.keys.dn=S.sh=='dn'?'green':0}};
const modeSay=()=>{const M=RP_MODE[cur()],r=role();say(nm[cur()]+' mode',`<dl>${ORD.map(i=>r[i]?`<dt>${E(B[i][0][B[i][1]?'rn':'bn'])}</dt><dd>${E(r[i])}</dd>`:'').join('')}</dl>`,mc?M[2]:M[3])};
const press=id=>{const q=K[id];if(!q)return false;S.hot=id;
 if(id=='up'||id=='dn'){S.sh=S.sh==id?'':id;lights();say(q.n,`<p>${E(q.tap)} ${S.sh?'It is on now, for the next key you tap.':'It is off again.'}</p>${S.sh?`<p>With the ${id=='up'?'Windows':'Sizing'} palette open, the trackballs and rings change too, as shown on the panel.</p>`:''}`,16);draw();return true}
 if(q.menu!==undefined||q.pal){if(q.pal){S.pal=id;S.soft=0;say(q.n,`<p>${E(q.tap)}</p>${q.menu?`<p>Menus the manual names:</p><ul>${q.menu.map(x=>`<li>${E(x)}</li>`).join('')}</ul>`:''}${id=='blur'?'<p>The screens show the Sharpen page as on Blackmagic\'s product photo.</p>':'<p>The manual does not picture these screens, so this copy shows only the name.</p>'}`,q.p)}else say(q.n,`<p>${E(q.tap)}</p>`,q.p);draw();return true}
 const sh=mc?S.sh:'',done=sh?q[sh]:q.tap;let extra='';
 if(!sh){
  if(id=='offset')S.off=S.off?0:1;
  if(id=='log'&&!mc)S.mode=S.mode=='log'?'prim':'log';
  if(q.l&&id!='offset'&&id!='log'){if(q.l=='hold'){S.wipe=S.wipe?0:1;S.keys.wipe=S.wipe?'white':0;extra=S.wipe?'<p>Here the key stays down until you tap it again.</p>':'<p>Released.</p>'}else S.keys[id]=S.keys[id]?0:q.l}
  if(q.l&&q.l!='hold')extra=`<p>Now ${(id=='offset'?S.off:id=='log'?S.mode=='log':S.keys[id])?'on':'off'}.</p>`;
 }else if(id=='offset'&&sh=='up'){S.mode=S.mode=='log'?'prim':'log';extra=`<p>Log mode is now ${S.mode=='log'?'on':'off'}.</p>`}
 lights();const row=mc?`<dl><dt>Tap</dt><dd>${E(q.tap)}</dd>${q.up?`<dt>With Shift Up</dt><dd>${E(q.up)}</dd>`:''}${q.dn?`<dt>With Shift Down</dt><dd>${E(q.dn)}</dd>`:''}</dl>`:'';
 say((sh?(sh=='up'?'Shift Up + ':'Shift Down + '):'')+q.n,`<p>${done?E(done):'The manual gives this combination no function.'}</p>${extra}${sh||q.up||q.dn?row:''}`,q.p);
 if(sh){S.sh='';lights()}draw();return true};
const turn=id=>{const q=N[id];S.hot=id;say(q.n+(/knob/i.test(q.n)?'':' knob'),`<p>${E(q.tap)}</p>`,q.p);draw();return true};
const ball=id=>{const [q,r]=B[id],t=role()[id];S.hot=id;say(q[r?'rn':'bn'],`<p>${t?'Now: '+E(t)+'.':'Has no function in the '+E(nm[cur()])+' mode of the manual.'}</p><p>${r?'Turn the ring to change the level.':'Roll the ball toward the color you want.'}</p>`.replace(/<p>(Turn the ring|Roll the ball)[^<]*<\/p>/,x=>/color$|level$/.test(t||'')?x:''),mc?RP_MODE[cur()][2]:RP_MODE[cur()][3]);draw();return true};
const act=id=>K[id]?press(id):N[id]?turn(id):B[id]?ball(id):false;
const go=g=>{const [a,v]=g.split(':');if(a=='mode'){if(!RP_MODE[v])return false;S.wipe=0;S.keys.cursor=S.keys.wipe=0;S.sh=v=='up'||v=='dn'?v:'';S.off=v=='offset'?1:0;S.mode=v=='log'?'log':'prim';S.hot='';lights();modeSay();draw();return true}
 if(a=='key'){let [id,s]=v.split('+');if(!K[id])return false;S.sh='';if(s){if(!mc||!K[id][s])return false;S.sh=s}if(K[id].l&&K[id].l!='hold'&&!s){if(id=='offset')S.off=0;else if(id=='log')S.mode='prim';else S.keys[id]=0}if(id=='wipe')S.wipe=0;return press(id)}
 if(a=='knob')return N[v]?turn(v):false;return false};
const state=()=>({mode:cur(),pal:S.pal,keys:{...S.keys}}),post=()=>parent!=window&&parent.postMessage({sim:{h:document.documentElement.scrollHeight,state:state()}},'*');
const svgUp=()=>{const s=(x,i)=>{const X=x+214.5-57,t=S.pal=='blur',n=S.pal?(K[S.pal].n||'').toUpperCase():'';return`<g><rect class="sx" x="${X}" y="24" width="114" height="62" rx="1"/>${t?`<text class="st" x="${X+57}" y="58">${i?'H/V Ratio':'Radius'}</text><text class="ss" x="${X+57}" y="49">SHARPEN</text>${(i?['0.33','0.45','0.58','0.49']:['0.35','0.50','0.65','0.55']).map((v,j)=>`<text class="st" x="${X+57+(j-1.5)*28}" y="78">${v}</text><text class="ss" x="${X+57+(j-1.5)*28}" y="83">${['RED','GREEN','BLUE','RGB'][j]}</text>`).join('')}${i?'':['BLUR','SHARPEN','MIST'].map((v,j)=>`<text class="ss" ${j==1?'style="fill:#ffe14d"':''} x="${X+57+(j-1.5)*28}" y="31">${v}</text>`).join('')}`:`<text class="st" x="${X+57}" y="57">${E(S.pal?i?'':n:'No connection to DaVinci Resolve')}</text>`}</g>`};
 const mv=q=>({...q,y:q.y+52});return CP_SVG({n:'Upper deck',W:429,H:104,r:6,min:1000,keys:[...m.top,...m.soft].map(mv),knobs:m.sknobs.map(mv),balls:[],st:S,hot:S.hot,ro:1,ri:1,extra:s((723-946)/3.52,0)+s((1171.5-946)/3.52,1)})};
const H=mc?182:208,sf=q=>mc?q:{...q,y:q.y+H/2};
const draw=()=>{const sc=[...document.querySelectorAll('.sc')].map(e=>e.scrollLeft),f=document.activeElement?.dataset?.k;
 $('#md').innerHTML=`<b>Trackballs</b>`+['prim','log','offset',...(mc?['up','dn']:[])].map(v=>`<button data-m="${v}" aria-pressed="${cur()==v}">${{prim:'Primary',log:'Log',offset:'Offset',up:'Shift Up',dn:'Shift Down'}[v]}</button>`).join('');
 $('#A').innerHTML=(m.mini?`<div class="sc up">${svgUp()}</div>`:'')+`<div class="sc">${CP_SVG({n:m.n,W:m.W,H,r:mc?14:6,min:1000,keys:m.keys.map(sf),knobs:m.knobs.map(sf).map(q=>mc?{...q,ty:12}:q),balls:m.balls.map(sf),st:S,hot:S.hot,role:role(),ro:mc?36:46.5,ri:mc?18.5:22.6})}</div>`;
 document.querySelectorAll('.sc').forEach((e,i)=>e.scrollLeft=sc[i]||0);if(f)document.querySelector(`[data-k="${f}"]`)?.focus({preventScroll:true});
 $('#hi').textContent=document.querySelector('.sc')?.scrollWidth>document.querySelector('.sc')?.clientWidth+4?'Swipe sideways to see the whole panel.':'';$('#say').innerHTML=S.info;post()};
document.addEventListener('click',e=>{const k=e.target.closest('[data-k]'),b=e.target.closest('[data-m]');if(k)act(k.dataset.k);if(b)go('mode:'+b.dataset.m)});
document.addEventListener('keydown',e=>{const k=e.target.closest?.('[data-k]');if(k&&(e.key=='Enter'||e.key==' ')){e.preventDefault();act(k.dataset.k)}});
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go)go(g.go);if(g?.act)act(g.act)});addEventListener('resize',draw);
say('Tap a key, knob, ring or ball','<p>You then see what it does. The yellow words on the trackballs show their job in this mode.</p>');lights();draw();document.fonts?.ready.then(post);window.__sim={act,go,state,W:{},S};
}
