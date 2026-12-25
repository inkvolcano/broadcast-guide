/* Display of the PTX-3: 2 lines of 8 characters of 5 x 5 dots. Texts, places and dots after figures 1-5 to 1-12 of the manual and the photo of the unit. */
const LF={' ':'0,0,0,0,0',T:'31,4,4,4,4',V:'17,17,17,10,4',0:'14,19,21,25,14',1:'4,12,4,4,14',2:'30,1,6,8,31',3:'30,1,14,1,30',4:'17,17,31,1,1',5:'31,16,30,1,30',6:'6,8,30,17,14',7:'31,1,2,4,4',8:'14,17,14,17,14',9:'14,17,15,2,12',A:'14,17,31,17,17',B:'30,17,30,17,30',C:'15,16,16,16,15',D:'30,17,17,17,30',E:'31,16,30,16,31',F:'31,16,30,16,16',G:'15,16,19,17,15',H:'17,17,31,17,17',I:'14,4,4,4,14',L:'16,16,16,16,31',M:'17,27,21,17,17',N:'17,25,21,19,17',O:'14,17,17,17,14',P:'30,17,30,16,16',R:'30,17,30,18,17',S:'15,16,14,1,30',U:'17,17,17,17,14',X:'17,10,4,10,17',Z:'31,2,4,8,31','.':'0,0,0,0,4','<':'2,6,14,6,2','>':'8,12,14,12,8',a:'12,2,14,18,15',b:'16,16,28,18,28',c:'0,14,16,16,14',d:'2,2,14,18,14',u:'0,18,18,18,14',v:'0,17,17,10,4'};
const TUN=['NORMAL','GRP a','GRP b','GRP c','GRP d','GRP u','GRP v'],COM=['   IFB','MODE 6','   100','   200','MODE 3','   400'],SET=['   EXIT',' TUNING',' COMPAT','ROLLOFF'],GL=' abcduv';
const ptxMHz=f=>(614.4+f/10),ptxTV=f=>Math.floor((ptxMHz(f)-470+1e-6)/6)+14;
/* s: p 0 off, 1 tune, 2 xmit; w window 0 main, 1 frequency, 2 gain, 3 setup, 4 tuning, 5 compat, 6 rolloff; f channel; g gain; m setup line; t, c, r settings; a sound 0 none, 1 normal, 2 too loud; ug user groups; bl blink */
function ptxDots(s){const D=Array.from({length:12},()=>Array(48).fill(0)),dot=(x,y)=>{if(D[y]&&x>=0&&x<48)D[y][x]=1},ch=(c,x,y)=>LF[c]?.split(',').forEach((r,j)=>{for(let i=0;i<5;i++)if(r>>(4-i)&1)dot(x+i,y+j)}),ln=(t,y)=>[...t].forEach((c,i)=>ch(c,i*6,y)),art=(r,x,y)=>r.forEach((t,j)=>[...t].forEach((c,i)=>c=='#'&&dot(x+i,y+j)));
 const Tt=()=>{if(s.p==1&&s.bl!==0)art(['###','.#.','.#.'],0,8)},N={0:['###','#.#','#.#','#.#','###'],1:['.#.','.#.','.#.','.#.','.#.'],2:['###','..#','###','#..','###'],3:['###','..#','###','..#','###'],4:['#.#','#.#','###','..#','..#'],5:['###','#..','###','..#','###'],6:['###','#..','###','#.#','###'],7:['###','..#','..#','..#','..#'],8:['###','#.#','###','#.#','###'],9:['###','#.#','###','..#','###'],C:['###','#..','#..','#..','###']};
 const meter=()=>{const n=(t,x)=>[...t].forEach((c,i)=>art(N[c],x+i*4,7));for(const x of [14,30,46]){dot(x,3);dot(x,4)}art(['##'],10,9);n('40',13);art(['##'],26,9);n('20',29);n(s.a==2?'C':'0',45);const e=s.a==2?46:s.a==1?27:0;for(let x=14;x<=e;x++){dot(x,s.w==2?0:1);dot(x,s.w==2?1:2);if(s.a==2)dot(x,s.w==2?2:0)}};
 if(!s.p)return D;
 if(s.w==0){meter();if(s.p==2)art(['..#####..','.#.....#.','#..###..#','..#...#..','....#....','.........','..#####..','...#.#...','....#....','....#....','....#....'],0,0);else Tt()}
 if(s.w==1){const h=s.f.toString(16).toUpperCase().padStart(2,'0'),G=GL[s.t];ln('TV'+ptxTV(s.f),0);if(G!=' '&&(s.bl!==0||(s.t>4&&s.ug[s.t-5].includes(s.f))))ch(G,30,0);ln('      '+h,0);ln(' '+ptxMHz(s.f).toFixed(3),6);Tt()}
 if(s.w==2){meter();[...String(Math.abs(s.g)).padStart(2,'0')].forEach((c,i)=>art(N[c],2+i*4,0));Tt()}
 if(s.w==3){ln('<SETUP',0);ln(SET[s.m]+'>',6)}
 if(s.w==4){ln('<TUNING',0);ln(' '+TUN[s.t],6)}
 if(s.w==5){ln('<COMPAT',0);ln(' '+COM[s.c],6)}
 if(s.w==6){ln('<ROLLOFF',0);ln(s.r?'  35 HZ':'  50 HZ',6)}
 return D}
const PTX0={p:1,w:1,f:128,g:0,m:0,t:0,c:0,r:0,a:0,ug:[[],[]]};
function ptxLCD(g,w,h,s){const on=s.p>0;if(!on)g.fillStyle='#4e5622';else{const l=g.createLinearGradient(0,0,w,0);l.addColorStop(0,'#e3ea14');l.addColorStop(.18,'#a9b52c');l.addColorStop(.82,'#a9b52c');l.addColorStop(1,'#e0e818');g.fillStyle=l}g.fillRect(0,0,w,h);const x0=w*.0745,y0=h*.196,px=w*.0173,py=h*.0617;g.fillStyle='#37300f';ptxDots(s).forEach((r,y)=>r.forEach((v,x)=>v&&g.fillRect(x0+x*px,y0+y*py,px*.88,py*.92)))}
