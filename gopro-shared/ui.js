/* Drawing parts for the GoPro screens: icons, battery, brackets and a sample scene. Used by the 3D models and the touch screen copies.
   Icons are our own simple drawings of the symbols in the manuals. */
const UI=(()=>{
const BL='#009fe3',TX='#ffffff',KEY='#2b363f',F='"Barlow",Arial,sans-serif';
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const txt=(g,s,x,y,z,o={})=>{g.font=`${o.b?700:500} ${z}px ${F}`;g.textAlign=o.a||'center';g.textBaseline='middle';g.fillStyle=o.c||TX;g.fillText(s,x,y)};
const wrap=(g,s,x,y,z,w,o={})=>{g.font=`${o.b?700:500} ${z}px ${F}`;let l='';for(const t of s.split(' ')){if(g.measureText(l+t).width>w&&l){txt(g,l.trim(),x,y,z,o);y+=z*1.25;l=''}l+=t+' '}txt(g,l.trim(),x,y,z,o);return y+z*1.25};
/* icons, s = size */
const I={
 video(g,s){rr(g,-s*.5,-s*.34,s*.66,s*.68,s*.12);g.fill();g.beginPath();g.moveTo(s*.22,-s*.05);g.lineTo(s*.5,-s*.3);g.lineTo(s*.5,s*.3);g.lineTo(s*.22,s*.05);g.fill()},
 photo(g,s){rr(g,-s*.5,-s*.28,s,s*.66,s*.1);g.fill();g.fillRect(-s*.17,-s*.4,s*.34,s*.2);g.save();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(0,s*.05,s*.22,0,7);g.fill();g.restore();g.beginPath();g.arc(0,s*.05,s*.12,0,7);g.fill()},
 lapse(g,s){g.lineWidth=s*.11;g.beginPath();g.arc(0,s*.06,s*.34,0,7);g.stroke();g.beginPath();g.moveTo(0,s*.08);g.lineTo(s*.16,-s*.12);g.stroke();for(const q of [-1,1]){g.beginPath();g.moveTo(q*s*.44,-s*.24);g.lineTo(q*s*.26,-s*.42);g.stroke()}},
 speed(g,s,v){g.lineWidth=s*.09;g.beginPath();g.arc(0,0,s*.46,0,7);g.stroke();txt(g,v||'1x',0,s*.03,s*.42,{b:1})},
 lens(g,s,v){rr(g,-s*.4,-s*.36,s*.8,s*.72,s*.16);g.fill();g.beginPath();g.ellipse(0,0,s*.42,s*.46,0,0,7);g.fill();txt(g,v||'W',0,s*.03,s*(v&&v.length>1?.4:.55),{b:1,c:'#111'})},
 frame(g,s,v){const [w,h]={'9:16':[.34,.5],'4:3':[.5,.42],'8:7':[.46,.42]}[v]||[.52,.26];g.lineWidth=s*.08;rr(g,-s*.46,-s*.42,s*.92,s*.84,s*.08);g.stroke();if(!v||v=='16:9'||v=='9:16')g.fillRect(-w*s*.72,-h*s*.72,w*s*1.44,h*s*1.44)},
 quality(g,s){g.lineWidth=s*.09;rr(g,-s*.46,-s*.38,s*.92,s*.76,s*.06);g.stroke();g.strokeRect(-s*.3,-s*.02,s*.36,s*.3);g.beginPath();g.moveTo(s*.1,-s*.18);g.lineTo(s*.28,-s*.18);g.lineTo(s*.28,s*.02);g.stroke()},
 smooth(g,s){g.lineWidth=s*.08;rr(g,-s*.3,-s*.22,s*.6,s*.44,s*.08);g.fill();g.save();g.fillStyle='#222';g.beginPath();g.moveTo(-s*.08,-s*.11);g.lineTo(s*.12,0);g.lineTo(-s*.08,s*.11);g.fill();g.restore();g.beginPath();g.arc(0,0,s*.5,Math.PI*1.02,Math.PI*1.3);g.stroke();g.beginPath();g.arc(0,0,s*.5,Math.PI*.02,Math.PI*.3);g.stroke()},
 sliders(g,s){g.lineWidth=s*.08;[[-.28,.12],[0,-.14],[.28,.02]].forEach(([y,x])=>{g.beginPath();g.moveTo(-s*.44,y*s);g.lineTo(s*.44,y*s);g.stroke();g.beginPath();g.arc(x*s,y*s,s*.1,0,7);g.fill()})},
 mode(g,s){rr(g,-s*.42,-s*.32,s*.84,s*.56,s*.06);g.fill();g.fillRect(-s*.2,s*.32,s*.4,s*.08);g.save();g.fillStyle='#fff';g.beginPath();g.moveTo(-s*.08,-s*.16);g.lineTo(s*.14,-s*.04);g.lineTo(-s*.08,s*.08);g.fill();g.restore()},
 voice(g,s){rr(g,-s*.42,-s*.42,s*.84,s*.66,s*.08);g.fill();g.beginPath();g.moveTo(-s*.2,s*.2);g.lineTo(-s*.2,s*.46);g.lineTo(s*.06,s*.2);g.fill();g.save();g.fillStyle=BL;[[-.18,.16],[0,.32],[.18,.2]].forEach(([x,h])=>g.fillRect(x*s-s*.035,-s*.09-h*s/2,s*.07,h*s));g.restore()},
 beeps(g,s){g.lineWidth=s*.11;g.lineJoin='round';g.beginPath();g.ellipse(-s*.14,s*.28,s*.2,s*.15,0,0,7);g.fill();g.beginPath();g.moveTo(s*.02,s*.28);g.lineTo(s*.02,-s*.42);g.quadraticCurveTo(s*.1,-s*.1,s*.32,-s*.06);g.stroke()},
 saver(g,s,bg){g.beginPath();g.arc(-s*.04,s*.05,s*.38,0,7);g.fill();g.save();g.fillStyle=bg||KEY;g.beginPath();g.arc(s*.13,-s*.12,s*.33,0,7);g.fill();g.restore();g.fillRect(s*.13,-s*.3,s*.26,s*.05);g.fillRect(s*.235,-s*.405,s*.05,s*.26)},
 lock(g,s,shut){rr(g,-s*.32,-s*.06,s*.64,s*.46,s*.06);g.fill();g.lineWidth=s*.09;g.beginPath();g.arc(0,-s*.14,s*.19,Math.PI,shut?0:-Math.PI*.12);if(shut)g.lineTo(s*.19,-s*.02);g.moveTo(-s*.19,-s*.14);g.lineTo(-s*.19,0);g.stroke();g.save();g.fillStyle='#2e2e2e';g.beginPath();g.arc(0,s*.16,s*.06,0,7);g.fill();g.restore()},
 front(g,s){rr(g,-s*.46,-s*.4,s*.92,s*.8,s*.06);g.fill();g.save();g.fillStyle='#2e2e2e';g.fillRect(-s*.26,-s*.26,s*.52,s*.46);g.fillStyle='#fff';g.beginPath();g.arc(0,-s*.08,s*.09,0,7);g.fill();rr(g,-s*.15,s*.02,s*.3,s*.16,s*.04);g.fill();g.restore()},
 orient(g,s){g.lineWidth=s*.08;rr(g,-s*.17,-s*.17,s*.34,s*.34,s*.04);g.stroke();for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2);g.beginPath();g.moveTo(-s*.12,-s*.3);g.lineTo(0,-s*.48);g.lineTo(s*.12,-s*.3);g.fill();g.restore()}},
 leds(g,s){g.beginPath();g.arc(0,0,s*.17,0,7);g.fill();for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.arc(Math.cos(a)*s*.36,Math.sin(a)*s*.36,s*.045,0,7);g.fill()}},
 mod(g,s){g.lineWidth=s*.07;g.save();g.rotate(Math.PI/4);g.strokeRect(-s*.2,-s*.2,s*.4,s*.4);g.strokeRect(-s*.09,-s*.09,s*.18,s*.18);g.restore();for(const a of [0,Math.PI]){g.beginPath();g.arc(0,0,s*.45,a+.35,a+Math.PI-.35);g.stroke()}},
 gear(g,s){for(let i=0;i<8;i++){g.save();g.rotate(i*Math.PI/4);g.fillRect(-s*.1,-s*.48,s*.2,s*.3);g.restore()}g.beginPath();g.arc(0,0,s*.34,0,7);g.fill();g.save();g.fillStyle=KEY;g.beginPath();g.arc(0,0,s*.14,0,7);g.fill();g.restore()},
 plus(g,s){g.fillRect(-s*.5,-s*.07,s,s*.14);g.fillRect(-s*.07,-s*.5,s*.14,s)},
 dial(g,s){g.beginPath();g.arc(0,s*.04,s*.22,0,7);g.fill();for(let i=0;i<7;i++){const a=Math.PI+i*Math.PI/6;g.beginPath();g.arc(Math.cos(a)*s*.42,s*.1+Math.sin(a)*s*.42,s*.05,0,7);g.fill()}},
 card(g,s){g.beginPath();g.moveTo(-s*.32,-s*.18);g.lineTo(-s*.1,-s*.44);g.lineTo(s*.34,-s*.44);g.lineTo(s*.34,s*.44);g.lineTo(-s*.32,s*.44);g.fill();g.save();g.fillStyle=KEY;for(const x of [-.06,.06,.18])g.fillRect(x*s,-s*.34,s*.05,s*.17);g.restore()},
 cloud(g,s){g.lineWidth=s*.09;g.beginPath();g.arc(-s*.24,s*.08,s*.18,Math.PI*.6,Math.PI*1.5);g.arc(0,-s*.1,s*.24,Math.PI*1.1,Math.PI*1.9);g.arc(s*.26,s*.08,s*.18,Math.PI*1.4,Math.PI*.45);g.stroke();g.beginPath();g.moveTo(0,s*.42);g.lineTo(0,s*.04);g.moveTo(-s*.13,s*.16);g.lineTo(0,s*.02);g.lineTo(s*.13,s*.16);g.stroke()},
 back(g,s){g.lineWidth=s*.14;g.beginPath();g.moveTo(s*.2,-s*.4);g.lineTo(-s*.24,0);g.lineTo(s*.2,s*.4);g.stroke()},
 x(g,s){g.lineWidth=s*.14;g.beginPath();g.moveTo(-s*.32,-s*.32);g.lineTo(s*.32,s*.32);g.moveTo(s*.32,-s*.32);g.lineTo(-s*.32,s*.32);g.stroke()},
 check(g,s){g.lineWidth=s*.14;g.beginPath();g.moveTo(-s*.38,0);g.lineTo(-s*.1,s*.28);g.lineTo(s*.4,-s*.28);g.stroke()},
 ev(g,s,v){rr(g,-s*.42,-s*.42,s*.84,s*.84,s*.08);g.fill();g.save();g.strokeStyle=v||'#222';g.lineWidth=s*.07;g.beginPath();g.moveTo(-s*.3,s*.3);g.lineTo(s*.3,-s*.3);g.moveTo(-s*.28,-s*.17);g.lineTo(-s*.06,-s*.17);g.moveTo(-s*.17,-s*.28);g.lineTo(-s*.17,-s*.06);g.moveTo(s*.06,s*.19);g.lineTo(s*.28,s*.19);g.stroke();g.restore()},
 grid(g,s){for(let i=0;i<9;i++)g.fillRect((i%3-1)*s*.34-s*.13,((i/3|0)-1)*s*.34-s*.13,s*.26,s*.26)},
 info(g,s){g.beginPath();g.arc(0,-s*.26,s*.1,0,7);g.fill();g.fillRect(-s*.08,-s*.08,s*.16,s*.46);g.fillRect(-s*.16,-s*.08,s*.16,s*.1)},
 bin(g,s){g.beginPath();g.moveTo(-s*.3,-s*.18);g.lineTo(s*.3,-s*.18);g.lineTo(s*.24,s*.44);g.lineTo(-s*.24,s*.44);g.fill();g.fillRect(-s*.38,-s*.34,s*.76,s*.1);g.fillRect(-s*.13,-s*.44,s*.26,s*.12)},
 slow(g,s){g.lineWidth=s*.1;g.beginPath();g.arc(0,s*.1,s*.38,Math.PI,0);g.stroke();g.beginPath();g.moveTo(0,s*.14);g.lineTo(s*.2,-s*.12);g.stroke();g.fillRect(-s*.43,s*.18,s*.86,s*.1)},
 scan(g,s){rr(g,-s*.46,-s*.26,s*.92,s*.52,s*.08);g.fill();g.save();g.fillStyle='#222';g.fillRect(-s*.05,-s*.36,s*.1,s*.72);g.restore()},
 vol(g,s){g.beginPath();g.moveTo(-s*.36,-s*.14);g.lineTo(-s*.16,-s*.14);g.lineTo(s*.08,-s*.38);g.lineTo(s*.08,s*.38);g.lineTo(-s*.16,s*.14);g.lineTo(-s*.36,s*.14);g.fill();g.lineWidth=s*.09;g.beginPath();g.arc(s*.1,0,s*.2,-1,1);g.stroke()},
 play(g,s){g.beginPath();g.moveTo(-s*.2,-s*.32);g.lineTo(s*.34,0);g.lineTo(-s*.2,s*.32);g.fill()},
 pause(g,s){g.fillRect(-s*.24,-s*.3,s*.17,s*.6);g.fillRect(s*.07,-s*.3,s*.17,s*.6)}
};
const ic=(g,n,x,y,s,o={})=>{g.save();g.translate(x,y);g.fillStyle=g.strokeStyle=o.c||TX;I[n](g,s,o.v);g.restore()};
const round=(g,n,x,y,r,o={})=>{g.fillStyle=o.bg||'rgba(24,26,28,.78)';g.beginPath();g.arc(x,y,r,0,7);g.fill();ic(g,n,x,y,r*(o.z||1),o)};
/* our own sample scene, not a GoPro picture */
const scene=(g,w,h,o={})=>{const s=g.createLinearGradient(0,0,0,h*.55);s.addColorStop(0,'#4f7fa8');s.addColorStop(1,'#c9d6d4');g.fillStyle=s;g.fillRect(0,0,w,h);g.fillStyle='#7b8f86';g.beginPath();g.moveTo(0,h*.5);g.lineTo(w*.2,h*.3);g.lineTo(w*.38,h*.48);g.lineTo(w*.66,h*.26);g.lineTo(w,h*.5);g.lineTo(w,h);g.lineTo(0,h);g.fill();const q=g.createLinearGradient(0,h*.5,0,h);q.addColorStop(0,'#5d8f8a');q.addColorStop(1,'#3b5a4b');g.fillStyle=q;g.fillRect(0,h*.52,w,h);
 g.fillStyle='#d46a3a';rr(g,w*.44,h*.46,w*.14,h*.36,w*.04);g.fill();g.fillStyle='#caa07c';g.beginPath();g.arc(w*.51,h*.38,h*.075,0,7);g.fill();g.fillStyle='#24303a';g.beginPath();g.arc(w*.51,h*.36,h*.08,Math.PI,0);g.fill();
 const ev=o.ev||0;if(ev){g.fillStyle=ev>0?`rgba(255,255,255,${ev*.2})`:`rgba(0,0,0,${-ev*.28})`;g.fillRect(0,0,w,h)}if(o.dim){g.fillStyle=`rgba(0,0,0,${o.dim})`;g.fillRect(0,0,w,h)}};
const batt=(g,x,y,u,sd)=>{g.strokeStyle='#fff';g.lineWidth=u*.09;g.fillStyle='#1fb141';rr(g,x-u*.62,y-u*.4,u*1.24,u*.8,u*.12);g.fill();g.stroke();g.fillStyle='#fff';if(!sd)g.fillRect(x+u*.66,y-u*.18,u*.14,u*.36);else for(const q of [-.2,0,.2])g.fillRect(x-u*.8,y+q*u-u*.05,u*.16,u*.1)};
const knob=(g,x,y,r)=>{g.fillStyle='#fff';g.beginPath();g.arc(x,y,r,0,7);g.fill()},dot=(g,x,y,h)=>{g.fillStyle='#fff';g.beginPath();g.arc(x,y,h*.009,0,7);g.fill()};
const brk=(g,x,y,s)=>{g.strokeStyle='#fff';g.lineWidth=s*.05;for(const a of [-1,1])for(const b of [-1,1]){g.beginPath();g.moveTo(x+a*s/2,y+b*s*.22);g.lineTo(x+a*s/2,y+b*s/2);g.lineTo(x+a*s*.22,y+b*s/2);g.stroke()}};

Object.assign(I,{
 swap(g,s){g.lineWidth=s*.13;for(const a of [0,Math.PI]){g.save();g.rotate(a);g.beginPath();g.arc(0,0,s*.36,Math.PI*1.08,Math.PI*1.8);g.stroke();g.beginPath();g.moveTo(s*.46,-s*.44);g.lineTo(s*.46,-s*.04);g.lineTo(s*.08,-s*.08);g.fill();g.restore()}},
 one(g,s){g.lineWidth=s*.09;g.beginPath();g.arc(0,0,s*.44,0,7);g.stroke();g.beginPath();g.arc(0,-s*.02,s*.29,Math.PI,0);g.fill()},
 every(g,s){g.lineWidth=s*.1;for(let i=0;i<8;i++){g.save();g.rotate(i*Math.PI/4);g.beginPath();g.moveTo(0,-s*.24);g.lineTo(0,-s*.44);g.stroke();g.restore()}},
 globe(g,s){g.lineWidth=s*.08;g.beginPath();g.arc(0,0,s*.44,0,7);g.moveTo(-s*.44,0);g.lineTo(s*.44,0);g.moveTo(0,-s*.44);g.lineTo(0,s*.44);g.stroke();g.beginPath();g.ellipse(0,0,s*.22,s*.44,0,0,7);g.stroke()},
 cal(g,s){g.lineWidth=s*.1;g.strokeRect(-s*.4,-s*.34,s*.8,s*.76);g.fillRect(-s*.4,-s*.36,s*.8,s*.2);for(let i=0;i<6;i++)g.fillRect((i%3-1)*s*.23-s*.06,s*((i/3|0)*.22)-s*.02,s*.12,s*.12)},
 order(g,s){for(const y of [-.12,.12])g.fillRect(-s*.5,y*s-s*.05,s,s*.1);for(const q of [-1,1]){g.beginPath();g.moveTo(-s*.26,q*s*.3);g.lineTo(0,q*s*.56);g.lineTo(s*.26,q*s*.3);g.fill()}},
 pic(g,s,v){if(v=='burst'){g.lineWidth=s*.08;g.beginPath();g.moveTo(s*.5,-s*.16);g.lineTo(s*.5,s*.42);g.lineTo(-s*.26,s*.42);g.stroke();g.translate(-s*.06,-s*.04)}rr(g,-s*.46,-s*.34,s*.88,s*.68,s*.08);g.fill();g.save();g.fillStyle='#222';if(v=='night'){g.beginPath();g.arc(-s*.1,0,s*.2,0,7);g.fill();g.fillStyle=g.strokeStyle;g.beginPath();g.arc(0,-s*.07,s*.17,0,7);g.fill()}else{g.beginPath();g.moveTo(-s*.3,s*.2);g.lineTo(-s*.08,-s*.14);g.lineTo(s*.06,s*.04);g.lineTo(s*.14,-s*.04);g.lineTo(s*.28,s*.2);g.fill()}g.restore()},
 selfie(g,s){g.lineWidth=s*.1;for(const a of [-1,1])for(const b of [-1,1]){g.beginPath();g.moveTo(a*s*.46,b*s*.22);g.lineTo(a*s*.46,b*s*.46);g.lineTo(a*s*.22,b*s*.46);g.stroke()}g.beginPath();g.arc(0,-s*.1,s*.13,0,7);g.fill();g.beginPath();g.moveTo(-s*.24,s*.28);g.lineTo(0,-s*.06);g.lineTo(s*.24,s*.28);g.fill()},
 zoom(g,s){g.lineWidth=s*.13;g.beginPath();g.arc(-s*.1,-s*.1,s*.32,0,7);g.stroke();g.beginPath();g.moveTo(s*.15,s*.15);g.lineTo(s*.46,s*.46);g.stroke();g.lineWidth=s*.1;g.beginPath();g.moveTo(-s*.27,-s*.1);g.lineTo(s*.07,-s*.1);g.moveTo(-s*.1,-s*.27);g.lineTo(-s*.1,s*.07);g.stroke()},
 ratio(g,s){g.fillRect(-s*.4,-s*.4,s*.8,s*.8);g.save();g.fillStyle='#222';g.globalAlpha=.8;g.fillRect(-s*.31,-s*.2,s*.62,s*.4);g.restore()},
 res(g,s){txt(g,'RES',0,-s*.24,s*.46,{b:1});g.fillRect(-s*.44,-s*.02,s*.88,s*.05);txt(g,'FPS',0,s*.29,s*.46,{b:1})},
 timer(g,s,v){g.lineWidth=s*.12;g.beginPath();g.arc(0,s*.08,s*.36,0,7);g.stroke();g.fillRect(-s*.16,-s*.48,s*.32,s*.1);if(v)return txt(g,v,0,s*.1,s*.46,{b:1,c:g.fillStyle});g.beginPath();g.moveTo(0,s*.08);g.arc(0,s*.08,s*.22,-Math.PI/2,Math.PI*.75);g.fill()},
 output(g,s){rr(g,-s*.3,-s*.26,s*.76,s*.5,s*.05);g.fill();g.save();g.fillStyle='#222';g.beginPath();g.moveTo(-s*.18,s*.12);g.lineTo(s*.02,-s*.14);g.lineTo(s*.14,s*.02);g.lineTo(s*.22,-s*.08);g.lineTo(s*.34,s*.12);g.fill();g.restore();g.beginPath();g.moveTo(-s*.4,-s*.5);g.lineTo(-s*.34,-s*.36);g.lineTo(-s*.2,-s*.3);g.lineTo(-s*.34,-s*.24);g.lineTo(-s*.4,-s*.1);g.lineTo(-s*.46,-s*.24);g.lineTo(-s*.6,-s*.3);g.lineTo(-s*.46,-s*.36);g.fill();g.beginPath();g.moveTo(s*.08,s*.28);g.lineTo(s*.24,s*.46);g.lineTo(-s*.08,s*.46);g.fill()},
 megapixel(g,s){g.lineWidth=s*.09;rr(g,-s*.46,-s*.4,s*.92,s*.8,s*.04);g.stroke();g.fillRect(-s*.46,-s*.4,s*.92,s*.17);g.lineWidth=s*.07;g.strokeRect(-s*.28,-s*.1,s*.56,s*.36);g.fillRect(-s*.18,0,s*.26,s*.2)},
 pov(g,s){g.beginPath();g.arc(0,-s*.04,s*.42,Math.PI*.75,Math.PI*1.95);g.lineTo(s*.1,-s*.12);g.lineTo(s*.06,s*.08);g.lineTo(s*.3,s*.12);g.lineTo(s*.3,s*.36);g.lineTo(-s*.1,s*.4);g.fill()},
 dots(g,s){for(const x of [-.38,0,.38]){g.beginPath();g.arc(x*s,0,s*.1,0,7);g.fill()}},
 quik(g,s,on){g.beginPath();g.ellipse(0,s*.08,s*.3,s*.16,-.4,0,7);g.fill();g.beginPath();g.ellipse(s*.22,-s*.18,s*.15,s*.11,0,0,7);g.fill();g.lineWidth=s*.09;g.beginPath();g.moveTo(s*.16,-s*.24);g.lineTo(-s*.04,-s*.42);g.moveTo(s*.16,s*.1);g.lineTo(s*.42,s*.2);g.moveTo(-s*.2,s*.16);g.lineTo(-s*.44,s*.36);g.stroke();if(!on){g.save();g.lineWidth=s*.07;g.beginPath();g.moveTo(-s*.42,s*.48);g.lineTo(s*.46,-s*.44);g.stroke();g.restore()}},
 display(g,s){g.lineWidth=s*.1;g.strokeRect(-s*.42,-s*.4,s*.84,s*.8);g.beginPath();g.arc(0,-s*.1,s*.12,0,7);g.fill();rr(g,-s*.2,s*.06,s*.4,s*.18,s*.05);g.fill()},
 cam(g,s){g.lineWidth=s*.08;rr(g,-s*.5,-s*.32,s,s*.64,s*.06);g.stroke();g.strokeRect(s*.02,-s*.2,s*.34,s*.3);g.fillRect(s*.12,-s*.12,s*.14,s*.14);g.fillRect(-s*.5,s*.12,s*.5,s*.2)},
 nomic(g,s){rr(g,-s*.14,-s*.46,s*.28,s*.54,s*.14);g.fill();g.lineWidth=s*.08;g.beginPath();g.arc(0,-s*.06,s*.28,0,Math.PI);g.stroke();g.fillRect(-s*.04,s*.2,s*.08,s*.2);g.fillRect(-s*.18,s*.38,s*.36,s*.08);g.beginPath();g.moveTo(-s*.42,s*.46);g.lineTo(s*.42,-s*.46);g.stroke()},
 tag(g,s){g.beginPath();g.moveTo(-s*.28,-s*.3);g.lineTo(0,-s*.18);g.lineTo(s*.28,-s*.3);g.lineTo(s*.28,s*.26);g.lineTo(0,s*.46);g.lineTo(-s*.28,s*.26);g.fill()},
 bt(g,s){g.lineWidth=s*.12;g.beginPath();g.moveTo(-s*.26,-s*.24);g.lineTo(s*.24,s*.24);g.lineTo(0,s*.46);g.lineTo(0,-s*.46);g.lineTo(s*.24,-s*.24);g.lineTo(-s*.26,s*.24);g.stroke()},
 wifi(g,s){g.lineWidth=s*.12;for(const r of [.2,.42,.64]){g.beginPath();g.arc(0,s*.3,s*r,-Math.PI*.78,-Math.PI*.22);g.stroke()}},
 clock(g,s){g.lineWidth=s*.14;g.beginPath();g.arc(0,0,s*.4,0,7);g.moveTo(0,-s*.24);g.lineTo(0,s*.04);g.lineTo(s*.16,s*.12);g.stroke()},
 pin(g,s){g.beginPath();g.arc(0,-s*.1,s*.32,Math.PI,0);g.lineTo(0,s*.48);g.fill();g.save();g.fillStyle='#000';g.beginPath();g.arc(0,-s*.1,s*.12,0,7);g.fill();g.restore()}
});
/* 2025 and later: header of the Dashboard pages. n = number of dots, p = the page */
const dashHead=(g,w,h,n,p)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);const B='#1f8bd0';ic(g,'bt',w*.056,h*.072,h*.05,{c:B});ic(g,'wifi',w*.055,h*.152,h*.042,{c:B});txt(g,'Quik App',w*.084,h*.072,h*.063,{a:'left'});txt(g,'GoPro',w*.084,h*.154,h*.063,{a:'left'});txt(g,'06:00 PM',w*.903,h*.072,h*.063,{a:'right'});txt(g,'Locked',w*.903,h*.154,h*.063,{a:'right'});ic(g,'clock',w*.944,h*.07,h*.05);ic(g,'pin',w*.944,h*.152,h*.05,{c:B});
 for(let i=0;i<n;i++){g.fillStyle=i==p?'#fff':'#4c545a';g.beginPath();g.arc(w*(.5+(i-(n-1)/2)*.0715),h*.113,h*.017,0,7);g.fill()}g.fillStyle='#fff';rr(g,w*.465,h*.937,w*.07,h*.022,h*.011);g.fill()};
const box=(g,w,h,[x,y,a,b],c)=>{g.fillStyle=c||KEY;rr(g,w*x,h*y,w*a,h*b,h*.02);g.fill()};
const pillW=(g,w,h,t,info,y=.835)=>{g.font=`700 ${h*.07}px ${F}`;const W=g.measureText(t).width+h*.06;g.fillStyle='#fff';rr(g,w*.5-W/2,h*(y-.045),W,h*.09,h*.045);g.fill();txt(g,t,w*.5,h*(y+.003),h*.07,{b:1,c:'#111'});if(info)txt(g,info,w*.5,h*(y+.11),h*.052)};
/* wide status line: card, time or photos left, mode, battery */
const status=(g,w,h,left,icon,rec)=>{const y=h*.113;batt(g,w*.088,y,h*.068,1);txt(g,left,w*.126,y,h*.068,{a:'left'});batt(g,w*.913,y,h*.068);txt(g,'100%',w*.87,y,h*.068,{a:'right'});if(rec){g.fillStyle='#ee3c2d';rr(g,w*.43,y-h*.05,w*.14,h*.1,h*.05);g.fill();txt(g,rec,w*.5,y+1,h*.068,{b:1})}else{ic(g,icon,w*.5,y,h*.09);g.fillStyle='rgba(255,255,255,.75)';for(const x of [.411,.589]){g.beginPath();g.arc(w*x,h*.105,h*.018,0,7);g.fill()}}};
const seg=(g,w,h,y,a,sel,o={})=>{const x0=w*.07,W=w*.858,gp=o.j?0:w*.012,bw=(W-gp*(a.length-1))/a.length;a.forEach((t,i)=>{const x=x0+i*(bw+gp);if(t==sel){const q=g.createLinearGradient(0,h*y,0,h*(y+.14));q.addColorStop(0,'#2a93dd');q.addColorStop(1,'#1762a8');g.fillStyle=q}else g.fillStyle=KEY;rr(g,x,h*y,bw,h*.14,h*.015);g.fill();if(t)txt(g,t,x+bw/2,h*(y+.072),h*.062,{b:1})})};
const head=(g,w,h,t,r)=>{g.fillStyle='#050606';g.fillRect(0,0,w,h);ic(g,'back',w*.083,h*.11,h*.1);txt(g,t,w*.5,h*.11,h*.063,{b:1});if(r)ic(g,r,w*.916,h*.11,h*.095)};
const notice=(g,w,h,t)=>{g.fillStyle='#c9ced0';g.fillRect(0,0,w,h);const y=wrap(g,t||'',w*.5,h*.3,h*.075,w*.8,{b:1,c:'#14181a'});wrap(g,'The manual does not show what this screen looks like. The options are listed below in plain text.',w*.5,y+h*.06,h*.054,w*.78,{c:'#14181a'})};
return {BL,KEY,rr,txt,wrap,I,ic,round,scene,batt,knob,dot,brk,dashHead,box,pillW,status,seg,head,notice}})();
