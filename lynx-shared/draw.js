/* Draws the printed top of a yellobrik from its traced outlines. The names of the maker are written in a plain font. */
function BrikDraw(x,w,t,o={}){const q=w/t.p[0],m=w/t.W,A='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ+-',I={};[...A].forEach((c,i)=>I[c]=i);
 const h=t.p[1]*q,YL='#fbd90f',BK='#2f2d2e';x.fillStyle=YL;x.fillRect(0,0,w,h);
 if(!t.path){t.path=[];for(const[k,c]of[['w','#fff'],['r','#c8323a'],['b','#2272c8'],['k',BK]].filter(v=>t[v[0]])){const s=t[k],P=new Path2D;let i=0,X=0,Y=0;const n=()=>{let v=0,b=0,d;do{d=I[s[i++]];v|=(d&31)<<b;b+=5}while(d&32);return v&1?~(v>>1):v>>1};while(i<s.length){const N=n();for(let j=0;j<N;j++){X+=n();Y+=n();j?P.lineTo(X,Y):P.moveTo(X,Y)}P.closePath()}t.path.push([c,P])}}
 x.save();x.scale(q,q);for(const[c,P]of t.path){x.fillStyle=c;x.fill(P,'evenodd')}x.restore();
 x.fillStyle=YL;x.fillRect(0,h-.75*m,w,.75*m); // no print reaches the front edge; hides traces of the folded edge
 // txt: very small print written as text: [text, middle x, baseline y, width in mm]
 for(const[s0,X,Y,L]of t.txt||[]){x.fillStyle=BK;x.textAlign='center';x.textBaseline='alphabetic';x.font='400 100px Arial,Helvetica,sans-serif';x.font='400 '+L*m/x.measureText(s0).width*100+'px Arial,Helvetica,sans-serif';x.fillText(s0,X*m,Y*m)}
 // r: the word runs upwards
 for(const[k,X,Y,W,H,d,r]of t.logo||[])if(r){x.save();x.translate(X*m,(Y+H)*m);x.rotate(-Math.PI/2);BrikWord(x,k,0,0,H*m,W*m,d);x.restore()}else BrikWord(x,k,X*m,Y*m,W*m,H*m,d)}
function BrikWord(x,k,X,Y,W,H,d,c){const L=k=='y'?[['yellobrik',c||(d?'#fbd90f':'#2f2d2e'),'900 ',.985]]:W/H>9.5||1?[['LYNX',d?'#fff':'#2f2d2e','900 ',.36],['Technik',d?'#fff':'#2f2d2e','400 ',.42],['AG','#c8323a','900 ',.18]]:0,ag=k=='L'||k!='n'&&H*8.6<W;const T=(k=='l'||k=='n')&&!ag?[['LYNX',L[0][1],'900 ',.45],['Technik',L[1][1],'400 ',.53]]:L;
 const px=k=='y'?H/.93:H/.73;x.textAlign='left';x.textBaseline='alphabetic';for(const[s,col,wt,f]of T){x.font=wt+px+'px Arial,Helvetica,sans-serif';const w=x.measureText(s).width;x.save();x.translate(X,Y+(k=='y'?H*.775:H));x.scale(W*f/w,1);x.fillStyle=col;x.fillText(s,0,0);x.restore();X+=W*(f+.015)}}
