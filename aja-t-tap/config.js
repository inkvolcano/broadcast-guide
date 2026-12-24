/* AJA T-TAP: settings and rules of AJA Control Panel, from the T-TAP manual v16.0. Read by the guide and by the working copy. */
const TT_X=()=>{const FMT=['525i29.97','625i25','720p50','720p59.94','720p60','1080i25','1080i29.97','1080i30','1080sf23.98','1080sf24','1080p23.98','1080p24','1080p25','1080p29.97','1080p30','2Ksf23.98','2Ksf24','2Ksf25','2Kp23.98','2Kp24','2Kp25'];
 return {id:'tt',title:'TTap AJA ControlPanel',dev:'TTap - 1',winp:[12,13,14],appp:[14,15],
 screens:[
  {t:'Control',p:[15,16],w:'What the T-TAP sends out when no program is using it.',boxes:[{n:'Default Output',tall:1,cols:[[
   {k:'def',n:'Video Output',o:['Test Pattern','Hold Last Application'],d:'Test Pattern',w:'What you see when no program uses the T-TAP.',x:{'Test Pattern':'A test picture that you choose below.','Hold Last Application':'The last picture of the program that used the T-TAP.'},p:15},
   {k:'pat',n:'Test Pattern',o:CPS.PAT,d:'Color Bars - 75%',w:'The test picture. The picture in the manual shows the name Color Bars - 75%; the other names come from the text.',p:16}],[]]}]},
  {t:'Format',p:16,w:'The format of the T-TAP. The software calls it the Primary Format.',boxes:[{n:'Primary (Frame Buffer) Format',tall:1,cols:[[
   {k:'fmt',n:'Format',o:FMT,d:'1080i29.97',r:'From 525i29.97 and 625i25 up to 1080p30 and 2Kp25',w:'Size, kind and number of pictures per second. The letters sf mean PsF. The number behind i counts whole pictures, so 1080i29.97 is 1080i 59.94.',p:[16,21]}],[
   {k:'pix',n:'Pixel Format',o:['YUV-10','YUV-8'],d:'YUV-10',w:'10 or 8 bits for each part of the picture.',x:{'YUV-10':'Better quality.','YUV-8':'Less data.'},p:16},
   {k:'frg',n:'RGB Range',o:['Full (Default)','SMPTE'],d:'Full (Default)',w:'The range of the levels in an RGB picture.',x:{'Full (Default)':'0 to 1023.',SMPTE:'Normally 64 to 940.'},p:16}]]}]},
  {t:'HDMI',p:17,w:'The signal on the HDMI output.',boxes:[{n:'HDMI Output',tall:1,cols:[[
   {k:'hsel',n:'Source',cn:'HDMI Out Select',o:['Auto','Primary'],d:'Auto',w:'The manual says that this choice is for KONA and Io products only.',p:17},
   {k:'hach',n:'Audio Ch',o:['2 Channels','8 Channels'],d:'2 Channels',w:'How many sound channels go to HDMI.',p:17}],[
   {k:'hpr',n:'Protocol',o:['Auto Detect','HDMI','DVI'],d:'Auto Detect',w:'HDMI, or DVI for a DVI monitor with an adapter.',x:{'Auto Detect':'The software chooses.'},p:17},
   {k:'hcs',n:'Color Space',o:['Auto Detect','RGBA-8','RGB-10','YUV-8','YUV-10'],d:'Auto Detect',w:'Color type and bits on HDMI. The other choices are used even if the monitor cannot show them.',x:{'Auto Detect':'AJA advises this. It uses what the monitor says it can show.'},p:17},
   {k:'hrg',n:'RGB Range',o:['Auto','SMPTE','Full'],d:'Auto',w:'The range of the levels in an RGB signal.',x:{SMPTE:'Normally 64 to 940.',Full:'0 to 1023.'},p:17}]]}]},
  CPS.video(18),CPS.presets(19),
  CPS.firmware([19,20],{n:'TTap',ver:'2018/05/16',colon:':',txt:'Clicking the install button will update the TTap firmware to the version dated 2018/05/16.'}),
  CPS.info(20,[['Hardware ID','TTap  (0x10416000)  S/N INVALID?','The type of the device. This text is the example from the manual.'],['VideoProc Bit file','2018/05/16  14:06:00  T-Tap Main','The firmware that runs now.'],['Driver Version','15.1.0.127','The driver on the computer.'],['NTV2 SDK Version','15.1.0 b127','Another part of the AJA software.'],['/Library/Extensions','15.1.0b127   - AJANTV2.kext','A file of the driver on a Mac.']])],
 icons:{fb:'Format',hdmi:'HDMI'},ctx:{hdmi:['hsel','hpr']},
 winx:[{n:'Small menu of a symbol',go:'win/ctx',p:13,what:'Right-click the HDMI symbol for a small menu with its main choices. On a touch screen, hold your finger on it.',opts:'HDMI Out Select and Protocol'}],
 dia:S=>{const f=S.v.fmt;return {fb:{fmt:f,t:[S.v.pix],mode:'Mode: Playback'},outs:[{id:'sdi',k:'sdi',y:52,c:'blue',on:1,t:[f,'SDI Out',S.sd()?'':'1.5G']},{id:'hdmi',k:'hdmi',y:103,c:S.sf()?'gray':'blue',on:!S.sf(),t:[S.sf()?'':f,S.hdmi().p,S.sf()?'':S.hdmi().c]}]}},
 act:(a,S,U)=>CPS.act(a,S,U),go(x,S,U){if(x=='win/ctx')U.ctx={id:'hdmi',x:380,y:120}},
 tasks:[
  {n:'Send out 100% color bars in 1080p25',s:[['Open the Format screen.',(S,U)=>U.scr=='Format'||S.did.fmt],['Set Format to 1080p25.',S=>S.v.fmt=='1080p25'],['Open the Control screen and set Test Pattern to Color Bars - 100%.',S=>S.v.pat=='Color Bars - 100%']]},
  {n:'Show the last picture when you leave your program',s:[['On the Control screen, set Video Output to Hold Last Application.',S=>S.v.def=='Hold Last Application']]},
  {n:'HDMI shows nothing',i:S=>{S.v.fmt='1080sf24'},s:[['Look at the drawing: there is no line to HDMI, because HDMI cannot carry PsF (sf). Open the Format screen.',(S,U)=>U.scr=='Format'||S.did.fmt],['Set Format to 1080p24.',S=>S.v.fmt=='1080p24']]},
  {n:'Send eight sound channels to HDMI',s:[['Open the HDMI screen and set Audio Ch to 8 Channels.',S=>S.v.hach=='8 Channels']]},
  {n:'Use a DVI monitor with an adapter',s:[['Below the window, set HDMI OUT goes to: DVI monitor.',S=>S.mon=='dvi'],['Open the HDMI screen and set Protocol to DVI.',S=>S.v.hpr=='DVI']]},
  {n:'Keep closed captions',s:[['Open the Video Setup screen.',(S,U)=>U.scr=='Video Setup'||S.did.vanc],['Turn VANC on.',S=>S.v.vanc==1]]},
  {n:'Save your settings and load them again',s:[['Open the Presets screen and click Save Preset...',(S,U)=>U.dlg=='save'||S.did.save],['Type a name and click OK.',S=>S.did.save],['Change the video format.',S=>S.did.save&&S.did.fmt],['Go back to Presets, click the name and click Load Preset.',S=>S.did.load]]},
  {n:'Update the firmware',s:[['Open the Firmware screen.',(S,U)=>U.scr=='Firmware'||S.did.fw],['Click Install...',(S,U)=>U.fw||S.did.fw],['Read the message and click Shut Down.',S=>S.did.fw]]}]}};
const TT_SIM=X=>new class extends CPSim{
 start(){this.app='';this.con='ok';this.mon='hdmi';this.last=0}
 sf(){return CP_FMT(this.v.fmt).s=='sf'}sd(){return CP_FMT(this.v.fmt).sd}
 hdmi(){const d=this.v.hpr=='DVI'||this.v.hpr=='Auto Detect'&&this.mon=='dvi';return {p:d?'DVI':'HDMI',c:this.v.hcs=='Auto Detect'?d?'RGBA-8':'YUV-8':this.v.hcs}}
 res(k){const h=this.hdmi(),v=this.v;return {hsel:v.hsel=='Auto'?'Primary':'',hpr:v.hpr=='Auto Detect'?h.p:'',hcs:v.hcs=='Auto Detect'?h.c:'',hrg:v.hrg=='Auto'?v.frg.split(' ')[0]:''}[k]||''}
 dis(k){return k=='pat'&&this.v.def[0]!='T'}
 ok(){return this.con=='ok'}why(){return 'The Thunderbolt cable is out. The T-TAP gets its power from this cable, so it is off now. The manual does not show what the software looks like then.'}
 view(){return {n:this.app?'A picture from '+this.app:this.v.def[0]=='T'?this.v.pat:this.last?'The last picture of the program':'The last picture of the program. There is none yet',d:(q,W,H)=>{if(this.app||this.v.def[0]!='T'&&this.last)CPS.play(q,W,H);else if(this.v.def[0]=='T')CP_PAT(q,W,H,this.v.pat);else{q.fillStyle='#000';q.fillRect(0,0,W,H)}}}}
 pics(){const no=!this.ok()&&'No power';return CPS.pics(this,[{n:'On SDI OUT',t:no},{n:'On HDMI OUT',t:no||(this.sf()?'No picture:|HDMI cannot carry PsF':'')}])}
 say(){if(!this.ok())return this.why();const h=this.hdmi();return `SDI OUT: ${this.v.fmt}, ${this.sd()?'SD':'1.5G'}. HDMI OUT: ${this.sf()?'nothing, because HDMI cannot carry PsF':h.p+', '+h.c}.${this.mon=='dvi'&&h.p=='HDMI'?' A DVI monitor needs the DVI protocol.':''}`}
 sigs(){return [{k:'app',n:'Program in control',v:this.app?'cr':'',o:[['','None'],['cr','Control Room plays a video']]},{k:'mon',n:'HDMI OUT goes to',v:this.mon,o:[['hdmi','HDMI monitor'],['dvi','DVI monitor']]},{k:'con',n:'Thunderbolt cable',v:this.con,o:[['ok','Connected'],['off','Not connected']]}]}
 sig(k,v){if(k=='app'){if(this.app)this.last=1;this.app=v?'Control Room':''}else this[k]=v}
 lights(){return {}}
}(X);
