/* V-1: the pictures on the outputs and the lights on the panel. Used by the 3D model and the practice panel.
   Lights: Owner's Manual pages 14 and 16 to 21. Start screen: the pictures on pages 14 and 22. Light colours: Roland's photos. */
{
const C={off:'#b4c6cc',RED:'#ff5a4c',GRN:'#9be04a',red:'#ff2a22',led0:'#4a1512',grn0:'#1c3a18'};
const N=['Horizontal wipe','Horizontal wipe, soft','Vertical wipe','Vertical wipe, soft','P in P, upper right','P in P, lower right','P in P, lower left','P in P, upper left'];
/* bg = the row that was nearest to the fader when P in P was switched on. tr = a change by the TIME knob: row, old channel, progress */
const start=()=>({pw:1,boot:0,a:1,b:2,fp:0,mode:'mix',pat:0,tm:0,sup:0,lv:.5,out:1,lock:0,fmt:'NTSC',next:'NTSC',tr:null,bg:'a',vl:0,bl:0,bs:0});
const st=S=>S&&S.mode?S:{...start(),...S};
const sup=S=>S.sup&&(S.a==4||S.b==4),pip=S=>S.mode=='wipe'&&S.pat>3,comp=S=>sup(S)||pip(S),fgRow=S=>sup(S)?(S.b==4?'b':'a'):S.bg=='a'?'b':'a';
function lights(S){S=st(S);const L={},b=S.pw,f=S.bl,s=S.bs,on=(x,y=1)=>b&&x&&y?C.RED:C.off;
 for(const r of ['a','b'])for(let i=1;i<5;i++){const me=S[r]==i;let y=1;if(me&&S.tr&&S.tr.r==r)y=s;else if(me&&comp(S)&&S.a!=S.b&&fgRow(S)==r)y=f;L[r+i]=on(me,y)}
 L.sup=on(S.sup,sup(S)?1:s);L.out=on(1,S.out?1:s);L.mix=on(S.mode=='mix');L.wipe=on(S.mode=='wipe');L.vl=b&&S.vl?C.GRN:'#8d8a84';
 const p=S.fp==0?0:S.fp==1?7:Math.min(6,1+Math.floor(S.fp*6));
 for(let i=0;i<8;i++){const g=i==0||i==7;let y=i==p;if(comp(S)){const bg=fgRow(S)=='b'?0:7;y=bg?i>=p:i<=p;if(i==7-bg)y=p==i}L['l'+i]=b&&y?(g?C.GRN:C.red):g?C.grn0:C.led0}
 return L}
/* plain drawings stand in for your sources. Channel 4 is white text on black, as page 20 advises */
const BG=[0,['#2f7fb8','#8fc7e6'],['#b5562f','#f0b26b'],['#3a7a4c','#a9d58c']];
function src(g,w,h,n){g.save();g.beginPath();g.rect(0,0,w,h);g.clip();if(n==4){g.fillStyle='#000';g.fillRect(0,0,w,h);text(g,w,h,1,1)}else{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,BG[n][1]);q.addColorStop(1,BG[n][0]);g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.3)';if(n==1){g.beginPath();g.arc(w*.72,h*.3,h*.15,0,7);g.fill();g.fillStyle='rgba(0,30,60,.4)';g.beginPath();g.moveTo(0,h);g.lineTo(w*.3,h*.45);g.lineTo(w*.55,h*.8);g.lineTo(w*.7,h*.6);g.lineTo(w,h);g.fill()}else if(n==2){g.fillStyle='rgba(60,10,0,.55)';g.beginPath();g.arc(w/2,h*.4,h*.15,0,7);g.fill();g.beginPath();g.ellipse(w/2,h*.95,h*.3,h*.36,0,0,7);g.fill()}else{for(let i=0;i<5;i++){g.fillRect(w*(.1+i*.17),h*(.75-.1*i),w*.11,h*(.15+.1*i))}}
 g.fillStyle='#fff';g.font=`700 ${h*.13}px Barlow,Arial,sans-serif`;g.textAlign='left';g.textBaseline='top';g.fillText('INPUT '+n,w*.05,h*.06)}g.restore()}
function text(g,w,h,al,box){g.save();g.globalAlpha*=al;if(box){g.fillStyle='#4a4a4a';g.fillRect(w*.12,h*.68,w*.76,h*.2)}g.fillStyle='#fff';g.font=`700 ${h*.12}px Barlow,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('LIVE TONIGHT',w/2,h*.785);g.restore()}
/* wipe: how far the new picture has come. The manual does not say from which side */
function wipe(g,w,h,o,n,t,pat){src(g,w,h,o);const v=pat>1,soft=pat%2,L=v?h:w,e=soft?L*.16:0,x=-e+t*(L+2*e);g.save();for(let i=0,k=soft?14:1;i<k;i++){const y=x+e*(1-2*(i+.5)/k)*(soft?1:0);if(y<=0)continue;g.save();g.globalAlpha=soft?1/(k-i):1;g.beginPath();v?g.rect(0,0,w,y):g.rect(0,0,y,h);g.clip();src(g,w,h,n);g.restore()}g.restore()}
function mix(g,w,h,o,n,t){src(g,w,h,o);if(t>0&&o!=n){g.save();g.globalAlpha=t;src(g,w,h,n);g.restore()}}
function pgm(g,w,h,S){S=st(S);g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,w,h);if(!S.pw||!S.out)return;
 if(S.boot)return;
 if(S.tr){const o=S.tr.from,n=S[S.tr.r];S.mode=='wipe'?wipe(g,w,h,o,n,S.tr.t,S.pat):mix(g,w,h,o,n,S.tr.t);return}
 if(S.a==S.b)return src(g,w,h,S.a);
 if(comp(S)){const f=fgRow(S),fg=S[f],bg=S[f=='b'?'a':'b'],t=f=='b'?S.fp:1-S.fp;src(g,w,h,bg);if(!t)return;g.save();g.globalAlpha=t;if(sup(S)){if(S.lv<.03){src(g,w,h,4)}else text(g,w,h,1,S.lv<.6)}else{const q=.4,m=.07,x=S.pat<6?w*(1-q-m):w*m,y=S.pat==4||S.pat==7?h*m:h*(1-q-m);g.translate(x,y);src(g,w*q,h*q,fg)}g.restore();return}
 S.mode=='wipe'?wipe(g,w,h,S.a,S.b,S.fp,S.pat):mix(g,w,h,S.a,S.b,S.fp)}
/* start screen on VIDEO OUTPUT 2, laid out as on pages 14 and 22 */
function out2(g,w,h,S){S=st(S);if(!S.pw||!S.boot)return pgm(g,w,h,S);g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,w,h);const t=(s,x,y,inv)=>{g.font=`600 ${h*.062}px "M PLUS 1 Code",monospace`;g.textBaseline='middle';g.textAlign='center';if(inv){g.fillStyle='#fff';const q=g.measureText(s).width+w*.05;g.fillRect(x*w-q/2,y*h-h*.036,q,h*.072)}g.fillStyle=inv?'#000':'#fff';g.fillText(s,x*w,y*h)};
 t('EDIROL',.5,.24);t('V-1',.48,.39,1);t('4-CHANNEL VIDEO MIXER',.5,.54);if(S.boot=='lock'||S.lock)t('LOCK MODE',.5,.685,1);else if(S.next!=S.fmt)t(S.next,.5,.685,1);t(S.fmt,.28,.835);t('Ver1.0',.7,.835)}
window.V1={C,N,start,st,sup,pip,comp,fgRow,lights,src,pgm,out2};
}
