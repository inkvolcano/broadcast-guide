{const id=location.hash.slice(1)||'a',U=HD10[id];
if(U.mc){const X=MD4_X();X.S=MD4_SIM(X);MCUI(X)}else{
const S={dip:U.sw.map(()=>0),j:(U.jp||[]).map(()=>0),s:{...U.s0,...(U.fit?{fit:''+U.fit.f0}:{})}},HEX={off:'transparent',green:'#35d04c',red:'#ff3b2a',amber:'#ffa21f'},wr=(g,n,h)=>`<label class="f" data-g="${g}" style="margin-top:12px">${n}${h}</label>`;
const paint=()=>{const c=document.getElementById('pic');if(!c)return;const f=S.s.in,m=U.mode(S),hd=/^(1080|720)/.test(f),wide=S.dip[4]&&hd&&m!='focus';c.width=wide?400:320;c.height=wide?225:240;const q=c.getContext('2d'),W=c.width,H=c.height;q.fillStyle='#000';q.fillRect(0,0,W,H);if(!f){q.fillStyle='#fff';q.font='600 18px Barlow,Arial';q.textAlign='center';q.fillText('No signal',W/2,H/2);return}
 const A=MC_ART(hd?16/9:4/3),w=A.width,h=A.height,d=(a,b)=>q.drawImage(A,...a,...b);if(!hd)d([0,0,w,h],[0,0,W,H]);else if(m=='ana')d([0,0,w,h],[0,0,W,H]);else if(m=='crop')d([w/8,0,w*.75,h],[0,0,W,H]);else if(m=='box')d([0,0,w,h],[0,H/8,W,H*.75]);else{const t=/^720/.test(f)?[1280,720]:[1920,1080],a=720/t[0]*w,b=486/t[1]*h;d([(w-a)/2,(h-b)/2,a,b],[0,0,W,H])}
 if(hd&&S.dip[6]&&(m=='ana'||m=='box')){q.strokeStyle='#fff';q.lineWidth=2;for(const x of [W/8,W*7/8]){q.beginPath();q.moveTo(x,m=='box'?H/8:0);q.lineTo(x,m=='box'?H*7/8:H);q.stroke()}}};
DIPUI({S,menus:HD10_LIST(U),nums:U.sw.map((_,i)=>i+1),
 lab:()=>`<div class="lab">${U.sw.map((r,i)=>`<div class="r"><span class="${S.dip[i]?'':'a'}">${r.l}</span><span>${r.u}</span><span class="${S.dip[i]?'a':''}">${r.r}</span></div>`).join('')}</div>`,
 more:()=>(U.fit?wr('fit',U.fit.n+`, from the table on p. ${U.fit.p}`,DIPSEL('fit',S.s.fit,U.fit.rows.map((r,i)=>[''+i,r[0]]))):'')+Object.entries(U.sig||{}).map(([k,[n,o]])=>wr('sig',n,DIPSEL(k,S.s[k],o))).join('')+(U.jp||[]).map((j,i)=>wr('jump/'+(i+1),j.n,DIPSEL('j'+i,S.j[i],j.o.map((o,v)=>[v,o[0]])))).join(''),
 res:()=>U.res(S),tell:i=>`Switch ${i+1}, ${U.sw[i].n}: ${S.dip[i]?'right':'left'}. ${S.dip[i]?U.sw[i].R:U.sw[i].L}`,
 flow(){requestAnimationFrame(paint);const x=U.io(S),b=L=>`<div class="outs">${L.map(([n,t,o])=>`<div class="bx ${o?'':'on'}"><b>${n}</b><span>${t}</span></div>`).join('')}</div>`,l=U.lock?.(S);return `<div class="flow">${b(x.i)}<div class="bx unit"><b>${U.t}</b>${x.m.startsWith('<c')?x.m:`<span>${x.m}</span>`}${l?`<div style="margin-top:6px"><i class="lamp" style="background:${HEX[l]}"></i><span>LOCK ${l=='off'?'off':l=='amber'?'orange':l}</span></div>`:''}</div>${b(x.o)}</div>`},
 state:()=>({L:{l:U.lock?.(S)||'off'}}),
 pick(k,v){if(/^j\d/.test(k)){S.j[+k[1]]=+v}else S.s[k]=v},
 note:`${U.sw.length?'All switches start on the left. ':''}The overview and the signals for practice are our own way to show what the manual says. They are not on the unit.`,
 tasks:U.tasks.map(([n,s,p])=>[n,s.map(([t,f])=>[t,()=>f(S)]),p?()=>p(S):null])})}}
