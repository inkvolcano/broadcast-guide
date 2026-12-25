{const id=location.hash.slice(1)||'ad',U=DCV[id];
const S={dip:U.sw.map(()=>0),j:(U.jp||[]).map(()=>0),s:{...U.s0,...(U.fit?{fit:''+U.fit.f0}:{})}},HEX={off:'transparent',green:'#35d04c',blink:'#35d04c',red:'#ff3b2a',amber:'#ffa21f'},wr=(g,n,h)=>`<label class="f" data-g="${g}" style="margin-top:12px">${n}${h}</label>`;
const lk=()=>U.lock?.(S)||'off';
setInterval(()=>{if(lk()=='blink')parent.postMessage({sim:{state:{L:{l:Date.now()%1200<600?'green':'off'},dip:S.dip}}},'*')},200);
DIPUI({S,menus:DCV_LIST(U),nums:U.sw.map((_,i)=>i+1),
 lab:()=>`<div class="lab">${U.sw.map((r,i)=>`<div class="r"><span class="${S.dip[i]?'':'a'}">${r.l}</span><span>${r.u}</span><span class="${S.dip[i]?'a':''}">${r.r}</span></div>`).join('')}</div>`,
 more:()=>(U.fit?wr('fit',U.fit.n+', '+U.fit.src,DIPSEL('fit',S.s.fit,U.fit.rows.map((r,i)=>[''+i,r[0]]))):'')+Object.entries(U.sig||{}).map(([k,[n,o]])=>wr('sig',n,DIPSEL(k,S.s[k],o))).join('')+(U.jp||[]).map((j,i)=>wr('jump/'+(i+1),j.n,DIPSEL('j'+i,S.j[i],j.o.map((o,v)=>[v,o[0]])))).join(''),
 res:()=>U.res(S),tell:i=>`Switch ${i+1}, ${U.sw[i].n}: ${S.dip[i]?'right':'left'}. ${S.dip[i]?U.sw[i].R:U.sw[i].L}`,
 flow(){const x=U.io(S),b=L=>`<div class="outs">${L.map(([n,t,o])=>`<div class="bx ${o?'':'on'}"><b>${n}</b><span>${t}</span></div>`).join('')}</div>`,l=U.lock?.(S);return `<div class="flow">${b(x.i)}<div class="bx unit"><b>${U.t}</b>${`<span>${x.m}</span>`}${l?`<div style="margin-top:6px"><i class="lamp ${l}" style="background:${HEX[l]}"></i><span>Light ${l=='off'?'off':l=='amber'?'orange':l=='blink'?'flashing green':l}</span></div>`:''}</div>${b(x.o)}</div>`},
 state:()=>({L:{l:lk()=='blink'?'green':lk()}}),
 pick(k,v){if(/^j\d/.test(k)){S.j[+k[1]]=+v}else S.s[k]=v},
 note:`${U.sw.length?'All switches start on the left. ':''}The overview and the signals for practice are our own way to show what the manual says. They are not on the unit.`,
 tasks:U.tasks.map(([n,s,p])=>[n,s.map(([t,f])=>[t,()=>f(S)]),p?()=>p(S):null])})}
