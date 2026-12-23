// Working front panel of the AJA Ki Pro Mini. Built on the Ki Pro Rack and Quad panels (same menu numbers, same buttons); this file holds what differs. Behaviour: manual v4.2, p. 12 to 63.
// Practice set-up: a Canon C300 at 1080i 29.97 on SDI, a formatted card in both slots, no network with DHCP.
const KM_W=['+48V. For condenser microphones that need power.','Mic. For microphones without power.','Line. For a mixer or a recorder.'];
class MiniSim extends QuadSim{
 constructor(){super();Object.assign(this,{src:1,sw:[2],say:'The recorder is stopped. Press a button, or pick a practice task below.'});this.clips.forEach(c=>c.forEach(x=>x.fmt='1080i 29.97'))}
 inFmt(){if(this.v['41.2'])return this.val('41.1');return this.sdi&&this.v['2.1']==this.src-1?'1080i 29.97':''}
 recFmt(){const f=this.inFmt();return this.v['1.1']==1&&/^1080i (25|29)/.test(f)?f.replace('i','p'):f}
 alarms(){const v=this.v,a=[],i=this.inFmt(),hd=v['13.1']==9;if(this.bad)a.push('Please Reboot');if(!i)a.push('No Video Input');if((v['2.2']==0&&v['2.1'])||(v['2.2']==2&&!v['2.1']))a.push('A/V Mismatch');if(v['2.3']&&v['2.2'])a.push('2 Channel Format');
  if(v['1.1']==2&&i){if(!v['2.1'])a.push('Non VFR Format');else if(!hd)a.push('SDI VFR Mismatch')}if(v['14.0']&&i){if(/^[56]/.test(i))a.push('Change Encode Input not HD');else if(v['14.1']==2&&!/^1080(p|PsF)/.test(this.recFmt()))a.push('Invalid Selection')}
  if(!['stop','rec'].includes(this.mode)&&!v['6.1']&&!i)a.push('Genlock Missing');if(!v['19.1']&&v['17.8']>=999&&this.clips.some(c=>c.some(x=>x.n==this.next())))a.push('Name in Use');return a.concat(this.al.map(x=>this.name(x)).filter(x=>!a.includes(x)))}
 enc(){return this.val('14.1')}
 pages(){const v=this.v,m=this.mode,c=this.clip(),s='S'+(this.slot+1),F=f=>[(f||'').replace(' ','  '),''];const a=[m=='stop'?{n:'Idle',l:[[(this.inFmt()||''),this.val('2.1')],[this.enc(),this.val('2.2')],['','']],w:'Before you record: the input format and the chosen input, then the recording format and the sound input.'}:m=='rec'?{n:'Record',l:[['REC',s],F(this.recFmt()),[this.enc(),'']],w:'Recording: the slot, the format with its frame rate, and the recording format.'}:{n:'Play',l:[['PLAY',s],F(c?.fmt),[c?.enc||'ProRes 422','']],w:'Playing: the slot, the format of the clip with its frame rate, and its recording format.'},
   {n:'Timecode',l:[['TC In',''],[this.val('8.0'),''],[v['8.0']==0?this.val('8.1'):v['8.0']==4?this.tc(this.tod()):'','']],w:'Where the timecode of the next recording comes from.'}];
  if(v['9.0'])a.push({n:'Interval',l:[['Interval Rec On',''],['Interval: '+v['9.1'],''],['Time: '+['Sec','Min','Hour'][v['9.2']],'']],w:'Time-lapse recording is on.'});
  const al=this.alarms();return a.concat(al.length?al.map(n=>({n,al:1,l:this.warn(n),w:'Alarm. '+(KR_AL.find(x=>x[0]==n)||['',''])[1]})):[{n:'Normal',l:[['SYSTEM NORMAL',''],['',''],['','']],w:'No alarms.'}])}
 warn(n){const t=n.toUpperCase();if(t.length<=16)return [['WARNING',''],[t,''],['','']];const w=t.split(' ');let a=w.shift();while(w.length&&(a+' '+w[0]).length<=14)a+=' '+w.shift();return [['WARNING',''],[a,''],[w.join(' '),'']]}
 press(b){if(b=='power'){if(this.on){this.say='To switch off, hold this button for 2 seconds.';return}super.press(b);this.slot=0;this.cur=Math.max(0,this.clips[0].length-1);return}super.press(b)}
 transport(b){if(b=='rec'){if(this.inFmt()&&this.alarms().some(x=>['Name in Use','Please Reboot','Change Encode Input not HD'].includes(x))){this.hush=0;this.say='Solve the alarm first.';return}}
  RackSim.prototype.transport.call(this,b);if(b=='rec'&&this.mode=='rec')this.r0=this.v['8.0']==4?this.tod():this.v['8.0']==0?this.v['8.1']*108000:108000}
 save(t){const e=this.enc();super.save(t);const c=this.clip();if(c)c.enc=e}
 adj(d){super.adj(d);if(this.msg=='No Media')this.msg='MEDIA NOT PRESENT'}
 down(){if(this.on)this.pw=2.001} up(){if(this.pw>0){this.pw=0;this.say='Released in time, so the recorder stays on.'}}
 cable(k){if(k=='src'){if(this.mode=='rec'){this.say='Stop the recording first.';return}this.src=3-this.src;this.hit('src'+this.src);this.say=this.src==1?'A Canon C300 is on SDI In. That goes with SDI in 2.1 and 2.2.':'A Canon C100 is on HDMI In. That goes with HDMI in 2.1 and 2.2.';if(!this.inFmt()){this.flash=2;this.hush=0}else this.al=this.al.filter(a=>a!='INPUT FORMAT CHANGED');return}
  if(k=='cam'){const n=this.src==1?'Canon C300':'Canon HDMI';if(!this.sdi||!this.inFmt()||this.v['41.2']){this.say='The picture of the camera does not come in. Check the cable and 2.1 Video Input.';return}if(this.val('13.1')!=n){this.say=`The recorder does nothing. Set 13.1 Camera Data to ${n} first.`;return}if(this.mode=='rec'){this.save('The camera stopped the recorder. ');this.hit('camstop');return}
   if(this.v['12.1']||!this.mount||!this.mod[this.slot]){this.say='There is no card ready to record on.';return}this.view='';this.mode='stop';this.al=[];this.transport('rec');if(this.mode=='rec'){this.hit('camrec');this.say='The camera started the recorder. '+this.say}return}
  if(k=='sdi'&&!this.sdi){this.sdi=true;this.al=this.al.filter(a=>a!='INPUT FORMAT CHANGED');this.hit('back');this.say='The cable is back.';return}
  if(k=='sdi'&&this.mode!='rec'){this.sdi=false;this.hit('loss');this.flash=2;this.hush=0;this.say='The cable is out.';return}
  super.cable(k)}
 swi(){this.sw[0]=(this.sw[0]+1)%3;this.hit('sw');this.say='The switch works for both XLR inputs. '+KM_W[this.sw[0]]}
 // three lines: left, right, and what flashes
 lines(){const E='',v=this.v,B=[['',E],['',E],['',E]],one=t=>[[t,E],['',E],['',E]];if(this.boot)return B;
  if(this.conf)return this.conf.k=='del'?one('ARE YOU SURE?'):one('ERASE S'+(this.slot+1));if(this.msg)return this.msg.length>16?[[this.msg.split(' ').slice(0,2).join(' '),E],[this.msg.split(' ').slice(2).join(' '),E],['',E]]:one(this.msg);
  const A=this.alarms();if(A.length&&(this.view==''||this.view=='status')&&!this.hush)return this.warn(A[Math.floor(this.t/3)%A.length]);
  if(this.view=='status'){const q=this.pages();return q[this.ix.status%q.length].l}
  const p=this.now();if(p){const L=RackSim.prototype.lines.call(this);return [[p.id,E],[p.n,E],L[1]]}
  if(v['12.1'])return [['DATA MEDIA',E],['STATE',E],['',E]];const s='S'+(this.slot+1),pc=this.free[this.slot]+'%';
  if(this.mode=='rec')return [[this.rn,s],['REEL '+this.val('17.0'),pc],[this.tc(this.r0+this.f),E]];
  if(!this.mount||!this.mod[this.slot])return this.warn('Media Not Present');const c=this.clip();return [[c?c.n:'',s],['REEL '+(c?c.r:this.val('17.0')),pc],[c?this.tc(c.t0+this.f):'',E]]}
 // blue display with dark dots, as in AJA's photo
 draw(g){const W=g.canvas.width,H=g.canvas.height,on=this.on,a=on?(this.flash>0?1:.62+.38*this.v['70.2']/8):.42;g.fillStyle='#000';g.fillRect(0,0,W,H);g.globalAlpha=a;const G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,on?'#a9dcee':'#9aa79c');G.addColorStop(1,on?'#7cc3e0':'#8b988e');g.fillStyle=G;g.fillRect(0,0,W,H);g.globalAlpha=1;if(!on)return;const d=W/128*1.45,x0=W*.06;g.fillStyle='#1d5d97';
  if(this.boot){g.fillRect(x0,H*.44,W*.88*this.boot,H*.1);return}
  const wr=(s,x,y,sx,hide)=>{const [b,n]=Array.isArray(hide)?hide:[hide??-1,(hide??-1)<0?0:1];let i=0;for(const c of s){const f=c=='0'?[62,65,65,65,62]:KR_FONT[c]||KR_FONT['?'];if(n&&i>=b&&i<b+n){if(!Array.isArray(hide))g.fillRect(x,y+7*d,5*sx,d*.9)}else for(let k=0;k<f.length;k++)for(let r=0;r<8;r++)if(f[k]>>r&1)g.fillRect(x+k*sx,y+r*d,sx*1.42,d*.94);x+=(f.length+1.25)*sx;i++}},w=s=>{let n=0;for(const c of s)n+=(KR_FONT[c]||KR_FONT['?']).length+1.25;return Math.max(0,n-1.25)};
  this.lines().forEach(([l,r,h],i)=>{l=String(l||'');r=String(r||'');const y=H*[.13,.41,.69][i],room=W*.88,gap=l&&r?5:0,need=(w(l)+w(r)+gap)*d,sx=need>room?d*room/need:d;wr(l,x0,y,sx,h);if(r)wr(r,W*.94-w(r)*sx,y,sx)})}
}
