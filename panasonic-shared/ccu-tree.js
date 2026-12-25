/* Menu tree of Panasonic's camera control units (AK-HCU250, AK-UCU600, AK-UCU700/710). Used by the guide page (tabs) and by the simulator (ccu-sim.js).
   Data: a menu is {n, p, w, k:[menus]} or {n, p, w, i:[lines]}. A line is [name, values, factory value, what it does, {extra}].
   values: "ON|OFF", ranges "-40..20dB" ("/0.5" sets the step), several joined with |. '' = no value.
   extra: s indent; h heading only; only = shown on the picture as information; v:[[label, values, factory value]] = several values on one line; t = text of at most t characters;
          x = runs something, asks NO or YES; nl = value on the next line; by = ["MENU/LINE", {value: values here}]; d = (by)=>shown text; o = options as text in the guide;
          a menu can have br = [index of the first line of page 2, 3 …], gt = title as >> NAME 1/2, apply = settings count only after SET EXECUTE (2 = per page); pad = digits; p page; note; f = needs an option (see flags in the menu data); fo = pattern of values that need the option */
window.CCU_TREE={
 opts(v,pad){return (v||'').split('|').filter(Boolean).flatMap(o=>{const m=o.match(/^([-−+]?[\d.]+)\.\.([-−+]?[\d.]+)(?:\/([\d.]+))?(\D*)$/);if(!m)return [o];
  const a=+m[1],b=+m[2],dec=(m[3]||m[1]).split('.')[1]?.length||0,st=+m[3]||1,u=m[4]||'',n=Math.round((b-a)/st)+1;return Array.from({length:n},(_,i)=>{const x=a+i*st;return (x<-1e-9?'-':a<0&&x>1e-9&&!window.CCU_MENU?.np?'+':'')+Math.abs(x).toFixed(dec).padStart(pad||0,'0')+u})})},
 text(v){return (v||'').split('|').filter(Boolean).map(o=>o.replace(/^(.+?)\.\.([^/]+?)(?:\/([\d.]+))?(\D*)$/,(_,a,b,s,u)=>a.replace('-','−')+' to '+b.replace('-','−')+u+(s?' in steps of '+s:''))).join(', ')},
 /* every line with its place: "0.2.1" */
 walk(M){const out=[];const go=(m,path,at)=>{(m.k||[]).forEach((c,i)=>go(c,[...path,i],[...at,c.n]));(m.i||[]).forEach((l,i)=>out.push({l,m,go:[...path,i].join('.'),at}))};go(M,[],[]);return out},
 tabs(M){const T=[];const W=CCU_TREE.walk(M);const leaf=(m,path,top)=>{if(m.k)return m.k.forEach((c,i)=>leaf(c,[...path,i],top||(path.length?m:0)));const pre=path.join('.')+'.';
   T.push({n:m.t||m.n,p:m.p,what:m.w,items:W.filter(x=>x.m==m&&!x.l[4]?.h).map(({l,go,at})=>{const e=l[4]||{},o=e.o?e.o:e.v?e.v.map(q=>(q[0].replace(/[: ]+$/,'')+' '+CCU_TREE.text(q[1])).trim()).join('; '):e.t?'Text, at most '+e.t+' characters':e.x?'NO, YES':CCU_TREE.text(l[1]),d=e.v?e.v.map(q=>q[0]+q[2]).join(' '):l[2];
     return {n:e.g?e.g+': '+l[0]:l[0],at:at.join(' > '),what:l[3]+(e.note?' '+e.note:''),...(o?{opts:o+(d&&!e.x?'. Factory setting: '+String(d).replace(/^-(?=\d)/,'−'):'')}:{}),...(e.warn?{warn:e.warn}:{}),p:e.p||m.p,go}})})};leaf(M,[],0);return T}};
