// Working copy of the Ki Pro GO2 front panel. Behaviour from the manual, p. 9 to 13 and 22 to 43. Shares the knob, menu and playback logic with the Ultra 12G (sim.js).
// Clips, media and network storage are made up for practice.
class GoSim extends KiSim{
 constructor(){super();const cl=(c,n)=>Array.from({length:n},(_,i)=>({n:`Clip_ch${c}_000${i+1}_0001`,len:[12,20,8][i]}));
  Object.assign(this,{textSay:'The manual says a keyboard with letters and numbers opens here, but does not show it. Type the text in the box below the panel instead.',ids:['usb1','usb2','usb3','usb4','usb5','smb'],slot:'usb1',last:'status',jog:false,lost:false,
   paks:{usb1:true,usb2:true,usb3:true,usb4:true,usb5:false},clips:{usb1:cl(1,3),usb2:cl(2,3),usb3:cl(3,3),usb4:cl(4,3),usb5:[],smb:[]},free:{usb1:99,usb2:98,usb3:99,usb4:99,usb5:100,smb:89},
   say:'The recorder is stopped and ready. Press the red button to record all four channels, or turn the knob to choose a clip and press play.'});this.v['31.0']=4;this.fixMount()}
 fixMount(){this.mount={...this.paks,smb:!!this.v['32.5']}}
 meterTag(){return 'CH '+(this.v['6.3']+1)} locked(){return false} multi(){return false}
 on4(i){return this.v[(i+1)+'.0']==1} src(i){return this.v[(i+1)+'.1']} prim(i){return this.ids[this.v[22+2*i+'.0']]} back(i){const b=this.v[22+2*i+'.1'];return b?this.ids[b-1]:null}
 has(i){return this.video||this.src(i)!=0} // the practice cable is on SDI 1
 name(i=0){return `${this.v[21+2*i+'.0']}_ch${i+1}_${String(this.v['31.0']).padStart(4,'0')}_0001`}
 fmt(){return '1080p29.97'} val(id){if(id=='32.10')return '*'.repeat((this.v[id]||'').length);return super.val(id)}
 shown(p){if(p.id=='9.1'&&this.v['9.0']==0)return 'from the network (DHCP)';return this.val(p.id)+''}
 get KB(){return false} get M(){return {x:125,w:633,ty:125,ly:216,lh:408,r0:238,rs:45}}
 // text from the box below the panel
 text(t){const p=this.now();if(this.edit!=p.id||p.t!='text')return;this.v[p.id]=t.slice(0,p.max||60);this.edit=null;this.changed(p)}
 port(id){return id=='smb'?'SMB':'USB '+id[3]}
 tc(){const h=this.v['8.1'],f=Math.floor(this.f),p=n=>String(Math.floor(n)).padStart(2,'0');if(this.v['8.0']==1){const d=new Date;return [d.getHours(),d.getMinutes(),d.getSeconds()].map(p).join(':')+':00'}return [(h+f/108000)%24,f/1800%60,f/30%60,f%30].map(p).join(':')}
 busy(){const o={};if(this.mode=='rec')for(const r of this.recs||[]){o[r.to]=1}return o}
 lights(){const L=super.lights(),b=Math.floor(this.t*2.5)%2==0,o=this.on&&!this.boot,rec=this.busy();delete L.slot1;delete L.slot2;
  L.led=this.ids.slice(0,5).map(p=>!o||!this.paks[p]?0:rec[p]?(b?'a':0):['play','ffwd','rev'].includes(this.mode)&&this.slot==p?(b?'g':0):'g');for(const p of this.ids.slice(0,5))L[p]=this.paks[p];L.func=false;return L}
 // ---- buttons
 press(b){if(this.on&&!this.boot&&!this.conf){
   if(b=='disp'){if(this.view){this.view='';this.edit=null;this.ov=0;this.say='1 of 5: picture only, no text.'}else if(this.ov==3&&this.mode!='rec'){this.view=this.last=='status'||this.mode!='stop'?'status':this.last;this.say='5 of 5: the screen you used last, STATUS, CONFIG or MEDIA, opens again.'}else{this.ov=(this.ov+1)%4;this.say=['1 of 5: picture only, no text.','2 of 5: bars at the top and bottom.','3 of 5: also small meters for each channel.','4 of 5: also a large meter for the headphone sound.'][this.ov]}this.hit('disp');return}
   if(b=='func'){if(!this.v['10.3']){this.say='FUNC is switched off with 10.3 FUNC Button.';return}if(this.mode!='stop'){this.say='Press STOP first. Media can only be chosen when nothing plays or records.';return}this.view='media';this.last='media';this.idx.media=this.list('media').findIndex(p=>p.id=='34.0');this.edit=null;super.press('knob');this.hit('func');this.say='FUNC opens Playback Media Source. Turn to the media you want to play from and push the knob.';return}}
  super.press(b);if(['status','config','media'].includes(b)&&this.view==b)this.last=b;if(b=='status'&&this.view=='status'){this.stab=this.alarms.some(a=>a.act)?3:0;this.tabSay()}}
 trans(b){if(b=='rec'){if(this.mode=='rec')return this.say='While recording only STOP works.';
   const r=[],no=[],miss=[];for(let i=0;i<4;i++)if(this.on4(i)){if(!this.has(i)){no.push(i+1);continue}for(const [to,bak] of [[this.prim(i),''],[this.back(i),'_bak']])if(to&&this.mount[to])r.push({i,to,n:this.name(i)+bak});else if(to=='smb')this.alarm('SMB Share Not Mounted');else miss.push(i+1)}
   if(no.length)this.alarm('No Video Input');if(!r.length){this.say=no.length?'No picture on the inputs, so nothing is recorded.':'There is no channel with media to record on.';return}
   this.recs=r;this.mode='rec';this.jog=false;this.rf=0;this.f=0;this.rname=r[0].n;this.hit('rec');const c=new Set(r.map(x=>x.i)).size;if(r.some(x=>/_bak$/.test(x.n)))this.hit('recbak');if(c<4)this.hit('recfew');if(r.some(x=>x.to=='smb'))this.hit('recsmb');this.say=`Recording ${c} channel${c>1?'s':''}${r.length>c?' and '+(r.length-c)+' backup'+(r.length-c>1?'s':''):''}. The port lights flash amber: do not pull this media out.${miss.length?` There is no media for channel ${miss}, so it is left out here; the manual does not say what the recorder does.`:''}`;return}
  super.trans(b)}
 endRec(why){const L=Math.max(1,Math.round(this.rf/30));for(const r of this.recs)this.clips[r.to].push({n:r.n,len:L});const n=this.recs.length;this.recs=[];this.v['31.0']=this.v['31.0']%9999+1;this.mode='stop';this.f=0;this.clip=Math.max(0,this.cl().length-1);this.hit('saved');this.say=why||`Stopped. ${n} clip${n>1?'s are':' is'} saved with the same clip number. Play shows one clip at a time, now from ${this.port(this.slot)}.`}
 hold(b){if(b=='knob'&&this.on&&!this.boot){if(this.view=='status'&&this.stab==3){this.alarms=this.alarms.filter(a=>a.act);this.hit('clear');this.say='Old alarms are cleared. Alarms that are still active stay.';return}
   if(this.view&&this.view!='status'&&!this.conf){const p=this.now();if(p.t!='act'&&p.t!='info'&&!p.nd){this.v[p.id]=p.d??0;this.edit=null;this.changed(p);this.hit('default');this.say=`${p.id} ${p.n} is back to its factory setting: ${this.shown(p)}.`}return}return}
  if(b=='power'||b=='knob')super.hold(b);else this.press(b)}
 insert(k){this.paks[k]=true;this.fixMount();const a=this.alarms.find(a=>a.n==this.port(k)+' Storage Removed');if(a)a.act=false;this.hit('in');this.hit('in:'+k);this.say=`USB media in port ${k[3]}. Its light turns green when the media is ready.`}
 eject(k){const L=this.busy()[k],pl=this.slot==k&&['play','ffwd','rev'].includes(this.mode);this.paks[k]=false;this.fixMount();this.hit('out');
  if(L){this.recs=this.recs.filter(r=>r.to!=k);this.alarm(this.port(k)+' Storage Removed',2);if(!this.recs.length){this.mode='stop'}this.say='Too soon! The light was flashing amber: this media was recording. The clip can be lost.'}else if(pl){this.mode='stop';this.alarm(this.port(k)+' Storage Removed',2);this.say='Playback stopped. The light was flashing green: no recording is lost, but the clip was playing from here.'}else{this.hit('safe');this.say='Taken out safely. The light was steady green, so the media was not in use.'}if(this.slot==k){this.clip=0;this.f=0}}
 cable(){this.video=!this.video;const ch=[0,1,2,3].filter(i=>this.on4(i)&&this.src(i)==0).map(i=>i+1);if(!this.video){if(!ch.length)return this.say='SDI 1 is unplugged, but no channel uses it.';if(this.mode=='rec'){this.alarm('Input Format Changed');this.hit('loss');this.say=`The picture of SDI 1 is gone. Channel ${ch} goes on recording ${this.v['5.0']?'black':'the last good picture'}. The other channels are not touched.`}else{this.alarm('No Video Input');this.say='SDI 1 is unplugged. STATUS flashes: press it to see the alarm.'}}else{this.alarms.forEach(a=>{if(/Input/.test(a.n))a.act=false});this.say='The picture of SDI 1 is back. The alarm stays in the list until you clear it.'}}
 turn(d){if(this.on&&!this.boot&&!this.conf&&this.view=='status'){this.stab=(this.stab+d+4)%4;if(this.stab==3)this.hit('atab');this.hit('tab'+this.stab);return this.tabSay()}super.turn(d);if(this.conf)this.confSay()}
 tabSay(){this.say=['Chnl/Input: which channels are on, and which video and sound they record. Turn the knob for the other tabs.','File/Encode: quality, file name and storage place of each channel.','SMB: the state of the network storage.','Alarms. Hold the knob for two seconds to clear old ones.'][this.stab]}
 // the confirm question is only described in this manual (p. 42), so it is told in words, not drawn
 get confText(){return true}
 confSay(){this.say=`The recorder now asks you to confirm. The manual does not show that screen. Turn the knob to OK and push it. Chosen now: ${this.confAt?'OK':'Cancel'}.`}
 ask(p){super.ask(p);this.confSay()}
 push(){if(this.view=='status'){if(this.stab==3)this.say='Hold the knob for two seconds to clear old alarms.';return}if(!this.view&&!this.conf){if(this.mode!='rec')this.say='Without a menu the knob only chooses clips: turn it. Then press play.';return}super.push()}
 changed(p){this.hit('set:'+p.id);this.fixMount();this.say=`${p.id} ${p.n} is now ${this.shown(p)}.`;if(p.id=='34.0'){this.slot=this.ids[this.v['34.0']];this.clip=0;this.f=0;this.say=`You now play from ${this.port(this.slot)}. ${this.mount[this.slot]?'Turn the knob to choose a clip.':'There is no media there yet.'}`}
  if(p.id=='32.5'){if(this.v['32.5'])this.free.smb=89;const a=this.alarms.find(a=>/^SMB/.test(a.n));if(a&&this.v['32.5'])a.act=false;this.say=this.v['32.5']?'In this practice version every address connects at once. Check it on the SMB tab of STATUS.':'No network storage.'}
  if(p.id=='9.0'&&this.v['9.0'])this.say='Now fill in 9.1 IP Address, and if needed 9.2 and 9.3. Then switch the unit off and on.'}
 doIt(p){const i=p.id;if(/^35/.test(i)){const l=i=='35.6'?this.ids.slice(0,5).filter(k=>this.paks[k]):['usb'+i[3]].filter(k=>this.paks[k]);if(!l.length)return this.say='There is no media in that port.';l.forEach(k=>{this.clips[k]=[];this.free[k]=100});this.clip=0;this.f=0;this.hit('format');this.say=(l.length>1?'All USB media are':'USB '+l[0][3]+' is')+' formatted as exFAT. All clips on it are gone.'}
  else if(i=='12.1'){(this.pre??={})[this.num]=JSON.stringify(this.v);this.hit('store');this.say=`Stored in preset ${this.num}.`}else if(i=='12.0'){const s=this.pre?.[this.num];if(s)this.v=JSON.parse(s);this.after();this.hit('recall');this.say=s?`Preset ${this.num} is loaded.`:`Preset ${this.num} is still empty in this practice version.`}
  else if(i=='99.0'){const keep=['9.1','9.2','9.3','9.4','10.0'];KPU_PARAMS.forEach(q=>{if(!keep.includes(q.id))this.v[q.id]=this.init(q)});this.after();this.hit('reset');this.say='Factory settings are back. Network addresses, system name, date and time, and presets stayed.'}}
 after(){this.slot=this.ids[this.v['34.0']];this.clip=0;this.f=0;this.fixMount()}
 tick(dt){this.t+=dt;if(this.boot>0)this.boot=Math.max(0,this.boot-dt);if(this.msgT>0)this.msgT=Math.max(0,this.msgT-dt);const c=this.sel();
  if(this.mode=='rec'){this.rf+=dt*30;this.f=this.rf;for(const k in this.busy())this.free[k]=Math.max(1,this.free[k]-dt*.01)}
  else if(c&&['play','ffwd','rev'].includes(this.mode)){this.f+=dt*30*this.speed*(this.mode=='rev'?-1:1);const E=c.len*30-1,all=this.v['34.1']==0,loop=this.v['34.2']==0;if(this.f>=E){if(this.mode=='play'&&all&&this.clip<this.cl().length-1){this.clip++;this.f=0}else if(this.mode=='play'&&loop){if(all)this.clip=0;this.f=0}else{this.f=E;this.mode='pause';this.hit('end');this.say='End of the clip. It pauses on the last picture.'}}if(this.f<=0&&this.mode=='rev'){this.f=0;this.mode='pause'}}}
 // ---- screen, 1280 x 720
 chan1(g,x,y,w,h,i){if(!this.on4(i)||(!this.has(i)&&!(this.mode=='rec'&&!this.v['5.0']))){g.fillStyle=this.on4(i)?'#050506':'#0b0b0d';g.fillRect(x,y,w,h);return}const s=this.src(i);this.pic(g,x,y,w,h,'cam'+s,this.has(i)?this.t*30:0,s)}
 draw(g){g.save();g.setTransform(g.canvas.width/1280,0,0,g.canvas.height/720,0,0);const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},Tx=(s,x,y,c='#e8e8e8',z=30,al='left',b='')=>{g.font=b+' '+z+'px "DejaVu Sans",Verdana,sans-serif';g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y)},Y='#fff200';
  if(!this.on||this.boot){R('#050506',0,0,1280,720);g.restore();return}
  const play=this.mode!='stop'&&this.mode!='rec',c=this.sel(),one=this.v['6.2'];
  if(play&&c)this.pic(g,0,0,1280,720,c.n,this.f,0);else if(one<4)this.chan1(g,0,0,1280,720,one);else for(let i=0;i<4;i++)this.chan1(g,(i%2)*640,(i>>1)*360,640,360,i);
  const al=[1,.75,.5,.25][this.v['6.5']],B=`rgba(18,18,20,${al})`;
  if(this.ov||this.view){const er=this.alarms.find(a=>a.act&&a.sev==2);R(B,0,0,1280,74);R(B,0,646,1280,74);Tx(er?er.n:this.v['9.4'],80,38,er?'#ff3030':'#e8e8e8');Tx(this.tc()+'  ',545,38);Tx({stop:'■',pause:'❚❚'}[this.mode]||'',760,38,'#e8e8e8',26);Tx(this.fmt(),1220,38,'#e8e8e8',30,'right');
   Tx(this.ids.slice(0,5).map((k,i)=>(i+1)+':'+(this.paks[k]?Math.round(this.free[k])+'%':'--')).join(' '),80,684,'#e8e8e8',28);Tx(this.mode=='rec'?this.rname:`${this.port(this.slot)}:  ${c?c.n:this.mount[this.slot]?'':'--'}`,1220,684,'#e8e8e8',28,'right')}
  if(this.ov>=2)for(let i=0;i<4;i++){const X=770+i*96;R('rgba(0,0,0,.72)',X,604,97,42);Tx((i+1)+':',X+8,626,'#ddd',26);for(const j of [0,1]){R('#063',X+44+j*26,612,24,28);if(this.on4(i)&&this.has(i))R('#0b2',X+44+j*26,612,24*this.lev(i*2+j),28)}}
  if(this.ov==3)this.meter(g,1100,123,133,467);
  const box=(x,y,w,h)=>R(`rgba(0,0,0,${Math.max(.6,al)})`,x,y,w,h);
  if(this.view=='status'){['Chnl/Input','File/Encode','SMB','Alarms'].forEach((t,i)=>{const [x,w]=[[118,207],[325,221],[546,106],[652,148]][i],s=this.stab==i;R(s?Y:'rgba(0,0,0,.8)',x,118,w,49);Tx(t,x+w/2,143,s?'#000':'#eee',30,'center')});
   // the four tabs as in figures 14 to 17 of the manual
   const row=(l,v,X,y,z=30,col=Y)=>{Tx(l+':',X,y,'#eee',z,'right');Tx(v,X+6,y,col,z)};box(118,167,780,this.stab==3?471:481);
   if(this.stab==0)for(let i=0;i<4;i++){const y=192+i*113.4;row('Enable Channel '+(i+1),this.val(i+1+'.0'),404,y);row('Video Input '+(i+1),this.val(i+1+'.1'),404,y+37.8);if(this.on4(i)&&this.has(i))Tx(this.fmt(),652,y+37.8,Y,30);row('Audio Input '+(i+1),this.val(i+1+'.2'),404,y+75.6)}
   else if(this.stab==1)for(let i=0;i<4;i++){const y=192+i*113.4,b=this.v[22+2*i+'.1'],to=this.v[22+2*i+'.0'];row('Encode Ch'+(i+1),this.val(21+2*i+'.1'),370,y);row('File Path Ch'+(i+1),'/'+((to<5?this.v['32.'+to]:this.v['32.6'])||'AJA')+'/'+this.name(i)+'.'+this.val('29.1'),370,y+37.8,27);row('Pri/Bak Loc Ch'+(i+1),this.val(22+2*i+'.0')+' / '+(b?this.val(22+2*i+'.1'):'None'),370,y+75.6,27)}
   else if(this.stab==2){const m=this.mount.smb;row('Media State',m?'Mounted':'UnMounted',492,209,30,m?Y:'#ff4040');if(m){row('SMB Server and Share',this.v['32.5'],492,307);row('SMB Net Record Path','/'+(this.v['32.6']||'AJA')+'/',492,405);row('Domain Username',this.v['32.9']||'',492,465);row('Media Capacity',Math.round(this.free.smb)+'%',492,563)}}
   else{let y=167;this.alarms.slice(0,12).forEach(a=>{const red=/Storage Removed/.test(a.n);R(red?'#ff0000':'#c9c9c9',118,y,780,37);Tx(a.n,122,y+19,red?'#fff':'#000',30);y+=38})}}
  else if(this.view)this.drawMenu(g,R,Tx,box,Y);
  g.restore()}
}
// practice tasks: [text, test(sim)]
const at=(S,id)=>S.view&&S.view!='status'&&S.now().id==id;
const GO_TASKS=[
 {n:'Record four cameras and play one back',p:'27, 28',s:[['Press STATUS and look at the four channels',S=>S.ev.status],['Press the red button to start',S=>S.ev.rec],['Press stop. Four clips are saved, one on each USB port',S=>S.ev.saved],['Press play. One clip plays, from USB 1',S=>S.ev.play],['Press stop twice: first pause, then full stop',S=>S.ev.stop&&S.mode=='stop']]},
 {n:'Play a clip from another USB port',p:'12, 28',s:[['Press FUNC',S=>S.ev.func],['Turn to USB Port 3 and push the knob',S=>S.v['34.0']==2],['Press MEDIA to leave the menu, then turn the knob to choose a clip. Its name is at the bottom right',S=>S.v['34.0']==2&&S.ev.browse],['Press play',S=>S.v['34.0']==2&&S.ev.play]]},
 {n:'Record a backup of channel 1',p:27,s:[['Plug USB media into port 5 on the back, with the button under the panel',S=>S.paks.usb5],['Press MEDIA and go to 22.1 Channel 1 Backup Rec Dest',S=>at(S,'22.1')||S.v['22.1']==5],['Choose USB Port 5',S=>S.v['22.1']==5],['Record, then stop. Port 5 now has a clip that ends in _bak',S=>S.ev.recbak&&S.ev.saved]]},
 {n:'Record an HDMI source on channel 2',p:'27, 29',s:[['Press CONFIG and go to 2.1 Video Input 2',S=>at(S,'2.1')||S.v['2.1']>3],['Choose HDMI 1. The picture at the top right changes',S=>S.v['2.1']==4],['Press CONFIG to leave the menu',S=>S.v['2.1']==4&&S.view==''],['Record, then stop',S=>S.v['2.1']==4&&S.ev.saved]]},
 {n:'Record only two channels',p:27,s:[['Set 3.0 Enable Channel 3 to Disable',S=>S.v['3.0']==0],['Set 4.0 Enable Channel 4 to Disable',S=>S.v['4.0']==0],['Record. Only the lights of USB 1 and 2 flash',S=>S.v['3.0']==0&&S.v['4.0']==0&&S.ev.recfew],['Press stop',S=>S.ev.recfew&&S.ev.saved]]},
 {n:'Give channel 1 its own clip name',p:'37, 38',s:[['Press MEDIA and go to 21.0 Channel 1 Clip Name',S=>at(S,'21.0')||S.ev['set:21.0']],['Push the knob and type a name. Finish with Save',S=>S.ev['set:21.0']],['Look at the file name on the second tab of STATUS',S=>S.ev['set:21.0']&&S.view=='status'&&S.stab==1]]},
 {n:'Record to network storage',p:'27, 40, 41',s:[['Set 32.5 SMB Server and Share',S=>S.ev['set:32.5']&&S.v['32.5']],['Check that the SMB tab of STATUS says Mounted',S=>S.mount.smb&&S.view=='status'&&S.stab==2],['Set 22.0 Channel 1 Primary Rec Dest to SMB',S=>S.v['22.0']==5],['Record, then stop',S=>S.ev.recsmb&&S.ev.saved]]},
 {n:'Lose a camera while recording',p:'11, 25, 30',s:[['Press the red button',S=>S.ev.rec],['Pull the SDI 1 cable with the button under the panel',S=>S.ev.loss],['STATUS flashes. Press it to see the alarm',S=>S.ev.loss&&S.view=='status'&&S.stab==3],['Press stop, then plug the cable back in',S=>S.ev.loss&&S.video&&S.mode=='stop'],['Open STATUS, turn to Alarms and hold the knob',S=>S.ev.clear]]},
 {n:'Set a fixed network address',p:'20, 21, 34',s:[['Press CONFIG and go to 9.0 IP Address Type',S=>at(S,'9.0')||S.ev['set:9.0']],['Choose Static Addr',S=>S.v['9.0']==1],['Go to 9.1 IP Address, type an address and choose Save',S=>S.ev['set:9.1']],['Switch the unit off and on again',S=>S.ev['set:9.1']&&S.ev.on]]},
 {n:'Format a USB stick',p:42,s:[['Press MEDIA and go to 35.2 Format USB Port 2 Media',S=>at(S,'35.2')||S.ev.format],['Push the knob, turn to Ok and push again',S=>S.ev.format]]},
 {n:'Put one setting back to normal',p:11,s:[['Change 6.5 Screen Overlay Opacity',S=>S.ev['set:6.5']],['Hold the knob on that setting',S=>S.ev.default&&S.v['6.5']==1]]},
 {n:'Switch off and on',p:13,s:[['Hold the power button',S=>S.ev.off],['Press it once to start again',S=>S.ev.on]]}
];
