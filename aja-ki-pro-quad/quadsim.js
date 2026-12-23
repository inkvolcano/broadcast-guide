// Working front panel of the AJA Ki Pro Quad. Built on the Ki Pro Rack panel (same menu numbers, same buttons); this file holds what differs. Behaviour: manual v5.2r3, p. 12 to 56.
// Practice set-up: a Canon C500 in 4K RAW at 29.97 on SDI 1, a formatted module in both slots, no network with DHCP.
class QuadSim extends RackSim{
 constructor(){super();Object.assign(this,{src:1,kn:[5,5,5],pop:[0,0,0],sw:[2,2],pw:0,cr:0});delete this.sdi;this.sdi=true;
  this.clips=[[{n:'SC1ATK1',len:900,t0:108000,r:'001',fmt:'4K p29.97'},{n:'SC1ATK2',len:450,t0:108000,r:'001',fmt:'4K p29.97'}],[]]}
 get st(){return 0}
 ip(id){const m=this.v['50.1'];if(m==0)return this.v[id];return m==1?{'50.2':[10,65,74,65],'50.3':[255,0,0,0],'50.4':[10,0,0,1]}[id]:{'50.2':[192,168,0,2]}[id]||null}
 inFmt(){if(this.v['41.2'])return this.val('41.1');if(!this.sdi)return '';return this.src==1&&this.v['2.1']==0?'4K p29.97':this.src==2&&this.v['2.1']==2?'1080i 29.97':''}
 recFmt(){let f=this.inFmt();const c=this.v['1.4'];if(!f)return '';if(c==1)f=f.replace(/^4K/,'QHD');if(c==2)f=f.replace(/^4K/,'2K').replace(/^QHD /,'1080');return this.v['1.1']==1&&/^1080i (25|29)/.test(f)?f.replace('i','p'):f}
 name(n){return (KR_AL.find(a=>a[0].toUpperCase()==String(n).toUpperCase())||[n])[0]}
 alarms(){const v=this.v,a=[],i=this.inFmt(),o=1-this.slot;if(this.bad)a.push('Please Reboot');if(!i)a.push('No Video Input');if(v['2.2']==1&&v['2.3']==1)a.push('2 Channel Format');if(v['1.1']==2&&i)a.push('Non VFR Format');
  if(v['12.2']&&(!this.mod[o]||this.clips[o].length))a.push(this.mod[o]?'Rollover Media Full':'No Rollover');if(!['stop','rec'].includes(this.mode)&&(v['6.1']==2||(v['6.1']==0&&!i)))a.push('Genlock Missing');
  if(!v['19.1']&&v['17.8']>=999&&this.clips.some(c=>c.some(x=>x.n==this.next())))a.push('Name in Use');return a.concat(this.al.map(x=>this.name(x)).filter(x=>!a.includes(x)))}
 meter(i){const b=[0,4,7][this.snd];return b?Math.max(0,Math.min(7,b+this.kn[i]-5)):0}
 lights(){const L=super.lights();L.kn=this.kn;L.pop=this.pop;L.sw=this.sw;L.mod=this.mod;L.vus=L.on&&!this.boot?[this.meter(0),this.meter(1)]:[0,0];L.vu=0;return L}
 pages(){const v=this.v,pl=!['stop','rec'].includes(this.mode),c=this.clip();const a=[pl?{n:'Play',l:[[c?.fmt||'',''],[this.val('1.5'),'']],w:'Playing: the format of the clip, and the conversion on the output.'}:{n:'Record',l:[[this.inFmt(),this.val('2.1')],[this.recFmt(),this.val('2.2')]],w:'Line 1 is the input format and the chosen input. Line 2 is the recording format and the sound input.'},{n:'Timecode',l:[['TC In',this.val('8.0')],[v['8.0']==0?this.val('8.1'):v['8.0']==3?this.tc(this.tod()):'','']],w:'Where the timecode of the next recording comes from.'}];
  if(v['9.0'])a.push({n:'Interval',l:[['Interval Record Enabled',''],['Interval Frames: '+v['9.1'],'Time: '+this.val('9.2')]],w:'Time-lapse recording is on.'});
  const al=this.alarms();return a.concat(al.length?al.map(n=>({n,al:1,l:[['WARNINGS',''],[n,'']],w:'Alarm. '+(KR_AL.find(x=>x[0]==n)||['',''])[1]})):[{n:'Normal',l:[['SYSTEM NORMAL',''],['','']],w:'No alarms.'}])}
 press(b){if(b=='power'&&this.on){this.say='To switch off, hold this button for 3 seconds. The display counts down.';return}super.press(b);if(this.msg=='PRESS STOP TO CONFIRM')this.msg='PRESS STOP';if(this.msg=='No Storage')this.msg='No Media'}
 transport(b){if(b=='rec'){const a=this.alarms();if(this.v['13.1']&&this.inFmt()){if(this.mode!='stop')this.mode='stop';this.alarm('Turn Off Camera Data');this.hit('camlock');this.say='A camera is chosen in 13.1 Camera Data, so the record button does not work. Start on the camera, or set 13.1 to NONE.';return}
   if(a.some(x=>['Name in Use','Please Reboot','2 Channel Format','Non VFR Format'].includes(x))&&this.inFmt()){this.hush=0;this.say='Solve the alarm first.';return}}
  super.transport(b)}
 sel(d){if(this.view)return super.sel(d);if(this.mode=='pause'&&d<0&&this.clip()){this.f=0;this.hit('browse');this.say='Back at the start of '+this.clip().n+'.';return}return super.sel(-d)}
 adj(d){if(!this.view&&this.mode=='stop'&&this.clip()){const c=this.clip();this.f=Math.max(0,Math.min(c.len-1,this.f+d));this.hit('step');this.say=d>0?'One frame forward.':'One frame back.';return}super.adj(d);if(this.msg=='No Storage')this.msg='No Media'}
 hold(b){super.hold(b);if(/^Format D/.test(this.msg)){this.msg='';this.mt=0}}
 // the power button counts down while you hold it
 down(){if(this.on)this.pw=3.001} up(){if(this.pw>0){this.pw=0;this.say='Released in time, so the recorder stays on.'}}
 moving(){return this.pw>0||super.moving()}
 tick(dt){if(this.pw>0&&(this.pw-=dt)<=0){this.pw=0;super.hold('power');return}super.tick(dt)}
 cable(k){if(k=='src'){if(this.mode=='rec'){this.say='Stop the recording first.';return}this.src=3-this.src;this.hit('src'+this.src);this.say=this.src==1?'A Canon C500 gives 4K RAW on SDI 1. That goes with SDI 1 RAW in 2.1.':'An HD camera gives 1080i 29.97 YCbCr on SDI 1. That goes with SDI 1 YCbCr in 2.1.';if(!this.inFmt()){this.flash=2;this.hush=0}else this.al=this.al.filter(a=>a!='INPUT FORMAT CHANGED');return}
  if(k=='cam'){if(this.src!=1||!this.sdi){this.say='Only the Canon C500 in this practice set-up sends start and stop.';return}if(this.v['13.1']!=3){this.say='The recorder does nothing. Set 13.1 Camera Data to Canon C500 first.';return}if(this.mode=='rec'){this.save('The camera stopped the recorder. ');this.hit('camstop');return}
   if(this.v['12.1']||!this.mount||!this.mod[this.slot]){this.say='There is no module ready to record on.';return}this.view='';this.mode='stop';const c=this.v['13.1'];this.v['13.1']=0;this.al=[];this.transport('rec');this.v['13.1']=c;if(this.mode=='rec'){this.hit('camrec');this.say='The camera started the recorder. '+this.say}return}
  if(k=='sdi'&&this.mode=='rec'&&this.sdi&&!this.v['41.2']){this.sdi=false;this.hit('loss');if(this.v['32.0'])this.say='The picture is gone. The recording goes on with color bars and the words LOSS OF VIDEO.';else{this.save('');this.al.push('INPUT FORMAT CHANGED');this.flash=2;this.hush=0;this.say='The picture is gone, so the recording stopped.'}return}
  if(k=='snd'){this.snd=(this.snd+1)%3;this.hit('snd'+this.snd);this.say=['No sound on the XLR inputs.','Good level on the XLR inputs: green lights.','Too loud: the red lights are on. Turn the Mic/Line knobs down, or lower the sound on the mixer or camera.'][this.snd];return}
  super.cable(k)}
 knob(i,a){const n=['left Mic/Line','right Mic/Line','Phones'][i];if(a=='push'){this.pop[i]^=1;this.hit(this.pop[i]?'pop'+i:'in'+i+'k');this.say=this.pop[i]?`The ${n} knob popped out. Now you can turn it.`:`The ${n} knob is back in, so nobody can turn it by accident.`;return}
  if(!this.pop[i]){this.say=`Push the ${n} knob first. It pops out.`;return}this.kn[i]=Math.max(0,Math.min(10,this.kn[i]+(a=='+'?1:-1)));this.hit('turn'+i);this.say=i==2?'The headphones are '+(a=='+'?'louder.':'softer.'):`The ${i?'right':'left'} level goes ${a=='+'?'up':'down'}. Watch the meter.`}
 swi(i){this.sw[i]=(this.sw[i]+1)%3;this.hit('sw');const s=this.sw[i];this.say=`${i?'Lower':'Upper'} XLR input: ${['+48V. For condenser microphones that need power.','Mic. For microphones without power.','Line. For a mixer or a recorder.'][s]}`}
 lines(){const E='',v=this.v;if(this.pw>0)return [[String(Math.ceil(this.pw-.001)),E],['',E]];if(this.boot)return [['',E],['',E]];
  if(this.conf&&this.conf.k!='del')return [['ERASE S'+(this.slot+1),E],['',E]];
  if(!this.msg&&!this.conf){const A=this.alarms();if(A.length&&(this.view==''||this.view=='status')&&!this.hush)return [['WARNINGS',E],[A[Math.floor(this.t/3)%A.length],E]];
   if(!this.view&&!v['12.1']&&(!this.mount||!this.mod[this.slot])&&this.mode!='rec')return [['WARNINGS',E],['No Media',E]]}
  const L=super.lines();L.forEach(l=>{if(/^D\d \d+%$/.test(l[1]))l[1]=l[1].replace('D','S').replace(' ','  ')});const p=!this.msg&&!this.conf&&this.view!='status'?this.now():null;if(p&&L[0][0]==p.id)L[0]=[p.id+'   '+p.n,E];return L}
 draw(g){const W=g.canvas.width,H=g.canvas.height;g.fillStyle='#000';g.fillRect(0,0,W,H);if(!this.on)return;const a=this.flash>0?1:.5+.5*this.v['70.2']/8;g.fillStyle=`rgba(255,255,255,${a})`;const y0=H/2,s=W*.044;g.font=`400 ${s}px "Myriad Pro","Segoe UI","Open Sans",Arial,sans-serif`;g.textBaseline='middle';
  if(this.boot){g.fillRect(W*.03,y0-s*.15,W*.94*this.boot,s*.3);return}
  this.lines().forEach(([l,r,h],i)=>{const y=y0+(i-.5)*s*1.95,x=W*.026,[p,n]=Array.isArray(h)?h:[h??-1,(h??-1)<0?0:1];g.textAlign='left';if(p>=0&&n){const w=t=>g.measureText(t).width;g.fillText(l.slice(0,p),x,y);g.fillText(l.slice(p+n),x+w(l.slice(0,p+n)),y);if(!Array.isArray(h))g.fillRect(x+w(l.slice(0,p)),y+s*.5,s*.5,s*.07)}else g.fillText(l,x,y);if(r){g.textAlign='right';g.fillText(r,W*.948,y)}})}
}
