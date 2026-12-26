// HDR scale and HDR zone of the LV7390, after the pictures on printed pages 303 to 308 of its manual. Loaded after screen2.js.
(function(){
const D=window.ZenD,{T,L,g,cl,WH}=D,S=()=>D.st(),CI='PIC>CINELITE/ HDR>CINEZONE SETUP>',H=[100,90,80,70,60,50,40,30,20,10,0],Q=t=>t.split(' ').map((q,i)=>[q==='-'?'':q,H[i]]);
// [printed value, height in %]
const HS={HF:Q('1200 698 411 247 154 100 64 36 16 4 0'),HG:Q('1000 522 277 150 85 51 30 15 6 1 0'),PQ:Q('10000 3906 1555 621 244 92 32 10 2 - 0'),SF:Q('2055 950 438 202 93 42 19 8 3 1'),SG:Q('3000 1350 580 230 90 36 14 5 1.6 0.4')};HS.SF.push(['0',3.5]);HS.SG.push(['0',3.5]);
const cur=()=>{const h=S().hdr();if(!h)return null;const k=h.m==='HLG'?(h.g==='ON'?'HG':'HF'):h.m==='PQ'?'PQ':h.g==='ON'?'SG':'SF';return{h,t:HS[k],u:k==='HF'||k==='SF'?'%':'cd/m2',ref:h.m==='HLG'?50:h.m==='PQ'?50.8:61};};
// between two printed values the real curve is close to a straight line of the logarithm
const num=(v,c)=>{const t=c.t.filter(q=>q[0]!=='');if(v>=t[0][1])return +t[0][0];for(let i=1;i<t.length;i++)if(v>=t[i][1]){const[a,b]=[t[i-1],t[i]],f=(v-b[1])/(a[1]-b[1]),x=+a[0],y=+b[0];return y>0?Math.exp(Math.log(y)+f*Math.log(x/y)):y+f*(x-y);}return 0;};
const hval=(v,un)=>{const c=cur();return c?num(v,c).toFixed(1)+(un?c.u:''):'';},hdif=(a,b)=>{const c=cur();return c?Math.abs(num(a,c)-num(b,c)).toFixed(1)+c.u:'';};
function hscale(M){const c=cur();if(!c||M.cmp||g('WFM>GAIN / FILTER>GAIN VARIABLE')==='VARIABLE')return;const col=D.COLS[g('WFM>WFM INTEN/CONFIG>WFM SCALE>SCALE COLOR')]||WH,y=M.y(c.ref);if(y>30&&y<440)L([[76,y],[866,y]],'#9a9640',1.2,[8,5]);for(const[t,v]of c.t){const y=M.y(v);if(y<34||y>450||!t)continue;T(t,912,y,14,col,'right');}T('['+c.u+']',912,cl(M.y(107),24,440),14,col,'right');}
function hzone(y){const c=cur(),u=g(CI+'UPPER [ % ]'),l=g(CI+'LOWER [ % ]'),r=g(CI+'REF [ % ]')??(c?c.ref:50);if(y>=u)return'#ff00ff';if(y<l)return'#000';if(y>=r){const t=(y-r)/Math.max(.1,u-r)*4,m=cl(t,0,4),q=m<1?[0,m,1]:m<2?[0,1,2-m]:m<3?[m-2,1,0]:[1,4-m,0];return'rgb('+q.map(x=>Math.round(255*x)).join()+')';}const v=Math.round(255*cl((y-l)/Math.max(.1,r-l),0,1));return'rgb('+[v,v,v].join()+')';}
D.x={hscale,hval,hdif,hzone,pic(){},zone:hzone,links(){},wheel(){}};
})();
