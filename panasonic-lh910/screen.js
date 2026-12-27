/* What the BT-LH910 shows, drawn from the pictures in the manual: status and menus (pages 18 to 23), knobs (19, 33), sound level (20), scopes (43),
   markers (28, 29), 3D assist (52 to 58) and the chart INT SG (74). The manual draws every other picture as plain grey, and so does this. */
window.LH910_DRAW=(g,W,H,D)=>{
 const k=W/1280;g.setTransform(k,0,0,H/768,0,0);const w=1280,h=768,F=(s,b=500)=>`${b} ${s}px Barlow,Arial,sans-serif`,sub=s=>String(s).replace(/YPBPR/g,'YPʙPʀ');
 const R=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)},T=(s,x,y,z=30,c='#fff',al='left',b)=>{g.font=F(z,b);g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';if(c!='#111'){g.lineWidth=z*.16;g.strokeStyle='rgba(0,0,0,.55)';g.strokeText(sub(s),x,y)}g.fillStyle=c;g.fillText(sub(s),x,y)};
 const box=(x,y,a,b,r,c,lw=3)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+a,y,x+a,y+b,r);g.arcTo(x+a,y+b,x,y+b,r);g.arcTo(x,y+b,x,y,r);g.arcTo(x,y,x+a,y,r);g.closePath();if(lw){g.lineWidth=lw;g.strokeStyle=c;g.stroke()}else{g.fillStyle=c;g.fill()}};
 const line=(p,c,lw=3,d=[])=>{g.setLineDash(d);g.lineWidth=lw;g.strokeStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.setLineDash([])};
 R(0,0,w,h,'#000');if(!D||!D.on)return;
 const GREY='#8f8f91';
 const chart=(X,Y,A,B,cut)=>{g.save();g.beginPath();g.rect(X,Y,A,B);g.clip();const f=cut||{x:0,y:0,s:1},u=v=>X+(v-f.x)*A/f.s,t=v=>Y+(v-f.y)*B/f.s,q=(a,b,c,d,col)=>{if(D.blue){const m=/#(..)(..)(..)/.exec(col);col='#0000'+m[3]}if(D.mono){const m=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16)),y=Math.round(.2126*m[0]+.7152*m[1]+.0722*m[2]).toString(16).padStart(2,'0');col='#'+y+y+y}R(u(a),t(b),(c-a)*A/f.s+1,(d-b)*B/f.s+1,col)};
  for(let i=0;i<11;i++){const c=Math.round(25.5*i).toString(16).padStart(2,'0');q(i/11,0,(i+1)/11,.357,'#'+c+c+c)}
  ['#bfbfbf','#bfbf00','#00bfbf','#00bf00','#bf00bf','#bf0000','#0000bf'].forEach((c,i)=>q(i/7,.357,(i+1)/7,.712,c));['#0000bf','#000000','#bf00bf','#000000','#00bfbf','#000000','#bfbfbf'].forEach((c,i)=>q(i/7,.712,(i+1)/7,.793,c));
  [[0,.175,'#00214c'],[.175,.351,'#ffffff'],[.351,.526,'#32006a'],[.526,.716,'#000000'],[.716,.763,'#000000'],[.763,.813,'#000000'],[.813,.86,'#0a0a0a'],[.86,1,'#000000']].forEach(([a,b,c])=>q(a,.793,b,1,c));g.restore()};
 /* picture */
 const pic=(X,Y,A,B,t,cut)=>{if(D.inp=='INT SG'&&!D.d3)chart(X,Y,A,B,cut);else{R(X,Y,A,B,D.blue?'#000091':GREY);if(t)T(t,X+A/2,Y+B/2,34,'#e8e8e8','center')}};
 if(D.d3)d3();
 else if(D.subw){for(const [i,t] of [[0,D.subw=='STILL'?'Still image':'Video'],[1,'Video']]){const full=D.full!='PART';pic(i*640,full?200:0,638,full?368:h,t,full?null:{x:.25,y:0,s:1})}}
 else pic(0,0,w,h);
 /* markers */
 if(D.mark&&!D.d3&&!D.subw){const M=D.mark,cx=w/2,cy=h/2,rat={'4:3':4/3,'13:9':13/9,'14:9':14/9},wide={'CNSCO 2.39':2.39,'CNSCO 2.35':2.35,'2:1':2,VISTA:1.85},t1=M.type=='TYPE 1',shade=M.back=='HALF'?'rgba(0,0,0,.5)':M.back=='BLACK'?'#000':null;
  const out=(x,y)=>{if(!shade)return;g.fillStyle=shade;g.beginPath();g.rect(0,0,w,h);g.rect(x,y,w-2*x,h-2*y);g.fill('evenodd')},area=(p,W0,sh,a43)=>{const v=parseFloat(p),V=t1?(v==93&&(a43?p!='93%':1)?93.1:v==88?(a43?89:89.5):v):v,a=W0*v/100,b=h*V/100,x=cx-a/2,y=cy-b/2;if(sh)out(x,y);line([[x,y],[x+a,y],[x+a,y+b],[x,y+b],[x,y]],'#fff',3,[60,30])};
  if(M.a){if(rat[M.a]){const x=(w-w*rat[M.a]/(16/9))/2;out(x,0);for(const q of [x,w-x])line([[q,0],[q,h]],'#fff',3)}else if(wide[M.a]){const y=(h-h*(16/9)/wide[M.a])/2;out(0,y);for(const q of [y,h-y])line([[0,q],[w,q]],'#fff',3,[60,30])}else area(M.a,w,1)}
  if(M.b)area(M.b,w*.75,0,1);if(M.c){for(const [a,b] of [[1,0],[0,1]])for(const s of [-1,1])line([[cx+a*s*8,cy+b*s*8],[cx+a*s*34,cy+b*s*34]],'#fff',3)}}
 if(D.hatch&&!D.d3){const c=D.hatch=='HIGH'?'#fff':'rgba(255,255,255,.38)',st=+D.size||80;for(let x=st;x<w;x+=st)R(x,0,1.6,h,c);for(let y=st;y<h;y+=st)R(0,y,w,1.6,c)}
 /* scopes, page 43 */
 if(D.scope&&!D.d3&&!D.subw){const a=430,b=300,p=D.pos||'RB',X=p[0]=='L'?20:w-a-20,Y=p[1]=='T'?20:h-b-20;R(X,Y,a,b,'#050505');g.strokeStyle='#777';g.lineWidth=2;g.strokeRect(X,Y,a,b);
  if(D.scope!='VECTOR'){const y=v=>Y+b*(109-v)/113;for(let v=0;v<=100;v+=10)line([[X,y(v)],[X+a,y(v)]],'#bbb',v%50?1.3:2.6,v%50?[3,5]:[]);line([[X,Y+2],[X+a,Y+2]],'#bbb',1.3,[3,5]);line([[X,Y+b-2],[X+a,Y+b-2]],'#bbb',1.3,[3,5]);line([[X+a/2,y(50)-9],[X+a/2,y(50)+9]],'#ddd',2);T(D.scope,X+10,Y+b-34,22,'#ddd')}
  else{const cx=X+a/2,cy=Y+b/2;line([[cx-8,cy],[cx+8,cy]],'#ddd',2);line([[cx,cy-8],[cx,cy+8]],'#ddd',2);for(const [x,y] of [[-.2,-.86],[.7,-.8],[.86,.05],[.22,.85],[-.72,.77],[-.86,-.05]]){const q=cx+x*b*.46,r=cy+y*b*.46;g.strokeStyle='#ddd';g.lineWidth=2;g.strokeRect(q-8,r-8,16,16);R(q-1.5,r-1.5,3,3,'#ddd')}for(const t of [-123,57,33,213]){const r=t*Math.PI/180;line([[cx+Math.cos(r)*b*.16,cy-Math.sin(r)*b*.16],[cx+Math.cos(r)*b*.33,cy-Math.sin(r)*b*.33]],'#ddd',2,[9,6])}T(D.vm||'×1',X+10,Y+b-20,22,'#ddd')}}
 /* sound level, page 20: scale without sound */
 if(D.meter){const n=D.meter.n/2;for(let i=0;i<n;i++){const y=34+i*32;for(const s of [0,1]){const X=s?w-60:24,no=2*i+1+s;if(D.meter.info){box(X,y-13,36,27,6,'#fff',0);T(no,X+18,y+1,22,'#111','center',700)}const x0=s?w-84:84;g.fillStyle='rgba(20,20,20,.55)';s?g.fillRect(w-534,y-8,450,16):g.fillRect(x0,y-8,450,16)}}
  const hr=parseInt(D.meter.head);for(const s of [0,1]){const L=[84+450*(1-hr/60),...(D.meter.point?[533]:[])];for(const q of L){const x=s?w-q:q;line([[x,16],[x,16+n*32]],'#fff',3)}}}
 if(D.tc)T(D.tc,w-34,h-60,34,'#fff','right');
 /* status, page 18 */
 if(D.stat&&!D.menu&&!D.ask){let y=D.meter?60+D.meter.n*16:44;if(D.d3){T(`3D ASSIST - ${D.d3.n} -`,36,y,32);T(`SDI1(L): ${D.fmt}(L)`,36,y+42,32);T(`SDI2(R): ${D.fmt}(R)`,470,y+42,32)}
  else{T(`${D.inp}${D.fmt?'  '+D.fmt:''}`,36,y,40);y+=52;let x=36;for(const t of [D.pp&&'P-P',D.film&&'FILM'].filter(Boolean)){g.font=F(36);const a=g.measureText(t).width+36;box(x,y-24,a,48,8,'#111',0);T(t,x+18,y+2,36);x+=a+14}if(D.lock)key(x,y);if(D.bat)T('DC14.0V',36,y+54,40)}}
 else if(D.lock)key(36,D.menu?40:96);
 if(D.bat&&!D.stat&&!D.menu)T('DC14.0V',36,h-60,40);
 function key(x,y){g.strokeStyle='#ffd34d';g.lineWidth=9;g.beginPath();g.arc(x+74,y,15,0,7);g.stroke();line([[x,y],[x+60,y]],'#ffd34d',9);line([[x+10,y],[x+10,y+16]],'#ffd34d',8);line([[x+28,y],[x+28,y+16]],'#ffd34d',8)}
 /* knobs, page 19 */
 const lab=(t,x,y,c,a=106)=>{box(x,y-19,a,38,8,c);T(t,x+a/2,y+1,t.length>7?20:23,c,'center')};
 if(D.kn&&!D.menu){const K=D.kn,c={w:'#fff',g:'#4dff5a',x:'#777'};if(K.rgb)K.rgb.forEach(([n,v],i)=>{T(v,700+i*124+55,h-88,28,'#fff','center');lab(n,700+i*124,h-46,'#fff',114)});
  else if(K.d3){K.d3.forEach(([n,v],i)=>{const x=640+i*158;if(v!=null&&v!=='')T(v,x+74,h-96,28,K.cur==i&&K.on?c.g:'#fff','center');lab(n,x,h-50,'#fff',148)});if(K.lines!=null)T(K.lines+' Lines',24,h-50,26)}
  else{T(`[${K.n}]`,24,h-96,32);T(K.v,392,h-96,32,'#fff','right');const n=16,f=Math.floor((K.v-K.a)/(K.b-K.a)*n);for(let i=0;i<n;i++)R(24+i*23.5,h-(i<f?72:48),18,i<f?48:24,'#fff');lab('EXIT',470,h-46,'#fff',116);K.items.forEach((p,i)=>p.forEach(([t,s],j)=>lab(t,676+i*146,h-96+j*50,c[s],138)))}}
 if(D.fn&&!D.menu&&!D.kn){const L=D.fn;L.names.forEach((s,i)=>T(`F${i+1}:${s}`,770,h-206+i*46,36));if(L.st)T(L.st,L.names.length?900:w-60,h-60,36,L.st=='INVALID FUNCTION'?'#ff6a5c':'#4dff5a',L.names.length?'center':'right')}
 /* menus, pages 22 and 23 */
 const foot=()=>{const y=h-62;let x=150;for(const [a,b] of [[['MENU'],'EXIT'],[['∨','∧'],'SEL.'],[['ENTER'],'ENTER']]){for(const s of a){g.font=F(32);const m=g.measureText(s).width+18;box(x,y-21,m,42,7,'#fff');T(s,x+m/2,y+1,32,'#fff','center');x+=m+8}T(b,x+4,y+1,32);g.font=F(32);x+=g.measureText(b).width+64}};
 if(D.line){T(D.line,34,h-70,40)}
 else if(D.ask){const A=D.ask;T(`[${A.t}]`,150,150,42);if(A.l)T(A.l,430,310,42);if(A.run)T(A.run,430,420,42);else ['YES','NO'].forEach((s,i)=>{const y=410+i*56;T(s,560,y,42,A.cur==i?'#fff':'#c9c9c9');if(A.cur==i)arrow(525,y)});foot()}
 else if(D.menu){const M=D.menu,n=M.rows.length,st=Math.min(50,560/Math.max(n,11));R(110,14,1060,h-28,'rgba(40,40,42,.62)');T(`[${M.t}]`,170,54,40);M.rows.forEach((r,i)=>{const y=104+i*st*.98,on=i==M.cur,c=on?'#fff':'#c4c4c6',z=Math.min(38,st*.86);if(on&&!M.edit)R(190,y-st*.46,940,st*.92,'rgba(0,0,0,.35)');T(r.n,250+(r.s?34:0),y,z,r.dim?'#77777a':c);if(on)arrow(215,y);if(r.v!=null)T(r.v,r.v=='▼'?1010:1080,y,r.v=='▼'?z*.8:z,on&&M.edit?(M.edit=='b'?'#6f9bff':'#4dff5a'):r.dim?'#77777a':c,r.v=='▼'?'center':'right')});foot()}
 function arrow(x,y){g.fillStyle='#fff';g.beginPath();g.moveTo(x-14,y-14);g.lineTo(x+14,y);g.lineTo(x-14,y+14);g.fill()}
 /* 3D assist, pages 52 to 58: plain grey with L and R */
 function d3(){const Q=D.d3,L='#87898f',Z='#75787f',half=(s,i)=>{R(i*640,204,639,360,i?Z:L);T(s,i*640+320,384,56,'#e8e8e8','center')},v=Q.v;
  if(Q.n=='CONVERGENCE'){R(0,24,w,720,Q.k[1]=='R'?Z:L);T(Q.k[0]=='AUTO'?'L / R':Q.k[1],w/2,h/2,64,'#e8e8e8','center')}
  else if(Q.n=='COLOR'){const s=+Q.k[0]*1280/1920;for(let y=0,a=0;y<720;y+=s,a++)for(let x=0,b=0;x<w;x+=s,b++)R(x,24+y,s,Math.min(s,720-y),(a+b)%2?Z:L)}
  else if(Q.n=='SHIFT'){R(0,24,w,720,L);g.fillStyle='rgba(90,95,108,.5)';g.save();g.beginPath();g.rect(0,24,w,720);g.clip();g.fillRect(Q.k[0]*2/3,24+Q.k[1]*2/3,w,720);g.restore();T('L + R',w/2,h/2,64,'#e8e8e8','center')}
  else if(Q.n=='OVERLAY'){R(0,24,w,720,Q.k[0]=='GRAY'?'#8a8a8a':L);const s=w*.03,o=(Q.k[1]-19)/38*s;for(let x=s/2+o;x<w;x+=s)R(x,24,3,720,Q.k[0]=='GRAY'?'#000':'#fff')}
  else if(Q.n=='ZOOM FOCUS'&&Q.k[1]!='OFF'){R(0,24,w,720,L);T(Q.k[1].endsWith('R')?'R':'L',w/2,h/2,64,'#e8e8e8','center')}
  else{half('L',0);half('R',1);const m=Q.mir;if(m&&m!='OFF'){T(m,960,450,30,'#e8e8e8','center')}
   if(Q.n=='COMPARISON')for(const i of [0,1]){g.fillStyle='rgba(255,255,255,.28)';g.fillRect(i*640+96,258,448,252)}
   if(Q.n=='VERTICAL')for(const y of [Q.k[1],Q.k[2]]){R(0,y,w,1.5,'#fff');R(0,y+3,w,1.5,'#fff')}}}
};
