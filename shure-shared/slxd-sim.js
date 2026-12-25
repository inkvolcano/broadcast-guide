// Shure SLX-D receivers, practice panel. Copied dot by dot: the home screens in Shure's photos and the GAIN screen in the guides. The rest are cards with the words of the guide.
const SX_BG='#1a1766',SX_FG='#dfe8ff';
class SlxSim extends MenuSim{
 constructor(){super({n:SN,multi:0,SET:SX_SET,hello:SN>1?'The home screen. The chosen channel has a line below it. Turn the knob for the other channel and push it for the menus.':'The home screen. Push the knob for the menus.',
  press:(S,a)=>S.key(a),enter:(S,id)=>{S.st=0;if(id=='gain')S.vals.gain0=S.gains[S.ch-1];if(id=='enc')S.was=S.vals.enc0},live:(S,id)=>{if(id=='gain')S.gains[S.ch-1]=S.vals.gain0},
  saved:(S,id)=>{if(id=='enc'&&S.vals.enc0!=S.was){S.link.fill(0);S.was=S.vals.enc0;S.say='Saved. The transmitters lost their link. Press sync and link every one again.'}if(id=='lock'&&S.vals.lock0!='Unlock')S.say='Saved. On the receiver the lock works from now on. This practice panel stays open, because the guide does not say how to unlock it.'},
  boot:S=>{S.ch=1;S.pr=0},go:(S,g)=>{if(g=='sync'){S.key('sync');return 1}}});
  Object.assign(this,{pr:0,st:0,gains:Array(SN).fill(12),lvl:SQ?4:SN>1?5:3,link:Array(SN).fill(SQ||SL?0:1)})}
 enter(id){super.enter(id);const s=this.S;if(s.f||s.steps)this.say=this.say.replace(/ \(p\. (\S+)\)$/,' (p. $1)')}
 push(){const s=this.S;if(s.steps){if(++this.st>=s.steps.length){this.ev['scan:'+this.id]=1;this.path=[];this.st=0;this.say=SL?'Done. Now switch the transmitter on and press sync.':'Done. The linked transmitter gets the new frequency by itself.'}else this.say=s.steps[this.st-1]=='start scan'?'The receiver scans. When it is ready, push the knob again.':'Push the knob to start the scan.';return}
  if(this.ed)return this.save();super.push();if(this.ed)this.say=`Turn the knob to change ${this.S.f[this.cur].l}. Push it to save, or press exit to cancel.`;else if(s.f?.[this.cur]?.t)this.say='You choose the letters or digits with the knob. The practice panel leaves this value empty.'}
 key(a){let m=a.match(/^([AB]):(.*)$/),k=a;if(m){const p=m[1]=='B'?1:0;k=m[2];if(p!=this.pr&&k!='power'){if(this.old)this.back();this.pr=p;this.ch=p*2+1;this.path=[];this.ir=0;this.ed=0;this.say=`Now working on receivers ${p*2+1} and ${p*2+2}.`}if(k!='power'){this.press(k)}return 1}
  if(k=='level'){this.lvl=(this.lvl+1)%7;this.say=['No sound.','Soft sound.','Soft sound.','Normal sound.','Normal sound.','Loud sound.','OL: too loud. Lower the gain.'][this.lvl];return 1}
  if(k=='sync'){this.path=[];this.ir=1;this.say='The sync light flashes. Hold the infrared window of the transmitter in front of the IR window.';return 1}
  if(k=='hold'){if(this.ir!=1){this.say='Press sync first.';return 1}this.ir=0;this.link[this.ch-1]=1;this.ev.sync=this.ch;this.say=SL?'The sync light stays on: the windows are in line. The transmitter now has the same frequency.':'The sync light stays on: the windows are in line. Two arrows on the display show the link.';return 1}
  if(k=='unlink'){return 1}
  if(!this.path.length&&!this.ir){if(k.startsWith('wheel:')&&SN>1){const b=this.pr*2;this.ch=Math.max(b+1,Math.min(b+2,this.ch+ +k.slice(6)));this.say=`Channel ${this.ch}. Push the knob for its menus.`;return 1}if(k=='push'){this.enter('root');return 1}}
  return 0}
 // the drawing space is that of the photos: 816 x 230 points
 draw(g,W,H,pr=this.pr){if(!this.on){g.fillStyle=SL?'#8f938f':'#0b0b1c';g.fillRect(0,0,W,H);return}
  const act=pr==this.pr,q={bg:SL?'#ffffff':SX_BG,fg:SL?'#111111':SX_FG},id=act?this.id:null;
  g.fillStyle=q.bg;g.fillRect(0,0,W,H);
  if(act&&this.ir)return this.card(g,W,H,{...q,t:'Sync',p:SL?6:5,lines:['The sync light flashes','Hold the IR windows together']});
  if(id&&id!='gain'){const s=this.S;if(s.steps)return this.card(g,W,H,{...q,t:s.n,p:[].concat(s.p)[0],lines:s.steps,cur:this.st,sel:1});const c=this.card;this.card=(a,b,d,o)=>c.call(this,a,b,d,{...q,...o});this.drawMenu(g,W,H);delete this.card;return}
  if(!id&&SL)return this.card(g,W,H,{...q,t:'Home screen',p:14,lines:['Push the control knob for the menus']});
  g.save();g.scale(W/816,H/230);g.fillStyle=q.fg;const R=(x,y,w,h)=>g.fillRect(x,y,w,h),T=(t,x,y,w,h=w)=>PIX(g,t,x,y,w,{w,h}),dim=a=>g.globalAlpha=a,C=(x,y,r=11)=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()};
  if(id=='gain'){const v=(this.gains[this.ch-1]>=0?'+':'')+this.gains[this.ch-1];T('GAIN',32,16,3.2,3.4);R(30,44,78,3);T('Optimal',262,40,3.2,3.4);R(286,72,3,14);R(349,72,3,14);R(286,78,66,3);const l=[0,.2,.4,.6,.74,.88,1][this.lvl];R(33,86,6,48);R(33,90,388*l,40);
   if(this.lvl==6){g.fillStyle=q.bg;T('Overload',168,98,3.2,3.4);g.fillStyle=q.fg}else{R(415,86,6,48);R(408,86,13,3);R(408,131,13,3)}
   g.beginPath();g.moveTo(502,99);g.lineTo(514,110);g.lineTo(502,121);g.fill();R(526,66,146,88);g.fillStyle=q.bg;T(v,602-PIX.w(v,8)/2,76,8,9.4);g.fillStyle=q.fg;T('dB',692,104,4,4.6);T('AUDIO',186,174,3.2,3.4);g.restore();return}
  const L=(x,y,w,h)=>{g.lineWidth=5;g.strokeStyle=q.fg;g.strokeRect(x+2.5,y+2.5,w-5,h-5)},ant=(x,y,s=1)=>{g.lineWidth=3;g.strokeStyle=q.fg;g.beginPath();g.moveTo(x-9*s,y-10*s);g.lineTo(x,y);g.lineTo(x+9*s,y-10*s);g.closePath();g.moveTo(x,y-9*s);g.lineTo(x,y+11*s);g.stroke()},mic=(x,y)=>{R(x-4,y-14,8,16);g.lineWidth=3;g.strokeStyle=q.fg;g.beginPath();g.arc(x,y-1,9,0,Math.PI);g.moveTo(x,y+8);g.lineTo(x,y+14);g.stroke()},
   arrows=(x,y)=>{g.lineWidth=6;g.strokeStyle=q.fg;g.beginPath();g.moveTo(x+8,y+32);g.lineTo(x+32,y+8);g.stroke();for(const [a,b,s] of [[x+38,y+2,1],[x+2,y+38,-1]]){g.beginPath();g.moveTo(a,b);g.lineTo(a-19*s,b);g.lineTo(a,b+19*s);g.fill()}},
   bat=(x,y,w,h,t)=>{L(x,y,w,h);R(x+w,y+13,6,h-26);if(t)T(t,x+(w-PIX.w(t,4.6))/2,y+13,4.6,5);else for(let i=0;i<5;i++)R(x+12+i*21,y+11,15,h-22)},bars=(x,y,n)=>{for(let i=0;i<n;i++)R(x+i*17,y-30-i*6,12,30+i*6)};
  if(SN==1){const [G,c,f]=SX_FREQ[0];for(let i=0;i<4;i++){dim(this.lvl>i?1:.22);C(50,118-i*26)}dim(1);if(this.lvl>4)R(32,8,36,10);if(this.lvl>5){dim(.8);R(74,10,42,32);dim(1);g.fillStyle=q.bg;T('OL',80,16,3,3);g.fillStyle=q.fg}mic(50,147);ant(113,143);bars(129,163,6);T('AUDIO',22,187,3,3.4);T('RF',152,187,3,3.4);ant(202,197);R(234,18,4,196);T(`G:${G} CH:${c}  ${f} MHz`,262,35,2.85,3.6);T('Shure1',262,96,8.8,10.2);if(this.link[0])arrows(549,157);bat(597,152,126,56,'7:40');R(728,18,4,196);
   g.lineWidth=4;g.strokeStyle=q.fg;g.beginPath();g.moveTo(774,27);g.lineTo(781,19);g.lineTo(788,27);g.moveTo(774,205);g.lineTo(781,213);g.lineTo(788,205);g.stroke();R(776,139,11,48);g.restore();return}
  for(let i=0;i<2;i++){const n=pr*2+i,x=i*377,sel=this.ch==n+1||!act&&!i,[G,c,f]=SX_FREQ[n],lv=n==this.ch-1||!SQ&&!n?this.lvl:4;
   if(sel){R(x+10,10,62,66);g.fillStyle=q.bg}else L(x+10,10,60,64);T(n+1,x+28,22,5.6,6);g.fillStyle=q.fg;if(sel)R(x+10,210,368,9);
   T(`G:${G} Ch:${c}`,x+80,18,2.7,3.4);T(f+'MHz',x+80,47,2.7,3.4);T('Shure'+(n+1),x+15,86,5.2,6.2);ant(x+24,185,.9);bars(x+39,205,6);if(this.link[n])arrows(x+150,163);bat(x+196,149,SQ?122:118,56,SQ?'':['8:55','8:04'][n]);
   for(let j=0;j<4;j++){dim(lv>j?1:.22);C(x+352,161-j*26)}dim(lv>4?.75:.15);R(x+334,55,38,10);dim(lv>5?1:lv>4&&!SQ?.75:.12);R(x+334,17,38,32);dim(1);g.fillStyle=q.bg;T('OL',x+338,23,2.8,3);g.fillStyle=q.fg;mic(x+352,187);R(x+(i?755:382)-(i?377:0),18,4,196)}
  g.restore()}
 lights(){return{on:this.on,btn:{},led:this.on&&this.ir?{sync:'r'}:this.on&&this.ev.sync&&this.say.includes('stays on')?{sync:'r'}:{},pr:this.pr}}
}
const SX_PANEL=bt=>{const g=(t,b)=>`<div class="g"><b>${t}</b><div class="r">${b}</div></div>`,set=(t,p)=>g(t,bt(p+'wheel:-1','◀','Turn the knob left')+bt(p+'push','Push')+bt(p+'wheel:1','▶','Turn the knob right'))+`<div class="r">${bt(p+'exit','exit')+bt(p+'sync','sync')}</div>`;
 return `<div class="r">${SQ?`<div class="g">${set('Receivers 1 & 2','A:')}</div><div class="g">${set('Receivers 3 & 4','B:')}</div>`:`<div class="g">${set('Control knob','')}</div>`}</div><div class="leds"><span><i data-l="sync"></i>Sync light</span></div>`};
const SX_EXTRA=S=>[['power',S.on?'Switch off':'Switch on',!S.on],['hold','Hold a transmitter in front of the IR window'],['level','Louder sound']];
const SX_TASKS=[
 {n:'Turn the gain up to +20 dB',p:SL?28:SP(22,23),s:[[SL?'Push the knob and choose 3. Gain.':'Push the knob and choose Audio Settings, then Gain.',S=>S.id=='gain'],['Push the knob, turn it to +20 dB and push again.',S=>S.gains[S.ch-1]==20&&!S.ed&&!!S.ev['save:gain']]]},
 {n:'Find frequencies for a new system',p:SL?29:SP(21,22),s:[[SL?'Choose 1. Frequency Setup, then 1.1 Guided Frequency Setup.':'Choose Frequency Setup.',S=>S.path.includes(SL?'guided':'freq')],['Choose Initialize My System.',S=>S.id=='init'],['Push the knob to start the scan.',S=>S.id=='init'&&S.st==1],[SL?'Push again to assign the frequencies.':'Push again for assign.',S=>!!S.ev['scan:init']]]},
 {n:'Link a transmitter',p:SL?29:SP(19,20),s:[['Press sync.',S=>S.ir==1],['Hold the transmitter in front of the IR window (button below the display).',S=>!!S.ev.sync]]},
 {n:'Lock the menus',p:SL?22:SP(22,23),s:[[SL?'Choose 5. Advanced Settings, then 5.1 Device Lock.':'Choose Device Configuration, Device Settings, then Device Lock.',S=>S.id=='lock'],[`Set it to ${SL?'Lock Menu':'Menu Only'} and push the knob.`,S=>/Only|Menu$/.test(S.vals.lock0)&&!!S.ev['save:lock']&&!S.ed]]},
 SL?{n:'Set the output to mic level',p:15,s:[['Choose 4. Mic/Line Level.',S=>S.id=='mic'],['Set it to Mic and push the knob.',S=>S.vals.mic0=='Mic'&&!!S.ev['save:mic']]]}
 :{n:'Encrypt the sound and link again',p:SP(24,26),s:[['Choose Device Configuration, Audio, then Audio Encryption.',S=>S.id=='enc'],['Set it to On and push the knob.',S=>S.vals.enc0=='On'&&!!S.ev['save:enc']],['Press sync.',S=>S.ir==1],['Hold the transmitter in front of the IR window.',S=>!!S.ev.sync]]}];
