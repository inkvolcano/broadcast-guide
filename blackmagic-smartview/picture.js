/* What the monitors show: a test picture of our own, the picture tools of the SmartView 4K models and the scopes of the SmartScope Duo 4K.
   The scopes are worked out from the test picture. Their scales and letters follow the pictures in the manual (pp. 24-29). */
{
const W=480,H=270,AM='#c98a45',src={},cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
/* 0: colour bars (75 %) with a focus star. 1: grey steps with a colour circle */
const source=window.SV_SRC=n=>src[n]??=(()=>{const c=cv(W,H),g=c.getContext('2d',{willReadFrequently:true}),B=['#bfbfbf','#bfbf00','#00bfbf','#00bf00','#bf00bf','#bf0000','#0000bf'];
 if(n==0){B.forEach((q,i)=>{g.fillStyle=q;g.fillRect(Math.round(i*W/7),0,Math.ceil(W/7)+1,H*.72)});const l=g.createLinearGradient(0,0,W,0);l.addColorStop(0,'#000');l.addColorStop(1,'#fff');g.fillStyle=l;g.fillRect(0,H*.72,W,H*.28);
  g.save();g.translate(W/2,H*.36);g.fillStyle='#fff';g.beginPath();g.arc(0,0,62,0,7);g.fill();g.fillStyle='#000';for(let i=0;i<18;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,58,i*Math.PI/9,(i+.5)*Math.PI/9);g.fill()}g.restore()}
 else{for(let i=0;i<11;i++){const v=Math.round(i*25.5);g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(Math.round(i*W/11),0,Math.ceil(W/11)+1,H)}for(let a=0;a<360;a++){g.strokeStyle=`hsl(${a},70%,50%)`;g.lineWidth=26;g.beginPath();g.arc(W/2,H/2,78,(a-1)*Math.PI/180,(a+1)*Math.PI/180);g.stroke()}}
 return c})();
const data=n=>source(n).getContext('2d').getImageData(0,0,W,H).data,memo={},keep=(k,f)=>memo[k]??=f();
const luma=(r,g,b)=>.2126*r+.7152*g+.0722*b;
const video=(g,w,h,s)=>{const key=[s.src,s.zoom,s.blue,s.lut,s.peak,s.sat].join();const keys=Object.keys(memo);if(keys.length>40)for(const k of keys)delete memo[k];
 const c=keep(key,()=>{const c=cv(W,H),q=c.getContext('2d',{willReadFrequently:true});if(s.zoom)q.drawImage(source(s.src),W/4,H/4,W/2,H/2,0,0,W,H);else q.drawImage(source(s.src),0,0);
  if(s.blue||s.lut||s.peak||(s.sat??100)!=100){const I=q.getImageData(0,0,W,H),d=I.data,Y=new Float32Array(W*H);for(let i=0;i<Y.length;i++)Y[i]=luma(d[4*i],d[4*i+1],d[4*i+2]);
   const sa=(s.sat??100)/100;for(let i=0;i<Y.length;i++){const p=4*i;let r=d[p],a=d[p+1],b=d[p+2];if(sa!=1){r=Y[i]+(r-Y[i])*sa;a=Y[i]+(a-Y[i])*sa;b=Y[i]+(b-Y[i])*sa}if(s.lut==1){r=Math.min(255,r*1.12+10);b*=.72}if(s.lut==2){r*=.76;b=Math.min(255,b*1.1+14)}if(s.blue)r=a=b;d[p]=r;d[p+1]=a;d[p+2]=b}
   if(s.peak){const T=s.peak==1?210:90;for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,e=Math.abs(Y[i+1]-Y[i-1])+Math.abs(Y[i+W]-Y[i-W]);if(e>T){d[4*i]=20;d[4*i+1]=255;d[4*i+2]=30}}}q.putImageData(I,0,0)}return c});
 g.imageSmoothingEnabled=true;const f=(s.bright??100)/100,k=(s.contrast??96)/96;g.filter=`brightness(${(.25+.75*f).toFixed(3)}) contrast(${k.toFixed(3)})`;g.drawImage(c,0,0,w,h);g.filter='none'};
const mv=(h,v)=>h*(.045+(800-v)/1100*.915);
const grat=(g,w,h)=>{g.fillStyle='#0b0a07';g.fillRect(0,0,w,h);g.font=`${h*.03}px "Barlow Semi Condensed",sans-serif`;g.textBaseline='middle';g.textAlign='right';for(let v=800;v>=-300;v-=100){const y=mv(h,v);g.strokeStyle=v?AM:'#f2f2f2';g.globalAlpha=v?.75:1;g.lineWidth=h*.004;g.beginPath();g.moveTo(w*.055,y);g.lineTo(w*.985,y);g.stroke();g.globalAlpha=1;g.fillStyle=AM;if(v)g.fillText(v,w*.05,y)}
 g.strokeStyle=AM;g.lineWidth=h*.003;for(let v=780;v>-300;v-=20){const l=v%100==0?0:.016;if(!l)continue;g.globalAlpha=.7;g.beginPath();g.moveTo(w*.078,mv(h,v));g.lineTo(w*(.078+l*1.5),mv(h,v));g.stroke()}g.setLineDash([w*.02,w*.012]);g.beginPath();g.moveTo(w*.055,mv(h,350));g.lineTo(w*.94,mv(h,350));g.stroke();g.setLineDash([]);g.globalAlpha=1;g.textAlign='left';g.fillText('100',w*.955,mv(h,700)-h*.012);g.fillText('50',w*.957,mv(h,350))};
/* n columns of a trace; f(r,g,b) gives millivolts */
const trace=(g,w,h,s,x0,x1,f)=>{const d=data(s.src),n=Math.round((x1-x0)*w),hit=new Float32Array(n*h|0),hh=h|0;for(let y=0;y<H;y+=1)for(let x=0;x<W;x++){const p=4*(y*W+x),v=f(d[p]/255,d[p+1]/255,d[p+2]/255),X=Math.min(n-1,Math.floor(x/W*n)),Y=Math.round(mv(h,v));for(const e of [-1,0,1])if(Y+e>=0&&Y+e<hh)hit[(Y+e)*n+X]+=e?.5:1}
 const I=g.getImageData(Math.round(x0*w),0,n,hh),o=I.data;for(let i=0;i<hit.length;i++)if(hit[i]){const a=Math.min(1,.28+hit[i]/22);for(let j=0;j<3;j++)o[4*i+j]=o[4*i+j]*(1-a)+245*a}g.putImageData(I,Math.round(x0*w),0)};
const Y7=(r,g,b)=>700*luma(r,g,b),CB=(r,g,b)=>(b-luma(r,g,b))/1.8556,CR=(r,g,b)=>(r-luma(r,g,b))/1.5748;
const wave=(g,w,h,s)=>{grat(g,w,h);trace(g,w,h,s,.107,.98,Y7)};
const rgb=(g,w,h,s)=>{grat(g,w,h);[r=>700*r,(r,a)=>700*a,(r,a,b)=>700*b].forEach((f,i)=>trace(g,w,h,s,.107+i*.293,.107+i*.293+.285,f))};
const yuv=(g,w,h,s)=>{grat(g,w,h);[Y7,(r,a,b)=>350+700*CB(r,a,b),(r,a,b)=>350+700*CR(r,a,b)].forEach((f,i)=>trace(g,w,h,s,.107+i*.293,.107+i*.293+.285,f))};
const vec=(g,w,h,s)=>{g.fillStyle='#0b0a07';g.fillRect(0,0,w,h);const cx=w/2,cy=h/2,z=h*.413/.375,q=s.set==1?1:.75,d=data(s.src),pt=(r,a,b,m=1)=>[cx+CB(r,a,b)*z*m,cy-CR(r,a,b)*z*m];
 g.strokeStyle=g.fillStyle=AM;g.lineWidth=h*.004;g.font=`600 ${h*.055}px "Barlow Semi Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';
 for(const [t,c,dx,dy] of [['R',[1,0,0],-.01,-.05],['M',[1,0,1],.045,-.04],['B',[0,0,1],.055,0],['C',[0,1,1],.01,.05],['G',[0,1,0],-.045,.04],['Y',[1,1,0],-.055,0]]){const [x,y]=pt(...c.map(v=>v*.75)),u=h*.017,v=h*.021;for(const e of [-1,1]){g.beginPath();g.moveTo(x+e*(u-h*.008),y-v);g.lineTo(x+e*u,y-v);g.lineTo(x+e*u,y+v);g.lineTo(x+e*(u-h*.008),y+v);g.stroke()}g.fillText(t,x+dx*h,y+dy*h)}
 g.fillStyle='rgba(255,255,255,.5)';let last=null;for(let i=0;i<W*H;i+=1){const p=4*i,[x,y]=pt(d[p]/255,d[p+1]/255,d[p+2]/255,q);if(last&&i%W&&(Math.abs(last[0]-x)+Math.abs(last[1]-y)>2)){if(i%(W*9)<W){g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=1;g.beginPath();g.moveTo(...last);g.lineTo(x,y);g.stroke()}}if(i%5==0)g.fillRect(x-h*.004,y-h*.004,h*.008,h*.008);last=[x,y]}};
const hist=(g,w,h,s)=>{g.fillStyle='#030304';g.fillRect(0,0,w,h);const x0=w*.08,x1=w*.905,yB=h*.915,yT=h*.08,X=v=>x0+(x1-x0)*v,n=220,b=new Float32Array(n+1),d=data(s.src);for(let i=0;i<W*H;i++)b[Math.round(luma(d[4*i],d[4*i+1],d[4*i+2])/255*n)]++;
 g.font=`${h*.033}px "Barlow Semi Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';for(let i=0;i<=10;i++){g.fillStyle=AM;g.fillText(i*10+'%',X(i/10),h*.04);g.strokeStyle=AM;g.globalAlpha=i%10?.45:.9;g.lineWidth=h*.004;g.setLineDash(i%10?[h*.02,h*.02]:[]);g.beginPath();g.moveTo(X(i/10),yT);g.lineTo(X(i/10),h*.97);g.stroke()}g.setLineDash([]);g.globalAlpha=1;
 const m=[...b].sort((a,c)=>c-a)[6]||1;g.fillStyle='#c9c9c9';for(let i=0;i<=n;i++){const v=Math.min(1,b[i]/m)*(yB-yT-h*.02);g.fillRect(X(i/n)-1,yB-v,(x1-x0)/n+1.5,v)}
 const l=g.createLinearGradient(x0,0,w*.98,0);l.addColorStop(0,'#000');l.addColorStop(.9,'#fff');g.fillStyle=l;g.fillRect(x0,yB,w*.98-x0,h*.012);g.fillStyle=AM;for(const [t,x] of [['0',.035],['64',.1],['940',.878],['1023',.952]])g.fillText(t,w*x,h*.965)};
/* sound: a tone at -20 dBFS that is the same in all channels, so the phase picture is one line straight up */
const audio=(g,w,h,s)=>{g.fillStyle='#030304';g.fillRect(0,0,w,h);const y=v=>h*(.067+Math.min(51,-v)*.01685),x=i=>w*(.066+(i-1)*.0212);g.font=`${h*.033}px "Barlow Semi Condensed",sans-serif`;g.textBaseline='middle';
 [0,-4,-8,-12,-16,-20,-25,-30,-35,-40,-45,-51].forEach(v=>{g.fillStyle=AM;g.textAlign='right';g.fillText(v==0?'dB0':v==-51?'∞':v,w*.046,y(v));g.strokeStyle=AM;g.globalAlpha=.45;g.lineWidth=h*.003;g.setLineDash([h*.007,h*.014]);g.beginPath();g.moveTo(w*.055,y(v));g.lineTo(w*.395,y(v));g.stroke();g.globalAlpha=1;g.setLineDash([])});
 for(let i=1;i<=16;i++){g.fillStyle='#4a4a3a';g.fillRect(x(i),y(0),1,y(-51)-y(0));g.fillStyle='#3f9a3a';g.fillRect(x(i)-w*.002,y(-20),w*.005,y(-51)-y(-20));if(i%2){g.fillStyle=AM;g.textAlign='center';g.fillText(i,x(i),h*.955)}}
 const cx=w*.703,cy=h*.5,r=h*.42;g.strokeStyle=AM;g.lineWidth=h*.004;g.setLineDash([h*.02,h*.012]);for(const [a,c] of [[1,0],[0,1],[.98,.98],[.98,-.98]]){g.beginPath();g.moveTo(cx-a*r*(c?1:1.28),cy-c*r);g.lineTo(cx+a*r*(c?1:1.28),cy+c*r);g.stroke()}g.setLineDash([]);g.fillStyle=AM;g.textAlign='center';g.fillText('In Phase',cx,h*.045);g.fillText('L',cx-r,h*.09);g.fillText('R',cx+r,h*.09);
 g.strokeStyle='#fff';g.lineWidth=h*.007;g.beginPath();g.moveTo(cx,cy-r*.3);g.lineTo(cx,cy+r*.3);g.stroke()};
const MODES=[video,wave,vec,rgb,yuv,hist,audio,audio];
/* s: {off, src (null = no video), disp, set, bright, contrast, sat, zoom, blue, lut, peak, h, v, tally, idt} */
window.SV_DRAW=(g,w,h,s={})=>{g.globalAlpha=1;g.setLineDash([]);if(s.off||s.src==null){g.fillStyle='#050607';g.fillRect(0,0,w,h)}else MODES[s.disp||0](g,w,h,s);if(s.off)return;
 for(const [m,ax] of [[s.h,0],[s.v,1]])if(m?.on)m.at.forEach((p,i)=>{const hot=m.edit==i,t=(hot?.011:.004)*h;g.fillStyle='#ffffff';ax?g.fillRect(p*w-t/2,0,t,h):g.fillRect(0,p*h-t/2,w,t)});
 const c=s.idt?'#ffffff':['','#e0202a','#22b43c','#2a62f0'][s.tally||0];if(c){g.strokeStyle=c;const t=h*.028;g.lineWidth=t;g.strokeRect(t/2,t/2,w-t,h-t)}};
window.SV_START=m=>m.one?[{src:0}]:m.scope?[{src:0,disp:1},{src:0,disp:2,set:1}]:[{src:0},{src:1}];
}
