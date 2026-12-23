/* VR-1HD: the pictures on MAIN and MONITOR, how a menu page looks, and which buttons are lit. Used by the 3D model and the practice panel.
   Menu pages: the pictures on pages 6 to 31 of the Reference Manual. Light colours: pages 2, 3, 6, 10 to 12, 18, 19 and 43 (text and drawings). */
{
const C={off:'#c9cacb',dark:'#8f9092',RED:'#ff3630',GREEN:'#22c94f',YELLOW:'#ffd62e',BLUE:'#1487ff',MAGENTA:'#ff62d8',CYAN:'#35dbee',WHITE:'#ffffff',KEY:'#ff5128',led:'#3d3f42'};
/* sel = chosen input (1 to 3) or scene (A to E). A = layers now, B = layers that come, t = progress, tm = kind of change.
   layer: s = input, r = window, v = place of the whole video, both as parts of the screen. oa = how far the MAIN picture is faded out */
const start=()=>({pw:1,sel:1,A:[{s:1,r:[0,0,1,1],v:[0,0,1,1]}],B:null,t:0,tm:'MIX',busy:0,key:0,ks:'HDMI 1',oa:0,ob:0,oc:'BLACK',src:['HDMI 1','HDMI 2','HDMI 3'],ad:[[1,0,0],[1,0,0],[1,0,0]],st:[0,0],fx:[0,0,0,0],fc:['MAGENTA','CYAN','BLUE','YELLOW'],au:0,ai:0,mo:0,lb:0,fd:[0,0,0],kn:[0,0,0],ph:0});
const HUE={'HDMI 1':8,'HDMI 2':205,'HDMI 3':130,'STILL IMAGE 1':285,'STILL IMAGE 2':40},PLAIN={BLACK:'#000',WHITE:'#fff',GRAY:'#808080',GREEN:'#00ff00',BLUE:'#0000ff'};
/* a plain tile with the name of the source stands in for every picture */
function tile(g,x,y,w,h,S,n){const s=S.src[n-1],i=/^STILL/.test(s)?+s.at(-1):0;if(PLAIN[s]||i&&!S.st[i-1]){g.fillStyle=PLAIN[s]||'#000';g.fillRect(x,y,w,h);return}const [z,ph,pv]=S.ad[n-1],W=w*z,H=h*z;x+=(w-W)/2+ph*w;y+=(h-H)/2+pv*h;w=W;h=H;const c=HUE[s];
 g.fillStyle=`hsl(${c} 34% 36%)`;g.fillRect(x,y,w,h);g.fillStyle=`hsl(${c} 34% 46%)`;g.beginPath();g.moveTo(x,y+h);g.lineTo(x+w*.38,y+h*.36);g.lineTo(x+w*.62,y+h*.7);g.lineTo(x+w*.78,y+h*.5);g.lineTo(x+w,y+h);g.fill();
 g.save();g.translate(x+w/2,y+h*.28);g.scale(w/16,h/9);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='600 1.3px Barlow,Arial,sans-serif';g.fillText(i?'Still image '+i:'Input '+n,0,0);g.restore()}
function layers(g,x,y,w,h,S,L){g.fillStyle='#000';g.fillRect(x,y,w,h);for(const l of L){g.save();g.beginPath();g.rect(x+l.r[0]*w,y+l.r[1]*h,l.r[2]*w,l.r[3]*h);g.clip();g.fillStyle='#000';g.fillRect(x,y,w,h);tile(g,x+l.v[0]*w,y+l.v[1]*h,l.v[2]*w,l.v[3]*h,S,l.s);g.restore()}}
function draw(g,w,h,S,k){g.save();g.scale(w/960,h/540);g.fillStyle='#000';g.fillRect(0,0,960,540);if(S.pw){
 if(!S.B)layers(g,0,0,960,540,S,S.A);else if(S.tm=='BLACK FADE'){layers(g,0,0,960,540,S,S.t<.5?S.A:S.B);g.globalAlpha=1-Math.abs(S.t*2-1);g.fillStyle='#000';g.fillRect(0,0,960,540);g.globalAlpha=1}
 else{layers(g,0,0,960,540,S,S.A);const o=document.createElement('canvas');o.width=Math.ceil(w);o.height=Math.ceil(h);const q=o.getContext('2d');q.scale(o.width/960,o.height/540);layers(q,0,0,960,540,S,S.B);g.globalAlpha=S.t;g.drawImage(o,0,0,960,540);g.globalAlpha=1}
 if(S.key){const t='KEY: '+S.ks;g.font='700 40px Barlow,Arial';g.textAlign='center';g.textBaseline='middle';const m=g.measureText(t).width+44;g.fillStyle='#fff';g.fillRect(480-m/2,360,m,64);g.fillStyle='#111';g.fillText(t,480,394)}
 if(k!='mon'&&S.oa){g.globalAlpha=S.oa;g.fillStyle=S.oc=='WHITE'?'#fff':'#000';g.fillRect(0,0,960,540);g.globalAlpha=1}}g.restore()}
const MF='"M PLUS 1 Code","DejaVu Sans Mono",Menlo,Consolas,monospace';
/* one menu page: 32 characters wide, a title and up to 9 lines, white on grey, the chosen line inverted. M = {title, page, rows:[{t, v, cur, ed}], up, dn, ask} */
function menu(g,M){const BG='#656462',FG='#fff',cw=32,rh=52,H=528;g.fillStyle=BG;g.fillRect(0,0,1024,H);g.textBaseline='middle';
 const put=(s,c,y,f)=>{g.fillStyle=f;g.textAlign='center';g.font=`600 52px ${MF}`;[...String(s)].forEach((q,i)=>{if(q==' ')return;const m=g.measureText(q).width;g.save();g.translate((c+i)*cw+cw/2,y);if(m>cw)g.scale(cw/m,1);g.fillText(q,0,2);g.restore()})},right=(s,y,f)=>put(s,32-[...String(s)].length,y,f);
 if(M.title){put(M.title,0,28,FG);if(M.page)put(`(${M.page})`,26,28,FG);g.fillStyle=FG;g.fillRect(0,53,1024,2);if(M.up){g.beginPath();g.moveTo(996,40);g.lineTo(1022,40);g.lineTo(1009,17);g.fill()}}
 M.rows.forEach((r,i)=>{const y=rh*i+82,v=r.v??'';if(r.cur&&!r.ed){g.fillStyle=FG;g.fillRect(0,y-26,1024,52);put(r.t,1,y,BG);right(v,y,BG)}else{put(r.t,1,y,FG);if(r.ed&&v){const n=[...String(v)].length;g.fillStyle=FG;g.fillRect((32-n)*cw,y-26,n*cw,52);right(v,y,BG)}else right(v,y,FG)}});
 if(M.ask){const l=M.ask.l,W=19,h=(l.length+(M.ask.done?0:0))*rh+28,x0=6.5,y0=(H-h)/2;g.fillStyle=BG;g.fillRect(x0*cw-20,y0-8,W*cw+40,h+16);g.strokeStyle=FG;g.lineWidth=4;g.strokeRect(x0*cw-12,y0,W*cw+24,h);
  l.forEach((s,i)=>{const y=y0+14+rh*i+26;if(s=='SURE?'){put(s,x0,y,FG);g.fillStyle=FG;const c=M.ask.y?14:11;g.fillRect((x0+c)*cw,y-24,(M.ask.y?3:2)*cw,48);put('NO',x0+11,y,M.ask.y?FG:BG);put('YES',x0+14,y,M.ask.y?BG:FG)}else if(s=='[ENTER]'){g.fillStyle=FG;g.fillRect((x0+12)*cw,y-24,7*cw,48);put(s,x0+12,y,BG)}else put(s,x0,y,FG)})}}
/* colour of every button and light. A second colour means it blinks between the two. A light that the manual does not describe stays off */
function lights(S){if(!S||!S.A)S={...start(),...S};const L={},P=S.pw,o=C.off,z=(k,v)=>L[k]=P?v:C.dark,bl=(k,on)=>S.lb?[C.GREEN,o]:on?C.GREEN:o,valid=n=>{const s=S.src[n-1];return !/^STILL/.test(s)||S.st[+s.at(-1)-1]};
 for(const n of [1,2,3])z('i'+n,S.sel===n?(S.busy?[C.RED,o]:C.RED):valid(n)?C.WHITE:o);for(const k of 'ABCDE')z('s'+k,S.sel===k?(S.busy?[C.RED,o]:C.RED):o);
 z('menu',bl('menu',S.mo));z('sedit',S.lb?[C.GREEN,o]:o);z('lset',o);z('key',S.key?C.KEY:o);z('auto',S.au?C.GREEN:o);z('onair',S.ob?[C.RED,o]:S.oa?o:C.RED);S.fx.forEach((v,i)=>z('fx'+(i+1),v?C[S.fc[i]]:o));
 L.aind=P&&S.ai?C.GREEN:C.led;return L}
window.VR1={start,draw,menu,lights,C};
}
