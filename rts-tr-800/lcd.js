/* The small display of the TR-800, TR-825, TR-80N and TR-82N: one line of text with small words above and below it, as pictured in the manuals.
   state: {t:'03A  01', top:[TX,R1,R2], bot:[GP,CH], on, blink:[from,to] or 'gp'|'all'} */
const TRLCD={draw(g,W,H,s){s=s||{};g.setTransform(1,0,0,1,0,0);g.fillStyle=s.on===false?'#8f9a8c':'#a9b5a2';g.fillRect(0,0,W,H);if(s.on===false||!s.t)return;const q=W/200;g.scale(q,H/100);g.fillStyle='#131715';g.textBaseline='alphabetic';
 g.font='700 47px "Share Tech Mono",ui-monospace,Menlo,monospace';g.textAlign='center';const t=s.t.padEnd(7).slice(0,7),n=7,cw=27,x0=100-cw*3;for(let i=0;i<n;i++){if(s.off&&s.blink&&s.blink!='gp'&&(s.blink=='all'||i>=s.blink[0]&&i<=s.blink[1]))continue;g.fillText(t[i],x0+i*cw,66)}
 g.font='600 18px "Share Tech Mono",ui-monospace,Menlo,monospace';g.textAlign='left';const L={TX:[8,20],R1:[88,20],R2:[164,20],GP:[14,91],CH:[106,91]};for(const w of s.w||[])if(!(w=='GP'&&s.off&&(s.blink=='gp')))g.fillText(w,...L[w])}};
