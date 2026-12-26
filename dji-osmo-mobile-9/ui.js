/* Status panel of the Osmo Mobile 9, drawn from the figure on p. 16. The area with the six icons: 17 x 9.6 mm.
 s: on, bt (off, solid, pulse), bat (off, low, red, yellow, green), mode (ptf, pf, fpv, spin), fw (run, fail), t = blink clock, bg = fill the plate */
const OM9_UI={W:17,H:9.6,
at:{bt:[2.7,2.9],bat:[2.6,6.8],ptf:[8.4,2.8],pf:[14.3,2.8],spin:[8.4,6.7],fpv:[14.3,6.7]},
panel(c,w,h,s={}){const k=w/17,A=this.at,t=s.t||0,b=Math.floor(t)%2==0;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);if(s.bg){c.fillStyle=s.bg;c.fillRect(0,0,w,h)}c.setTransform(k,0,0,k,0,0);c.lineCap=c.lineJoin='round';
 const DIM=s.dim||'#8d8a86',G=s.bg?'#35d06a':'#12a84a',Y=s.bg?'#ffd21f':'#e0a800',R=s.bg?'#ff3b3b':'#d61f1f',O='#ffffff',on=s.on;
 const at=(id,col,f)=>{c.save();c.translate(...A[id]);c.strokeStyle=c.fillStyle=col;c.lineWidth=col==DIM?.24:.36;if(col==O&&!s.bg){c.shadowColor='#2b2927';c.shadowBlur=w/60;f();f()}f();c.restore()};
 const el=(x,y,a,b,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.stroke()};
 const bt=on&&(s.bt=='solid'||s.bt=='pulse')?(s.bt=='pulse'&&!b?DIM:G):DIM;
 at('bt',bt,()=>{c.beginPath();c.moveTo(-.85,-.6);c.lineTo(.75,.65);c.lineTo(0,1.25);c.lineTo(0,-1.25);c.lineTo(.75,-.65);c.lineTo(-.85,.6);c.stroke()});
 const lv={low:b?R:DIM,red:R,yellow:Y,green:G}[s.bat]||DIM;
 at('bat',lv,()=>{c.strokeRect(-1.2,-.55,2.6,1.1);c.beginPath();c.moveTo(-1.45,-.22);c.lineTo(-1.45,.22);c.stroke();c.fillRect(-.9,-.27,2,.54)});
 const m=i=>{if(!on)return DIM;if(s.fw=='run')return ['ptf','pf','fpv','spin'][Math.floor(t)%4]==i?O:DIM;if(s.fw=='fail')return b?O:DIM;return s.mode==i?O:DIM};
 at('ptf',m('ptf'),()=>{el(0,0,1.45,.7);el(0,0,.7,1.4)});
 at('pf',m('pf'),()=>el(0,0,1.45,.7));
 at('fpv',m('fpv'),()=>{el(0,0,1.45,1.4);el(0,0,1.4,.7,.785);el(0,0,1.4,.7,-.785)});
 at('spin',m('spin'),()=>{for(const q of [0,Math.PI]){c.beginPath();c.arc(0,0,1.4,q+.45,q+2.75);c.stroke();c.beginPath();const x=Math.cos(q+.3)*1.4,y=Math.sin(q+.3)*1.4,d=q?-1:1;c.moveTo(x-.4,y+.1*d);c.lineTo(x+.4,y+.1*d);c.lineTo(x,y-.5*d);c.fill()}});
 c.setTransform(1,0,0,1,0,0)}};
