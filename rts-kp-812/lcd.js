/* Displays and start state of the KP-812, KP-612 and KP-412. Used by the 3D model and by menu.html.
   Three displays with four keys each. Every key has a field of eight small characters in two rows (KP-812 manual p. 14, photo on its cover).
   ids: r8 KP812PB-EIA, l8 KP812LK-EIA, d8 KP812PB-DKP, h8 KP812PB-HND, r6 KP612PB-E, d6 KP612PB-DKP, k6 KP612LK-DKP, h6 KP612PB-HND, l4 KP412LK-E */
var KP1=(()=>{
const F={' ':'0000000000','-':'0808080808','.':'0060600000','/':'2010080402','0':'3E5149453E','1':'00427F4000','2':'4261514946','3':'2141454B31','4':'1814127F10','5':'2745454539','6':'3C4A494930','7':'0171090503','8':'3649494936','9':'064949291E','&':'3649562050','?':'0201590906','A':'7E1111117E','B':'7F49494936','C':'3E41414122','D':'7F4141413E','E':'7F49494941','F':'7F09090901','G':'3E41415132','H':'7F0808087F','I':'00417F4100','J':'2040413F01','K':'7F08142241','L':'7F40404040','M':'7F021C027F','N':'7F0408107F','O':'3E4141413E','P':'7F09090906','Q':'3E4151215E','R':'7F09192946','S':'2649494932','T':'01017F0101','U':'3F4040403F','V':'1F2040201F','W':'3F4038403F','X':'6314081463','Y':'0304780403','Z':'6159494D43','a':'2054547840','b':'7F28444438','c':'3844444428','d':'384444287F','e':'3854545418','f':'00087E0902','g':'0C5252523E','h':'7F08040478','i':'00447D4000','k':'7F10284400','l':'00417F4000','m':'7C04780478','n':'7C08040478','o':'3844444438','p':'7C14141408','r':'7C08040408','s':'4854545424','t':'04043F4424','u':'3C4040207C','v':'1C2040201C','w':'3C4030403C','x':'4428102844','y':'0C5050503C','z':'4464544C44','%':'2313086462',':':'0036360000','+':'08083E0808','*':'2A1C7F1C2A','#':'147F147F14'};
const G={};for(const c in F)G[c]=F[c].match(/../g).map(h=>parseInt(h,16));
const kind=id=>({w:+id[1],lever:id[0]=='l'||id[0]=='k',rack:/[rl]/.test(id[0]),hand:id[0]=='h',light:id=='r8'});
/* names: the ones readable in the photo of the KP812PB-EIA, at the same keys */
const start=id=>({id,...kind(id),k:Array.from({length:12},(_,i)=>({a:{3:'N062',4:'N059',6:'N065'}[i]||'',l:0,t:''})),src:0,vol:{0:7,1:7,2:7,3:7},page:1,pnl:1,hst:0,mute:0,hf:0,hook:1});
const W=72.6,H=9.8;
/* one display. i = 0 left, 1 middle, 2 right */
function draw(g,w,h,s,i){g.setTransform(1,0,0,1,0,0);g.fillStyle=s.off?'#3c4a18':'#a9dc1c';g.fillRect(0,0,w,h);if(s.off)return;const q=w/W,p=(W-3)/33.6,d=p/6;g.fillStyle='#27430d';
 for(let n=0;n<4;n++){const k=s.k[i*4+n],o=k.txt??k.a,rows=o===''?['--------','--------']:[o,''];if(k.blink&&s.tick)continue;rows.forEach((t,r)=>[...String(t).slice(0,8)].forEach((c,j)=>{const b=G[c]||G['?'];for(let x=0;x<5;x++)for(let y=0;y<8;y++)if(b[x]>>y&1)g.fillRect((1.5+(n*8.53+j)*p+x*d)*q,(H/2+(r?.9:-3.9)+y*d*1.12)*q,d*q*.95,d*q*1.05)}))}}
const PAD=[['mute','MUTE'],['1','1'],['2','2'],['3','3'],['func','FUNC'],['4','4'],['5','5'],['6','6'],['pgup','PAGE UP'],['7','7'],['8','8'],['9','9'],['pgdn','PAGE DOWN'],['star','*'],['0','0'],['hash','#']];
return {start,draw,kind,PAD,W,H}})();
