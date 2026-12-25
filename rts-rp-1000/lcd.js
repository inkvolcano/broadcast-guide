/* Color displays of the RTS RP-1000, KP 32 CLD, DKP 16 CLD and KP 12 CLD. Used by the 3D model and by menu.html.
   Layout after the display pictures in the manuals. state: {id, k:[{a name, c color, t talk, l listen, v volume text, m mark}], line:{menu:[items], cols per display, sel, on, l, r} | {text, inv} | {}, ic:{s,m,h}, vb:{t,p}, cw:[{a,s}], cs, tick, lit} */
var CLD=(()=>{
const COL={teal:'#0a8c86',pink:'#ff79f4',red:'#ff5252',yel:'#c4c000',per:'#7f7cc6',grn:'#adff5f',mag:'#b800bd',brn:'#c06000',sal:'#ff9a7a',lb:'#7cbcff',amb:'#ffb000',R:'#f03a30',G:'#38d048',W:'#f4f6f6'};
const N={rp:32,kp:32,dk:16,k12:12,ex:32,ek:32,k12x:12};
/* names and colors as in the pictures of the manuals */
const EX={rp:{0:['RGUE','teal'],1:['BASE','pink'],2:['ANC1','red'],3:['CAM2','yel'],16:['UPL1','per'],17:['CRIT','grn'],18:['RLY1','mag'],19:['STUD','brn']}};
EX.kp=EX.rp;EX.dk={0:['RGUE','teal'],1:['BASE','pink'],2:['ANC1','red'],3:['CAM2','yel'],8:['UPL1','per'],9:['CRIT','grn'],10:['RLY1','mag'],11:['STUD','brn']};EX.k12=EX.k12x={0:['RGUE','teal'],1:['BASE','pink'],2:['ANC1','red'],3:['CAM2','yel'],4:['UPL1','per'],5:['CRIT','grn'],6:['RLY1','mag'],7:['STUD','brn']};EX.ex=EX.ek={};
const keys=id=>Array.from({length:N[id]},(_,i)=>{const e=EX[id][i];return e?{a:e[0],c:e[1]}:{a:'',c:'lb'}});
const start=id=>({id,k:keys(id),line:{},ic:{s:1,m:1,h:0},lit:1,tick:0});
/* the key of column i in row r on display d */
const at=(id,d,r,i)=>/^k12/.test(id)?(d?7+i:i):id=='dk'?r*8+i:r*16+d*8+i;
const F=(g,h,b)=>g.font=`${b?700:600} ${h}px "Barlow Semi Condensed",Arial,sans-serif`;
function box(g,x,y,w,h,c,r){g.fillStyle=c;g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fill()}
function key(g,k,x,y,w,h,tick){const c=k.m||k.c;box(g,x+w*.03,y+h*.03,w*.94,h*.94,COL[c]||c,w*.1);g.fillStyle='#0b0d0e';g.textAlign='center';g.textBaseline='middle';const t=k.a||'- - - -',hide=k.bl&&tick,P=t.length>4&&!/ /.test(t)?[t.slice(0,4),t.slice(4,8)]:[t];if(!hide){F(g,Math.min(h*.36,w*.34),1);P.length>1?(g.fillText(P[0],x+w/2,y+h*.32,w*.9),g.fillText(P[1],x+w/2,y+h*.68,w*.9)):g.fillText(t,x+w/2,y+h*(k.v?.36:.52),w*.88)}
 if(k.w){g.strokeStyle='#fff';g.lineWidth=h*.06;g.strokeRect(x+w*.06,y+h*.06,w*.88,h*.88)}if(k.l)box(g,x+w*.08,y+h*.04,w*.84,h*.08,COL.G,1);if(k.t)box(g,x+w*.08,y+h*.88,w*.84,h*.08,'#ff1c10',1);
 if(k.v){F(g,h*.2,1);g.fillStyle='#0b0d0e';g.fillText(k.v,x+w/2,y+h*.66,w*.9);const q=g.createLinearGradient(x,0,x+w,0);q.addColorStop(0,'#16b030');q.addColorStop(.7,'#ffe000');q.addColorStop(1,'#ff2010');box(g,x+w*.12,y+h*.78,w*.76*Math.max(.04,k.p||0),h*.09,q,1)}}
/* small pictures: speaker, microphone, headset with the letter F or R */
function icon(g,k,x,y,s,l,mute){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=g.fillStyle='#fff';g.lineWidth=.07;g.textAlign='center';g.textBaseline='middle';
 if(k=='s'){g.fillRect(-.48,-.2,.3,.4);g.beginPath();g.moveTo(-.2,-.2);g.lineTo(.06,-.44);g.lineTo(.06,.44);g.lineTo(-.2,.2);g.fill();g.beginPath();g.arc(.08,0,.38,-1.4,1.4);g.stroke()}
 if(k=='m'){g.beginPath();g.ellipse(0,-.14,.17,.3,0,0,7);g.fill();g.beginPath();g.arc(0,-.05,.3,0,3.1416);g.stroke();g.fillRect(-.035,.24,.07,.18);g.fillRect(-.22,.4,.44,.07)}
 if(k=='h'){g.beginPath();g.arc(0,.06,.38,3.1416,6.2832);g.stroke();g.fillRect(-.48,.02,.18,.32);g.fillRect(.3,.02,.18,.32)}
 g.font='700 .34px Arial';g.fillStyle=k=='h'?'#fff':'#333';g.fillText(l,k=='s'?-.12:0,k=='h'?.16:k=='m'?-.14:.02);if(mute){g.strokeStyle='#ff2a1c';g.lineWidth=.1;g.beginPath();g.arc(0,0,.46,0,7);g.moveTo(-.32,-.32);g.lineTo(.32,.32);g.stroke()}g.restore()}
/* one display. d: 0 left, 1 right (dk has one display and shows both parts of the line) */
function draw(g,W,H,s,d){g.setTransform(1,0,0,1,0,0);g.fillStyle=s.off?'#050505':'#4d4e50';g.fillRect(0,0,W,H);if(s.off)return;const id=s.id,k12=/^k12/.test(id),dk=id=='dk',n=k12?7:8,cw=W/(k12?7.35:8),x0=k12?cw*.17:0,rh=k12?H*.56:H/3,y1=k12?H*.06:0;
 for(const r of k12?[0]:[0,1])for(let i=0;i<(k12&&d?5:n);i++)key(g,s.k[at(id,d,r,i)]||{c:'lb'},x0+i*cw,r?H-rh:y1,cw,rh,s.tick);
 const ly=k12?H*.62:rh,lh=k12?H*.38:H-2*rh,L=s.line||{},my=ly+lh/2,right=d||dk;
 if(k12&&d&&!L.menu){for(const [i,a,b] of [[0,'MUTE','SEL'],[1,'CLR','TALK']]){const x=x0+(4.55+i*1.3)*cw,k=[s.mk,s.ck][i];box(g,x,H*.66,cw*1.2,H*.3,'#a9cdf5',3);g.fillStyle='#0b0d0e';F(g,H*.13,1);g.textAlign='left';g.textBaseline='middle';g.fillText(a,x+cw*.3,H*.735);g.fillText(b,x+cw*.3,H*.885);box(g,x+cw*.06,H*.69,cw*.16,H*.1,k==1?'#38d048':'#6a8fbd',1);box(g,x+cw*.06,H*.84,cw*.16,H*.1,k==2?'#ff1c10':'#6a8fbd',1)}}
 if(L.menu){const cols=L.cols||3,off=dk?0:d*cols;
  for(let i=0;i<cols;i++){const t=L.menu[i+off];if(t==null)continue;const x=W*(.035+i*(.99/cols)),y=my,f=lh*(k12?.62:.46);F(g,f);g.textAlign='left';g.textBaseline='middle';const mx=W*(.94/cols),w=Math.min(g.measureText(t).width,mx-f),s0=i+off==L.sel,on=[].concat(L.on??[]).includes(i+off);if(s0)box(g,x-W*.012,y-f*.62,w+W*.024+(on?f*.7:0),f*1.24,'#fff',2);let xx=x;if(on){g.fillStyle=s0?'#1450d8':'#58a6ff';g.beginPath();g.moveTo(xx,y-f*.36);g.lineTo(xx+f*.5,y);g.lineTo(xx,y+f*.36);g.fill();xx+=f*.7}g.fillStyle=s0?'#0b0d0e':'#fff';g.fillText(t,xx,y,mx-f)}
  g.fillStyle='#000';if(L.l&&!d){g.beginPath();g.moveTo(W*.018,my-lh*.2);g.lineTo(W*.004,my);g.lineTo(W*.018,my+lh*.2);g.fill()}if(L.r&&right){g.beginPath();g.moveTo(W*.982,my-lh*.2);g.lineTo(W*.996,my);g.lineTo(W*.982,my+lh*.2);g.fill()}return}
 if(L.text&&!d){F(g,lh*(k12?.66:.5));if(L.inv)box(g,W*.02,my-lh*.36,Math.min(g.measureText(L.text).width,W*.94)+W*.03,lh*.72,'#fff',2);g.fillStyle=L.inv?'#0b0d0e':'#fff';g.textAlign='left';g.textBaseline='middle';g.fillText(L.text,W*.035,my,W*.94)}
 if(L.foot&&!d&&!L.text){g.fillStyle='#fff';g.beginPath();g.ellipse(W*.96,my+lh*.12,lh*.09,lh*.28,.1,0,7);g.fill();for(let i=0;i<4;i++){g.beginPath();g.arc(W*.96+(i-1.6)*lh*.09,my-lh*(.3-i*.02),lh*.05,0,7);g.fill()}}
 if(right&&!(dk&&L.text)){const I=s.ic||{},z=lh*(k12?.95:.82);let x=x0+z*.6;for(const k of ['s','m','h'])if(I[k]){icon(g,k,x,my,z,dk&&k=='h'?'L':'F',(k!='s'&&s.mm)||(k=='s'&&s.sm));x+=z*1.12}
  if(s.vb){const w=W*(k12?.3:.27),h=lh*.94,x=k12?W*.3:W-w-W*.01;box(g,x,my-h/2,w,h,'#fff',3);F(g,h*.4,1);g.fillStyle='#0b0d0e';g.textAlign='center';g.textBaseline='middle';g.fillText(s.vb.t,x+w/2,my-h*.22,w*.94);const q=g.createLinearGradient(x,0,x+w,0);q.addColorStop(0,'#12a02c');q.addColorStop(.65,'#f6ee20');q.addColorStop(1,'#f02010');box(g,x+w*.04,my+h*.08,w*.92*Math.max(.02,s.vb.p),h*.32,q,2)}
  if(s.cw){const m=k12?4:3,n0=Math.max(0,Math.min((s.cs||0)-m+1,s.cw.length-m)),x=W*(k12?.66:.755),w=W*(k12?.34:.24),y=k12?0:rh*.04,h=(k12?H*.64:H-rh*1.06-y)/m;for(let i=0;i<m;i++){const c=s.cw[i+n0],z=c?(i+n0==s.cs?(c.s=='t'?'#38d048':'#27d7ea'):c.s=='n'?'#fff':'#b9bcbe'):'#77797b';box(g,x,y+i*h,w,h*.94,z,2);if(c&&!(c.s=='n'&&s.tick)){F(g,h*.7,1);g.fillStyle='#0b0d0e';g.textAlign='left';g.textBaseline='middle';g.fillText((i+n0+1)+' '+c.a,x+w*.05,y+(i+.5)*h,w*.9)}}}}}
return {COL,N,EX,keys,start,at,draw}})();
if(typeof module!='undefined')module.exports=CLD;
