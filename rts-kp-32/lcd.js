/* Displays of the RTS KP-32 family: two fluorescent displays of 2 lines with 40 characters, blue-green dots (photos of the panel with all characters on).
   state: {id, n:[32 names, 0-15 top row, 16-31 bottom row], b:[blink], win text in the call waiting window, dim 0..1, off, led:[32 {l,t}], mt 0..20, tick} */
var K32=(()=>{
const F={' ':'0000000000','-':'0808080808','.':'0060600000','/':'2010080402','0':'3E5149453E','1':'00427F4000','2':'4261514946','3':'2141454B31','4':'1814127F10','5':'2745454539','6':'3C4A494930','7':'0171090503','8':'3649494936','9':'064949291E','=':'1414141414','?':'0201590906','A':'7E1111117E','B':'7F49494936','C':'3E41414122','D':'7F4141413E','E':'7F49494941','F':'7F09090901','G':'3E41415132','H':'7F0808087F','I':'00417F4100','J':'2040413F01','K':'7F08142241','L':'7F40404040','M':'7F021C027F','N':'7F0408107F','O':'3E4141413E','P':'7F09090906','Q':'3E4151215E','R':'7F09192946','S':'2649494932','T':'01017F0101','U':'3F4040403F','V':'1F2040201F','W':'3F4038403F','X':'6314081463','Y':'0304780403','Z':'6159494D43','a':'2054547840','b':'7F28444438','c':'3844444428','d':'384444287F','e':'3854545418','f':'00087E0902','g':'0C5252523E','h':'7F08040478','i':'00447D4000','j':'2040443D00','k':'7F10284400','l':'00417F4000','m':'7C04780478','n':'7C08040478','o':'3844444438','p':'7C14141408','q':'081414187C','r':'7C08040408','s':'4854545424','t':'04043F4424','u':'3C4040207C','v':'1C2040201C','w':'3C4030403C','x':'4428102844','y':'0C5050503C','z':'4464544C44','%':'2313086462',':':'0036360000','+':'08083E0808','*':'2A1C7F1C2A','#':'147F147F14','\u2192':'08082A1C08'};
const G={};for(const c in F)G[c]=F[c].match(/../g).map(h=>parseInt(h,16));
/* names in the front picture of the manual (figure 14) and, for the EKP-32, on its installation guide */
const A='TDAY FLOR LTG TDIR VTR1 VTR2 VTR3 - NBC CBS ABC FOX TBS CNN TRIB Spkr CAM1 CAM2 CAM3 CAM4 DIR PROD AUD NEWS XMTR MTNC ROME AD01 REM2 MARY DAVE -',E='- - - - - - - - - - - - WKP4 - WKP4 - KP12 OKP4 ANDY KP32 DAN KP96 TIF1 KP12 1F01 DAN KP96 KP96 SL03 KP12 M009 -',DASH='----';
const names=id=>(id=='e'?E:A).split(' ').map(a=>a=='-'?'':a),start=id=>({id,n:names(id).map(a=>a||DASH),led:[],dim:.75,mt:id=='e'?0:7,win:''});
const COL={g:'#4dff5a',r:'#ff3320',a:'#ffa21a'};
/* side 0 left, 1 right */
function draw(g,W,H,s,side){g.setTransform(1,0,0,1,0,0);g.fillStyle='#04100f';g.fillRect(0,0,W,H);const m=W*.022,cw=(W-2*m)/40,ph=cw*1.62,gap=H*.075,top=(H-2*ph-gap)/2,d=cw/6.1,e=ph/7.4,n=s.n||[],L=['',''];
 for(let r=0;r<2;r++){for(let i=0;i<8;i++){const j=r*16+side*8+i;let t=String(n[j]??'').slice(0,4);if((s.b||[])[j]&&s.tick)t=s.b[j]==2?'-**-':'';L[r]+=t.padEnd(5)}}
 if(side&&s.win)L[1]=L[1].slice(0,Math.max(0,39-s.win.length))+s.win.slice(0,39)+' ';
 for(let r=0;r<2;r++)for(let i=0;i<40;i++){const b=G[L[r][i]]||G['?'],x0=m+i*cw,y0=top+r*(ph+gap);for(let x=0;x<5;x++)for(let y=0;y<7;y++){const on=!s.off&&b[x]>>y&1;g.fillStyle=on?`rgba(92,255,214,${.35+.65*(s.dim??.75)})`:'rgba(30,110,104,.30)';g.fillRect(x0+x*d,y0+y*e,d*(on?.92:.8),e*(on?.92:.8))}}}
return {draw,names,start,COL,DASH}})();
if(typeof module!='undefined')module.exports=K32;
