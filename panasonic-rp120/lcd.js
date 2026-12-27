/* The LCD panel of the AW-RP120: two lines of sixteen characters, as in the pictures of the manual. */
window.RP120_LCD={draw(g,w,h,s={}){const on=s.l1!=null&&s.light!==false;g.fillStyle=on?'#b9d08c':'#33433a';g.fillRect(0,0,w,h);if(s.l1==null)return;const cw=w/17,ch=h/2.2;g.fillStyle=on?'#1c2612':'#16201b';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${ch*.8}px ui-monospace,"DejaVu Sans Mono",Menlo,Consolas,monospace`;
 [s.l1,s.l2||''].forEach((t,r)=>[...t].slice(0,16).forEach((c,i)=>c!=' '&&g.fillText(c,(i+1)*cw,(r+.6)*ch,cw*.98)))}};
