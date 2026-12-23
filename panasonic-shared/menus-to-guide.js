/* Turns PTZ_MENU into the setting list of the guide: one tab per entry of the Top Menu. */
window.PTZ_TABS=M=>{const S=M.screens,root=id=>{while(S[id].up&&S[id].up!='Top Menu')id=S[id].up;return id},ser=id=>(M.series.find(a=>a.includes(id))||[id])[0],tabs=S['Top Menu'].items.map(x=>({n:x.n,p:x.p,what:x.what,items:[],r:x.to}));
 const val=v=>v==null||typeof v=='function'?'':v.length>14?`${v[0]} to ${v.at(-1)}`:v.join(', ');
 for(const id in S){if(id=='Top Menu')continue;let r=root(ser(id));const t=tabs.find(t=>t.r==r);for(const x of S[id].items){if(x.head)continue;const d=x.dt||(typeof x.d=='function'?'':x.d);
  t.items.push({n:x.n.trim(),at:[id,x.g].filter(Boolean).join(', '),what:x.what,p:x.p||S[id].p,go:id+'|'+x.n,k:x.k,warn:[x.if?.[0],x.warn].filter(Boolean).join(' '),opts:[x.opts||val(x.v),d&&'Factory setting: '+d].filter(Boolean).join('. ')})}}
 return tabs.map(({r,...t})=>t)};
