/* Practice copy of Desktop Video Setup (manual pp. 18-30). */
{
const $=q=>document.querySelector(q),m=INT.find(x=>x.id==decodeURIComponent(location.hash.slice(1)))||INT[0];let W=null;
const post=()=>parent.postMessage({sim:{h:Math.ceil($('main').getBoundingClientRect().height)+36,state:{}}},'*');
W=SETUP_WIN($('#B'),INT_WIN(m),()=>W&&post());const go=g=>{const ok=W.go(g.replace('setup:',''));post();return ok};
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go)go(g.go)});addEventListener('resize',post);post();document.fonts?.ready.then(post);window.__sim={go,act:()=>false,W,state:()=>({})};
}
