/* Practice copy of the setup program that belongs to the card: the preferences of 2013 or Desktop Video Setup of today. */
{
const $=q=>document.querySelector(q),m=DLK.find(x=>x.id==decodeURIComponent(location.hash.slice(1)))||DLK[0];let W=null;
const post=()=>parent.postMessage({sim:{h:Math.ceil($('main').getBoundingClientRect().height)+36,state:{}}},'*');
W=SETUP_WIN($('#B'),DL_WIN(m),()=>W&&post());const go=g=>{const ok=W.go(g.replace('setup:',''));post();return ok};
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go)go(g.go)});addEventListener('resize',post);post();document.fonts?.ready.then(post);window.__sim={go,act:()=>false,W,state:()=>({})};
}
