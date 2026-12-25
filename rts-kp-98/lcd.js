/* Names and displays of the RTS KP-98-7 and KP-96: 16 green dot displays of 4 characters. The 16th is the call waiting window.
   state: {id, n:[16 names], b:[blink], t:[16 talk on], l:[16 listen on], f:[10 function buttons on], hd, tick} */
var K98=(()=>{
const F={' ':'0000000000','-':'0808080808','.':'0060600000','/':'2010080402','0':'3E5149453E','1':'00427F4000','2':'4261514946','3':'2141454B31','4':'1814127F10','5':'2745454539','6':'3C4A494930','7':'0171090503','8':'3649494936','9':'064949291E','+':'08083E0808','A':'7E1111117E','B':'7F49494936','C':'3E41414122','D':'7F4141413E','E':'7F49494941','F':'7F09090901','G':'3E41415132','H':'7F0808087F','I':'00417F4100','J':'2040413F01','K':'7F08142241','L':'7F40404040','M':'7F021C027F','N':'7F0408107F','O':'3E4141413E','P':'7F09090906','Q':'3E4151215E','R':'7F09192946','S':'2649494932','T':'01017F0101','U':'3F4040403F','V':'1F2040201F','W':'3F4038403F','X':'6314081463','Y':'0304780403','Z':'6159494D43','a':'2054547840','b':'7F28444438','d':'384444287F','%':'2313086462','*':'2A1C7F1C2A','_':'4040404040'};
const G={};for(const c in F)G[c]=F[c].match(/../g).map(h=>parseInt(h,16));
/* names in the pictures of the two manuals */
const N={p:'PROD RACK PL01 IFB4 TD AD NEWS SAT1 TEL1 TEL2 FLOR DIR CHYR IS01 IS02 AUD1',l:'DIR PROD RACK PL01 IFB4 TD AD NEWS SAT1 TEL1 TEL2 FLOR CHYR IS01 IS02 AUD1'};
const names=id=>(id[id.length-1]=='l'?N.l:N.p).split(' '),start=id=>({id,n:names(id),b:[],t:[],l:[],f:[]});
/* xs = centers of the 16 displays as a part of the width, cw = width of one character as a part of the width */
function draw(g,W,H,s,xs,cw){g.setTransform(1,0,0,1,0,0);g.fillStyle='#0a0d08';g.fillRect(0,0,W,H);const c=cw*W,d=c/6.3,e=Math.min(d*1.25,H*.8/7);
 for(let j=0;j<16;j++){let t=String((s.n||[])[j]??'').slice(0,5);if((s.b||[])[j]&&s.tick)t=s.b[j]==2?' **':'';t=t.length<4?t.padStart(t.length+(4-t.length>>1)).padEnd(4):t;for(let i=0;i<Math.max(4,t.length);i++){const b=G[t[i]||' ']||G['-'],x0=xs[j]*W+(i-Math.max(4,t.length)/2)*c,y0=(H-7*e)/2;for(let x=0;x<5;x++)for(let y=0;y<7;y++){g.fillStyle=b[x]>>y&1?'#b8f52a':'#1b2210';g.beginPath();g.arc(x0+(x+.7)*d,y0+(y+.5)*e,d*(b[x]>>y&1?.44:.34),0,7);g.fill()}}}}
return {draw,names,start}})();
if(typeof module!='undefined')module.exports=K98;
