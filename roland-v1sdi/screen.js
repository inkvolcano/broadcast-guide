/* V-1SDI: what the monitors on PGM, PVW and MULTI-VIEW show, how a menu page looks, and which buttons and lights are lit. Used by the 3D model and the practice panel.
   Multi-view, names, borders, level meter and the look of the menu: Owner's Manual pages 11 to 30 and the two screen pictures on Roland's product page. Wipe patterns: the drawings on page 33. Lights: pages 6, 7, 13, 16 to 21, 25, 26 and 30 of that manual and page 3 of the Reference Manual. */
{
const C={off:'#a9acaf',white:'#f4f5f5',lit:'#fffbe8',dark:'#7d8083',RED:'#ff2a24',GREEN:'#00c94a',YELLOW:'#ffd52b',BLUE:'#2f7bff',PURPLE:'#a45cff','L.BLUE':'#48d3f5',WHITE:'#f4f5f5'};
/* A, B = picture chosen on each row. ab = A/B mode, side = row on the output, t = progress towards the other row, f = place of the fader, 0 = A, 1 = B.
   comp = lit composition button (PinP, SPLIT or none), pt = what each one makes, ins = how far the inset is in view, dk = the same for DSK, c1 and c2 = the CONTROL knobs, -1 to 1 */
const start=()=>({pw:1,A:1,B:2,ab:0,side:0,t:0,f:0,busy:0,pat:'MIX',wp:'V-RIGHT',mix:'MIX',comp:'',pt:{PinP:'PinP 1/4',SPLIT:'SPLIT-VS'},ins:0,c1:0,c2:0,key:0,dsk:0,dk:0,dsrc:'INPUT4',dtype:'BLU-C.KEY',dmix:255,fd:0,fa:'V & A',frz:[0,0,0,0],fsel:0,fon:0,still:0,stl:0,dip:0,menu:'',mh:0,mem:1,flash:0,lk:0,hdcp:0,
 pvw:'PST',mv:'MULTI-VIEW',ch3:'SDI 3',pgmc:'RED',pstc:'GREEN',inl:1,dkl:1,aul:1,alloff:0,lab:1,tal:1,lm:'LOWER',bw:3,bc:'WHITE',bar:0,fol:[0,0,0,0]});
const HUE=[8,205,40,285],COL={WHITE:'#fff',GRAY:'#808080',YELLOW:'#ff0',GREEN:'#0f0',RED:'#f00',BLUE:'#00f',BLACK:'#000'},src=(S,q)=>q?S.B:S.A,type=S=>S.comp?S.pt[S.comp]:'';
const F='Barlow,Arial,sans-serif';
/* a plain tile with the number of the input stands in for every picture */
function tile(g,x,y,w,h,S,n,t){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const c=HUE[n-1];g.fillStyle=`hsl(${c} 34% 36%)`;g.fillRect(x,y,w,h);g.fillStyle=`hsl(${c} 34% 46%)`;g.beginPath();g.moveTo(x,y+h);g.lineTo(x+w*.38,y+h*.36);g.lineTo(x+w*.62,y+h*.7);g.lineTo(x+w*.78,y+h*.5);g.lineTo(x+w,y+h);g.fill();
 g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${h*.16}px ${F}`;g.fillText('Input '+n,x+w/2,y+h*.28);const q=t||(S.frz[n-1]?'frozen':'');if(q){g.font=`600 ${h*.1}px ${F}`;g.fillText(q,x+w/2,y+h*.45)}g.restore()}
function strip(g,x,y,w,h,t,k=.72){g.save();g.font=`700 ${h*.075}px ${F}`;g.textAlign='center';g.textBaseline='middle';const m=g.measureText(t).width+h*.1,Y=y+h*k;g.fillStyle='#fff';g.fillRect(x+w/2-m/2,Y-h*.065,m,h*.13);g.fillStyle='#111';g.fillText(t,x+w/2,Y+h*.005);g.restore()}
/* the inset: its place follows the CONTROL knobs */
function inset(g,x,y,w,h,S,n,a=1){const k=1/+type(S).slice(-1),W=w*k,H=h*k,X=x+(w-W)*(S.c1+1)/2,Y=y+(h-H)*(S.c2+1)/2;g.save();g.globalAlpha=a;tile(g,X,Y,W,H,S,n);if(S.bw){g.strokeStyle=COL[S.bc];g.lineWidth=Math.max(1,S.bw*w/900);g.strokeRect(X,Y,W,H)}g.restore()}
/* row q with the composition */
function scene(g,x,y,w,h,S,q){const e=type(S),a=src(S,q),b=src(S,1-q);if(e=='QUAD'){for(let n=1;n<5;n++)tile(g,x+(n-1)%2*w/2,y+(n>2?h/2:0),w/2,h/2,S,n);return}
 if(/^SPLIT/.test(e)){const V=/-V/.test(e),st=/S$/.test(e);[[a,0,S.c1],[b,1,S.c2]].forEach(([s,i,k])=>{const X=V?x+i*w/2:x,Y=V?y:y+i*h/2,W=V?w/2:w,H=V?h:h/2;g.save();g.beginPath();g.rect(X,Y,W,H);g.clip();if(st){g.translate(X,Y);g.scale(W/w,H/h);tile(g,0,0,w,h,S,s)}else tile(g,V?X-w/4+k*w/4:X,V?Y:Y-h/4+k*h/4,w,h,S,s);g.restore()});return}
 tile(g,x,y,w,h,S,a);if(e&&S.ins>0)inset(g,x,y,w,h,S,b,S.ins)}
/* part of the picture that the next video has taken over, as drawn on page 33 */
function area(g,x,y,w,h,p,k){const a=p*w,b=p*h,R=(...r)=>g.rect(...r);g.beginPath();
 if(k=='H-DOWN')R(x,y,w,b);else if(k=='H-UP')R(x,y+h-b,w,b);else if(k=='V-RIGHT')R(x,y,a,h);else if(k=='V-LEFT')R(x+w-a,y,a,h);else if(k=='V-IN'){R(x,y,a/2,h);R(x+w-a/2,y,a/2,h)}else if(k=='V-OUT')R(x+(w-a)/2,y,a,h);else if(k=='H-IN'){R(x,y,w,b/2);R(x,y+h-b/2,w,b/2)}else if(k=='H-OUT')R(x,y+(h-b)/2,w,b);
 else if(k=='R-DOWN')R(x,y,a,b);else if(k=='L-DOWN')R(x+w-a,y,a,b);else if(k=='R-UP')R(x,y+h-b,a,b);else if(k=='L-UP')R(x+w-a,y+h-b,a,b);
 else{const nx=5,ny=k=='BLOCK'?4:7.5,cw=w/nx,ch=h/ny;if(k!='H-GRID')for(let i=0;i<=nx;i++)R(x+i*cw-cw*p/2,y,cw*p,h);if(k=='H-GRID')for(let i=0;i<8;i++)R(x,y+(i+.5)*ch-ch*p/2+ch*.3,w,ch*p);if(k=='BLOCK')for(let j=0;j<=ny;j++)R(x,y+j*ch-ch*p/2,w,ch*p)}}
const black=(g,x,y,w,h)=>{g.fillStyle='#000';g.fillRect(x,y,w,h)};
function pgm(g,x,y,w,h,S){if(S.dip){black(g,x,y,w,h);return}if(S.bar){black(g,x,y,w,h);strip(g,x,y,w,h,'COLOR BAR OUTPUT is on',.5);return}
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();if(S.stl&&S.still)tile(g,x,y,w,h,S,4,'still image');else{scene(g,x,y,w,h,S,S.side);
 if(S.t>0&&!S.comp){const W=Math.ceil(w),H=Math.ceil(h),o=document.createElement('canvas');o.width=W;o.height=H;scene(o.getContext('2d'),0,0,W,H,S,1-S.side);if(S.pat=='MIX'){g.globalAlpha=S.t;g.drawImage(o,x,y,w,h)}else{const [k,s]=S.wp.split('/'),N=s?7:1,d=s?.16:0;for(let i=0;i<N;i++){const p=S.t*(1+d)-(N>1?d*i/(N-1):0);if(p<=0)continue;g.save();area(g,x,y,w,h,Math.min(1,p),k);g.clip();g.globalAlpha=(i+1)/N;g.drawImage(o,x,y,w,h);g.restore()}}}}
 if(S.dk>0){g.globalAlpha=S.dk*S.dmix/255;strip(g,x,y,w,h,`DSK: ${S.dsrc=='STILL'?S.still?'still image':'no still image yet':'Input '+S.dsrc.slice(-1)} on top, ${{WHT:'white',BLK:'black',GRN:'green',BLU:'blue'}[S.dtype.slice(0,3)]} cut out`,.86)}
 g.restore();const a=Math.abs(S.fd);if(a&&(S.fa=='VIDEO'||S.fa=='V & A'||S.fa=='BLACK / A'&&S.fd<0)){g.save();g.globalAlpha=a;g.fillStyle=S.fd<0?'#000':'#fff';g.fillRect(x,y,w,h);g.restore()}}
/* the picture that comes next. With an inset chosen, that inset on black (page 23) */
function pst(g,w,h,S){if(/^PinP/.test(type(S))){black(g,0,0,w,h);inset(g,0,0,w,h,S,src(S,1-S.side));return}tile(g,0,0,w,h,S,src(S,1-S.side))}
const MF='"M PLUS 1 Code","DejaVu Sans Mono",Menlo,Consolas,monospace';
/* the level meter as on Roland's screen picture. There is no sound here, so the bars stay unlit */
function meter(g,w,h,S){const u=w/1500;g.save();g.translate(w*.391,h*(S.lm=='UPPER'?.02:.868));g.scale(u,u);g.textAlign='center';g.textBaseline='middle';g.font=`700 12px ${MF}`;
 ['IN1','IN2','IN3','IN4','AUD','MIC','OUT'].forEach((n,i)=>{const X=i<6?2+i*25:176;g.fillStyle='#f1f2f2';g.fillText(n,X+10,6);for(const d of [0,11])for(let j=0;j<7;j++){g.fillStyle=j<1?'#5a1512':j<4?'#4e4712':'#123d18';g.fillRect(X+d,15+j*9,9.5,8)}if(i<4&&S.fol[i]){g.fillStyle='#f1f2f2';g.fillText('A.F',X+10,86)}});g.restore()}
function multi(g,w,h,S,M){for(let n=1;n<5;n++)tile(g,(n-1)%2*w/2,n>2?h/2:0,w/2,h/2,S,n);if(S.tal)for(const [q,c] of [[1-S.side,'#0be01b'],[S.side,'#ff1c10']]){const n=src(S,q),t=h*.008;if(q!=S.side&&n==src(S,S.side))continue;g.strokeStyle=c;g.lineWidth=t;g.strokeRect((n-1)%2*w/2+t/2,(n>2?h/2:0)+t/2,w/2-t,h/2-t)}
 if(S.lab&&!M)['SDI 1','SDI 2',S.ch3,'HDMI4'].forEach((t,i)=>{const X=w*(.25+i%2*.5),Y=h*(i>1?.955:.457),W=w*.083,H=h*.05;g.fillStyle='#8b8d8e';g.fillRect(X-W/2,Y-H/2,W,H);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${h*.049}px ${MF}`;g.fillText(t,X,Y+h*.004)})}
function out(g,w,h,S){if(!S.pw){black(g,0,0,w,h);return}if(S.hdcp){black(g,0,0,w,h);strip(g,0,0,w,h,'No SDI picture while HDCP is on',.5);return}pgm(g,0,0,w,h,S)}
function pvw(g,w,h,S){black(g,0,0,w,h);if(!S.pw)return;if(S.hdcp||S.pvw=='PGM')return out(g,w,h,S);S.pvw=='PST'?pst(g,w,h,S):multi(g,w,h,{...S,lab:0,tal:0})}
function mview(g,w,h,S,M){black(g,0,0,w,h);if(!S.pw)return;if(S.mv=='PGM')pgm(g,0,0,w,h,S);else if(S.mv=='PST')pst(g,w,h,S);else multi(g,w,h,S,M);if(S.lm!='OFF'&&!M)meter(g,w,h,S);if(M){g.save();g.translate(w*48/1500,h*40/843);const k=w*822/1500/1096;g.scale(k,k);menu(g,M);g.restore()}}
/* one menu page, 1096 x 616: 32 characters wide, a title and 8 lines, white on see-through black, the chosen line inverted. M = {title, page, rows:[{t, v, cur, info, h}]} */
function menu(g,M,solid){const FG='#fff',cw=32,rh=65.3,x0=36,y0=49;g.fillStyle=solid?'#23262a':'rgba(10,12,16,.72)';g.fillRect(0,0,1096,616);g.textBaseline='middle';
 const put=(s,c,y,f)=>{g.fillStyle=f;g.textAlign='center';g.font=`600 54px ${MF}`;[...String(s)].forEach((q,i)=>{if(q==' ')return;const X=x0+(c+i)*cw+cw/2,m=g.measureText(q).width;g.save();g.translate(X,y);if(m>cw)g.scale(cw/m,1);g.fillText(q,0,3);g.restore()})};
 put(M.title,0,y0,FG);const pg=`(${M.page})`;put(pg,32-pg.length,y0,FG);
 M.rows.forEach((r,i)=>{const y=rh*(i+1)+y0,f=r.cur?'#14171a':FG;if(r.cur){g.fillStyle='#fff';g.fillRect(x0-4,y-31,1028,62)}put(r.t,0,y,f);if(r.h)return;if(!r.info)put('=',20,y,f);put(r.v??'',22,y,f)})}
/* colour of every button and light. A second colour means it blinks between the two */
function lights(S){if(!S||S.A==null||!S.pt)S={...start(),...S};const L={},P=S.pw&&!S.alloff,o=S.pw?C.off:C.dark,z=(k,v)=>L[k]=P?v:o,led='#8593a1',on=(k,v)=>L[k]=P&&v||led;
 for(let n=1;n<5;n++){const w=S.inl?C.white:o,l=q=>src(S,q)==n?(q==S.side?C[S.pgmc]:C[S.pstc]):w,m=k=>S.flash||S.mem==k?C.BLUE:o;z('a'+n,S.mh?m(n):S.fsel?[C.RED,o]:l(0));z('b'+n,S.mh?m(n+4):l(1))}
 z('pinp',S.comp=='PinP'?C.GREEN:o);z('split',S.comp=='SPLIT'?C.lit:o);z('key',S.key?C.lit:o);z('wipe',S.pat=='WIPE'?C.lit:o);z('mix',S.pat=='MIX'?C.GREEN:o);z('cut',S.pat=='CUT'?C.lit:o);z('dsk',S.dsk&&S.dkl?C.RED:o);z('auto',S.aul?S.busy?[C.white,o]:C.white:o);z('freeze',S.fon||S.stl?C.lit:o);z('mem',S.mh?C.lit:o);z('setup',S.menu=='setup'?C.lit:o);z('audio',S.menu=='audio'?C.lit:o);
 on('l_set',S.lk&&'#fff');on('l_aud',0);on('l_hdcp',S.hdcp&&'#fff');on('l_blk',S.fd<0&&['#fff',led]);on('l_wht',S.fd>0&&S.fa!='BLACK / A'&&['#fff',led]);return L}
window.V1S={start,out,pvw,mview,menu,lights,C,src,type};
}
