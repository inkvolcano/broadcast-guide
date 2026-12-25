/* Display of the Mentor RG: 2 rows of 40 characters. Only the main menu is drawn, because that is the only display text the manual shows (page 17). */
window.RG=(()=>{
const F={M:'11 1b 15 15 11 11 11',E:'1f 10 10 1e 10 10 1f',N:'11 11 19 15 13 11 11',T:'1f 04 04 04 04 04 04',O:'0e 11 11 11 11 11 0e',R:'1e 11 11 1e 14 12 11',G:'0e 11 10 17 11 11 0f',S:'0f 10 10 0e 01 01 1e',D:'1c 12 11 11 11 12 1c',I:'0e 04 04 04 04 04 0e',A:'0e 11 11 11 1f 11 11',V:'11 11 11 11 11 0a 04',L:'10 10 10 10 10 10 1f',a:'00 00 0e 01 0f 11 0f',i:'04 00 0c 04 04 04 0e',n:'00 00 16 19 11 11 11',e:'00 00 0e 11 1f 10 0e',u:'00 00 11 11 11 13 0d',d:'01 01 0d 13 11 11 0f',o:'00 00 0e 11 11 11 0e',c:'00 00 0e 10 10 11 0e',k:'10 10 12 14 18 14 12',t:'08 08 1c 08 08 09 06',p:'00 00 1e 11 1e 10 10',s:'00 00 0e 10 0e 01 1e','<':'02 04 08 10 08 04 02','>':'08 04 02 01 02 04 08'};
const TOP=['SDI','AV','Audio','Lock','Setup','Status'];
const lines=s=>s.path&&s.path.length?['','']:['MENTOR RG Main Menu',TOP.map((t,i)=>i==(s.sel||0)?`<${t}>`:` ${t} `).join('')];
/* c: 2d context, drawn over W x H */
function draw(c,W,H,s){const on=s.pwr!==0;c.fillStyle=on?'#0d4fe0':'#0a1c4a';c.fillRect(0,0,W,H);if(!on)return;const g=c.createRadialGradient(W/2,H/2,H/4,W/2,H/2,W/1.7);g.addColorStop(0,'#2a74ff');g.addColorStop(1,'#0c3fc4');c.fillStyle=g;c.fillRect(0,0,W,H);
 const cw=W*.985/40,ch=H*.43,x0=W*.0075,p=cw/6,q=ch/8.4;c.fillStyle='#e9f3ff';lines(s).forEach((t,r)=>[...t].forEach((l,i)=>{const f=F[l];if(!f)return;f.split(' ').forEach((h,y)=>{const v=parseInt(h,16);for(let x=0;x<5;x++)if(v>>(4-x)&1)c.fillRect(x0+i*cw+x*p,H*.06+r*ch*1.06+y*q,p*.9,q*.9)})}))}
return{draw,TOP,lines}})();
