/* Panasonic AW-UE160: the camera menu, from the operating instructions DVQP2861RA, pages 58 to 112, in our own words.
   The manual gives the order, names, options and factory settings (item table, pages 96 to 112) but no picture of the menu itself,
   so this is a plain list and never a drawn screen.
   Row: [name, value, factory setting, what it does, extra]. Value: 'oo' off/on, [..] choices, {r:[min,max,step],u} a number, '' only explained (its options in extra.o). */
window.UE160_MENU=(()=>{
const OO=['OFF','ON'],ED=['ENABLE','DISABLE'],r=(a,b,s=1,u)=>({r:[a,b,s],u}),fmt=(v,u='')=>String(v).replace('-','−')+u;
/* a group: its name in the menu, page with the explanation, page with the factory settings, rows, note that holds for all rows */
const G=(pg,p,tp,rows,all)=>({pg,p,tp,rows,all});
const VL='Locked while V-LOG is on and V-LOG PAINT SW is off.',HD='Locked while HDR is on.';
const tab=(n,what,groups)=>({n,p:58,what,items:groups.flatMap(g=>g.rows.map(([name,v,d,w,x={}])=>{
 const {o,at,wa,...rest}=x,num=v&&v.r,sw=v=='oo',it={n:name,what:w,p:g.p,pg:g.pg||'Settings',at:[g.pg||n,at].filter(Boolean).join(', '),go:[n,g.pg,at,name].filter(Boolean).join('|'),...rest};
 if(sw)it.v=d=='ON'?'on':'off';else if(v)it.v=v;
 if(num)it.vp=g.tp;
 if(d!==''&&d!=null&&v){it.d=d;it.dp=g.tp}
 it.opts=[o||(sw?'OFF, ON':num?`${fmt(v.r[0],v.u)} to ${fmt(v.r[1],v.u)}`:v?v.join(', '):''),d!==''&&d!=null&&'Factory setting: '+(num?fmt(d,v.u):d)].filter(Boolean).join('. ');
 const warn=[g.all,wa].filter(Boolean).join(' ');if(warn)it.warn=warn;return it}))});

const outs=(name,extra={})=>[
 ['FORMAT SELECT','','','The video format on this connector. What you can pick depends on FREQUENCY and FORMAT under BASIC CONFIG.',{o:extra.f,wa:extra.fw,k:'resolution output format'}],
 ['HDR OUTPUT SELECT',['SDR(709)','HDR(709)','HDR(2020)'],'HDR(2020)','What this connector sends while HDR is on: a converted SDR picture, HDR with BT.709 colour, or HDR with BT.2020 colour.',{wa:'Needs HDR on. HDR(2020) also needs GAMUT on WIDE_G2.'}],
 ['V-LOG OUTPUT SELECT',['V-LOG','V-709'],'V-LOG','What this connector sends while V-LOG is on: the flat V-Log picture for grading, or a converted picture that is easier to judge on a monitor.',{wa:'Needs V-LOG on.'}],
 ...(extra.hdmi?[['VIDEO SAMPLING',['4:2:2/10bit','4:2:0/8bit'],'4:2:2/10bit','Colour sampling and bit depth on HDMI.',{wa:'Can only be changed with FORMAT SELECT on 2160/59.94p, 2160/60p or 2160/50p. Otherwise it stays on 4:2:2/10bit.',k:'colour chroma'}]]:
 [['OUTPUT ITEM',['MENU ONLY','STATUS'],'MENU ONLY','Which on-screen text goes over the picture here: only the camera menu, or the menu and the status displays.',{k:'osd overlay status'}]]),
 ['CHAR','oo','ON','Puts the on-screen text on the picture of this connector, or leaves the picture clean.',{k:'clean feed osd menu hide text'}],
 ...(extra.hdmi?[]:[['3G SDI',['LEVEL-A','LEVEL-B'],'LEVEL-A','The variant of 3G-SDI used for 1080 at 60p, 59.94p and 50p. Match it to the device that receives the signal.',{wa:'Can only be changed with FORMAT SELECT on 1080/60p, 1080/59.94p or 1080/50p.'}]])];

const net=(conn,ip,gw,note)=>[
 ['DHCP','oo','OFF','On lets the network hand out the address. Off uses the address you fill in.',{k:'automatic ip'}],
 ['IP ADDRESS','',ip,'The network address of the camera on this connector. It takes effect when you run SET EXECUTE.',{o:'First number 0 to 223 but not 127, the others 0 to 255',k:'ip network address'}],
 ['SUBNET MASK','','255.255.255.0','Which part of the address is the network. It takes effect when you run SET EXECUTE.',{}],
 ['DEFAULT GATEWAY','',gw,'The router to use for addresses outside this network. It takes effect when you run SET EXECUTE.',{k:'router'}],
 ['MAC ADDRESS','','','Shows the hardware address of this connector. Display only.',{}]];

const tr='Depends on FREQUENCY and FORMAT. The full table is on pages 21 to 25';
const acc=(what,on)=>[
 ['RISE S-CURVE',r(0,30),15,`How gently the speed builds up at the start of ${what}. A higher number changes speed more steeply, but the total time stays the same.`,{wa:on}],
 ['FALL S-CURVE',r(0,30),15,`The same for slowing down at the end of ${what}.`,{wa:on}]];

const skin=(crisp,cd,qw)=>[
 ['SKIN TONE DETAIL','oo','OFF','Softens skin while the rest of the picture stays sharp.',{k:'face smooth beauty skin'}],
 ['MEMORY SELECT',['A','B','C'],'A','Which of the three skin colour tables you are adjusting.'],
 ['ZEBRA','oo','OFF','Marks the area that counts as skin with stripes.',{wa:'Only visible on 3G SDI OUT2/PM. The zebra here and the one in '+(crisp[0]<0?'DOWNCON SETTING':'the main SKIN TONE DETAIL SETTING')+' cannot be on together.'}],
 ['ZEBRA EFFECT MEMORY',['A','B','C','A+B','A+C','B+C','A+B+C'],'A+B+C','Which tables the stripes show.'],
 ['SKIN TONE EFFECT MEMORY',['A','B','C','A+B','A+C','B+C','A+B+C'],'A+B+C','Which tables the softening uses.'],
 ['SKIN TONE CRISP',r(...crisp),cd,'Adjusts the amount of detail in the skin area.'],
 ['I CENTER',r(0,255),65,'Centre of the skin area on the I colour axis.'],
 ['I WIDTH',r(0,255),63,'Width of the skin area on the I axis, around I CENTER.'],
 ['Q WIDTH',r(0,qw),32,'Width of the skin area on the Q axis, around I CENTER.'],
 ['Q PHASE',r(0,359),90,'Rotates the skin area, measured from the Q axis.']];
const DN='Needs DETAIL on.';
const dt=(down)=>[
 ['DETAIL','oo','ON','Turns edge sharpening on or off.',{k:'sharpness sharp edge'}],
 ['MASTER DETAIL',r(-31,31),0,'Overall amount of edge sharpening.',{wa:DN,k:'sharpness'}],
 ...(down?[['H DETAIL LEVEL',r(0,63),7,'Amount of sharpening on edges, horizontally.',{wa:DN}],['V DETAIL LEVEL',r(0,63),7,'Amount of sharpening on edges, vertically.',{wa:DN}],['PEAK FREQUENCY','','22.4MHz','How fine the edges are that get sharpened most.',{o:'12.4MHz to 37.1MHz',wa:DN}],['V DETAIL FREQUENCY',r(0,31),10,'The same for the vertical direction. A higher number works on finer detail.',{wa:DN}]]
 :[['PEAK FREQUENCY',r(1,8),6,'How fine the edges are that get sharpened most.',{wa:DN}]]),
 ['CRISP',r(0,63),down?10:0,'Keeps the sharpening from making noise stand out.',{wa:DN,k:'noise'}],
 ...(down?[]:[['DETAIL GAIN(+)',r(-31,31),0,'Strength of the bright side of the edges.',{wa:DN}],['DETAIL GAIN(–)',r(-31,31),0,'Strength of the dark side of the edges.',{wa:DN}]]),
 ['DETAIL CLIP(+)',r(0,63),0,'Limits how bright the light side of an edge can get.',{wa:DN}],
 ['DETAIL CLIP(–)',r(0,63),0,'Limits how dark the dark side of an edge can get.',{wa:DN}],
 ['KNEE APERTURE LEVEL',r(0,39),0,'Amount of detail in very bright parts.',{wa:DN}],
 ['DETAIL KNEE',r(0,15),0,'Adjusts the detail part of the knee.',{wa:DN}],
 ['LEVEL DEPENDENT SW','oo','OFF','Turns on less sharpening in dark parts.',{wa:DN}],
 ['LEVEL DEPENDENT',r(0,15),8,'How much the sharpening is reduced in dark parts.',{wa:DN}],
 ['DARK DETAIL SW','oo','OFF','Turns on extra detail in dark parts.',{wa:DN}],
 ['DARK DETAIL',r(0,7),down?2:3,'How much detail is added in dark parts.',{wa:DN}]].map(x=>down?[...x.slice(0,4),{...x[4],at:'DETAIL SETTING'}]:x);

const ab=(ch,part)=>{const m=`AWB ${ch[0]}`;return part=='temp'?[
 ['COLOR TEMP '+ch,'','3200K',`The colour temperature stored for ${m}.`,{o:'2000K to 15000K',k:'white balance kelvin'}],
 ['R GAIN '+ch,r(-400,400),0,`Fine adjustment of red for ${m}.`],['B GAIN '+ch,r(-400,400),0,`Fine adjustment of blue for ${m}.`],
 ['G AXIS '+ch,r(-400,400),0,`Fine adjustment between green and magenta for ${m}.`]]
 :[...['R','G','B'].map(c=>[`${c} GAIN ${ch}`,r(-1000,1000),0,`Gain of ${{R:'red',G:'green',B:'blue'}[c]} for ${m}.`]),
 ['GAIN OFFSET '+ch,'oo','OFF',`Off sets the red and blue gain of ${m} back to 0 when you run the automatic white balance. On keeps your values.`]]};
const nest=(at,l)=>l.map(x=>[...x.slice(0,4),{...x[4],at}]);

const mtx=[
 ['PRESET MATRIX',['HD','NORMAL','CINEMA1','CINEMA2','USER'],'HD','The base colour rendering. HD follows Panasonic broadcast cameras, NORMAL is standard, CINEMA1 has high contrast, CINEMA2 is calmer. USER follows the AW-UE150.',{k:'match cameras colour look',wa:'Choose USER to match an AW-UE150.'}],
 ['MATRIX','oo','OFF','Main switch for both the linear matrix and the colour correction.'],
 ['LINEAR MATRIX','oo','OFF','Turns the linear matrix on.'],['LINEAR TABLE',['A','B'],'A','Which of two sets of linear matrix values is used.'],
 ['COLOR CORRECT','oo','OFF','Turns the colour correction by direction on.'],['COLOR CORRECT TABLE',['A','B'],'A','Which of two sets of colour correction values is used.']];
const CC=[['G','green'],['G_CY','between green and cyan'],['CY','cyan'],['CY_B','between cyan and blue'],['B','blue'],['B_MG','between blue and magenta'],['MG_','magenta'],['MG_R','between magenta and red'],['R','red'],['R_YE','between red and yellow'],['YE','yellow'],['YE_G','between yellow and green']];

const tabs=[
tab('BASIC CONFIG','Frame rate, format, HDR and V-Log, colour bars, tally, genlock and auto framing.',[
 G('',58,96,[
  ['FREQUENCY',['60Hz','59.94Hz','50Hz','24Hz','23.98Hz'],'','The frame frequency the camera works at.',{o:'60Hz, 59.94Hz, 50Hz, 24Hz, 23.98Hz. Factory setting: 59.94Hz or 50Hz',p:[58,61],wa:'The camera asks for confirmation and restarts. First check that your monitor accepts the new frequency, or you may see no picture.',k:'framerate 50hz 60hz'}],
  ['FORMAT',['2160/60p','1080/60p','2160/59.94p','2160/29.97p','1080/119.88p','1080/59.94p','1080/29.97p','720/59.94p','2160/50p','2160/25p','1080/100p','1080/50p','1080/25p','720/50p','2160/24p','1080/24p','2160/23.98p','1080/23.98p'],'','The picture size and frame rate of the camera itself.',{o:'The camera offers only the formats that belong to the chosen FREQUENCY. Factory setting: 2160/59.94p or 2160/50p',p:[58,61],wa:'The camera asks for confirmation twice. If you do nothing for 30 seconds, it goes back. Network streams stop and the output formats go back to their preset values.',k:'resolution 4k uhd hd frame rate'}],
  ['FPS SW','oo','OFF','Lets the sensor run at a different rate from the format.',{wa:'Only with FORMAT on 1080/50p.'}],
  ['FPS',['50','25'],'50','Rate of the sensor while FPS SW is on. With 25, the camera shoots 25 pictures per second inside a 50p or 50i signal.',{wa:'Only with FORMAT on 1080/50p.'}],
  ['SFP+ MODE',['12G OUTPUT','ST2110','ST2110 JPEG XS'],'12G OUTPUT','What the SFP+ connector does: the same video as 12G SDI OUT, uncompressed ST 2110, or compressed ST 2110 with JPEG XS.',{wa:'The camera restarts when you change this. With JPEG XS there is no bar ID, waveform or high bandwidth NDI.',k:'fiber fibre smpte 2110 ip video'}]]),
 G('',59,96,[
  ['V-LOG','oo','OFF','Records a flat picture with a wide range of tones, meant for grading afterwards.',{wa:'Cannot be combined with HDR. Most picture settings are locked while it is on.',k:'log grading vlog'}],
  ['V-LOG PAINT SW','oo','OFF','Unlocks the PAINT menu while V-LOG is on.',{wa:'Needs V-LOG on.'}],
  ['HDR','oo','OFF','Turns HDR on.',{wa:'Cannot be combined with V-LOG. NDI|HX V2 always gets SDR.',k:'high dynamic range hlg'}],
  ['GAMUT',['NORMAL','WIDE_G2'],'WIDE_G2','The colour range: like BT.709 or like BT.2020.',{wa:'Needs HDR on.',k:'709 2020 colour space'}],
  ['SHOOTING MODE',['NORMAL','LOW LIGHT'],'NORMAL','LOW LIGHT gives more sensitivity in dark places.',{wa:'The black level may shift in LOW LIGHT. That is not a fault.',k:'dark sensitivity iso'}]]),
 G('SERIAL CONNECTION',59,96,[['BAUD RATE',['9600bps','38400bps','115200bps'],'9600bps','Speed of the RS-422 connection. Set it to match the controller.',{wa:'Locked while TRACKING DATA OUTPUT, SERIAL is on.',k:'rs422 controller'}]]),
 G('Colour bars',59,96,[
  ['BAR','oo','OFF','Sends colour bars instead of the camera picture.',{k:'test pattern colour bar'}],
  ['COLOR BAR TYPE',['TYPE1','TYPE2','TYPE3','TYPE4','TYPE5'],'TYPE1','Which colour bars: SMPTE, full, ARIB for HD, ARIB for UHD, or ARIB with 2020 and HLG. Not every output can show every type.',{wa:'Compressed network streams only carry type 1 and 2. Bar ID does not show with type 4 and 5.'}],
  ['TONE','oo','ON','A 1 kHz test tone along with the colour bars.',{k:'test tone audio line up'}]]),
 G('TALLY',60,96,[
  ['TALLY',ED,'ENABLE','Lets the tally lamps follow the tally signal, or keeps them off.',{k:'on air red light'}],
  ['TALLY BRIGHTNESS',['LOW','MID','HIGH'],'LOW','Brightness of the tally lamps.',{k:'dim lamp'}],
  ['TALLY GUARD','oo','OFF','While red tally is on, blocks automatic white and black balance, the camera menu and the status displays, so nothing shows on air by accident.',{k:'protect on air'}],
  ...['R','G','Y'].map((c,i)=>[c,['LIMIT','UNLIMIT'],'UNLIMIT',`LIMIT stops the lamps from lighting for ${['red','green','yellow'][i]} tally.`,{at:'TALLY LED LIMIT',wa:'This affects only the lamps on the camera. A controller still shows the tally.'}]),
  ...[1,2].map(i=>['OUTPUT'+i,['OFF','R-TALLY','G-TALLY','Y-TALLY'],'OFF',`Which tally the camera passes on through contact output ${i} of the RS-422 connector.`,{at:'EXTERNAL OUTPUT',p:[20,60]}]),
  ['INDEX NO.',r(1,65534),1,'The number that identifies this camera to a device that sends tally over the network with the TSL 5.0 protocol. Use the same number on both sides.',{at:'TSL5.0',k:'tsl umd switcher tally'}],
  ['PORT',r(1,65535),62000,'The network port on which the camera listens for TSL 5.0.',{at:'TSL5.0'}]]),
 G('SYNC SIGNAL',60,96,[
  ['REF SIGNAL',['BBS/TRI-LEVEL SYNC','PTP'],'BBS/TRI-LEVEL SYNC','What the camera synchronises to: the analogue signal on G/L IN, or PTP over the SFP+ network.',{wa:'PTP needs the AW-SFU60 key, SFP+ MODE on an ST2110 mode and MOIP MODE on.',k:'genlock reference'}],
  ['H PHASE-COARSE',r(-5,5),0,'Coarse shift of the picture against the sync signal.',{at:'GEN-LOCK',wa:'Cannot be set while REF SIGNAL is PTP.',k:'timing phase'}],
  ['H PHASE-FINE',r(-100,100),0,'Fine shift of the picture against the sync signal.',{at:'GEN-LOCK',wa:'Cannot be set while REF SIGNAL is PTP.',k:'timing phase'}]]),
 G('BAR ID',60,96,[
  ['BAR ID','oo','OFF','Writes a name for the camera on the colour bars.',{p:[60,61],wa:'Not shown in compressed network streams, and off with SFP+ MODE on ST2110 JPEG XS.',k:'camera name label'}],
  ['BRIGHTNESS',r(0,100,1,'%'),100,'Brightness of the text.'],
  ['ID1 POSITION V',r(0,5),0,'Line on which the first text starts.'],['ID1 POSITION H',r(0,15),0,'Column in which the first text starts.'],
  ['ID1','text:','','The first text.',{o:'Up to 16 characters. Factory setting: spaces'}],
  ['ID2 POSITION V',r(0,5),1,'Line on which the second text starts.'],['ID2 POSITION H',r(0,15),0,'Column in which the second text starts.'],
  ['ID2','text:','','The second text.',{o:'Up to 16 characters. Factory setting: spaces'}],
  ['OFFSET V',r(0,89),0,'Fine vertical shift of the texts, in pixels of the letters.'],['OFFSET H',r(0,79),0,'Fine horizontal shift of the texts, in pixels of the letters.']]),
 G('AUTO FRAMING',61,96,[
  ['AUTO FRAMING ACTIVE',['DISABLE','ENABLE'],'DISABLE','Makes automatic framing available: the camera then keeps a target in the picture by itself.',{wa:'Not in 1080/119.88p or 1080/100p, nor with a UHD network stream. It also fixes picture flip to OFF, the head speed to NORMAL and SPEED WITH ZOOM POSITION to OFF.',p:[61,80,85,86],k:'follow person tracking automatic'}],
  ['FRAMING STATUS','','','Shows what automatic framing is doing: stopped, looking for a target, framing, or target lost. Display only.',{o:'STOPPED, SEARCHING, FRAMING, LOST'}],
  ['FRAMING START',['NO','YES'],'NO','YES starts automatic framing.',{wa:'Moving the camera by hand control stops the framing. Start it again here.'}],
  ['FRAMING STOP',['NO','YES'],'NO','YES stops automatic framing.'],
  ['FRAMING ON AT BOOT',['DISABLE','ENABLE'],'DISABLE','Starts automatic framing by itself when the camera is switched on.']])]),

tab('NETWORK','Addresses for the LAN, SFP+ and USB connections, name server and web ports.',[
 G('LAN',62,97,net('LAN','192.168.0.10','192.168.0.1')),
 G('SFP+',62,97,net('SFP+','192.168.1.10','192.168.1.1'),'Cannot be set while SFP+ MODE is 12G OUTPUT.'),
 G('USB',62,97,net('USB','192.168.3.10','192.168.3.1')),
 G('COMMON SETTING',62,97,[
  ['DNS',['MANUAL','AUTO'],'MANUAL','Whether the name server is filled in by hand or comes from DHCP.'],
  ['PRIMARY','','','Shows the first name server. Change it on the web page of the camera.'],['SECONDARY','','','Shows the second name server. Change it on the web page of the camera.'],['DOMAIN','','','Shows the domain name. Change it on the web page of the camera.'],
  ['HTTP PORT',r(1,65535),80,'The port for the web page.',{wa:'Some numbers are used by the camera and refused. The manual lists them.',k:'web page browser port'}],
  ['HTTPS PORT',r(1,65535),443,'The port for the encrypted web page.',{wa:'Some numbers are used by the camera and refused. The manual lists them.'}]])]),

tab('OUTPUT','What each video connector sends, and whether the menu shows on it.',[
 G('12G SDI OUT/SFP+',63,98,outs('12G',{f:tr+'. Factory setting: 2160/59.94p or 2160/50p',fw:'With a 1080/119.88p or 1080/100p camera format, this connector sends half the frame rate.'})),
 G('3G SDI OUT1',64,99,outs('3G1',{f:tr+'. Factory setting: 1080/59.94p or 1080/50p',fw:'This connector never sends UHD. A UHD picture is scaled down to 1080.'})),
 G('3G SDI OUT2/PM',65,100,[['OUTPUT SELECT',['CAM','RETURN'],'CAM','Sends the camera picture, or the return picture that comes in over ST 2110, to this connector.',{wa:'RETURN needs the AW-SFU60 key and an ST2110 mode on SFP+. Not with a 720 format or CROP(720).',k:'return feed program monitor'}],...outs('3G2',{f:tr+'. Factory setting: 1080/59.94p or 1080/50p',fw:'With OUTPUT SELECT on RETURN, the format follows the return picture and cannot be changed.'})]),
 G('HDMI',66,101,outs('HDMI',{hdmi:1,f:tr+'. Factory setting: 2160/59.94p or 2160/50p'}))]),

tab('RETURN','A name for the return picture.',[G('',66,101,[['RETURN1 ID','text:RET.1','RET.1','The name shown over the return picture on 3G SDI OUT2/PM.',{o:'5 characters. Factory setting: RET.1',wa:'Needs the AW-SFU60 key.'}]])]),

tab('AUDIO','The two XLR inputs and how they are spread over the output channels.',[
 G('',67,101,[['AUDIO','oo','OFF','Turns the audio inputs on.',{k:'sound microphone',wa:'It is off when the camera leaves the factory.'}]]),
 ...[1,2].map(i=>G(`INPUT${i} SETTING`,67,101,[
  ['INPUT SELECT',['LINE','MIC','MIC+48V'],'LINE',`What is connected to AUDIO INPUT ${i}: line level, a microphone, or a microphone that needs 48 V phantom power.`,{wa:'Needs AUDIO on.',k:'phantom power microphone xlr'}],
  ['MIC GAIN',['40dB','60dB'],'60dB','Amplification of the microphone.',{wa:'Only with INPUT SELECT on MIC or MIC+48V.',k:'louder quieter microphone level'}],
  ['LINE LEVEL',['0dB','+4dB'],'0dB','Level of the line source.',{wa:'Only with INPUT SELECT on LINE.'}]])),
 G('OUTPUT SETTING',67,101,[
  ['CH SELECT',['INPUT1/INPUT2','INPUT1','INPUT2'],'INPUT1/INPUT2','Sends input 1 to channel 1 and input 2 to channel 2, or puts one input on both.',{k:'left right mono channel'}],
  ['SDI OUT 4CH',['OFF(2CH)','IN1/IN2/IN1/IN2','IN1/IN1/IN2/IN2'],'OFF(2CH)','Fills four audio channels on SDI instead of two, in the order you pick.',{wa:'Only with CH SELECT on INPUT1/INPUT2.'}],
  ['CH1 VOLUME LEVEL',r(-40,20,1,'dB'),0,'Volume of output channel 1.',{k:'sound louder',wa:'With four channels on SDI, it also sets channel 3 or channel 2, depending on the order chosen.'}],
  ['CH2 VOLUME LEVEL',r(-40,20,1,'dB'),0,'Volume of output channel 2.',{k:'sound louder',wa:'With IN1/IN2/IN1/IN2 it also sets channel 4. With IN1/IN1/IN2/IN2 it sets channels 3 and 4.'}],
  ['HEAD ROOM',['FS-12dB','FS-18dB','FS-20dB'],'FS-12dB','The reference level, counted down from the digital maximum.',{k:'reference level dbfs'}]]),
 G('ST2110 AUDIO FORMAT',67,101,[1,2].map(i=>['INPUT'+i,['1ms/8ch','0.125ms/8ch'],'1ms/8ch',`Packet time and channel count of input ${i} in ST 2110 audio.`,{wa:'Needs the AW-SFU60 key and an ST2110 mode on SFP+.'}]))]),

tab('IP SIGNAL','Video over the network: NDI, streams and ST 2110.',[
 G('HIGH BANDWIDTH NDI',68,102,[
  ['FORMAT SELECT','','','The format of the high bandwidth NDI picture. The choice depends on FREQUENCY and FORMAT.',{o:'Factory setting: 2160/59.94p or 2160/50p',wa:'The camera menu never shows in this picture. NDI is off with SFP+ MODE on ST2110 JPEG XS.',k:'ndi network video'}],
  ['HDR/V-LOG MODE',['V-LOG','V709','SDR/709','HDR/709','HDR/2020'],'SDR/709','What NDI carries while HDR or V-LOG is on.',{wa:'Needs HDR or V-LOG on.'}]]),
 G('IP(H.264/H.265/NDI|HX V2)',68,102,[
  ['OUTPUT ITEM',['MENU ONLY','STATUS'],'MENU ONLY','Which on-screen text goes over the stream.'],
  ['CHAR','oo','ON','Puts the on-screen text on the stream.',{wa:'The camera menu can react slowly while streaming. Setting this to OFF makes it smooth again.',k:'menu slow lag stream'}]]),
 G('ST2110',68,102,[
  ['MOIP MODE','oo','OFF','Turns video and audio over ST 2110 on.',{k:'smpte 2110 ip'}],
  ...[['MAIN VIDEO TX','the main picture, without menu or crop frames'],['CROP VIDEO TX','the cropped picture, without on-screen text'],['MONITOR VIDEO TX','the monitor picture. Its on-screen text follows 3G SDI OUT2/PM'],['RET VIDEO RX','the return picture that comes in']].map(([a,b])=>['FORMAT','','',`Format of ${b}.`,{at:a,o:'Factory setting: 1080/59.94p or 1080/50p',wa:'Uncompressed ST 2110, so not with SFP+ MODE on ST2110 JPEG XS.'}]),
  ['JPEG XS TX VIDEO SELECT',['MAIN','CROP'],'MAIN','Which picture goes out as compressed ST 2110. Only one at a time is possible.',{p:69,wa:'Needs MOIP MODE on and SFP+ MODE on ST2110 JPEG XS. Not with 720 formats or CROP(720).'}],
  ...[['MAIN VIDEO JPEG XS TX','the main picture'],['CROP VIDEO JPEG XS TX','the cropped picture'],['RET VIDEO JPEG XS RX','the return picture that comes in']].map(([a,b])=>['FORMAT','','',`Format of ${b}, compressed.`,{at:a,p:69,o:'Factory setting: 1080/59.94p or 1080/50p',wa:'Not with SFP+ MODE on ST2110.'}])],'Needs the AW-SFU60 key and SFP+ MODE on an ST2110 mode.')]),

tab('PAINT','Everything about the look of the picture: exposure, white balance, black level, colour, gamma, knee, detail and noise.',[
 G('AUTO',69,103,[
  ['AGC','oo','OFF','Automatic gain.',{k:'gain automatic exposure'}],['AUTO IRIS','oo','ON','Automatic iris.',{k:'aperture exposure'}],
  ['ATW','oo','OFF','White balance that keeps following the light.',{k:'automatic white balance'}],['AUTO SHUTTER','oo','OFF','Automatic shutter.'],
  ['KNEE MODE',['AUTO','MANUAL'],'AUTO','How bright parts are compressed: automatically or with your own values.',{k:'highlights'}]]),
 G('GAIN SETTING',69,103,[
  ['GAIN',r(-6,12,1,'dB'),0,'Electronic amplification of the picture. Raise it in dark places, lower it in bright ones.',{k:'brighter darker sensitivity iso lower gain'}],
  ['AGC','oo','OFF','Lets the camera set the gain.',{k:'automatic gain'}],
  ['AGC MAX GAIN',['6dB','12dB'],'12dB','The most gain that AGC may add.'],
  ['FRAME MIX SW','oo','OFF','Brightens the picture by adding frames together on the sensor.',{k:'dark low light'}],
  ['FRAME MIX',['6dB','12dB','18dB','24dB'],'6dB','How much brightness frame mixing adds. Movement then looks as if frames are missing.',{wa:'Not in 30p, 25p, 24p, 119.88p or 100p formats. Turning the shutter on turns this off.'}],
  ['DAY/NIGHT',['DAY','NIGHT'],'DAY','NIGHT shoots with infrared light. The picture is black and white and the iris is held open.',{wa:'White balance and the ND filter do not work in night mode.',k:'infrared dark'}]]),
 G('IRIS',70,103,[
  ['AUTO IRIS','oo','ON','Lets the camera set the iris.',{k:'aperture exposure automatic manual iris'}],
  ['WINDOW SELECT',['1','2','3','4','5'],'1','Which part of the picture the automatic iris measures. The manual pictures areas 1 to 4. Area 5 is one you draw on the web page.',{p:[70,122],wa:'5 cannot be used with ZOOM MODE on D.ZOOM.',k:'metering backlight'}],
  ['PICTURE LEVEL',r(-50,50),0,'The brightness that the automatic exposure aims for.',{wa:'Only works with AUTO IRIS, AUTO SHUTTER or AGC on.',k:'exposure compensation brighter darker'}],
  ['PEAK RATIO',r(0,100),30,'A higher number makes the automatic iris react more to the brightest spots, a lower number more to the average.',{k:'highlights metering'}],
  ['AUTO IRIS CLOSE LIMIT',['NORMAL','F8','F7','F5.6'],'NORMAL','How far the automatic iris may close. NORMAL goes to around F9.'],
  ['IRIS SPEED',['1','2','3'],'2','How fast the iris moves: slow, normal or fast.']]),
 G('W/B BAL SETTING',70,103,[
  ['ATW','oo','OFF','White balance that keeps following the light.',{k:'automatic white balance tracking'}],
  ['WHITE BALANCE MODE',['AWB A','AWB B','3200K','5600K','VAR'],'AWB A','AWB A and B recall a stored measurement. 3200K suits halogen, 5600K suits daylight. VAR lets you pick a colour temperature.',{k:'white balance colour temperature kelvin too orange too blue'}],
  ['W.BAL VAR','','3200K','The colour temperature used with VAR.',{o:'2000K to 15000K',k:'kelvin'}],
  ['ATW SPEED',['NORMAL','SLOW','FAST'],'NORMAL','How fast ATW follows a change of light.'],
  ['ATW TARGET R',r(-10,10),0,'Fine adjustment of the red that ATW aims for.'],['ATW TARGET B',r(-10,10),0,'Fine adjustment of the blue that ATW aims for.'],
  ['SHOCKLESS WB SW','oo','OFF','On makes a change of white balance mode gradual instead of sudden.',{k:'smooth transition'}],
  ['SHOCKLESS WB SPEED',r(1,5),4,'How fast that gradual change goes.']]),
 G('SHUTTER SPEED',71,103,[
  ['SHUTTER SW','oo','OFF','Turns the electronic shutter on.',{k:'shutter motion blur'}],['AUTO SHUTTER','oo','OFF','Lets the camera set the shutter to control the exposure.'],
  ['AUTO SHUTTER LIMIT',['1/100','1/120','1/250'],'1/100','The fastest shutter that the automatic shutter may use.',{wa:'Needs AUTO SHUTTER on.'}],
  ['SHUTTER MODE',['STEP','SYNCHRO'],'STEP','Fixed steps, or a frequency you can adjust finely, for example for screens.'],
  ['SHUTTER SPEED','','1/100','The speed used with STEP. Faster freezes movement but makes the picture darker.',{o:'1/100 to 1/2000 in 60p and 59.94, 1/60 to 1/2000 in 50, 1/48 to 1/2000 in 30p, 25p and 24p, 1/125 to 1/2000 in 119.88p and 100p',k:'freeze motion flicker'}],
  ['SYNCHRO SCAN','','','The frequency used with SYNCHRO.',{o:'From the frame frequency of the format up to 7200 Hz. Factory setting: the lowest value for the format',k:'flicker monitor led wall screen'}]]),
 G('PEDESTAL',71,104,[
  ['MASTER PEDESTAL',r(-200,200),0,'The black level. Lower makes dark parts darker, higher makes them lighter.',{k:'black level shadows'}],
  ...['R','G','B'].map(c=>[c+' PEDESTAL',r(-800,800),0,`Black level of ${{R:'red',G:'green',B:'blue'}[c]}.`]),
  ['PEDESTAL OFFSET','oo','OFF','Off sets the red, green and blue black levels back to 0 after an automatic black balance. On keeps your values.',{k:'abb'}]],VL),
 G('CHROMA',71,104,[['CHROMA LEVEL SW','oo','OFF','Turns the colour intensity control on.'],['CHROMA LEVEL','',0,'How strong the colours are.',{o:'−100% to 40%',k:'saturation colour intensity'}]],VL),
 G('COLOR TEMP SETTING',72,104,nest('COLOR TEMP ACH/BCH',[...ab('ACH','temp'),...ab('BCH','temp')]),VL),
 G('RGB GAIN CONTROL SETTING',72,104,[
  ['G GAIN REL CONTROL SW','oo','OFF','Turns relative control of the green gain on. The manual does not explain it further.'],
  ...nest('RGB GAIN PRESET',['R','G','B'].map(c=>[c+' GAIN',r(-1000,1000),0,`Gain of ${{R:'red',G:'green',B:'blue'}[c]} with the white balance on 3200K, 5600K or VAR.`])),
  ...nest('RGB GAIN ACH/BCH',[...ab('ACH'),...ab('BCH')])],VL),
 G('FLARE',73,104,[['FLARE','oo','ON','Turns flare compensation on.',{k:'stray light haze'}],['MASTER FLARE',r(-200,200),0,'Overall flare correction.'],...['R','G','B'].map(c=>[c+' FLARE',r(-200,200),0,`Flare correction of ${{R:'red',G:'green',B:'blue'}[c]}.`])],VL),
 G('GAMMA/BLACK GAMMA',73,104,[
  ['GAMMA','oo','ON','Turns the gamma curve on.'],
  ['GAMMA MODE SELECT',['HD','NORMAL','CINEMA1','CINEMA2'],'HD','Type of gamma curve: for HD video, standard, high contrast or calm.',{k:'look contrast cinema'}],
  ['MASTER GAMMA',r(.15,.75,.01),.45,'Lower gives more contrast in the dark parts. Higher opens the dark parts and makes the picture brighter and softer.',{k:'contrast'}],
  ['R GAMMA',r(-75,75),0,'Gamma of red.'],['B GAMMA',r(-75,75),0,'Gamma of blue.'],
  ['BLACK GAMMA','oo','OFF','Turns a separate curve for the dark parts on.',{k:'shadows'}],
  ['MASTER BLACK GAMMA',r(-48,48),0,'Below 0 compresses the dark parts, above 0 opens them.',{k:'shadows'}],
  ['R BLACK GAMMA',r(-20,20),0,'The same for red.'],['B BLACK GAMMA',r(-20,20),0,'The same for blue.'],
  ['BLACK GAMMA RANGE',['1','2','3'],'1','Up to which brightness the black gamma works: about 20, 30 or 40%.'],
  ['INITIAL GAMMA',['4.0','4.5','5.0'],'4.5','How steeply the curve starts.',{wa:'Only with GAMMA MODE SELECT on HD.'}]],VL+' '+HD),
 G('KNEE',74,105,[
  ['KNEE','oo','ON','Compresses bright parts so they keep detail.',{k:'highlights overexposed clipping'}],
  ['KNEE MODE',['AUTO','MANUAL'],'AUTO','Lets the camera choose where and how much, or uses your values.'],
  ['KNEE MASTER POINT',r(80,110,.25,'%'),'','The brightness from which compression starts.',{o:'80.00% to 110.00% in steps of 0.25%',wa:'Needs KNEE MODE on MANUAL. The table in the manual prints 0.95 as factory setting, which does not fit this range, so no start value is shown.'}],
  ['KNEE R POINT',r(-25,25,.25,'%'),0,'Shifts that point for red.',{wa:'Needs KNEE MODE on MANUAL.'}],['KNEE B POINT',r(-25,25,.25,'%'),0,'Shifts that point for blue.',{wa:'Needs KNEE MODE on MANUAL.'}],
  ['KNEE MASTER SLOPE',r(0,199),130,'How strongly the bright parts are compressed.',{wa:'Needs KNEE MODE on MANUAL.'}],
  ['KNEE R SLOPE',r(-99,99),0,'The slope for red, compared with the master.',{wa:'Needs KNEE MODE on MANUAL.'}],['KNEE B SLOPE',r(-99,99),0,'The slope for blue, compared with the master.',{wa:'Needs KNEE MODE on MANUAL.'}],
  ['AUTO KNEE RESPONSE',r(1,8),4,'How quickly the automatic knee reacts. A lower number is faster.']],VL+' '+HD+' DRS also switches the knee off.'),
 G('WHITE CLIP',74,105,[
  ['WHITE CLIP','oo','ON','Limits the brightest level.',{k:'highlights limit legal'}],['MASTER WHITE CLIP LEVEL',r(80,109,1,'%'),109,'The highest level that passes.'],
  ['R WHITE CLIP LEVEL',r(-15,15,1,'%'),0,'Shifts the limit for red.'],['B WHITE CLIP LEVEL',r(-15,15,1,'%'),0,'Shifts the limit for blue.'],
  ['HI-COLOR','oo','OFF','Widens the colour range, so very bright parts keep their colour.'],['HI-COLOR LEVEL',r(1,32),32,'How strongly that works.']],VL+' '+HD),
 G('DRS',74,105,[['DRS','oo','OFF','Corrects scenes with a large difference between light and dark.',{k:'contrast window backlight dynamic range'}],['EFFECT DEPTH',r(1,5),5,'How strong the correction is.']],VL),
 G('DETAIL SETTING',75,105,dt(false),VL),
 G('DOWNCON SETTING',75,105,[
  ...nest('CHROMA',[['CHROMA LEVEL SW','oo','OFF','Turns the colour intensity control for the HD picture on.'],['CHROMA LEVEL','',0,'How strong the colours of the HD picture are.',{o:'−100% to 40%'}]]),
  ...dt(true),...nest('SKIN TONE DETAIL SETTING',skin([0,8],8,127)).map(x=>[...x.slice(0,4),{...x[4],p:76}])],VL+' This group works on the HD picture that is scaled down from UHD, so only with a 2160 format.'),
 G('SKIN TONE DETAIL SETTING',76,106,skin([-63,63],63,255),VL),
 G('LINEAR MATRIX',77,106,[...mtx,...['R-G','R-B','G-R','G-B','B-R','B-G'].flatMap(a=>['N','P'].map(d=>[`MATRIX (${a})_${d}`,r(-31,31),0,`Linear matrix, ${d} direction of ${a}.`]))],VL),
 G('COLOR CORRECTION',77,107,[...mtx,...CC.flatMap(([c,w],i)=>{const s=c.endsWith('_')?c:c+' ',p=i<3?77:78,d=w.startsWith('between')?`colours ${w}`:w;return [[s+'SAT',r(-127,126),0,`Saturation of ${d}.`,{p,k:'colour saturation '+w}],[s+'PHASE',r(-127,126),0,`Hue of ${d}.`,{p,k:'colour hue '+w}]]})],VL),
 G('DNR',78,108,[['DNR','oo','ON','Turns digital noise reduction on.',{k:'noise grain'}],['DNR LEVEL',r(1,5),3,'A higher number removes more noise, but moving things may leave more of a trail.',{k:'noise grain ghosting'}]],VL),
 G('V-LOG PAINT',78,108,[...nest('COLOR TEMP SETTING, COLOR TEMP ACH/BCH',[...ab('ACH','temp'),...ab('BCH','temp')]),...nest('DNR',[['DNR','oo','ON','Noise reduction while V-LOG is on.'],['DNR LEVEL',r(1,5),3,'A higher number removes more noise, but may leave more of a trail.']])],'For use with V-LOG. Works only while V-LOG PAINT SW is off.'),
 G('HDR PAINT',79,108,[
  ['HLG MODE',['FIX','VAR'],'FIX','Fixed HLG picture, or one you can adjust below.'],['SDR CONVERT MODE',['FIX','VAR'],'FIX','Fixed conversion to SDR, or one you can adjust below.'],
  ...nest('GAMMA/BLACK GAMMA',[['BLACK GAMMA','oo','OFF','Turns the separate curve for dark parts on.',{wa:'Needs HLG MODE on VAR.'}],['MASTER BLACK GAMMA',r(-32,32),0,'Correction of the dark parts.',{wa:'Needs HLG MODE on VAR.'}],['R BLACK GAMMA',r(-32,32),0,'The same for red.',{wa:'Needs HLG MODE on VAR.'}],['B BLACK GAMMA',r(-32,32),0,'The same for blue.',{wa:'Needs HLG MODE on VAR.'}]]),
  ...nest('KNEE',[['KNEE','oo','ON','Turns compression of bright parts on.',{wa:'Needs HLG MODE on VAR.'}],['KNEE POINT',r(60,100,.25),100,'The level from which compression starts.',{wa:'Needs HLG MODE on VAR.'}],['KNEE SLOPE',r(0,199),0,'How strongly the bright parts are compressed.',{wa:'Needs HLG MODE on VAR.'}]]),
  ...nest('SDR CONVERT',[['GAIN',['0dB','−5dB','−6dB','−7dB','−8dB','−9dB','−10dB','−11dB','−12dB'],'−6dB','Gain of the converted SDR picture.',{wa:'Needs SDR CONVERT MODE on VAR.',k:'sdr too dark bright'}],['POINT',r(0,100),100,'The level from which the SDR picture is compressed.',{wa:'Needs SDR CONVERT MODE on VAR.'}],['SLOPE',r(0,127),0,'How strongly it is compressed.',{wa:'Needs SDR CONVERT MODE on VAR.'}],['BLACK OFFSET',r(-100,100),0,'Black level of the SDR picture.',{wa:'Needs SDR CONVERT MODE on VAR.'}]])],'Needs HDR on and V-LOG off.'),
 G('PAINT SWITCH',79,108,[['FLARE','ON','flare correction'],['GAMMA','ON','the gamma curve'],['BLACK GAMMA','OFF','the separate curve for dark parts'],['KNEE','ON','compression of bright parts'],['WHITE CLIP','ON','the white limit'],['DRS','OFF','the correction for scenes with much contrast'],['DETAIL','ON','edge sharpening'],['SKIN TONE DETAIL','OFF','skin softening'],['MATRIX','OFF','the linear matrix and the colour correction'],['LINEAR MATRIX','OFF','the linear matrix'],['COLOR CORRECT','OFF','the colour correction by direction']].map(([n,d,w])=>[n,'oo',d,`Quick switch for ${w}.`]))]),

tab('LENS','Focus, face detection, zoom range, stabiliser and ND filter.',[G('',80,109,[
  ['FOCUS MODE',['MANUAL','AUTO'],'AUTO','Focus by hand, or automatic focus all the time.',{k:'autofocus sharp blurry'}],
  ['FACE DETECT AF','oo','OFF','Focuses on faces when it finds them. Without a face it uses the middle of the picture.',{wa:'Needs FOCUS MODE on AUTO and CROP AF off. Not in 1080/119.88p or 100p, nor with a UHD stream.',k:'autofocus face person'}],
  ['TARGET MARKER','oo','OFF','Draws a frame around the detected face.',{wa:'Needs FACE DETECT AF on. Shows only on 3G SDI OUT1, 3G SDI OUT2/PM, the ST 2110 monitor picture and network streams, with CHAR on.'}],
  ['LOST STATE TIMEOUT','','5s','How long the camera waits before it uses the middle of the picture again after losing a face. UNLIMITED stays where the face was.',{o:'3s to 30s, UNLIMITED',wa:'Needs FACE DETECT AF on.'}],
  ['AF SENSITIVITY',['NORMAL','STABLE'],'NORMAL','STABLE makes the automatic focus calmer.',{k:'focus hunting pumping'}],
  ['ZOOM MODE',['Opt.ZOOM','i.ZOOM','D.ZOOM'],'Opt.ZOOM','Only the lens, up to 20 times. i.ZOOM adds a careful digital zoom, up to 24 times in UHD and 32 times in other formats. D.ZOOM goes further with a coarser picture.',{k:'zoom range digital zoom closer'}],
  ['MAX DIGITAL ZOOM',['x2','x3','x4','x5','x6','x7','x8','x9','x10'],'x10','The most digital zoom.',{wa:'Only with ZOOM MODE on D.ZOOM.'}],
  ['DIGITAL EXTENDER',['OFF','x1.4','x2.0'],'OFF','A fixed digital enlargement of 1.4 or 2 times.',{wa:'Only with ZOOM MODE on Opt.ZOOM.'}],
  ['O.I.S.','oo','OFF','Turns the optical stabiliser on.',{k:'shaky stabiliser vibration'}],
  ['O.I.S. MODE',['O.I.S.(STABLE)','O.I.S.(PAN/TILT)','HYBRID(STABLE)','HYBRID(PAN/TILT)'],'O.I.S.(STABLE)','STABLE is for a head that stands still, PAN/TILT for shots where the head moves. HYBRID adds electronic correction of rotation.',{k:'stabiliser roll',wa:'The manual prints the last option as “HYBLID”.'}],
  ['ND FILTER',['THROUGH','1/4','1/16','1/64'],'THROUGH','The neutral density filter in the lens. It lets through all, a quarter, a sixteenth or a sixty-fourth of the light.',{wa:'Only with DAY/NIGHT on DAY.',k:'neutral density bright sun'}]])]),

tab('MONITOR DISPLAY','Waveform and status displays over the picture.',[
 G('WFM',81,109,[['MODE',['OFF','ON(Y)','ON(Y/Pb/Pr)'],'OFF','Shows a waveform of the brightness, or of brightness and colour.',{wa:'Only on 3G SDI OUT2/PM, and not with SFP+ MODE on ST2110 JPEG XS.',k:'waveform scope exposure'}],
  ['POSITION',['UR','BR','BL','UL'],'UR','The corner for the waveform: top right, bottom right, bottom left or top left.']]),
 G('STATUS INDICATOR',81,109,[
  ['RETURN SELECT','oo','OFF','Shows the name of the return picture at the top of the picture.',{wa:'Only on 3G SDI OUT2/PM.'}],
  ['STATUS(AUTO)','oo','OFF','Shows the result of an automatic white or black balance for 5 seconds, and errors when they happen.'],
  ['LEVEL GAUGE','oo','OFF','Shows how far the camera leans to the side and to the front, in degrees, up to 9.9.',{wa:'Not in NDI or compressed streams. It does not update while the head moves.',k:'level horizon straight tilt spirit'}]],'Shows only on outputs with CHAR on and OUTPUT ITEM on STATUS.')]),

tab('TRACKING DATA OUTPUT','Sends the position of head and lens to a virtual studio system with the free-d protocol.',[G('',82,109,[
  ['SERIAL','oo','OFF','Sends pan, tilt, zoom and more over RS-422, in step with the genlock signal.',{wa:'The RS-422 connector then no longer handles camera control.',k:'free-d freed virtual studio ar'}],
  ['IP','oo','OFF','Sends the same data over the network, to at most four addresses that you enter on the web page.',{p:[82,83,180],wa:'Network video can be delayed or lose frames while this is on. The manual advises OFF to avoid that.',k:'free-d freed virtual studio'}],
  ['INVERT PAN/TILT AXIS','oo','OFF','Reverses the direction of the pan and tilt values in the data.'],
  ['CAMERA ID','','0xFF','The number that tells the receiver which camera this is.',{o:'0x00 to 0xFF'}]],'No tracking data in 1080/119.88p and 1080/100p.')]),

tab('CROP','Cuts smaller pictures out of the UHD picture.',[G('',83,109,[
  ['UHD CROP',['OFF','CROP(1080)','CROP(720)'],'OFF','Turns cropping on, with a 1080 or 720 picture as result.',{wa:'CROP(720) only with FORMAT on 2160/59.94p or 2160/50p. The other 2160 formats have only CROP(1080). Without a 2160 format there is no crop.',k:'cut out second picture virtual camera'}],
  ...[['CROP ZOOM','oo','OFF','Lets you change the size of the crop frame with CROP ZOOM RATIO.'],['CROP AF','oo','OFF','Focuses on what is inside the crop frame.',{wa:'Cannot be combined with FACE DETECT AF.'}],
  ['3G SDI1 OUT',['FULL','CROP'],'CROP','Sends the whole picture in HD, or the cropped picture, to 3G SDI OUT1.'],['NDI OUT',['FULL','CROP'],'CROP','The same for high bandwidth NDI.'],
  ['IP(H.264/H.265) OUT1',['FULL','CROP'],'CROP','The same for network stream channel 1.',{p:84}],['IP(H.264/H.265) OUT2',['FULL','CROP'],'CROP','The same for network stream channels 2 and 3.',{p:84}],
  ['CROP MARKER',['OFF','YL','G','MG','YL+G','YL+MG','G+MG','YL+G+MG'],'YL+G+MG','Which of the yellow, green and magenta crop frames show on the full picture.',{p:[84,85],wa:'The frames never show on 12G SDI, SFP+ or HDMI.'}],
  ['CROP OUT',['YL','G','MG'],'YL','Which of the three frames is sent out as the cropped picture.',{p:84}],['CROP ADJUST',['YL','G','MG'],'YL','Which of the three frames you are moving. Its line is drawn thicker.',{p:84}],
  ['CROP H POSITION',r(0,3072,2),960,'Moves the chosen frame left or right. Only even numbers are possible.',{p:84,o:'0 to 1920 with CROP(1080), 0 to 2560 with CROP(720), up to 3072 with CROP ZOOM at 500%'}],
  ['CROP V POSITION',r(0,1728),540,'Moves the chosen frame up or down.',{p:84,o:'0 to 1080 with CROP(1080), 0 to 1440 with CROP(720), up to 1728 with CROP ZOOM at 500%'}],
  ['CROP ZOOM RATIO',r(120,500,10,'%'),200,'Size of the crop frame while CROP ZOOM is on. The camera menu moves in steps of 10%.',{p:84}]].map(x=>[...x.slice(0,4),{...x[4],wa:['Needs UHD CROP on.',x[4]?.wa].filter(Boolean).join(' ')}])])]),

tab('PAN/TILT','Mounting direction, speed and behaviour of the head.',[
 G('',85,110,[
  ['INSTALL POSITION',['DESKTOP','HANGING'],'DESKTOP','Tells the camera whether it stands or hangs. HANGING turns the picture and the controls around.',{k:'upside down ceiling mount'}],
  ['SMART PICTURE FLIP',['OFF','AUTO'],'OFF','AUTO turns the picture over when the head tilts past the angle below.',{k:'upside down flip',wa:'Fixed to OFF with AUTO FRAMING ACTIVE on.'}],
  ['FLIP DETECT ANGLE',r(60,120,1,'°'),90,'The tilt angle at which the picture turns over.',{wa:'Only with SMART PICTURE FLIP on AUTO.'}],
  ['P/T SPEED MODE',['NORMAL(60deg/s)','FAST1(90deg/s)','FAST2(180deg/s)'],'NORMAL(60deg/s)','The top speed of the head, in degrees per second.',{k:'faster pan tilt speed',wa:'Fixed to NORMAL with AUTO FRAMING ACTIVE on.'}]]),
 G('P/T ACCELERATION SETTING',86,110,[
  ['P/T ACCELERATION',['MANUAL','AUTO'],'AUTO','Automatic starting and stopping, or your own values below.',{p:85,k:'smooth start stop jerky'}],
  ...acc('a pan or tilt by hand control','Needs P/T ACCELERATION on MANUAL.'),
  ['RISE ACCELERATION',r(1,255),128,'How fast the head speeds up. Higher is faster.',{wa:'Needs P/T ACCELERATION on MANUAL. With a low number the head may never reach its top speed.'}],
  ['FALL ACCELERATION',r(1,255),128,'How fast the head slows down. Higher is faster.',{wa:'Needs P/T ACCELERATION on MANUAL. Near the end stops the camera may limit it.'}]]),
 G('SPEED WITH ZOOM POSITION',86,110,[
  ['SPEED WITH ZOOM POSITION','oo','ON','Moves the head more slowly when you are zoomed in. It does not affect presets.',{k:'too fast zoomed in',wa:'Fixed to OFF with AUTO FRAMING ACTIVE on.'}],
  ['MODE',['LEGACY','LINEAR'],'LEGACY','LEGACY uses three speed levels. LINEAR follows the angle of view continuously.',{wa:'Only with SPEED WITH ZOOM POSITION on.'}]]),
 G('Other',86,110,[
  ['FOCUS ADJUST WITH PTZ.','oo','OFF','Corrects the focus while you pan, tilt or zoom.',{wa:'Only with FOCUS MODE on MANUAL.'}],
  ['PRIVACY MODE','oo','OFF','Turns the camera to the rear when it goes to standby.',{k:'park look away'}],
  ['POWER ON POSITION',['NONE','STANDBY','HOME','PRESET'],'STANDBY','Where the camera looks after switching on: where it is, where it was before standby, straight ahead, or at a preset.',{k:'start position home'}],
  ['PRESET NUMBER',r(1,100),1,'The preset used with PRESET above.',{wa:'With an empty preset the camera behaves as with STANDBY.'}]])]),

tab('PRESET','How the camera moves to a stored position and what it recalls.',[
 G('',88,110,[['PRESET SMART COMP',['OFF','TARGET SYNC','w/ WIDE CAPTURE'],'TARGET SYNC','Coordinates pan, tilt and zoom so the picture changes naturally on the way. w/ WIDE CAPTURE zooms out first when the target is far outside the picture.',{k:'smooth on air preset move',wa:'With TARGET SYNC or w/ WIDE CAPTURE, some acceleration settings and PRESET ZOOM MODE are locked. It cannot be changed during a move.'}]]),
 G('Speed',89,110,[
  ['PRESET SPEED UNIT',['SPEED TABLE','TIME'],'SPEED TABLE','Set preset moves by speed or by duration.'],
  ['PRESET SPEED TABLE',['SLOW','FAST'],'FAST','The slow or the fast set of speeds.',{wa:'Only with PRESET SPEED UNIT on SPEED TABLE.'}],
  ['PRESET SPEED',r(1,30),20,'Speed of a preset move.',{o:'1 to 30 with SPEED TABLE, 1s to 99s with TIME. This list shows the SPEED TABLE range',k:'faster slower preset recall',wa:'At high speeds the picture may shake when the camera stops.'}]]),
 G('PRESET ACCELERATION SETTING',89,110,[
  ['PRESET ACCELERATION',['MANUAL','AUTO'],'AUTO','Automatic starting and stopping, or your own values below.'],
  ...acc('a preset move','Needs PRESET ACCELERATION on MANUAL and PRESET SMART COMP on OFF.'),
  ['RISE ACCELERATION',r(1,255),128,'How fast the head speeds up.',{wa:'Needs PRESET ACCELERATION on MANUAL and PRESET SPEED UNIT on SPEED TABLE.'}],
  ['FALL ACCELERATION',r(1,255),128,'How fast the head slows down.',{wa:'As above. With PRESET SMART COMP on, the RISE value is used instead.'}],
  ['RISE RAMP TIME',r(.1,10,.1,'s'),.1,'How long speeding up takes.',{wa:'Needs PRESET ACCELERATION on MANUAL and PRESET SPEED UNIT on TIME. Keep it under half of the total time.'}],
  ['FALL RAMP TIME',r(.1,10,.1,'s'),.1,'How long slowing down takes.',{wa:'As above. With PRESET SMART COMP on, the RISE value is used instead.'}]]),
 G('What a preset recalls',90,110,[
  ['PRESET SCOPE',['MODE A','MODE B','MODE C'],'MODE A','What comes back with a preset. All modes bring back pan, tilt, zoom and focus. B adds iris. A adds iris, gain, shutter and white balance.',{p:89,k:'preset without white balance iris gain'}],
  ['PRESET DIGITAL EXTENDER','oo','OFF','Also recalls the digital extender.'],
  ['PRESET CROP','oo','OFF','Also recalls the crop settings.',{wa:'Needs UHD CROP on.'}],
  ['PRESET THUMBNAIL UPDATE','oo','ON','Stores a still picture with each preset.',{wa:'With several presets stored within 3 seconds, the later stills can be black.'}],
  ['PRESET NAME',['RESET','HOLD'],'RESET','When you overwrite a preset: put the standard name back, or keep the old name.'],
  ['PRESET IRIS','oo','OFF','Also recalls the automatic iris, its area, picture level and iris speed.',{wa:'Works with PRESET SCOPE on MODE A or B.'}],
  ['PRESET SHUTTER','oo','OFF','Also recalls the shutter.',{wa:'Works with PRESET SCOPE on MODE A, and only if the frame rate is the same as when the preset was stored.'}],
  ['PRESET ZOOM MODE',['MODE A','MODE B'],'MODE A','MODE A zooms smoothly along with the head, MODE B at a constant speed.',{wa:'Only with PRESET SMART COMP on OFF.'}],
  ['FREEZE DURING PRESET','oo','OFF','Shows a still picture until the camera has arrived.',{k:'freeze still picture hide move'}]])]),

tab('FILES','Store and recall sets of picture settings.',[
 G('SCENE FILE',93,111,[['MODE',['LOAD','STORE'],'LOAD','Recall a scene file, or store the current settings in one.',{k:'save recall look scene'}],['FILE NO',['OFF','1','2','3','4','5','6','7','8'],'OFF','Which of the eight scene files.',{wa:'OFF exists only with MODE on LOAD.'}],
  ['FILE NAME','','SCENE1 to SCENE8','A name for the scene file.',{o:'Up to 15 characters'}],['LIST','','','Shows the names of the scene files, three at a time.'],['EXECUTE',['NO','YES'],'','YES carries out the load or store.']]),
 G('USER FILE',93,111,[['MODE',['LOAD','STORE'],'LOAD','Recall a user file, or store the current settings in one.',{k:'save backup settings'}],['SCENE UPDATE','oo','ON','On also replaces scene files 1 to 8 when a user file is loaded.',{wa:'Only with MODE on LOAD.'}],['FILE NO',['1','2','3'],'1','Which of the three user files.'],
  ['FILE NAME','','USER1 to USER3','A name for the user file.',{o:'Up to 15 characters'}],['LIST','','','Shows the names of the user files.'],['EXECUTE',['NO','YES'],'','YES carries out the load or store.']])]),

tab('MAINTENANCE','Fans, clock, resets, versions, errors, white shading, wireless remote and status lamp.',[
 G('FAN SETTING',93,111,[1,2].map(i=>['FAN'+i,['AUTO','LOW','MID','HIGH'],'HIGH',`Speed of the cooling fan ${i==1?'on the lens side':'in the base'}.`,{k:'noise quiet fan loud',wa:'The camera can stop a fan when it is cold and force it to HIGH when it is hot.'}])),
 G('DATE/TIME',93,111,[['PRESENT','','','Shows the current time.'],['DATE YY',r(23,99),23,'Year.'],['DATE MM',r(1,12),1,'Month.'],['DATE DD',r(1,31),1,'Day.'],['TIME HH',r(0,23),0,'Hour.'],['TIME MM',r(0,59),0,'Minutes.'],['TIME SS',r(0,59),0,'Seconds.'],
  ['SET EXECUTE',['NO','YES'],'','YES stores the date and time entered above.',{k:'clock'}],['RESET',['NO','YES'],'','YES puts the date and time back to the factory setting.']]),
 G('INITIALIZE',93,111,[
  ['MENU INITIALIZE',['NO','YES'],'','YES puts the camera menu back to the factory settings, except frequency, format, SFP+ mode, network, output formats, stored files, presets and the clock.',{k:'reset factory default'}],
  ['ALL DATA INITIALIZE',['NO','YES'],'','The same, but it also resets the scene files and user files.',{p:94,k:'reset factory default erase'}]]),
 G('VERSION',94,111,[['SYSTEM VERSION','','','Shows the firmware version.',{k:'firmware'}]]),
 G('HOUR METER',94,111,[['OPERATION','','00000000','Hours the camera has run. Display only.'],['FAN1','','00000000','Hours the fan on the lens side has run. Display only.'],['FAN2','','00000000','Hours the fan in the base has run. Display only.']]),
 G('HDMI STATUS',94,111,[['CONNECT','','','Shows what is on the HDMI connector.',{o:'UNCONNECT, HDMI, DVI'}],['FORMAT','','','Shows the format going out of HDMI.'],['VIDEO SAMPLING','','','Shows the sampling that is really going out, which can differ from the setting if the monitor does not support it.'],['MONITOR','','','Shows whether the connected monitor supports the format.',{o:'AVAILABLE, or a text that starts with UNSUPPORT',k:'no picture hdmi monitor'}]]),
 G('ERROR STATUS',94,112,[...['LENS','PAN/TILT','FAN1','FAN2'].map((n,i)=>[n,'','',`Shows whether there is a fault in ${['the lens','the head drive','the fan on the lens side','the fan in the base'][i]}.`,{o:'NO ERROR, ERROR'}]),['TEMPERATURE','','','Shows whether the camera is too hot or the sensor for it may be broken.',{o:'NO ERROR, HIGH TEMPERATURE, SENSOR ERROR',k:'overheating'}]]),
 G('WHITE SHADING',95,112,[['CORRECT','oo','OFF','Turns the correction of uneven white on. The values below shape it.',{k:'uneven white corner tint'}],
  ...['H','V'].flatMap(d=>['SAW','PARA'].flatMap(s=>['R','G','B'].map(c=>[`W ${d} ${s} ${c}`,r(-100,100),0,`${{R:'Red',G:'Green',B:'Blue'}[c]}: ${d=='H'?'horizontal':'vertical'} correction with a ${s=='SAW'?'sawtooth':'parabola'} shape.`])))]),
 G('WIRELESS CONTROL',95,112,[['WIRELESS CONTROL',ED,'ENABLE','Lets the wireless remote work, or ignores it.',{k:'rm50 remote infrared',wa:'A change only counts after standby and switching on with something other than that remote. The remote can always switch the camera on.'}],
  ['WIRELESS ID',['CAM1','CAM2','CAM3','CAM4'],'CAM1','Which CAMERA button on the wireless remote picks this camera.',{k:'remote number several cameras'}]]),
 G('STATUS LAMP',95,112,[['STATUS LAMP',ED,'ENABLE','DISABLE keeps the status lamp dark while the camera works.',{k:'led off light',wa:'It can still light during start-up, a firmware update or a fault.'}]])])
];
return tabs})();
