/* V-1HD: what the monitors on OUTPUT and PREVIEW show, how a menu page looks, and which buttons and lights are lit. Used by the 3D model and the practice panel.
   Multi-view and level meter: Owner's Manual page 15. Menu pages: the pictures on pages 11 to 29. Wipe patterns: the drawings on page 37. Lights: pages 6, 7, 13, 15 to 20 and 34. */
{
const C={off:'#a9acaf',white:'#f4f5f5',blue:'#2f7bff',lit:'#fffbe8',dark:'#7d8083',wred:'#ff8f92',RED:'#ff4040',GREEN:'#00c94a',YELLOW:'#ffd52b',BLUE:'#2f7bff',PURPLE:'#a45cff','L.BLUE':'#48d3f5',WHITE:'#f4f5f5'};
/* A, B = picture chosen on each row. ab = A/B mode, side = row on the output, t = progress towards the other row. f = place of the fader, 0 = A, 1 = B. on = ON buttons, fx = their effects, ka and kb = the two knobs, -1 to 1 */
const start=()=>({pw:1,A:1,B:2,ab:1,side:0,t:0,f:0,busy:0,pat:'WIPE',wp:'V-RIGHT/s',mix:'MIX',on:[0,0],fx:['COLORPASS','FLIP'],ka:0,kb:0,fd:0,fl:'BLACK',fr:'WHITE',frz:[0,0,0,0],fsel:0,fon:0,sync:0,menu:'',mem:1,flash:0,hdcp:0,po:'MULTI-VIEW',
 pgmc:'RED',pstc:'GREEN',inl:1,trl:1,trn:[1,1],lm:'LOWER R',bw:10,bc:'RED',pin:[[100,100,0,0],[100,100,0,0]],bar:0,beat:0,fol:0});
const HUE=[8,205,40,285],COL={WHITE:'#fff',GRAY:'#808080',YELLOW:'#ff0',GREEN:'#0f0',RED:'#f00',BLUE:'#00f',BLACK:'#000'},comp=e=>/KEY|PinP|SPLIT/.test(e);
/* a plain tile with the number of the input stands in for every picture */
function tile(g,x,y,w,h,S,n){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const c=HUE[n-1];g.fillStyle=`hsl(${c} 34% 36%)`;g.fillRect(x,y,w,h);g.fillStyle=`hsl(${c} 34% 46%)`;g.beginPath();g.moveTo(x,y+h);g.lineTo(x+w*.38,y+h*.36);g.lineTo(x+w*.62,y+h*.7);g.lineTo(x+w*.78,y+h*.5);g.lineTo(x+w,y+h);g.fill();
 g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${h*.16}px Barlow,Arial,sans-serif`;g.fillText('Input '+n,x+w/2,y+h*.28);if(S.frz[n-1]){g.font=`600 ${h*.1}px Barlow,Arial`;g.fillText('frozen',x+w/2,y+h*.45)}g.restore()}
function strip(g,x,y,w,h,t){g.save();g.font=`700 ${h*.085}px Barlow,Arial`;g.textAlign='center';g.textBaseline='middle';const m=g.measureText(t).width+h*.1,Y=y+h*.72;g.fillStyle='#fff';g.fillRect(x+w/2-m/2,Y-h*.07,m,h*.14);g.fillStyle='#111';g.fillText(t,x+w/2,Y+h*.005);g.restore()}
/* row q with its effect */
function bus(g,x,y,w,h,S,q){const o=1-q,n=[S.A,S.B],e=S.fx[q],other=S.on[o]&&comp(S.fx[o]);if(!S.on[q]||other){tile(g,x,y,w,h,S,n[q]);return}
 if(!comp(e)){tile(g,x,y,w,h,S,n[q]);strip(g,x,y,w,h,e);return}
 if(/KEY/.test(e)){tile(g,x,y,w,h,S,n[o]);strip(g,x,y,w,h,`${e}: Input ${n[q]} on top`);return}
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 if(/PinP/.test(e)){const [ch,cv,vh,vv]=S.pin[q],k=1/+e.slice(-1),fw=w*k,fh=h*k,W=fw*ch/100,H=fh*cv/100,cx=x+w/2+S.ka*(w-W)/2,cy=y+h/2+S.kb*(h-H)/2;tile(g,x,y,w,h,S,n[o]);g.save();g.beginPath();g.rect(cx-W/2,cy-H/2,W,H);g.clip();g.fillStyle='#000';g.fill();tile(g,cx-fw/2+fw*vh/100,cy-fh/2+fh*vv/100,fw,fh,S,n[q]);g.restore();if(S.bw){g.strokeStyle=COL[S.bc];g.lineWidth=Math.max(1,S.bw*w/900);g.strokeRect(cx-W/2,cy-H/2,W,H)}}
 else{const V=/-V/.test(e),st=/S$/.test(e);[[S.A,0,S.ka],[S.B,1,S.kb]].forEach(([s,i,k])=>{const X=V?x+i*w/2:x,Y=V?y:y+i*h/2,W=V?w/2:w,H=V?h:h/2;g.save();g.beginPath();g.rect(X,Y,W,H);g.clip();if(st){g.translate(X,Y);g.scale(W/w,H/h);tile(g,0,0,w,h,S,s)}else tile(g,V?X-w/4+k*w/4:X,V?Y:Y-h/4+k*h/4,w,h,S,s);g.restore()})}
 g.restore()}
/* part of the picture that the next video has taken over, as drawn on page 37 */
function area(g,x,y,w,h,p,k){const a=p*w,b=p*h,R=(...r)=>g.rect(...r);g.beginPath();
 if(k=='H-DOWN')R(x,y,w,b);else if(k=='H-UP')R(x,y+h-b,w,b);else if(k=='V-RIGHT')R(x,y,a,h);else if(k=='V-LEFT')R(x+w-a,y,a,h);else if(k=='V-IN'){R(x,y,a/2,h);R(x+w-a/2,y,a/2,h)}else if(k=='V-OUT')R(x+(w-a)/2,y,a,h);else if(k=='H-IN'){R(x,y,w,b/2);R(x,y+h-b/2,w,b/2)}else if(k=='H-OUT')R(x,y+(h-b)/2,w,b);
 else if(k=='R-DOWN')R(x,y,a,b);else if(k=='L-DOWN')R(x+w-a,y,a,b);else if(k=='R-UP')R(x,y+h-b,a,b);else if(k=='L-UP')R(x+w-a,y+h-b,a,b);
 else{const nx=5,ny=k=='BLOCK'?4:7.5,cw=w/nx,ch=h/ny;if(k!='H-GRID')for(let i=0;i<=nx;i++)R(x+i*cw-cw*p/2,y,cw*p,h);if(k=='H-GRID')for(let i=0;i<8;i++)R(x,y+(i+.5)*ch-ch*p/2+ch*.3,w,ch*p);if(k=='BLOCK')for(let j=0;j<=ny;j++)R(x,y+j*ch-ch*p/2,w,ch*p)}}
function pgm(g,x,y,w,h,S){if(S.bar){g.fillStyle='#000';g.fillRect(x,y,w,h);strip(g,x,y-h*.2,w,h,'COLOR BAR OUTPUT is on');return}
 if(S.flood){g.fillStyle=COL[S.flood];g.fillRect(x,y,w,h);return}
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();bus(g,x,y,w,h,S,S.side);
 if(S.t>0){const W=Math.ceil(w),H=Math.ceil(h),o=document.createElement('canvas');o.width=W;o.height=H;bus(o.getContext('2d'),0,0,W,H,S,1-S.side);if(S.pat=='MIX'){g.globalAlpha=S.t;g.drawImage(o,x,y,w,h)}else{const [k,s]=S.wp.split('/'),N=s?7:1,d=s?.16:0;for(let i=0;i<N;i++){const p=S.t*(1+d)-(N>1?d*i/(N-1):0);if(p<=0)continue;g.save();area(g,x,y,w,h,Math.min(1,p),k);g.clip();g.globalAlpha=(i+1)/N;g.drawImage(o,x,y,w,h);g.restore()}}}
 g.restore();const v=S.fd<0?S.fl:S.fr,a=Math.abs(S.fd);if(a&&!/^AUDIO/.test(v)){g.save();g.globalAlpha=a;g.fillStyle=/^BL/.test(v)?'#000':'#fff';g.fillRect(x,y,w,h);g.restore()}}
const MF='"M PLUS 1 Code","DejaVu Sans Mono",Menlo,Consolas,monospace';
/* the level meter as pictured on page 15. There is no sound here, so the bars stay empty */
function meter(g,w,h,S){if(S.lm=='OFF')return;const W=w*.205,H=h*.13,c=/L$|LEFT/.test(S.lm)?.015:/R$|RIGHT/.test(S.lm)?.78:.3975,r=/^LOWER/.test(S.lm)?.84:/^UPPER/.test(S.lm)?.03:.435,x=w*c,y=h*r,u=W/206;g.save();g.translate(x,y);g.scale(u,u);g.fillStyle='rgba(78,77,75,.92)';g.fillRect(0,0,206,77);g.fillStyle='#f1f2f2';g.font=`600 10px ${MF}`;g.textAlign='center';g.textBaseline='middle';
 ['IN1','IN2','IN3','IN4','AUD','MIC','OUT'].forEach((n,i)=>{const X=i<6?2+i*26:182;g.fillStyle='#f1f2f2';g.fillText(n,X+11,7);g.fillStyle='#6d6b6b';g.fillRect(X,16,10,19);g.fillRect(X+13,16,10,19);g.fillStyle='#5a5856';g.fillRect(X,35,10,29);g.fillRect(X+13,35,10,29);if(S.fol&&i<4){g.fillStyle='#f1f2f2';g.fillText('A.F',X+11,71)}});g.restore()}
const next=S=>1-S.side,src=(S,q)=>q?S.B:S.A;
function output(g,w,h,S){g.fillStyle='#000';g.fillRect(0,0,w,h);if(S.pw)pgm(g,0,0,w,h,S)}
function preview(g,w,h,S){g.fillStyle='#000';g.fillRect(0,0,w,h);if(!S.pw)return;if(S.po=='OUTPUT')pgm(g,0,0,w,h,S);else if(S.po=='PREVIEW')bus(g,0,0,w,h,S,next(S));
 else{for(let n=1;n<5;n++)tile(g,(n-1)%2*w/2,n>2?h/2:0,w/2,h/2,S,n);for(const [q,c] of [[next(S),'#1fdc45'],[S.side,'#ff2a22']]){const n=src(S,q),t=h*.012;if(q!=S.side&&n==src(S,S.side))continue;g.strokeStyle=c;g.lineWidth=t;g.strokeRect((n-1)%2*w/2+t/2,(n>2?h/2:0)+t/2,w/2-t,h/2-t)}}meter(g,w,h,S)}
/* one menu page: 32 characters wide, a title and 8 lines, white on grey, the chosen line inverted. M = {title, page, rows:[{t, v, cur, info}]} */
function menu(g,M){const BG='#646260',FG='#fbfbfb',cw=32,rh=65,x0=20;g.fillStyle=BG;g.fillRect(0,0,1064,593);g.textBaseline='middle';
 const put=(s,c,y,f)=>{g.fillStyle=f;g.textAlign='center';g.font=`600 58px ${MF}`;[...String(s)].forEach((q,i)=>{if(q==' ')return;const X=x0+(c+i)*cw+cw/2;if(q=='⤒'){g.fillRect(X-11,y-16,22,4);g.beginPath();g.moveTo(X,y-9);g.lineTo(X+13,y+15);g.lineTo(X-13,y+15);g.fill();return}if(q=='◂'||q=='▸'){const d=q=='◂'?1:-1;g.beginPath();g.moveTo(X-13*d,y+2);g.lineTo(X+12*d,y-13);g.lineTo(X+12*d,y+17);g.fill();return}if(q=='0')q='O';const m=g.measureText(q).width;g.save();g.translate(X,y);if(m>cw)g.scale(cw/m,1);g.fillText(q,0,3);g.restore()})};
 put(M.title,0,36,FG);const pg=`(${M.page})`;put(pg,32-pg.length,36,FG);
 M.rows.forEach((r,i)=>{const y=rh*(i+1)+36,f=r.cur?BG:FG;if(r.cur){g.fillStyle=FG;g.fillRect(x0-2,y-32,1028,64)}put(r.t,0,y,f);if(!r.info)put('=',20,y,f);put(r.v??'',22,y,f)})}
/* colour of every button and light. A second colour means it blinks between the two */
function lights(S){if(!S||S.A==null)S={...start(),...S};const L={},P=S.pw,z=(k,v)=>L[k]=P?v:C.dark,o=C.off,led='#9da0a2',on=(k,v,c)=>L[k]=P&&v?c:led,R='#ff3a30',G='#4be06a';
 for(let n=1;n<5;n++){const w=S.inl?C.white:o,l=q=>src(S,q)==n?(q==S.side?C[S.pgmc]:C[S.pstc]):w,m=k=>S.flash||S.mem==k?C.blue:o;z('a'+n,S.menu=='mem'?m(n):S.menu=='audio'?o:S.fsel?[C.RED,o]:l(0));z('b'+n,S.menu=='mem'?m(n+4):S.menu=='audio'?o:l(1))}
 z('ona',S.on[0]?C.GREEN:o);z('onb',S.on[1]?C.GREEN:o);z('freeze',S.fon?C.lit:o);z('mem',S.menu=='mem'?C.lit:o);z('audio',S.menu=='audio'?C.lit:o);z('bpm',S.menu=='setup'?C.lit:o);z('sync',S.sync?C.wred:o);z('wipe',S.pat=='WIPE'?C.GREEN:o);z('mix',S.pat=='MIX'?C.lit:o);z('cut',S.pat=='CUT'?C.lit:o);z('tra',S.trl&&S.trn[0]?C.white:o);z('trb',S.trl&&S.trn[1]?C.white:o);
 on('l_bpm',S.beat,G);L.l_aud=led;L.l_hdcp=P&&S.hdcp?[R,led]:led;L.l_blk=P&&S.fd<0?[R,led]:led;L.l_wht=P&&S.fd>0?[R,led]:led;return L}
window.V1H={start,output,preview,menu,lights,C,comp,src};
}
