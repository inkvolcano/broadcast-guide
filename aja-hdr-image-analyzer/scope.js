// AJA HDR Image Analyzer, working copy: practice pictures, color math and the measuring screens.
// The layouts follow the pictures in AJA's manual v3.0 (p. 12 to 43). Every graph is calculated from the practice picture.
const HS=(()=>{
 const W=480,H=270,clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
 // ---------- transfer curves (published formulas)
 const m1=.1593017578125,m2=78.84375,c1=.8359375,c2=18.8515625,c3=18.6875;
 const pq=n=>{const y=Math.pow(clamp(n/1e4),m1);return Math.pow((c1+c2*y)/(1+c3*y),m2)},unpq=e=>{const p=Math.pow(clamp(e),1/m2);return 1e4*Math.pow(Math.max(p-c1,0)/(c2-c3*p),1/m1)};
 const hlg=x=>x<=1/12?Math.sqrt(3*Math.max(x,0)):.17883277*Math.log(12*x-.28466892)+.55991073,unhlg=e=>e<=.5?e*e/3:(Math.exp((e-.55991073)/.17883277)+.28466892)/12;
 const p10=x=>Math.pow(10,x),cl=(a,b,c)=>x=>.9*(x<c?-(p10((c-x)/a)-1):p10((x-c)/a)-1)/b;
 const LOG={'Arri LogC Wide Gamut':x=>x>.1496582?(p10((x-.385537)/.2471896)-.052272)/5.555556:(x-.092809)/5.367655,
  'Arri LogC4 Wide Gamut4':x=>{const a=(262144-16)/117.45,b=928/1023,c=95/1023;return x>=0?(Math.pow(2,14*(x-c)/b+6)-64)/a:(Math.pow(2,14*-c/b+6)-64)/a},
  'Canon Log2':cl(.24136077,87.099375,.092864125),
  'Canon Log3':x=>.9*(x<.097465473?-(p10((.12783901-x)/.36726845)-1)/14.98325:x<=.15277891?(x-.12512219)/1.9754798:(p10((x-.12240537)/.36726845)-1)/14.98325),
  'Panasonic VLog/Gamut':x=>x<.181?(x-.125)/5.6:p10((x-.598206)/.241514)-.00873,
  'Red WideGamut/Log3G10':x=>(p10(x/.224282)-1)/155.975327-.01};
 const slog=x=>x>=171.2102946929/1023?p10((x*1023-420)/261.5)*.19-.01:(x*1023-95)*.01125/(171.2102946929-95);
 for(const g of ['BT2020','SGamut3','SGamut3Cine'])LOG['Sony SLog3/'+g]=slog;
 LOG.ACEScct=x=>x<=.155251141552511?(x-.0729055341958355)/10.5402377416545:Math.pow(2,x*17.52-9.72);
 // ---------- color primaries
 const D65=[.3127,.329],DCI=[.314,.351],D60=[.32168,.33767];
 const PR={Rec709:[.64,.33,.3,.6,.15,.06,D65],Rec2020:[.708,.292,.17,.797,.131,.046,D65],P3D65:[.68,.32,.265,.69,.15,.06,D65],P3DCI:[.68,.32,.265,.69,.15,.06,DCI],
  'Arri LogC Wide Gamut':[.684,.313,.221,.848,.0861,-.102,D65],'Arri LogC4 Wide Gamut4':[.7347,.2653,.1424,.8576,.0991,-.0308,D65],'Canon Log2':[.74,.27,.17,1.14,.08,-.1,D65],'Panasonic VLog/Gamut':[.73,.28,.165,.84,.1,-.03,D65],'Red WideGamut/Log3G10':[.780308,.304253,.121595,1.493994,.095612,-.084589,D65],'Sony SLog3/SGamut3':[.73,.28,.14,.855,.1,-.05,D65],'Sony SLog3/SGamut3Cine':[.766,.275,.225,.8,.089,-.087,D65],ACEScct:[.713,.293,.165,.83,.128,.044,D60]};
 PR['Canon Log3']=PR['Canon Log2'];PR['Sony SLog3/BT2020']=PR.Rec2020;
 const mul=(m,v)=>[m[0]*v[0]+m[1]*v[1]+m[2]*v[2],m[3]*v[0]+m[4]*v[1]+m[5]*v[2],m[6]*v[0]+m[7]*v[1]+m[8]*v[2]];
 const inv=m=>{const [a,b,c,d,e,f,g,h,i]=m,A=e*i-f*h,B=f*g-d*i,C=d*h-e*g,D=a*A+b*B+c*C;return [A,c*h-b*i,b*f-c*e,B,a*i-c*g,c*d-a*f,C,b*g-a*h,a*e-b*d].map(v=>v/D)};
 const mm=(a,b)=>{const o=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)o.push(a[r*3]*b[c]+a[r*3+1]*b[3+c]+a[r*3+2]*b[6+c]);return o};
 const xyz=(x,y)=>[x/y,1,(1-x-y)/y],MX={'XYZ DCI':[1,0,0,0,1,0,0,0,1],'XYZ D65':[1,0,0,0,1,0,0,0,1]};
 const toXYZ=n=>{if(MX[n])return MX[n];const p=PR[n],R=xyz(p[0],p[1]),G=xyz(p[2],p[3]),B=xyz(p[4],p[5]),M=[R[0],G[0],B[0],R[1],G[1],B[1],R[2],G[2],B[2]],S=mul(inv(M),xyz(...p[6]));return MX[n]=M.map((v,i)=>v*S[i%3])};
 const LUM={Rec709:[.2126,.7152,.0722],Rec2020:[.2627,.678,.0593]};
 const ycc=(m,r,g,b)=>{const k=LUM[m],Y=k[0]*r+k[1]*g+k[2]*b;return [Y,(b-Y)/(2*(1-k[2])),(r-Y)/(2*(1-k[0]))]};
 // ---------- practice pictures: u,v 0..1 (v from the top) gives the color in light (nits) and primaries
 const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
 const BALL=[[.16,[.95,.03,.03]],[.33,[.98,.55,.02]],[.5,[.03,.85,.05]],[.67,[.02,.5,.9]],[.84,[.75,.05,.75]]];
 const scene=(u,v,peak,sat)=>{const a=16/9;let c;const h1=.52+.05*Math.sin(u*7+1)+.02*Math.sin(u*19),h2=.62+.03*Math.sin(u*11+4);
  if(v<h1){const t=v/.55;c=[mix(3,95,t*t),mix(12,70,t),mix(60,55,t)];const d=Math.hypot((u-.76)*a,v-.2);const s=1-sm(.045,.055,d);c=c.map((q,i)=>mix(q+[260,190,90][i]*Math.exp(-d*9),[peak,peak*.93,peak*.72][i],s));const w=Math.pow(.5+.5*Math.sin(u*21+Math.sin(v*40)*1.3),3)*sm(.06,.3,v)*sm(.5,.36,v);c=c.map((q,i)=>mix(q,[180,150,130][i],w*.55))}
  else if(v<h2){const n=hash(Math.floor(u*160),Math.floor(v*90));c=[3+3*n,8+8*n,2+2*n]}
  else{const t=(v-h2)/(1-h2);c=[mix(24,55,t),mix(17,38,t),mix(11,24,t)].map(q=>q*(.86+.28*hash(Math.floor(u*300),Math.floor(v*170))))}
  for(const [x,k] of BALL){const dx=(u-x)*a/.115,dy=(v-.7)/.115,r=dx*dx+dy*dy,sh=Math.hypot((u-x-.02)*a/.13,(v-.83)/.03);if(sh<1)c=c.map(q=>q*mix(.3,1,sh*sh));if(r<1){const z=Math.sqrt(1-r),l=clamp(dx*-.45-dy*.6+z*.66),hl=Math.pow(clamp(dx*-.32-dy*.42+z*.85),60);c=k.map(q=>{const s=mix(.35,q,sat);return s*(6+230*l)+hl*peak*.5})}}
  if(v>.93){const g=pq(1)+(pq(peak>1000?1000:peak)-pq(1))*clamp((u-.02)/.96),n=unpq(g);c=[n,n,n]}
  return c};
 const BARS=[[1,1,1],[1,1,0],[0,1,1],[0,1,0],[1,0,1],[1,0,0],[0,0,1]];
 const SIG=[
  {id:'hdr',n:'HDR picture with errors (PQ, Rec2020)',w:3840,h:2160,f:'29.97P',cs:['PQ','Rec2020'],px:(u,v)=>scene(u,v,1500,1).map(pq)},
  {id:'ok',n:'HDR picture within the limits (PQ, Rec2020)',w:3840,h:2160,f:'29.97P',cs:['PQ','Rec2020'],px:(u,v)=>scene(u,v,820,.42).map(pq)},
  {id:'hlg',n:'HLG picture (Rec2020)',w:3840,h:2160,f:'50P',cs:['HLG','Rec2020'],px:(u,v)=>scene(u,v,820,.42).map(n=>hlg(Math.pow(n/1000,1/1.2)))},
  {id:'sdr',n:'SDR picture (Rec709)',w:1920,h:1080,f:'59.94P',cs:['SDR','Rec709'],px:(u,v)=>scene(u,v,190,.6).map(n=>Math.pow(clamp(n/200),1/2.4))},
  {id:'bars',n:'75% color bars (Rec709)',w:1920,h:1080,f:'59.94P',cs:['SDR','Rec709'],px:(u,v)=>v<.75?BARS[Math.min(6,Math.floor(u*7))].map(q=>q*.75):[u,u,u]}];
 const code=(s,X,Y)=>{const n=(hash(X*.37,Y*.73)-.5)*.004;return s.px((X+.5)/s.w,(Y+.5)/s.h).map(v=>Math.round(clamp(v+(s.id=='bars'?0:n))*1023))};
 const buf={};const codes=s=>{if(buf[s.id])return buf[s.id];const a=new Uint16Array(W*H*3);for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++){const c=code(s,(x+.5)*s.w/W|0,(y+.5)*s.h/H|0);a[i++]=c[0];a[i++]=c[1];a[i++]=c[2]}return buf[s.id]=a};
 // ---------- code value to light, per colorspace. Camera: 1.0 = 100 nits, so an 18 % grey card is 18 nits
 const decT={};const dec=cs=>{const k=cs[0]=='Camera'?cs[1]:cs[0];if(decT[k])return decT[k];const f=cs[0]=='PQ'?unpq:cs[0]=='HLG'?e=>unhlg(e)*100:cs[0]=='SDR'?e=>Math.pow(e,2.4)*100:e=>Math.max(LOG[cs[1]](e),0)*100;return decT[k]=Float32Array.from({length:1024},(_,i)=>f(i/1023))};
 const prim=cs=>({'P3 DCI':'P3DCI','P3 D65':'P3D65'}[cs[1]]||cs[1]);
 const meas=(s,cs,line)=>{ // everything that needs the whole picture
  const a=codes(s),D=dec(cs),M=toXYZ(prim(cs)),n=W*H,x=new Float32Array(n),y=new Float32Array(n),Yn=new Float32Array(n),m=new Float32Array(n);let i0=0,i1=n;if(line!=null){const l=clamp(Math.floor(line*H),0,H-1);i0=l*W;i1=i0+W}
  for(let i=0;i<n;i++){const R=D[a[i*3]],G=D[a[i*3+1]],B=D[a[i*3+2]],X=M[0]*R+M[1]*G+M[2]*B,Y=M[3]*R+M[4]*G+M[5]*B,Z=M[6]*R+M[7]*G+M[8]*B,q=X+Y+Z||1e-9;x[i]=X/q;y[i]=Y/q;Yn[i]=Y;m[i]=Math.max(R,G,B)}
  return {x,y,Y:Yn,m,i0,i1}};
 // gamut use in percent: 0 = grey, 100 = on the edge of the chosen gamut, above 100 = outside
 const gam=(M,g)=>{const I=inv(toXYZ({P3:'P3D65'}[g]||g)),o=new Float32Array(M.x.length);for(let i=0;i<o.length;i++){const x=M.x[i],y=M.y[i];if(M.Y[i]<.2||y<=0){o[i]=0;continue}const X=x/y,Z=(1-x-y)/y,r=I[0]*X+I[1]+I[2]*Z,G=I[3]*X+I[4]+I[5]*Z,b=I[6]*X+I[7]+I[8]*Z;o[i]=100*(1-Math.min(r,G,b)/Math.max(r,G,b))}return o};
 const top=(arr,i0,i1,pct)=>{const a=Float32Array.from(arr.subarray(i0,i1)).sort();return a[Math.max(0,Math.min(a.length-1,Math.floor(a.length*(1-pct/100))-1))]};
 // picture for the screen
 const enc=Uint8ClampedArray.from({length:4096},(_,i)=>{const v=i/4095;return 255*(v<=.0031308?12.92*v:1.055*Math.pow(v,1/2.4)-.055)});
 const show=(s,cs,lut)=>{const a=codes(s),D=dec(cs),o=new ImageData(W,H),d=o.data;if(lut=='NoLUT'){for(let i=0,n=W*H;i<n;i++){for(let k=0;k<3;k++)d[i*4+k]=a[i*3+k]/4.01;d[i*4+3]=255}return o}
  const M=mm(inv(toXYZ('Rec709')),toXYZ(prim(cs))),hdr=cs[0]=='PQ',tm=hdr||cs[0]=='Camera'||cs[0]=='HLG',sc=hdr?1/140:cs[0]=='Camera'?1/60:cs[0]=='HLG'?1/14:1/100;
  for(let i=0,n=W*H;i<n;i++){const R=D[a[i*3]]*sc,G=D[a[i*3+1]]*sc,B=D[a[i*3+2]]*sc;for(let k=0;k<3;k++){let v=Math.max(0,M[k*3]*R+M[k*3+1]*G+M[k*3+2]*B);if(tm)v=v*(1+v/36)/(1+v);d[i*4+k]=enc[Math.min(4095,v*4095|0)]}d[i*4+3]=255}return o};
 return {W,H,SIG,LOG,PR,LUM,pq,unpq,hlg,unhlg,clamp,mix,ycc,codes,code,dec,prim,toXYZ,mul,inv,meas,gam,top,show,xyz}})();
