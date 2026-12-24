// Working front panel of the first AJA Ki Pro. Built on the Ki Pro Rack and Quad panels (same menu numbers, same buttons); this file holds what differs. Behaviour: manual v3.2, p. 14 to 72.
// Practice set-up: a Canon C300 at 1080i 29.97 on SDI, a formatted storage module (D1) and a formatted ExpressCard in slot 1 (S1), no network with DHCP, no wireless network.
const KI_SW=['Line. For a mixer or a recorder.','Mic. For microphones without power.','Mic +48V. For condenser microphones that need power.'],
KI_T=[['the module in slot 1','the storage module'],['the module in slot 2','the ExpressCard in slot 1'],['The light of slot 1','The light of the storage module'],['The light of slot 2','The light of card slot 1'],['Slot 1 is released','The storage module is released'],['Slot 2 is released','Card slot 1 is released'],['take the module out. Press SLOT again for the other slot','take it out. Press SLOT again for the other one'],['Slot 1 is selected','The storage module is selected'],['Slot 2 is selected','Card slot 1 is selected'],['There is no module in slot 1','The storage module is not in its slot'],['There is no module in slot 2','There is no card in slot 1'],['The module is back in slot 1','The storage module is back'],['The module is back in slot 2','The card is back in slot 1'],['The module of slot 1 is out','The storage module is out'],['The module of slot 2 is out','The card is out'],['12.1 Media State is Data-LAN, so','12.1 Media State is not Record-Play, so'],['The module is formatted','The drive or card is formatted'],['This module already','This drive or card already'],['Format the module first','Format it first'],['on this module','on this drive or card'],['99.0','99.1']];
class KiSim extends QuadSim{
 constructor(){super();Object.assign(this,{sw:[0],gone:0,say:'The recorder is stopped. Press a button, or pick a practice task below.'});this.clips.forEach(c=>c.forEach(x=>x.fmt='1080i 29.97'));this.free=[92,100];this.fill()}
 get say(){return this._s} set say(t){for(const [a,b] of KI_T)t=t.replace(a,b);this._s=t}
 fill(){this.v['54.2']??=[0,0,0,0];this.v['54.3']??=[255,255,255,0]}
 ip(id){if(id[1]=='4')return this.v['54.1']?this.v[id]:id=='54.3'?[255,255,255,0]:null;return super.ip(id)}
 val(id){if(id=='53.4'&&!this.ed){if(!this.v['53.5'])return '*'.repeat(this.v[id].length);if(this.gone)return ''}return super.val(id)}
 inFmt(){return RackSim.prototype.inFmt.call(this)} recFmt(){return RackSim.prototype.recFmt.call(this)}
 alarms(){const v=this.v,a=[],i=this.inFmt(),hd=/^(720|1080)/.test(i);if(this.bad)a.push('PLEASE REBOOT');if(!i)a.push('RECORD FORMAT');if(!v['41.2']&&((v['2.2']==0&&v['2.1']!=0)||(v['2.2']==3&&v['2.1']!=1)))a.push('A/V MISMATCH');if(v['2.3']&&v['2.2'])a.push('2 CHANNEL FORMAT');
  if(v['1.1']==2){if(v['2.1'])a.push('SDI VFR MISMATCH');else if(i)a.push('NON VFR FORMAT')}if(hd&&(v['3.1']||v['3.2']==1))a.push('INVALID SELECTION');if(this.slot==1&&this.mount&&v['14.1']==1)a.push('CHANGE ENCODE TYPE');
  if(!['stop','rec'].includes(this.mode)&&(v['6.1']==1||(!v['6.1']&&!i)))a.push('GENLOCK MISSING');if(!v['19.1']&&v['17.8']>=999&&this.clips.some(c=>c.some(x=>x.n==this.next())))a.push('NAME IN USE');const m=this.al.filter(x=>!a.includes(x));return m.includes('NO VIDEO INPUT')?m.concat(a):a.concat(m)}
 lights(){const L=super.lights();L.wifi=L.on&&!this.boot&&this.v['53.1']==1;return L}
 pages(){const v=this.v,o=v['8.0'];v['8.0']=0;const a=RackSim.prototype.pages.call(this);v['8.0']=o;const t=a.find(p=>p.n=='Timecode');t.l=[['TC In',this.val('8.0')],[o==0?this.val('8.1'):o==4?this.tc(this.tod()):'','']];return a}
 // 8.0 only offers FW400 and RS422 when 35.2 asks for them
 tcs(){const r=this.v['35.2'];return [0,1,2,...(r==2?[3]:[]),4,...(r==1?[5]:[])]}
 press(b){if(b=='power'){if(this.on){this.say='To switch off, hold this button for 2 seconds.';return}RackSim.prototype.press.call(this,b);this.slot=0;this.f=0;this.cur=Math.max(0,this.clips[0].length-1);return}RackSim.prototype.press.call(this,b)}
 transport(b){if(b=='rec'){if(!this.inFmt()){this.mode='stop';this.alarm('NO VIDEO INPUT');this.say='There is no picture, so you cannot record.';return}if(this.alarms().includes('CHANGE ENCODE TYPE')){this.mode='stop';this.hush=0;this.say='ProRes 422 (HQ) does not work on an ExpressCard. Choose another type in 14.1.';return}}
  RackSim.prototype.transport.call(this,b);if(b=='rec'&&this.mode=='rec'){const o=this.v['8.0'];this.r0=o==0?this.v['8.1']*108000:o==4?this.tod():108000}}
 adj(d){const p=this.now(),v=this.v;if(!this.view&&this.mode=='stop'&&this.clip()){const c=this.clip();this.f=Math.max(0,Math.min(c.len-1,this.f+d));this.hit('step');this.say=d>0?'One frame forward.':'One frame back.';return}
  if(p?.id=='8.0'){const L=this.tcs(),i=Math.max(0,Math.min(L.length-1,L.indexOf(v['8.0'])+d));v['8.0']=L[i];this.hit('set:8.0');this.tell();return}
  if(p?.id=='35.2'){v['35.2']=Math.max(0,Math.min(2,v['35.2']+d));v['8.0']=[0,5,3][v['35.2']];this.hit('set:35.2');this.tell();return}
  if(p?.t=='ip'&&p.id[1]=='4'){if(!v['54.1']){this.say='First set 54.1 802.11 IP Config to STATIC ADDR.';return}if(!this.ed)this.ed={id:p.id,i:0,v:[...v[p.id]]};const e=this.ed;if(e.i<4)e.v[e.i]=(e.v[e.i]+d+256)%256;this.say='ADJUST changes this number. SELECT up goes to the next one.';return}
  if(p?.id=='53.4'&&!this.ed&&this.gone)v['53.4']='';
  RackSim.prototype.adj.call(this,d);if(p?.id=='53.5'&&!v['53.5']&&v['53.4'])this.gone=1}
 edSave(p){if(p.id=='53.4')this.gone=0;super.edSave(p)}
 hold(b){const o=this.v,rs=this.on&&!this.boot&&this.now()?.t=='reset';if(this.on&&b=='both'&&this.now()?.id=='35.2')o['8.0']=0;RackSim.prototype.hold.call(this,b);if(rs&&this.v!==o){this.v['14.1']=0;if(b!='both')for(const k in o)if(/^5[34]/.test(k))this.v[k]=o[k];if(b!='both')this.say='The factory settings are loaded. Network, wireless, name, date and time are the same as before.'}this.fill()}
 down(){if(this.on)this.pw=2.001} up(){if(this.pw>0){this.pw=0;this.say='Released in time, so the recorder stays on.'}}
 cable(k){if(k=='cam'||k=='lanc'){const c=k=='cam';if(c&&(!this.inFmt()||this.v['41.2'])){this.say='The picture of the camera does not come in. Check the cable and 2.1 Video Input.';return}if(c&&this.val('13.1')!='Canon C300'){this.say='The recorder does nothing. Set 13.1 Camera Data to Canon C300 first.';return}if(!c&&this.v['8.3']!=2){this.say='The recorder does nothing. Set 8.3 Arm Recording to LANC/REC KEY first.';return}
   if(this.mode=='rec'){this.save(c?'The camera stopped the recorder. ':'The LANC controller stopped the recorder. ');this.hit(k+'stop');return}if(this.v['12.1']||!this.mount||!this.mod[this.slot]){this.say='There is no drive or card ready to record on.';return}this.view='';this.mode='stop';this.al=[];this.transport('rec');if(this.mode=='rec'){this.hit(k+'rec');this.say=(c?'The camera':'The LANC controller')+' started the recorder. '+this.say}return}
  if(k=='snd')return super.cable(k);const v=this.v,o=v['70.1'];if(k=='wait')v['70.1']=[0,2,1][o];RackSim.prototype.cable.call(this,k);v['70.1']=o}
 swi(){this.sw[0]=(this.sw[0]+1)%3;this.hit('sw');this.say='The switch works for both XLR inputs. '+KI_SW[this.sw[0]]}
 lines(){const L=RackSim.prototype.lines.call(this);L.forEach(l=>{for(const i of [0,1])if(typeof l[i]=='string')l[i]=l[i].replace(/^D2 /,'S1 ').replace('Format D2','Format S1')});return L}
 dots(){const v=this.v,o=v['70.1'];v['70.1']=[0,2,1][o];const D=super.dots();v['70.1']=o;return D}
 draw(g){RackSim.prototype.draw.call(this,g)}
}
