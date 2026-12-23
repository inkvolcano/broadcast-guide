/* Draws the CGP 500 display from the maker's pictures (320 x 240). Returns the areas that can be tapped: [x,y,w,h,action,label]. */
function drawPanel(c,s){
const A=[],G='#2d2d2d',D='#191919',BL='#0077b3',WT='#fff',LB='#b9b9b9',GR='#5c5c5c',OR='#f08a24';
const R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},
 T=(t,x,y,z=11.5,a='center',f=WT,m,ff='Roboto Condensed,Barlow Semi Condensed,Arial Narrow,Arial,sans-serif')=>{c.font=z+'px '+ff;c.textAlign=a;c.fillStyle=f;c.fillText(t,x,y+.5,m)},
 box=(x,y,w,h,t,f=WT,u)=>{c.strokeStyle='#666';c.lineWidth=1;c.beginPath();c.roundRect(x+.5,y+.5,w-1,h-1,1.5);c.stroke();if(u)R(x+1,y+h-1.5,w-2,1.5,u);if(t!=null)T(t,x+w/2,y+h/2,11.5,'center',f,w-4)},
 W=(p,cl,col=WT,lw=2)=>{c.strokeStyle=col;c.lineWidth=lw;c.lineJoin=c.lineCap='round';c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(cl)c.closePath();c.stroke()},
 O=(x,y,r,a=0,b=7,fill)=>{c.strokeStyle=c.fillStyle=WT;c.beginPath();c.arc(x,y,r,a,b);fill?c.fill():c.stroke()};
c.textBaseline='middle';R(0,0,320,240,'#000');R(0,0,60,9.5,G);R(61,0,198,9.5,G);R(260,0,60,9.5,G);
/* symbols, centred on x,y, about 60 units wide */
const I={
Light(x,y){c.lineWidth=3;O(x,y,13);for(let i=0;i<8;i++){const a=i*Math.PI/4;W([[x+20*Math.cos(a),y+20*Math.sin(a)],[x+29*Math.cos(a),y+29*Math.sin(a)]],0,WT,3)}},
Contrast(x,y){c.lineWidth=3;O(x,y,28.5);c.save();c.beginPath();c.arc(x,y,28,-Math.PI/2,Math.PI/2);c.clip();for(let i=-24;i<28;i+=8)R(x,y+i-2,30,4,WT);c.restore()},
Color(x,y){c.strokeStyle=WT;c.lineWidth=3;c.beginPath();c.moveTo(x+3,y+28);c.bezierCurveTo(x-40,y+30,x-38,y-28,x,y-28);c.bezierCurveTo(x+22,y-28,x+34,y-10,x+27,y+5);c.bezierCurveTo(x+22,y+14,x+13,y+6,x+12,y+17);c.bezierCurveTo(x+11,y+24,x+9,y+28,x+3,y+28);c.stroke();c.lineWidth=2;for(const [a,b] of [[-18,1],[-12,-12],[1,-17],[13,-12],[-1,18]])O(x+a,y+b,4)},
Enhance(x,y){W([[x-6,y-9],[x+28,y-9],[x+28,y+28],[x-28,y+28],[x-28,y-9],[x-22,y-9]],0,WT,3);W([[x-26,y+27],[x-10,y+7],[x+8,y+26]],0,WT,2.5);W([[x+4,y+21],[x+15,y+11],[x+27,y+21]],0,WT,2.5);O(x+7,y+4,5,0,7,1);for(const [a,b,r] of [[-1,-20,6],[-12,-9,5]]){c.beginPath();for(let i=0;i<8;i++){const q=i%2?r*.3:r,t=i*Math.PI/4;c.lineTo(x+a+q*Math.cos(t),y+b+q*Math.sin(t))}c.fill()}},
Automatics(x,y){c.lineWidth=3.2;O(x,y,28,-2.9,-.75);O(x,y,28,.25,2.4);W([[x+21,y-28],[x+22,y-17],[x+11,y-17]],0,WT,3);W([[x-21,y+28],[x-22,y+17],[x-11,y+17]],0,WT,3);T('A',x,y,28,'center')},
Files(x,y){W([[x-27,y+19],[x-27,y-19],[x-10,y-19],[x-5,y-13],[x+19,y-13],[x+19,y-5]],0,WT,3);W([[x-27,y+19],[x-19,y-5],[x+29,y-5],[x+21,y+19]],1,WT,3)},
Home(x,y,k=1){W([[x-7*k,y+1*k],[x,y-7*k],[x+7*k,y+1*k]],0,WT,1.5*k);W([[x-5.5*k,y],[x-5.5*k,y+7*k],[x-2*k,y+7*k],[x-2*k,y+2*k],[x+2*k,y+2*k],[x+2*k,y+7*k],[x+5.5*k,y+7*k],[x+5.5*k,y]],0,WT,1.5*k)},
Diagnostics(x,y){W([[x-17,y],[x-7,y],[x-1,y-14],[x+4,y+14],[x+8,y],[x+16,y]])},
Panel(x,y){c.strokeStyle=WT;c.lineWidth=1.7;c.beginPath();c.roundRect(x-8.5,y-16.5,17,33,2.5);c.stroke();c.strokeRect(x-5,y-13,10,5);O(x,y+9,2)},
Camera(x,y){c.strokeStyle=WT;c.lineWidth=1.9;c.beginPath();c.roundRect(x-16,y-10,24,20,4);c.stroke();W([[x+8,y-3],[x+16,y-8],[x+16,y+8],[x+8,y+3]])},
Network(x,y){c.strokeStyle=WT;c.lineWidth=1.8;for(const [a,b] of [[-5,-17],[-16,7],[6,7]])c.strokeRect(x+a,y+b,10,10);W([[x,y-7],[x,y],[x-11,y],[x-11,y+7]],0,WT,1.6);W([[x,y],[x+11,y],[x+11,y+7]],0,WT,1.6)},
Stick(x,y){W([[x-11,y+16],[x+11,y+16]]);W([[x-7,y+10],[x+7,y+10],[x+7,y+16],[x-7,y+16]],1);W([[x,y+10],[x+1,y+1]]);c.save();c.translate(x+1,y-7);c.rotate(-.18);c.strokeStyle=WT;c.beginPath();c.ellipse(0,0,10,8.5,0,0,7);c.stroke();W([[-10,-1],[10,-1]]);W([[-9,3],[9,3]]);c.restore()},
Install(x,y){c.lineWidth=1.9;O(x,y,5.5);c.beginPath();for(let i=0;i<8;i++)for(const [d,r] of [[-.3,12],[-.2,16.5],[.2,16.5],[.3,12]]){const a=i*Math.PI/4+d;c.lineTo(x+r*Math.cos(a),y+r*Math.sin(a))}c.closePath();c.stroke()}};
/* rotary mark: which part of the control is lit */
const ro=(x,y,k)=>{c.fillStyle=k==0?WT:GR;c.beginPath();c.moveTo(x-2.5,y-7);c.lineTo(x+2.5,y-7);c.lineTo(x,y-4.5);c.fill();R(x-3,y-3,6,6,k==1?WT:GR);R(x-4,y+3.5,8,4,k==2?WT:GR)},
 st=(x,y,k)=>{R(x-5,y-7,10,5,k==0?WT:GR);R(x-5,y-1,10,3.5,k==1?WT:GR);R(x-1,y+3,2,2,GR);R(x-5.5,y+5.5,11,1.6,k==2?WT:GR)};
const cut=q=>{const g=q[0]=='~'?2:q[0]=='^'?1:0,[n,v]=(g?q.slice(1):q).split('|');return {n,v,g}};
const val=(id,v)=>s.on&&id in s.on?s.on[id]:v;
if(s.k=='set'){const S=CGPS,t=s.tab,tab=(i,x)=>{const o=S[i];R(x,11.5,78,66,i==t?BL:G);if(!o)return;I[o.n](x+39,37);T(o.n,x+39,67,13);if(i!=t)A.push([x,11.5,78,66,'tab:'+i,o.n])};
 R(0,11.5,39,66,G);T('◂Prev',19.5,44,12.5);A.push([0,11.5,39,66,'prev','Prev']);tab(t-1,41);tab(t,121);tab(t+1,201);R(281,11.5,39,66,G);T('Next▸',300.5,44,12.5);A.push([281,11.5,39,66,'next','Next']);
 const o=S[t];let col=0,row=0;for(let r=0;r<3;r++)for(let q=0;q<4;q++)R(q*80,80+r*46,79,45,D);
 o.items.forEach((x,i)=>{const w=x?.w||1,X=col*80,Y=80+row*46;if(x){R(X,Y,w*80-1,45,D);const off=x.off&&x.off==s.ui,cl=off||x.grey?GR:null,on=i==s.i;if(on)R(X+3,Y+4,w*80-7,17,BL);T(x.n,X+w*40,Y+12.5,12,'center',on?WT:off||x.grey&&x.ro?GR:LB,w*80-4);
   box(X+4,Y+26,w*80-8,16,off?'----':s.vals[t][i],s.ed&&on?'#7fd4ff':cl||WT);A.push([X,Y,w*80-1,45,'item:'+i,x.n+(x.k?' '+x.k:'')+': '+(off?'not available':s.vals[t][i]||'empty')])}col+=w;if(col>3){col=0;row++}});
 R(0,218,320,22,D);if(o.n=='Network'){T('IP Settings',160,227,12.5);R(150,236,9,1.6,WT);R(161,236,9,1.6,GR)}
}else if(s.k=='cam'){R(0,11,320,229,G);R(0,11,320,1,WT);R(0,12,320,17,'#666');T('Camera Menu ('+String(s.cam).padStart(2,'0')+')',5,21,12.5,'left');R(20,32,280,187,D);c.strokeStyle='#666';c.strokeRect(20.5,32.5,279,186);
 const b=(x,t,a)=>{box(x,222,72,17,t);A.push([x,222,72,17,a,t])};
 if(s.cmOn){const M='Courier New,monospace',L=['Menu Off','Operator Toolbox','Production Setup','Creative Control','Configuration'];L.forEach((l,i)=>{const y=69+i*14;T((i==s.cmI?'>':' ')+l,30,y,14,'left',WT,190,M);T(i?'>>':'Exec',259,y,14,'right',WT,60,M);A.push([24,y-7,240,14,'cm:'+i,l])});T('Root',30,153,14,'left',WT,190,M);b(3,'Back','cmback');b(83,'Exit','cmexit');b(163,'Menu Off','cmoff')}
 else{T('Menu is switched Off',160,97,13,'center',LB);T('Use middle rotary to navigate',160,111,13,'center',LB);T('Note: Menu control will be visible',160,181,13,'center',OR);T('to camera operator',160,195,13,'center',OR);b(83,'Exit','cmexit');b(163,'Menu On','cmon')}
}else{const q=s.pg,h=q.h;
 R(0,11,99,90,G);if(h.i&1){c.strokeStyle=WT;c.lineWidth=1.3;c.strokeRect(6,16.5,17,12.5);R(8,22,1.2,1.8,WT)}if(h.i&2){c.strokeStyle=WT;c.lineWidth=1.2;c.strokeRect(72,18,24,8);for(let i=0;i<3;i++)R(74.5,20+i*2,11,1,WT);R(90,21,2,2,WT)}
 T(h.n,50,54,40);if(h.nm)T(h.nm,50,91,12.5);R(221,11,99,90,G);T(h.g,270,22,12.5);T(h.f,270,56,23);T('RE',242,91,12.5,'center',GR);T('Auto',296,91,12.5,'center',GR);if(h.e)T('EIris',267,91,12.5,'center',OR);
 if(h.rgb){R(101,11,118,90,G);ro(108,21,1);T('Gain',160,21,12.5,'center',LB);ro(108,67,2);T('Black',160,67,12.5,'center',LB);h.rgb.forEach((v,i)=>box(104+i%3*38,i<3?36:82,36,17,v,WT,['#c62828','#2e8b46','#2a86d6'][i%3]))}
 else{R(101,11,118,90,BL);I[s.name](160,47);T(s.name,160,91,13)}
 const bar=s.name?BL:['#63126b','#1f4a90','#1c7a3e'][s.p];
 R(0,103,79,137,D);R(241,103,79,137,D);R(81,125,158,69,D);R(81,195,79,45,D);R(161,195,78,45,D);R(81,103,158,21,bar);
 if(s.name=='Home'){I.Home(118,114);T('Home',131,114,13,'left')}else{if(s.of>1||!s.name){T('◂Prv',84,114,12.5,'left');T('Nxt▸',236,114,12.5,'right');A.push([81,103,40,21,'prev','Prev'],[200,103,39,21,'next','Next'])}
  if(s.name)T((s.p+1)+' / '+s.of,160,114,12.5);else{T('Page '+(s.p+1),160,111,12.5);for(let i=0;i<3;i++)R(146+i*10,120,8,1.6,i==s.p?WT:'#8d8d8d')}}
 q.C.forEach((z,i)=>{const {n,v,g}=cut(z),y=138+i*22;st(90,y,i);T(n,98,y,12.5,'left',g?GR:LB,66);box(165,y-8.5,72,17,v,g?GR:WT);A.push([81,y-11,158,22,'fn:C:'+i,n])});
 for(const [k,x,ix,tx,w] of [['L',4,9,43,58],['R',245,312,277,60]])q[k].forEach((z,i)=>{if(!z)return;const {n,v,g}=cut(z),y=[115,160,207][i];ro(ix,y,g>1?3:i);T(n,tx+(k=='L'?2:-2),y,12.5,'center',g>1?GR:LB,w+4);box(x,y+13.5,72,17,val(k+i,v),g?GR:WT);A.push([x-4,y-9,79,41,'fn:'+k+':'+i,n])});
 q.B.forEach((z,i)=>{if(!z)return;const {n,v,g}=cut(z),x=81+i*80;T(n,x+39,207,12.5,'center',g?GR:LB,74);box(x+3,220.5,72,17,val('B'+i,v),g?GR:WT);A.push([x,196,79,44,'fn:B:'+i,n])});
 if(s.dim){c.globalAlpha=.55;R(0,0,320,240,'#000');c.globalAlpha=1;if(s.dim=='test'){R(39,150,242,90,'#3c3c3c');R(39,150,242,14,'#666');T('Test Signals',44,157,12,'left');R(79,190,80,50,D);R(161,190,80,50,D);['Color bar','Sawtooth'].forEach((n,i)=>{T(n,120+i*82,203,12,'center',LB);box(84+i*82,219,72,17,s.test==n?'On':'Off')});A.length=0;A.push([79,190,80,50,'b1','Color bar'],[161,190,80,50,'b2','Sawtooth'])}
  else{R(39,99,242,42,G);c.strokeStyle=WT;c.lineWidth=1;c.strokeRect(39.5,99.5,241,41);T(s.dim,160,119,13);A.length=0}}
}
return A}
