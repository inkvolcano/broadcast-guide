/* Working copy of the knobs and switches of the VF-E900G. Rules from B5A-3181-00, pages 7 to 10. */
{
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d'),v={b:0,t:0,c:0,p:0,l:'N',m:'OFF',col:'On',off:false},st={zebra:'OFF',tally:'OFF',air:false,direct:false};let cur=null,say='';
const ID={};for(const t of SET)for(const i of t.s)if(i.id)ID[i.id]={...i,p:i.p||t.p};
const K={p:'PEAKING',c:'CHROMA',t:'CONTRAST',b:'BRIGHT'},pg=p=>p.map(x=>`<a href="${URLM}#page=${x}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' '),val=i=>({mirror:v.m,blight:v.l,zebra:st.zebra,tally:st.tally,color:v.col}[i]??(v[i]>0?'+'+v[i]:v[i]));
let raf=0;function draw(){raf=raf||requestAnimationFrame(()=>{raf=0;drawScreen(g,854,480,{...v,direct:st.direct})});
 const i=ID[cur];$('tip').innerHTML=(say?`<p><mark>${say}</mark></p>`:'')+(i?`<b>${i.n}: ${val(cur)}</b><p>${i.what}</p><p>${pg(i.p)}</p>`:`<b>${st.direct?'Straight on the display':'Through the eyepiece'}</b><p>Turn a knob or move a switch to see what it does. The steps of the knobs are examples.</p>`);
 document.querySelectorAll('[data-s]').forEach(b=>{const [k,x]=b.dataset.s.split('=');b.setAttribute('aria-pressed',String(k=='air'?st.air:k=='view'?(st.direct?'direct':'eye')==x:k=='on'?!v.off:val(k)==x))});
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:{...v},on:!v.off,ty:st.tally,air:st.air}}},'*')}
function act(a){say='';const n=a.indexOf(':'),c=n<0?a:a.slice(0,n),x=n<0?undefined:a.slice(n+1);
 if(c=='power'){v.off=!v.off;cur=null;if(v.off)say='The camera is off. The viewfinder gets its power from the camera.';draw();return}if(c=='close'){v.off=false;cur=null;draw();return}if(c=='on')v.off=false;
 if(v.off){say='The camera is off. The viewfinder gets its power from the camera.';draw();return}
 if(c=='k'){const [k,d]=x.split(',');v[k]=Math.max(-5,Math.min(5,v[k]+ +d));cur=k;if(k=='p')say='The manual does not picture the outlines, so this copy does not draw them.';if(k=='t'&&v.t==-5)say='No picture shows. Turn CONTRAST up again.'}
 if(c=='mirror'){v.m=x;cur='mirror'}if(c=='blight'){v.l=x;cur='blight'}if(c=='color'){v.col=x;cur='color'}
 if(c=='zebra'){st.zebra=x;cur='zebra';if(x!='OFF')say='The zebra pattern shows in the picture. The manual does not picture it, so this copy does not draw it.'}
 if(c=='tally'){st.tally=x;cur='tally';if(x!='OFF'&&!st.air)say='The lamp lights when the camera sends a tally signal.'}
 if(c=='air'){st.air=x==null?!st.air:x=='1';cur=null;say=st.air?(st.tally=='OFF'?'The camera sends a tally signal, but the TALLY switch is on OFF.':'The front tally lamp lights.'):''}
 if(c=='view'){st.direct=x=='direct';cur=null;if(st.direct&&v.m=='OFF')say='The picture is flipped now. Set MIRROR to put it right.'}
 draw()}
function go(p){v.off=false;say='';const n=p.split('>')[1];cur=Object.keys(ID).find(i=>ID[i].n==n)||null;draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',draw);draw();window.__sim={act,go,v,st,ALL:Object.fromEntries(SET.flatMap(t=>t.s.filter(i=>i.id).map(i=>[t.n+'>'+i.n,i]))),get m(){return cur}};
}
