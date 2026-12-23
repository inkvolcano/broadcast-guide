// Ki Pro Ultra and Ki Pro Ultra Plus: settings and working front panel. Made from the settings and the simulator of the Ultra 12G (menus.js and sim.js, loaded before this file).
// Everything that differs comes from the two manuals: Ultra v3.3r1 and Ultra Plus v5.0r2. KPO ('ultra' or 'plus') is set in model.js of each guide.
const KPO_P=KPO=='plus',KPO_NAME=KPO_P?'Ki Pro Ultra Plus':'Ki Pro Ultra';
{
// page of every setting in this manual
const pg=KPO_P?{36:'12.1',37:'12.2 12.3',38:'12.6 14.1 14.2 14.3-14.5',39:'14.6 15.1 15.2 15.3 15.4 16.0',40:'16.2 16.3 16.35 17.0 17.1',41:'17.2',42:'17.3 17.4 17.5 17.6 17.7',43:'19.1 19.2',44:'19.4 19.5 19.6-19.9 22.1',45:'22.4',46:'1.1 1.10 1.11 1.15',47:'1.16 1.3 1.4 1.5',48:'1.6 1.63 1.64 1.65',49:'1.66 1.68',50:'1.69 1.70 1.71 1.72',51:'1.73 1.74 1.8 1.90 1.91 1.93',52:'2.0 2.1 2.10 2.11-2.13',53:'2.15 2.2 2.3',54:'2.4 2.5 2.7 4.1',55:'6.1 8.0 8.1 8.2 8.3',56:'9.0 9.1 9.2 32.0 35.2',57:'35.6 41.1',58:'41.2 41.3',59:'50.1 50.2 50.3 50.4',60:'50.5 50.6',61:'50.9 55.4 55.7',62:'55.71 70.10 70.2 80.1 80.2 91.1 92.1 99.1'}
:{35:'12.1',36:'12.2',37:'12.3 14.1 14.2',38:'15.1 15.2 15.3 15.4 16.0 16.1',39:'16.2 16.25 17.0 17.1 17.2',41:'17.3 17.4 17.5 17.6 17.7',42:'19.1 19.2',43:'19.4 22.1 22.4',44:'1.1 1.3 1.4',45:'1.5 1.6 1.64',46:'1.65 1.66 1.68',47:'1.69 1.70',48:'1.8 1.90 1.93 2.1 2.15',49:'2.2 2.3 2.4',50:'2.5 4.1 6.1 8.0',51:'8.1 8.2 8.3 9.0 9.1',52:'9.2 32.0 35.2 41.1',53:'41.2',54:'41.3 50.1 50.2 50.3',55:'50.4 50.5',56:'50.6 50.9 55.4 55.7',57:'55.71 70.10 70.2 80.1 80.2 91.1 92.1',58:'99.1'};
const P={};for(const k in pg)pg[k].split(' ').forEach(i=>P[i]=+k);
if(KPO_P){P['12.2']=[31,37];P['12.6']=[31,38];P['1.10']=[31,46];P['19.5']=[43,44];P['16.0']=[17,39];P['16.2']=[17,40];P['16.35']=[33,40];P['50.1']=[22,59];P['55.7']=[61];P['2.1']=[31,52]}else{P['16.0']=[17,38];P['16.1']=[18,38];P['16.25']=[33,39];P['50.1']=[23,54];P['9.0']=51;P['2.1']=[32,48];P['55.7']=[56,57];P['41.1']=[52,53]}
// settings with another number in the Ultra
const num={'14.6':'14.2','16.2':'16.1','16.3':'16.2','16.35':'16.25','1.94':'1.93'};if(KPO_P)for(const k of ['14.6','16.2','16.3','16.35'])delete num[k];
// same settings, other choices, defaults or words
const ch={
 '1.6':{d:4,w:'How many SDI outputs carry the picture, and in which colour format. SDI 1 and SDI 1-2 go up to 2K. UltraHD and 4K need SDI 1-4.',x:'A single cable above 29.97 frames per second is 3G-SDI. The next device must be able to take that.'},
 '1.65':{w:'How UltraHD and 4K are split over four cables: in quarters (Square) or by alternating samples (2SI). It does nothing when 1.6 SDI Out is on SDI 1.'},
 '1.8':{m:KPO_P?'S':undefined},
 '1.90':{w:'Puts timecode and the transport state on the SDI MON picture. The four main SDI outputs stay clean.'},
 '1.94':{n:'LCD Overlay Opacity',nd:1},
 '2.1':{nd:1},'2.0':{nd:1},
 '2.15':{n:'Image Division Input',w:'How an UltraHD or 4K input is split over cables. Auto reads the signal label; force it if the label is wrong. It does nothing with SDI 1, Fiber 1 or HDMI.'},
 '4.1':{w:'The analog level that counts as full scale, for the inputs and the outputs. +24 is the US professional level, +18 European, +15 German and +12 consumer.'},
 '32.0':{d:0,w:'What happens if the source disappears while recording. Stop Rec ends the recording. Cont Rec keeps going and records colour bars with a LOSS OF VIDEO text.'},
 '35.2':{o:['Local Only','RS-422 Only']},
 '22.1':{n:'Gang Clip Name',o:['Master Name','Subordinate Name'],w:'When several Ki Pros record together as a gang, this one takes its clip names from the controlling unit or uses its own.'},
 '50.5':{d:KPO_NAME},'80.2':{d:KPO_P?'5.0':'3.3'},
 '1.69':{o:['Off','HDR-10 (SD 2084/PQ)','HLG (Hybrid Log Gamma)','Trad Gamma SDR','Trad Gamma HDR']},
 '16.0':{w:'File system for the next format: HFS+ for a Mac, ExFAT for a PC.',o:['HFS+','ExFAT']},
 '15.1':{w:'One plays a clip and stops. All and Playlist go on with the next clip on the media or in the playlist.'},
 ...(KPO_P?{
  '1.10':{x:'Multi-channel recording needs Pak 2000, Pak 1000, Pak 512 (R1) or Pak 256 (R1 or R2). The cameras must be genlocked together, or recording and monitoring can fail.'},
  '1.11':{x:'All inputs must be genlocked together.'},
  '1.91':{n:'Super Out Position',o:['Bottom Center','Bottom Left','Bottom Right','Top Center','Top Left','Top Right'],d:0,w:'Where the timecode and transport state sit on the SDI MON picture.'},
  '1.69':{o:['Off','HDR-10 (SD 2084/PQ)','HLG (Hybrid Log Gamma)','Trad Gamma SDR','Trad Gamma HDR'],w:'Writes HDR information into ProRes recordings and the HDMI signal. It does not change the picture itself, and the SDI outputs do not carry the information.'},
  '12.6':{x:'It formats the next Pak by itself. Take a full Pak out if you want to keep it. Needs firmware 5.0 or newer.'},
  '35.6':{n:'RS-442 ID',w:'How the recorder introduces itself to the controller: as a Sony deck or as a Ki Pro. KiPro Ultra is for both the Ultra and the Ultra Plus. The manual prints the name of this setting as RS-442.'}
 }:{
  '12.2':{w:'Carries on recording on the other Pak when the first one reaches the 10% limit. The clip gets +1 behind its name.'},
  '1.66':{x:'Keep 1.3 Progressive Playback on Progressive for HDMI. Full Raster switches Super Out off.'},
  '1.68':{o:['Auto','10-bit YCbCr','8-bit RGB','4K 4:2:0 (High FR)']},
  '1.69':{o:['Off','HDR-10 (SD 2084/PQ)','HLG (Hybrid Log Gamma)','Trad Gamma SDR','Trad Gamma HDR'],w:'Writes HDR information into ProRes recordings. It does not change the picture itself.',x:'It replaces HDR information that is already on the input. The manual says the HDMI and SDI outputs do not carry it.'},
  '14.1':{o:['ProRes 444','ProRes 422 HQ','ProRes 422','ProRes 422 LT','ProRes 422 PX','DNxHD HQX (220x)','DNxHD SQ (145)','DNxHD LB (36)','DNxHR HQX','DNxHR SQ','DNxHR LB'],d:0},
  '19.1':{n:'Custom Clip'},
  '22.4':{w:'Stores CEA-708 closed captions from the SDI signal in the recording. They come back on the main SDI outputs, not on HDMI or SDI MON.'},
 })};
if(KPO_P)ch['22.4']={w:'Stores CEA-708 closed captions from the SDI signal in the recording. Not in multi-channel mode, and not for HDMI or SDI MON.'};
const gone=new Set(KPO_P?['1.12','1.78','1.92','1.93']:['1.10','1.11','1.12','1.15','1.16','1.63','1.71','1.72','1.73','1.74','1.78','1.91','1.92','1.93','2.0','2.10','2.11-2.13','2.7','12.6','14.2','14.3-14.5','19.5','19.6-19.9','35.6']);
const L=KPU_PARAMS.filter(q=>!gone.has(q.id)).map(q=>{const r={...q,...ch[q.id]};for(const k in r)if(r[k]===undefined)delete r[k];if(num[q.id]){r.as=q.id;r.id=num[q.id]}if(!KPO_P)delete r.m;for(const f of ['w','x'])if(r[f])r[f]=r[f].replace(/\bPAK(s?)\b/g,'Pak$1');if(P[r.id]==null)console.error('no page',r.id);r.p=P[r.id];return r});
KPU_PARAMS.length=0;KPU_PARAMS.push(...L);
[46,47,50,51,52,55,56,57,59,61,36,38,39,39,40,44].forEach((v,i)=>KPU_TABS[i][2]=KPO_P?v:[44,45,47,48,48,50,51,52,54,56,35,37,38,38,39,43][i]);
// alarms: names and pages in this manual
const A=KPU_ALARMS.filter(a=>KPO_P||!/A\/V format|Interval Record|Multi Channel|Record Inhibited|Infinite/.test(a[0])).map(a=>[...a]);
A[0]=['Input Format Changed','The signal disappeared or changed during a recording. The recording stops, unless Loss of Video is set to continue.'];
const last=A.findIndex(a=>a[0]=='Media Not Present');A.forEach((a,i)=>{a[2]=i<=last?34:KPO_P&&/Multi Channel|Inhibited|Infinite/.test(a[0])?36:35;if(a[0]=='No Clip Name')a[1]='A gang recording needs a custom clip name that does not exist.';a[1]=a[1].replace(/PAK/g,'Pak')});
KPU_ALARMS.length=0;KPU_ALARMS.push(...A);
// the on-screen keys of the Ultra have four more signs (figure 16)
if(!KPO_P)KPU_KEYS.splice(0,KPU_KEYS.length,...'abcdefghijklmnopqrstuvwxyz1234567890.,:!@#$%^&*()-_+','Delete','Caps','Space','Cancel','Save');
}
class KpoSim extends KiSim{
 constructor(){super();const v=this.v;v['2.1']=4;v['14.1']=KPU_PARAMS.find(p=>p.id=='14.1').o.indexOf('ProRes 422 HQ')} // as in the Status figure of the manual
 multi(){return KPO_P&&this.v['1.10']==1}
 codec(){return (this.multi()?this.val('14.2'):this.val('14.1')).replace(/ HQ$/,' (HQ)')}
 fmt(){return this.v['41.2']?this.val('41.1'):this.multi()?'1920x1080i 29.97':'3840x2160p 60'} // both from the pictures in the manual
 get other(){return this.slot=='slot1'?'slot2':'slot1'}
 alarm(n,...a){if(/^Loss Of Video/i.test(n))n='Input Format Changed';if(!KPO_P&&/Enabled$/.test(n))return;super.alarm(n,...a)}
 // this manual only knows alarms that are active now, so they go when the cause is gone
 tidy(){const o=this.other,off=n=>this.alarms=this.alarms.filter(a=>a.n!=n);if(this.mount[this.slot])off('Media Not Present');if(this.v['12.2']&&this.paks[o]&&this.clips[o].length&&this.mode!='rec')this.alarm('Rollover Not Empty');else off('Rollover Not Empty');if(this.video){off('Input Format Changed');off('No Video Input')}if(this.v['6.1']!=2||this.mode!='play')off('Genlock Missing');else this.alarm('Genlock Missing')}
 press(b){if(this.on&&!this.boot&&!this.conf){
   if(b=='disp'&&!this.view){this.ov={0:1,1:3,3:0}[this.ov]??1;this.hit('disp');this.say={0:'Clean picture, no text.',1:'Bars at the top and bottom: format, media left, slot, reel, timecode and clip.',3:'The bars and level meters for the headphone sound.'}[this.ov];return}
   if(b=='slot'&&this.mode=='rec'&&!KPO_P){this.say='SLOT works only when the recorder is stopped.';return}}
  super.press(b);this.tidy();if(b=='status'&&this.view=='status')this.stab=this.alarms.length?1:0}
 hold(b){if(b=='knob'){if(this.view=='status')this.say='This manual does not describe holding the knob. An alarm goes away when its cause is gone.';else this.press(b);return}if(b=='slot'&&!KPO_P)return this.press(b);super.hold(b);this.tidy()}
 insert(k){super.insert(k);this.alarms=this.alarms.filter(a=>a.n!='Storage Removed');this.tidy()}
 cable(){const w=this.mode;super.cable();if(this.video){this.tidy();this.say='The picture is back, and the alarm is gone.'}}
 turn(d){super.turn(d);if(this.on&&!this.boot&&!this.conf&&this.view=='status')this.say=this.stab?(this.alarms.length?'Alarms: what is wrong right now.':'Alarms. There are none now.'):'Status of the input and recording.'}
 push(){if(this.view=='status'&&!this.conf){this.say='Nothing to choose here. Turn the knob for the other tab.';return}super.push();this.tidy()}
 ask(p){super.ask({...p,id:p.as||p.id})} doIt(p){super.doIt({...p,id:p.as||p.id});this.tidy()}
 tick(dt){super.tick(dt);this.tidy()}
 get M(){return {x:127,w:635,ty:125,th:66,ly:213,lh:399,r0:235,rs:40}}
 // ---- screen, 1280 x 720. Places and colours are measured in the pictures of the manual
 draw(g){this.v['1.94']=this.v['1.93']??1;g.save();g.setTransform(g.canvas.width/1280,0,0,g.canvas.height/720,0,0);const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},Tx=(s,x,y,c='#e8e8e8',z=32,al='left',b='')=>{g.font=b+' '+z+'px "DejaVu Sans",Verdana,sans-serif';g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y)},Y='#fff200';
  if(!this.on||this.boot){R('#050506',0,0,1280,720);g.restore();return}
  const playing=this.mode!='stop'&&this.mode!='rec',c=this.sel(),n=this.multi()&&!playing?this.chan():1;
  if(playing&&c)this.pic(g,0,0,1280,720,c.n,this.f,0);else if(n>1){R('#000',0,0,1280,720);for(let i=0;i<n;i++)this.live(g,(i%2)*640,(i>>1)*360,640,360,i)}else this.live(g,0,0,1280,720,0);
  const al=[1,.75,.5,.25][this.v['1.93']??0]*.95,B=`rgba(28,28,30,${al})`,ro=this.alarms.some(a=>a.n=='Rollover Not Empty');
  if(this.ov||this.view){R(B,0,0,1280,72);R(B,0,650,1280,70);Tx(ro?'Warning: Rollover Not Empty':this.v['50.5'],86,36,ro?'#e6de2a':'#d6d6d6');Tx(this.fmt()+' '+this.codec(),1219,36,'#d6d6d6',32,'right');
   if(this.v['12.1']!=1){const fr=Math.round(this.free[this.slot]);g.strokeStyle='#d6d6d6';g.lineWidth=2;g.strokeRect(72,671,20,28);R('#d6d6d6',72,699-28*fr/100,20,28*fr/100);Tx(this.mount[this.slot]?fr+'%':'',105,686,'#d6d6d6',31);Tx('SLOT S'+this.slot[4],191,686,'#d6d6d6',31);Tx('REEL '+this.val('17.0'),352,686,'#d6d6d6',31);Tx(this.tc(),547,686,'#d6d6d6',31);
    if(this.mode=='rec'){g.fillStyle='#b01010';g.beginPath();g.arc(766,686,12,0,7);g.fill()}else if(this.jog){g.fillStyle='#d6d6d6';g.beginPath();g.moveTo(755,674);g.lineTo(778,686);g.lineTo(755,698);g.fill();Tx('JOG',783,686,Y,31,'left','bold')}else if(this.mode=='stop')R('#d6d6d6',755,674,23,23);
    Tx(this.mode=='rec'?this.rname:c?c.n:'',this.jog?868:877,686,'#d6d6d6',31)}}
  if(this.ov==3)this.meter(g,1100,144,128,480);
  const box=(x,y,w,h,f='28,28,30')=>R(`rgba(${f},${al})`,x,y,w,h);
  if(this.view=='status'){[['Status',108,135],['Alarms',243,144]].forEach(([t,x,w],i)=>{const on=this.stab==i;R(on?Y:'rgba(20,20,22,.95)',x,107,w,49);Tx(t,x+w/2,132,on?'#000':'#dcdcdc',28,'center',on?'bold':'')});
   if(!this.stab){const m=this.multi(),v=this.video,r=[['Video Input',m?this.val('2.0'):this.val('2.1')],['Input Format',v?this.fmt():''],['Timecode','00:00:00:00'],['Record Format',this.fmt()],['Encode Type',this.codec()],['Audio Input',m?this.val('2.10'):this.val('2.2')],['Audio Channels',this.val('2.3')],...(KPO_P?[['Image Division',m?'':'Square']]:[])];box(108,156,681,383+(KPO_P?54:0));r.forEach((q,i)=>{Tx(q[0]+':',444,187+i*53.4,'#dcdcdc',32,'right','bold');Tx(q[1],452,187+i*53.4,Y,32)})}
   else{box(107,156,681,384,'0,0,0');let y=160;this.alarms.slice(0,10).forEach(a=>{const red=a.n=='Genlock Missing',ye=/^(Rollover Not Empty|Invalid Selection)$/.test(a.n);R(red?'#ff0000':ye?Y:'#c9c9c9',107,y,681,35);Tx(a.n,112,y+18,red?'#ffe0e0':'#111',29);y+=35})}}
  else if(this.view)this.drawMenu(g,R,Tx,box,Y,B);g.restore()}
 drawMenu(g,R,Tx,box,Y){const p=this.now(),M=this.M,ed=this.edit==p.id,tt=p.id+' '+(p.id=='19.2'?'Custom Clip Name':p.n);box(M.x,M.ty,M.w,M.th,'14,14,15');if(ed&&!this.conf){g.strokeStyle='#e8e000';g.lineWidth=3;g.strokeRect(M.x+1,M.ty+1,M.w-2,M.th-2)}Tx(tt,M.x+M.w/2,M.ty+34,'#dcdcdc',tt.length>28?25:33,'center','bold');
  if(this.conf){g.fillStyle='#2f6fc4';g.beginPath();g.arc(256,268,30,0,7);g.fill();Tx('?',256,270,'#fff',42,'center','bold');Tx('Confirm Action',298,250,'#e8e8e8',34);const s=this.sel();if((p.as||p.id)=='16.35'&&s)Tx(`Delete ${s.n}?`,300,324,'#e8e8e8',34);[['Cancel',321,124],['Ok',446,56]].forEach(([t,x,w],i)=>{const on=this.confAt==i;R(on?Y:'#111',x,376,w,44);Tx(t,x+w/2,399,on?'#000':'#fff',33,'center')});return}
  if(p.o){const r=this.rows(p),cur=ed?this.cur:p.only?1:this.v[p.id]==null?-1:this.v[p.id]+1,v=9,o=Math.max(0,Math.min(r.length-v,cur-4));box(M.x,M.ly,M.w,M.lh,'8,8,9');r.slice(o,o+v).forEach((t,i)=>{const on=i+o==cur,y=M.r0+i*M.rs;if(on){R(Y,M.x,y-20,M.w,40);Tx('›',M.x+5,y,'#000',32)}Tx(t==='NORMAL'?'Normal':t,M.x+20,y,on?'#000':'#d6d6d6',32)})}
  else if(p.t=='text'){R('rgba(120,102,104,.92)',M.x-1,204,M.w+2,45);g.strokeStyle='#3a3335';g.lineWidth=2;g.strokeRect(M.x-1,204,M.w+2,45);Tx((ed?this.txt:this.shown(p))||'',M.x+5,227,'#e6e0e0',33);
   if(ed){const N=KPU_KEYS.length-5;KPU_KEYS.forEach((k,i)=>{const e=i>=N,j=i-N,X=e?[127,291,463,701,867][j]:127+(i%13)*67.3,y=e?509:269+Math.floor(i/13)*56,W=e?[156,125,198,158,128][j]:62,H=e?58:53,on=i==this.cur;R(on?Y:'rgba(10,10,11,.92)',X,y,W,H);g.strokeStyle='#8a8600';g.lineWidth=1.5;g.strokeRect(X,y,W,H);Tx(this.caps&&!e?k.toUpperCase():k,X+W/2,y+H/2+1,on?'#000':'#e2e2e2',32,'center')})}}}
}
// practice tasks: [text, test(sim)]
const KPO_D=KPO_P?'16.35':'16.25',KPO_F=KPO_P?'16.2':'16.1',KPO_TASKS=[
 {n:'Record a clip and play it back',p:KPO_P?'30, 32':'31, 32',s:KPU_TASKS[0].s},
 {n:'Change the recording quality',p:KPO_P?30:31,s:[['Press MEDIA',S=>S.view=='media'||S.ev['set:14.1']],['Turn the knob to 14.1 Encode Type and push it',S=>S.edit=='14.1'||S.ev['set:14.1']],['Choose ProRes 422 LT and push the knob',S=>S.val('14.1')=='ProRes 422 LT'],['Press MEDIA to leave the menu',S=>S.view=='']]},
 {n:'Find a frame in a clip',p:KPO_P?'32':'28, 32, 33',s:KPU_TASKS[2].s},
 {n:'Take out a Pak safely',p:KPO_P?11:13,s:[['Press SLOT so the light of slot 1 goes off',S=>S.ev.unmount],['Take Pak 1 out with the button under the panel',S=>S.ev.safe]]},
 ...(KPO_P?[{n:'Record four channels at once',p:'31, 32',s:KPU_TASKS[4].s}]:[]),
 {n:'Format a Pak',p:KPO_P?17:'17, 18',s:[['Press MEDIA and go to 16.0 File System Formatting',S=>(S.view=='media'&&S.now().id=='16.0')||S.ev['set:16.0']],['Choose ExFAT for a PC, or HFS+ for a Mac',S=>S.ev['set:16.0']],[`Go to ${KPO_F} Format Media and choose Format Media`,S=>S.conf||S.ev.format],['Turn to Ok and push the knob',S=>S.ev.format]]},
 {n:'Delete one clip',p:33,s:[['Turn the knob until the clip name shows at the bottom',S=>S.ev.browse],[`Press MEDIA and go to ${KPO_D} Delete Current Clip`,S=>(S.view=='media'&&S.now().id==KPO_D)||S.ev.del],['Choose Delete, turn to Ok and push the knob',S=>S.ev.del]]},
 {n:'Find out why STATUS flashes',p:'33, 34',s:[['Pull the input cable with the button under the panel',S=>!S.video],['STATUS flashes. Press it to see the alarm',S=>!S.video&&S.view=='status'&&S.stab==1],['Plug the cable back in. The alarm goes away',S=>S.video&&!S.alarms.length]]},
 {n:'Keep recording when the picture is lost',p:KPO_P?56:52,s:[['Press CONFIG and set 32.0 Loss of Video to Cont Rec',S=>S.v['32.0']==1],['Press REC',S=>S.ev.rec],['Pull the input cable. The recording goes on with colour bars',S=>S.ev.loss&&(S.mode=='rec'||S.ev.saved)],['Press STOP',S=>S.ev.loss&&S.ev.saved]]},
 {n:'Set a fixed network address',p:KPO_P?'22, 23':'24',s:KPU_TASKS[8].s},
 {n:'Make a time-lapse',p:KPO_P?56:'51, 52',s:KPU_TASKS[9].s},
 {n:'Switch off and on',p:KPO_P?'10, 11':'11, 12',s:KPU_TASKS[10].s}];
