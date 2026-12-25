/* The display of the TVM-4DG, drawn after figures 3-2 to 3-20 and 4-1 to 4-4 of the handbook. 640 x 480 units. Used by the 3D model and by menu.html.
   The traces are worked out from color bars, the signal in most of those figures. */
const TVM=(()=>{
const COL=['Black','Blue','Green','Cyan','Red','Purple','LT Gray','DK Gray','LT Blue','LT Green','LT Cyan','LT Red','LT Purple','Yellow','White'],HEX=['#141616','#2f5fff','#19b33a','#19b9b9','#e02020','#b030c8','#d6d8d8','#7a7c7e','#8ab8ff','#8cf08c','#a8f4f4','#ff8a8a','#d8a0f0','#f4e83a','#ffffff'];
const start=()=>({on:1,inp:'A',ext:0,disp:'wfm',comp:0,sweep:'1H',mag:0,gain:0,zw:0,zv:0,zg:0,line:0,ln:23,px:0,py:0,vx:0,vy:0,
 sig:{A:'1080i/59.94',B:'525/59.94'},lvl:{A:100,B:75},ref:1,dl:0,dh:0,tm:'FACTORY',off:[0,0],
 v:{va:'AUTODETECT',vb:'AUTODETECT',cf:'FLT',xf:'FLT',po:'PARADE',fmtHD:'YCBCR',fmtSD:'YCBCR',bl:'BLANK ALL',stdHD:'100%',stdSD:'100%',cs:'CMPST',dg:'VOLTS',ped:'ON (7.5 IRE)',wi:100,wc:100,wp:'NORMAL',wa:'LOW',iq:'OFF',vi:100,vc:100,vp:'NORMAL',vat:'LOW',gi:100,gc:100,gp:'NORMAL',cp:'RGB',gr:100,ss:'OFF',bk:50,dhcp:'OFF',ip:'192.0.0.100',sm:'255.255.255.192',gw:'0.0.0.0',id:'',con:'3',bri:'3'},
 dc:[2,8,6,0],gpi:[0,1,2,3],mx:null});
const hd=S=>!/^(525|625)/.test(std(S)),std=S=>{const m=S.v[S.inp=='A'?'va':'vb'];return m=='AUTODETECT'?S.sig[S.inp]:m};
const fmt=S=>S.v[hd(S)?'fmtHD':'fmtSD'],names=S=>({YCBCR:['Y','Cb','Cr'],RGB:['R','G','B'],YRGB:['Y','R','G','B'],COMPOSITE:['C']})[fmt(S)],label=S=>({YCBCR:'YCbCr',RGB:'RGB',YRGB:'YRGB',COMPOSITE:'COMPOSITE'})[fmt(S)];
const MAG={H:[1,.2,.1],V:[1,.2,.1,.04]};
const shown=S=>{const n=names(S);return S.comp&&n.length>1?[n[S.comp-1]]:n};
const mult=S=>{const n=shown(S).length;return n>1&&S.v.po=='PARADE'?n:+S.sweep[0]};
const scale=S=>{const V=S.sweep[1]=='V',m=5*mult(S)*MAG[S.sweep[1]][Math.min(S.mag,V?3:2)];return m.toFixed(1)+(V?' ms':' µs')};
/* color bars: white, yellow, cyan, green, magenta, red, blue, black */
const BARS=[[1,1,1],[1,1,0],[0,1,1],[0,1,0],[1,0,1],[1,0,0],[0,0,1],[0,0,0]];
const K=S=>hd(S)?[.2126,.7152,.0722]:[.299,.587,.114];
const comps=(S,i)=>{const a=(S.lvl[S.inp]||100)/100,[r,g,b]=BARS[i].map(v=>v*(i?a:1)),k=K(S),Y=k[0]*r+k[1]*g+k[2]*b;return{r,g,b,Y,Cb:(b-Y)/(2*(1-k[2])),Cr:(r-Y)/(2*(1-k[0]))}};
const val=(S,n,i)=>{const c=comps(S,i);return n=='Y'?c.Y*.7:n=='Cb'?.35+c.Cb*.7:n=='Cr'?.35+c.Cr*.7:c[n.toLowerCase()]*.7};
const F=(x,s,w=700)=>{x.font=`${w} ${s}px "DejaVu Sans",Verdana,"Bitstream Vera Sans",sans-serif`};
function txt(x,s,a,b,o={}){F(x,o.s||12,o.w);x.textAlign=o.a||'left';x.textBaseline='middle';if(o.bg){const w=x.measureText(s).width;x.fillStyle=o.bg;x.fillRect(a-(o.a=='center'?w/2:o.a=='right'?w:0)-3,b-7,w+6,14)}x.fillStyle=o.c||'#f2f4f4';x.fillText(s,a,b)}
function harris(x,a,b,h,c='#fff'){x.save();x.translate(a,b);x.transform(1,0,-.25,1,0,0);x.font=`900 ${h*1.35}px "Arial Black",Barlow,Arial,sans-serif`;x.textAlign='left';x.textBaseline='alphabetic';x.fillStyle=c;x.fillText('HARRIS',0,0,h*5.6);x.restore()}
function bars(x,S,cells){for(const [y,h] of [[0,26],[465,15]]){const g=x.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#3a6cba');g.addColorStop(1,'#24539c');x.fillStyle=g;x.fillRect(0,y,640,h)}
 x.strokeStyle='#7fa8e0';x.lineWidth=1;x.strokeRect(.5,.5,639,25.5);x.strokeRect(1.5,27.5,637,437);const sep=(X,y,h)=>{x.fillStyle='#16386e';x.fillRect(X,y,1.2,h);x.fillStyle='#86abe0';x.fillRect(X+1.2,y,1,h)};
 for(const X of [120,247,362,553])sep(X,2,23);{const d=new Date(Date.now()+(S.clk||0)),q=v=>String(v).padStart(2,'0');txt(x,`${q(d.getMonth()+1)}/${q(d.getDate())}/${d.getFullYear()} ${q(d.getHours())}:${q(d.getMinutes())}:${q(d.getSeconds())}`,125,14,{s:9.6,w:600})}txt(x,'VIDEOTEK',4,14,{s:9,w:500});x.strokeStyle='#0c2146';x.lineWidth=1.5;x.beginPath();x.moveTo(49,24);x.bezierCurveTo(60,22,58,5,70,4);x.stroke();harris(x,68,17,9);
 for(const c of cells){if(c[1])txt(x,c[1],c[0],473,{s:10,a:'center',w:600});if(c[2])sep(c[2],466,13)}}
const lnText=S=>S.line?`LINE ${S.ln} ${S.line==1?'ODD':'EVEN'}`:'';
const shade=(h,f)=>{const n=parseInt(h.slice(1),16);return `rgb(${[n>>16,n>>8&255,n&255].map(v=>Math.min(255,Math.round(v*f))).join()})`};
const inC=S=>HEX[S.dc[S.inp=='A'?0:1]],gr=S=>shade(HEX[S.dc[2]],.35+.65*S.v.gr/100),bg=S=>S.dc[3]?shade(HEX[S.dc[3]],.5):'#131616';
function wfm(x,S){
 const n=shown(S),cmp=fmt(S)=='COMPOSITE',z=S.zw,G=[1,2.5,5][S.gain],X0=81,X1=557,pct=S.v.dg=='PERCENT',C=gr(S),m=z?960:360.7,y=v=>z==1?228-v*m:z==2?84+(.85-v)*m:372-v*m;
 const ln=(v,d)=>{x.setLineDash(d?[4,2.5]:[]);x.strokeStyle=C;x.lineWidth=1.1;x.beginPath();x.moveTo(X0,y(v));x.lineTo(X1,y(v));x.stroke();x.setLineDash([])};
 if(!cmp){
  const L=z==1?[.15,.1,.05,0,-.05,-.1,-.15]:z==2?[.85,.8,.75,.7,.65,.6,.55]:[.8,.7,.6,.5,.4,.3,.2,.1,0,-.1];L.forEach(v=>ln(v));const D=(z==1?[.0875]:z==2?[.6125,.525]:[.6125,.525,.35,.0875]);D.forEach(v=>ln(v,1));
  if(!pct){const f=v=>(v<-.001?'-':'+')+Math.abs(v).toFixed(1).replace(/^0/,'');L.filter(v=>Math.abs(v*10-Math.round(v*10))<.01).forEach(v=>txt(x,f(v),67,y(v),{a:'right',c:C}));D.forEach(v=>txt(x,'+'+String(v).slice(1),572,y(v),{c:C}))}
  if(z!=2)for(let i=0;i<=30;i++){x.fillStyle=C;x.fillRect(X0+i*(X1-X0)/30-.5,y(0),1,i%5?4:9)}
 }
 x.save();x.beginPath();x.rect(3,48,634,398);x.clip();
 const par=n.length>1&&S.v.po=='PARADE',V=S.sweep[1]=='V',rep=n.length>1?1:+S.sweep[0],M=1/MAG[S.sweep[1]][Math.min(S.mag,V?3:2)],w=(X1-X0)/(par?n.length:1),mid=(X0+X1)/2,base=inC(S),it=Math.min(1.4,S.v.wi/100),Y=v=>y(v*G)-S.py,XX=q=>mid+(q-mid)*M+S.px;
 x.globalAlpha=Math.min(1,.35+it*.55);
 if(!cmp)n.forEach((c,j)=>{for(let r=0;r<rep;r++){const o=X0+(par?j*w:0)+r*w/rep,ww=w/rep,a=o+ww*(par?.126:.087),e=o+ww*(par?1:.907),z0=c=='Cb'||c=='Cr'?.35:0,b=(e-a)/8,P=i=>Y(val(S,c,i));
  const hi=shade(base,1.35),seg=(x0,x1,yy)=>{x.strokeStyle='#eef6ee';x.lineWidth=1.8;x.beginPath();x.moveTo(XX(x0),yy);x.lineTo(XX(x1),yy);x.stroke()},vr=(X,p,q)=>{x.strokeStyle=hi;x.globalAlpha*=.75;x.lineWidth=1.1;x.setLineDash([3,1]);x.beginPath();x.moveTo(XX(X),p);x.lineTo(XX(X),q);x.stroke();x.setLineDash([]);x.globalAlpha/=.75};
  if(V){for(let i=0;i<8;i++)seg(a,e,P(i));seg(o,a,Y(z0));if(!par)seg(e,o+ww,Y(z0));continue}
  x.strokeStyle=base;x.lineWidth=1.8;x.beginPath();x.moveTo(XX(o),Y(z0));x.lineTo(XX(a),Y(z0));x.stroke();let p=Y(z0);for(let i=0;i<8;i++){vr(a+i*b,p,P(i));seg(a+i*b,a+(i+1)*b,P(i));p=P(i)}if(!par){vr(e,p,Y(z0));x.strokeStyle=base;x.beginPath();x.moveTo(XX(e),Y(z0));x.lineTo(XX(o+ww),Y(z0));x.stroke()}}});
 x.restore();
 txt(x,'GAIN X '+['1.00','2.50','5.00'][S.gain],8,38,{c:S.gain?'#f4e83a':undefined});txt(x,'SCALE: '+scale(S),626,38,{a:'right'});if(z)txt(x,'ZOOM',337,38,{a:'center'});const L=lnText(S);if(L)txt(x,L,333,456,{a:'center',s:11,bg:'#000'});
 bars(x,S,[[47,S.inp,94],[114,label(S),136],[150,cmp?S.v.xf:S.v.cf,165],[217,std(S),270],[296,'REF:'+(S.ext?'EXT':'INT'),324]])}
/* six places of the zoom: off, center, upper left, upper right, lower right, lower left */
const Z=[[1,0,0],[2,0,0],[2,1,1],[2,-1,1],[2,-1,-1],[2,1,-1]];
const zoom=(x,i,cx,cy,r)=>{if(!i)return;const [s,a,b]=Z[i];x.translate(cx,cy);x.scale(s,s);x.translate(a*r/2,b*r/2);x.translate(-cx,-cy)};
function vec(x,S){
 const R=200,cx=322,cy=241,C=gr(S),H=hd(S),q=311,st=S.v[H?'stdHD':'stdSD'],z=S.zv;
 x.save();x.beginPath();x.rect(3,30,634,434);x.clip();zoom(x,z,cx,cy,R);x.lineWidth=1/(z?1.6:1);x.strokeStyle=C;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();
 for(let i=0;i<180;i++){const a=i*Math.PI/90,L=i%5?0:4,r0=R-(i%5?4:5);x.beginPath();x.moveTo(cx+r0*Math.cos(a),cy+r0*Math.sin(a));x.lineTo(cx+(R+L)*Math.cos(a),cy+(R+L)*Math.sin(a));x.stroke()}
 x.beginPath();x.moveTo(cx-7,cy);x.lineTo(cx+7,cy);x.moveTo(cx,cy-7);x.lineTo(cx,cy+7);x.stroke();
 const full={...S,lvl:{A:100,B:100}},off={1:[-4,23],2:[7,-22],3:[-20,-22],4:[4,21],5:[18,-12],6:[5,21]},nm=['','Y','C','G','M','R','B'],lv=/\+/.test(st)?[.75,1]:[parseInt(st)/100];
 for(let i=1;i<7;i++)for(const f of lv){const c=comps(full,i),X=cx+c.Cb*q*f,Y=cy-c.Cr*q*f;x.strokeRect(X-4,Y-4,8,8);if(f==lv[lv.length-1])txt(x,nm[i],X+off[i][0],Y+off[i][1],{a:'center',c:C,s:11})}
 if(!H&&S.v.iq=='ON')for(const [a,p,m] of [[132.8,'+I','-I'],[24.9,'+Q','-Q']]){const t=a*Math.PI/180;for(const s of [1,-1]){x.beginPath();x.moveTo(cx+s*.1*R*Math.cos(t),cy-s*.1*R*Math.sin(t));x.lineTo(cx+s*.97*R*Math.cos(t),cy-s*.97*R*Math.sin(t));x.stroke();txt(x,s>0?p:m,cx+s*.31*R*Math.cos(t)+(a>90?12:-10)*s*(a>90?1:.6),cy-s*.31*R*Math.sin(t)-(a>90?-6:12)*s,{a:'center',s:10,c:C})}}
 const G=[1,2.5,5][S.gain];x.globalAlpha=Math.min(1,.35+S.v.vi/180);x.strokeStyle=inC(S);x.lineWidth=1.4/(z?1.6:1);x.beginPath();BARS.forEach((_,i)=>{const c=comps(S,i),X=cx+c.Cb*q*G+S.vx,Y=cy-c.Cr*q*G-S.vy;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke();x.fillStyle='#eef6ee';BARS.forEach((_,i)=>{const c=comps(S,i);x.fillRect(cx+c.Cb*q*G+S.vx-1.5,cy-c.Cr*q*G-S.vy-1.5,3,3)});x.restore();
 txt(x,'GAIN X '+['1.00','2.50','5.00'][S.gain],8,40,{c:S.gain?'#f4e83a':undefined});if(z)txt(x,'ZOOM',530,40,{a:'center'});const L=lnText(S);if(L)txt(x,L,333,456,{a:'center',s:11,bg:'#000'});txt(x,st.replace('+100',' +100').replace('  ',' '),604,456,{a:'right',s:11});
 bars(x,S,[[0,'',93],[118,'CbCr',145],[194,std(S),248],[0,'',302]])}
function gam(x,S){
 const rgb=S.v.cs=='RGB',cx=220,cy=241,ro=172,ri=rgb?74:47.6,C=gr(S),z=S.zg,g=inC(S),pal=/^625|\/50/.test(std(S)),up=pal?123:120,ped=!pal&&S.v.ped!='OFF'?7.5:0,sc=(100-ped)/100;
 const A=rgb?[170,-70,-130,50,110,-10]:[167.1,283.5,240.7,60.7,103.5,347.1],N=['Y','C','G','M','R','B'],rad=v=>rgb?ri+v/.7*(ro-ri):ri+(v+20)/(up+20)*(ro-ri),pt=(a,r)=>[cx+r*Math.cos(a*Math.PI/180),cy-r*Math.sin(a*Math.PI/180)];
 const pk=(i,L)=>{const [r,g,b]=BARS[i].map(v=>v*L),Y=.299*r+.587*g+.114*b,c=Math.hypot(.492*(b-Y),.877*(r-Y))*100*sc,l=Y*100*sc+ped;return[l+c,l-c,l]};
 x.save();x.beginPath();x.rect(3,30,634,434);x.clip();zoom(x,z,cx,cy,ro);x.lineWidth=1/(z?1.6:1);x.strokeStyle=C;for(const r of [ro,ri]){x.beginPath();x.arc(cx,cy,r,0,7);x.stroke()}
 const tick=(a,r,w)=>{const d=w/r;x.beginPath();x.arc(cx,cy,r,-a*Math.PI/180-d,-a*Math.PI/180+d);x.stroke()};
 A.forEach((a,i)=>{x.setLineDash([4,3]);x.beginPath();x.moveTo(...pt(a,ri-20));x.lineTo(...pt(a,ro+12));x.stroke();x.setLineDash([]);txt(x,N[i],...pt(a,ro+26),{a:'center',s:11,c:C});(rgb?[ro,ri]:pk(i+1,1).slice(0,2).map(rad)).forEach(r=>tick(a,r,12))});
 x.globalAlpha=Math.min(1,.4+S.v.gi/160);const L=(S.lvl[S.inp]||100)/100,dot=(a,r,c)=>{const [X,Y]=pt(a,r);x.fillStyle=c;x.beginPath();x.arc(X,Y,2.6/(z?1.5:1),0,7);x.fill()};
 A.forEach((a,i)=>{if(rgb)BARS[i+1].forEach((v,j)=>dot(a+(j-1)*1.6,rad(v*L*.7),S.v.cp=='RGB'?['#ff3a30','#2ee04a','#4a78ff'][j]:g));else pk(i+1,L).slice(0,2).forEach(v=>dot(a,rad(v),shade(g,1.3)))});x.restore();
 /* luma or mono bar */
 const bx=rgb?494:465,b0=rgb?98:111,b1=rgb?440:409,u=rgb?.7:100,lo=rgb?0:pal?-5:1.5,by=v=>b1-(v-lo)/(u-lo)*(b1-b0),P=v=>{x.fillStyle=g;x.fillRect(bx-1.5,by(v)-1.5,3,3)};x.strokeStyle=C;x.lineWidth=1;x.strokeRect(bx-10,b0,20,b1-b0);txt(x,rgb?'Mono':'Luma',bx,b0-27,{a:'center',s:12,c:C});if(rgb){P(0);P(.7)}else for(let i=0;i<8;i++)P(i?pk(i,L)[2]:100);
 if(z)txt(x,'ZOOM',586,40,{a:'center'});const T=lnText(S);if(T)txt(x,T,628,456,{a:'right',s:11,bg:'#000'});bars(x,S,[[0,'',93],[128,rgb?'RGB':'COMPOSITE',165],[216,std(S),268]])}
function time(x,S){
 const f=v=>(v<0?'-':'+')+Math.abs(v).toFixed(3)+' µs',l=S.dl-S.off[0],h=S.dh-S.off[1],ok=S.ref&&!l&&Math.abs(h)<.0005,X=v=>318+Math.max(-15,Math.min(15,v))*18.07;
 txt(x,'ADVANCED',48,38);txt(x,'DELAYED',588,38,{a:'right'});x.fillStyle='#c4c8c8';x.fillRect(47,249,543,1.5);for(let i=-15;i<=15;i++){const b=i%5==0;x.fillRect(318+i*18.07-.7,b?223:236,1.4,b?52:27)}
 txt(x,'REF',318,178,{a:'center',c:!S.ref||ok?'#7ed23a':'#ff3a30'});
 if(S.ref){const mk=(v,Y,s,t)=>{const c=Math.abs(v)<.0005?'#f2f4f4':'#ff5a4a',q=X(v);x.fillStyle=c;x.beginPath();if(Math.abs(v)>15){const d=Math.sign(v);x.moveTo(q+d*10,Y);x.lineTo(q,Y-5);x.lineTo(q,Y+5)}else{x.moveTo(q-5,Y-s*5);x.lineTo(q+5,Y-s*5);x.lineTo(q,Y+s*5)}x.fill();x.fillRect(q-.6,s>0?Y:250,1.2,s>0?250-Y:Y-250);txt(x,t,q,Y-s*15,{a:'center',c})};mk(l,209,1,'LINE');mk(h,286,-1,'µs')}
 [['REF',S.ref?'ExtRef':'EXT REF MISSING'],['TEST',S.inp],['VERT',S.ref?`${l} LINES`:''],['HORZ',S.ref?f(h):'']].forEach(([a,b],i)=>{txt(x,a,6,403+i*18.7);txt(x,b,i==3?77:69,403+i*18.7)});
 if(S.tm!='FACTORY'){txt(x,'REF OFFSET',444,439);txt(x,`(${S.off[0]} LINES  ${f(S.off[1])})`,444,455)}
 bars(x,S,[[41,'V: 1 Line/Div',93],[137,'H: 1 µs/Div',182],[228,std(S),277]])}
function pict(x,S){const L=S.lvl[S.inp]/100,w=74.5;BARS.forEach((b,i)=>{x.fillStyle=`rgb(${b.map(v=>Math.round(v*(i?L:1)*235)).join()})`;x.fillRect(18+i*w,76,w+.5,338)});bars(x,S,[[0,'',93],[146,std(S),196],[220,hd(S)?'16:9':'',250]])}
/* screens of figure 4-1 to 4-4, in the middle of the display. The handbook does not show where they sit. */
function matrix(x,S){const M=S.mx;if(!M)return;
 const cell=(X,Y,w,h,f)=>{x.fillStyle=f;x.fillRect(X,Y,w,h);x.strokeStyle='#fff';x.lineWidth=1.4;x.strokeRect(X,Y,w,h)},X_=(a,b,r)=>{x.strokeStyle='#fff';x.lineWidth=2.4;x.beginPath();x.moveTo(a-r,b-r);x.lineTo(a+r,b+r);x.moveTo(a+r,b-r);x.lineTo(a-r,b+r);x.stroke()},box=(w,h,c)=>{const a=320-w/2,b=246-h/2;x.fillStyle=c;x.fillRect(a,b,w,h);x.strokeStyle='#fff';x.lineWidth=2;x.strokeRect(a,b,w,h);return[a,b]};
 if(M.t=='col'){const[a,b]=box(248,410,'#06066e');txt(x,'Display Colors',a+124,b+13,{a:'center',s:12});['IN A','IN B','GRAT','BKGD'].forEach((t,i)=>txt(x,t,[102,136,175,221][i]+a,b+32,{a:'center',s:11}));COL.forEach((c,r)=>{const Y=b+45+r*23.2;txt(x,c,a+81,Y+9,{a:'right',s:11});for(let i=0;i<4;i++){const X=a+[86,121,155,200][i],w=[30,30,42,42][i],no=r==0?i<3:i==3&&(r==2||r==4),cur=M.r==r&&M.c==i;cell(X,Y,w,18,'#0a0a4a');x.fillStyle=cur?'#e01818':no?'#14161a':'#6a78ff';x.fillRect(X+w*.22,Y+1,w*.56,16);if(S.dc[i]==r)X_(X+w/2,Y+9,6)}});txt(x,'Press EXIT To Exit',a+124,b+399,{a:'center',s:11})}
 if(M.t=='gpi'){const[a,b]=box(340,376,'#0b1c86');txt(x,'GPI Input',a+170,b+20,{a:'center',s:20});for(let i=0;i<4;i++)txt(x,String(i+1),a+183+i*43,b+55,{a:'center',s:20});['Input A','Input B','Waveform','Vector','Timing','Picture'].forEach((t,r)=>{const Y=b+76+r*43;txt(x,t,a+158,Y+18,{a:'right',s:17});for(let i=0;i<4;i++){cell(a+165+i*43,Y,36,36,M.r==r&&M.c==i?'#e0562a':'#35c8ea');if(S.gpi[i]==r)X_(a+183+i*43,Y+18,14)}});txt(x,'Press EXIT To Exit',a+170,b+354,{a:'center',s:17})}
 if(M.t=='time'){const[a,b]=box(330,156,'#4a48f0');txt(x,'Enter New Time',a+165,b+15,{a:'center',s:14});const P=[[8,40],[59,40],[110,40],[160,48],[220,42],[272,52]];['HR','MIN','SEC','MON','DAY','YEAR'].forEach((t,i)=>{const[X,w]=P[i];txt(x,t,a+X+w/2,b+42,{a:'center',s:13});cell(a+X,b+56,w,22,M.f==i?'#e01818':'#4a48f0');txt(x,String(M.v[i]).padStart(i==3?1:2,'0'),a+X+w/2,b+68,{a:'center',s:14});if(i<5)txt(x,':::'[i]&&i<2?':':i==2?'-':'/',a+X+w+4.5,b+67,{a:'center',s:13})});['ACCEPT','CANCEL'].forEach((t,i)=>{x.fillStyle=M.f==6+i?'#e01818':'#4a48f0';x.fillRect(a+9+i*158,b+90,152,30);x.strokeStyle='#14148a';x.strokeRect(a+9+i*158,b+90,152,30);txt(x,t,a+85+i*158,b+106,{a:'center',s:14})});txt(x,'Press EXIT To Exit',a+165,b+141,{a:'center',s:13})}
 if(M.t=='about'){const[a,b]=box(400,378,'#5c5aa4');[['Model','TVM-4DG'],['Serial Number',''],['MODULE','DEVICE','VERSION'],['CPU','Firmware',''],['VPR','2000',''],0,['Front Panel','Firmware',''],['','PLD','']].forEach((r,i)=>r&&r.forEach((t,c)=>txt(x,t,a+[5,172,298][c],b+18+i*28-(i>5?8:0),{s:14})));x.fillStyle='#cc0000';x.fillRect(a+4,b+336,392,38);txt(x,'OK',a+200,b+356,{a:'center',s:14})}}
function draw(x,w,h,S){if(!S||!S.v)S=start();x.save();x.scale(w/640,h/480);x.fillStyle=S.on?bg(S):'#0a0b0b';x.fillRect(0,0,640,480);if(S.on){({wfm,vec,gam,time,pict})[S.disp](x,S);matrix(x,S);const d=(50-S.v.bk)/50;if(d>0){x.fillStyle=`rgba(0,0,0,${d*.75})`;x.fillRect(0,0,640,480)}}x.restore()}
return{draw,start,hd,std,fmt,names,shown,scale,harris,COL,MAG}})();
