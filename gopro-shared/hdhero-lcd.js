/* Status LCD of the HD HERO: symbols from page 1 of the English manual, texts in the settings menu from GoPro's Japanese menu chart (0125).
   HDLCD(g,w,h,{t:'r4',s:'4',i:['video','bat','spot','del'],blink}) ; t = three big signs, s = the small sign bottom left, i = symbols that are on */
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg',A:'abcefg',b:'fgedc',C:'adef',d:'bcdeg',E:'adefg',F:'aefg',H:'bcefg',L:'def',n:'ceg',o:'cdeg',O:'abcdef',P:'abefg',r:'eg',S:'afgcd',t:'defg',U:'bcdef',Y:'bcdfg','-':'g'};
const HDLCD=(g,w,h,S)=>{const u=w/100,D='#23271f',off='rgba(35,39,31,.07)';g.save();g.fillStyle='#a5aea0';g.fillRect(0,0,w,h);const l=S.lcd;
 if(l){g.scale(u,h/134);
 const seg=(c,x,y,W,H,t)=>{const on=SEG[c]||'',m=H/2,p={a:[[0,0],[W,0],[W-t,t],[t,t]],g:[[t*.6,m-t/2],[W-t*.6,m-t/2],[W-t*.2,m],[W-t*.6,m+t/2],[t*.6,m+t/2],[t*.2,m]],d:[[t,H-t],[W-t,H-t],[W,H],[0,H]],f:[[0,.8],[t,t+.6],[t,m-t*.7],[0,m-.8]],e:[[0,m+.8],[t,m+t*.7],[t,H-t-.6],[0,H-.8]],b:[[W,.8],[W-t,t+.6],[W-t,m-t*.7],[W,m-.8]],c:[[W,m+.8],[W-t,m+t*.7],[W-t,H-t-.6],[W,H-.8]]};
  g.save();g.translate(x,y);g.transform(1,0,-.1,1,H*.1,0);for(const k in p){g.fillStyle=on.includes(k)?D:off;g.beginPath();p[k].forEach((q,i)=>g[i?'lineTo':'moveTo'](...q));g.closePath();g.fill()}g.restore()};
 const t=(l.t||'').padStart(3,' ');for(let i=0;i<3;i++)seg(l.t==null?' ':t[i],9+i*29,35,20,42,4.6);
 seg(l.s||' ',8,96,13,28,3.2);
 g.strokeStyle=g.fillStyle=D;g.lineJoin='round';const has=n=>(l.i||[]).includes(n),P=(pts,c=1)=>{g.beginPath();pts.forEach((q,i)=>g[i?'lineTo':'moveTo'](...q));c&&g.closePath();g.stroke()};
 const ic=(n,x,y,f)=>{g.save();g.globalAlpha=has(n)?1:.07;g.translate(x,y);g.lineWidth=2;f();g.restore()};
 ic('photo',7,8,()=>{P([[0,4],[4,4],[6.5,0],[12.5,0],[15,4],[19,4],[19,15],[0,15]]);g.lineWidth=.9;g.beginPath();g.arc(9.5,8.6,3.6,0,7);g.stroke()});
 ic('triple',30,6,()=>{P([[4.5,8],[0,8],[0,18],[8,18],[8,14.5]]);P([[9,4],[4.5,4],[4.5,14.5],[12.5,14.5],[12.5,10.5]]);P([[9,0],[17,0],[17,10.5],[9,10.5]])});
 ic('video',52,6,()=>{P([[0,1],[14,1],[14,11],[0,11]]);P([[14,5],[20,1],[20,11],[14,7]]);P([[7,11],[3,18]],0);P([[7,11],[11,18]],0)});
 ic('timer',78,6,()=>{g.beginPath();g.arc(9,9,8,-1.2,Math.PI*1.15);g.stroke();P([[9,9],[4,3.5]],0)});
 ic('del',32,91,()=>{P([[4,0],[17,0],[13,11],[0,11]]);P([[3,-3],[14,15]],0)});
 ic('bat',55,92,()=>{g.fillRect(0,2.5,2.4,5);for(let i=0;i<4;i++)g.fillRect(2.4+i*7,0,6.3,10)});
 ic('spot',75,108,()=>{P([[0,0],[19,0],[19,13],[0,13]]);g.beginPath();g.arc(9.5,6.5,2.2,0,7);g.fill()})}
 g.restore()};
