/* Status panel of the Osmo Mobile 7 and 7P, drawn from the figure on p. 15. Board: 28.5 x 13.1 mm.
 s: on, bt (off, solid, pulse), bat (off, low, red, yellow, green), mode (ptf, pf, fpv, spin), fw (run, fail), t = blink clock */
const OM7_UI={W:28.5,H:13.1,
at:{bt:[5,4.4],bat:[4.9,8.8],ptf:[10,4.3],pf:[15.1,4.3],spin:[10,8.8],fpv:[15.1,8.8]},
panel(c,w,h,s={}){const k=w/28.5,A=this.at,t=s.t||0,b=Math.floor(t)%2==0;c.setTransform(1,0,0,1,0,0);c.fillStyle='#101214';c.fillRect(0,0,w,h);c.setTransform(k,0,0,k,0,0);c.lineCap=c.lineJoin='round';
 const DIM='#4b5256',G='#35d06a',Y='#ffd21f',R='#ff3b3b',O='#ffffff',on=s.on;
 const at=(id,col,f)=>{c.save();c.translate(...A[id]);c.strokeStyle=c.fillStyle=col;c.lineWidth=.38;f();c.restore()};
 const el=(x,y,a,b,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.stroke()};
 const bt=on&&(s.bt=='solid'||s.bt=='pulse')?(s.bt=='pulse'&&!b?'#1c5a34':G):DIM;
 at('bt',bt,()=>{c.beginPath();c.moveTo(-.95,-.65);c.lineTo(.85,.7);c.lineTo(0,1.4);c.lineTo(0,-1.4);c.lineTo(.85,-.7);c.lineTo(-.95,.65);c.stroke()});
 const lv={low:b?R:DIM,red:R,yellow:Y,green:G}[s.bat]||DIM;
 at('bat',lv,()=>{c.strokeRect(-1.25,-.65,2.7,1.3);c.beginPath();c.moveTo(-1.5,-.3);c.lineTo(-1.5,.3);c.stroke();if(s.bat&&s.bat!='off'&&lv!=DIM)c.fillRect(-.85,-.27,1.9,.54)});
 const m=i=>{if(!on)return DIM;if(s.fw=='run')return ['ptf','pf','fpv','spin'][Math.floor(t)%4]==i?O:DIM;if(s.fw=='fail')return b?O:DIM;return s.mode==i?O:DIM};
 at('ptf',m('ptf'),()=>{el(0,0,1.4,.72);el(0,0,.72,1.4)});
 at('pf',m('pf'),()=>el(0,0,1.4,.75));
 at('fpv',m('fpv'),()=>{el(0,0,1.4,1.4);el(0,0,1.4,.72,.785);el(0,0,1.4,.72,-.785)});
 at('spin',m('spin'),()=>{for(const q of [0,Math.PI]){c.beginPath();c.arc(0,0,1.35,q+.35,q+2.75);c.stroke();c.beginPath();const x=Math.cos(q+.3)*1.35,y=Math.sin(q+.3)*1.35;c.moveTo(x-.42,y+.1);c.lineTo(x+.42,y+.1);c.lineTo(x,y-.55);c.fill()}});
 c.setTransform(1,0,0,1,0,0)}};
