const VCN=300; /* 300 = VC-300HD, 200 = VC-200HD. The rest of menus.js, screen.js, sim.js, model.js and device.js is the same for both. */
/* Roland VC-300HD and VC-200HD menu with version 2.0. Texts and defaults: Owner's Manual p. 32-37 and the sheet "Features added to version 2.0". The words on the display: Command Reference p. 3-4.
   Page numbers: 1 to 48 = Owner's Manual, 101 to 104 = sheet of version 2.0, 201 = sheet of version 1.02, 301 to 304 = Command Reference, 401 to 420 = Roland's booklet "An Introduction to the VC-300HD". */
var VCM;{
const SDI=VCN==300,A='https://archive.org/download/',DOC=[['https://static.roland.com/assets/media/pdf/vc300-200_manual_e1.pdf','p. '],[A+'manualzz-id-1018040/1018040.pdf','Version 2.0 sheet p. '],[A+'manualzz-id-720477/720477.pdf','Version 1.02 sheet p. '],[A+'manualzz-id-47502/47502.pdf','Command Reference p. '],[A+'manualsonline-id-3bef563c-c5e7-4f01-9dd6-341c57a6a6ca/3bef563c-c5e7-4f01-9dd6-341c57a6a6ca.pdf','Introduction booklet p. ']];
const items=[],GR=[[100,'Input Parameter',32],[200,'Processing Parameter',33],[300,'Output Parameter',35],[400,'SDI Parameter',37],[900,'System Parameter',37]].filter(g=>SDI||g[0]!=400);
/* v: 'a,b*' choices (* = default) or [min,default,max,unit,step] or a word for the special lines */
const I=(n,name,v,what,p,x={})=>{if(x.sdi&&!SDI)return;const o={n,name,what,p:[].concat(p),use:x.use||''};if(Array.isArray(v)){const [min,def,max,u='',step=1]=v;Object.assign(o,{t:'num',min,max,u,step,def,off:x.off})}else if(/^#/.test(v))o.t=v.slice(1);else{o.t='opt';o.o=v.split('|').map(s=>s.replace('*','')).filter(s=>SDI||s!='SDI');const d=v.split('|').find(s=>s.endsWith('*'));if(d)o.def=d.slice(0,-1)}items.push(o)};
I(100,'Video Source','i.LINK*|CMPNT|DVI-D|DVI-A|SDI','Choose the connector your picture comes in on. CMPNT is the COMPONENT INPUT, DVI-D and DVI-A are the digital and the analog signal on the DVI-I INPUT.',[26,32,303],{use:'A connector without a signal gives a black picture.'});
I(110,'i.LINK IN','Auto*|DV480/60i|DV576/50i|HDV720/60P|HDV720/50P|HDV1080/60i|HDV1080/50i|DV480/24P|HDV480/60P|HDV576/50P|HDV720/30P|HDV720/25P|HDV720/24P|HDV1080/30P|HDV1080/25P|HDV1080/24P','Which format comes in on i.LINK. Auto finds it by itself.',[32,103,303]);
I(120,'COMPONENT IN','Auto*|480/59.94i|576/50i|480/59.94p|576/50p|720/59.94p|720/50p|1080/59.94i|1080/50i|1080/23.98PsF|720/60p|1080/60i|1080/24PsF','Which format comes in on COMPONENT INPUT. Auto finds it by itself.',[32,103,303]);
I(122,'In 480i Setup','0IRE*|7.5IRE','Black level of a 480/59.94i signal on COMPONENT INPUT: 0IRE for Japan and PAL countries, 7.5IRE for other NTSC countries.',[32]);
I(130,'DVI-D IN','Auto*|640x480/60|640x480/75|800x600/60|800x600/75|1024x768/60|1024x768/75|1152x864/75|1280x768/60|1280x960/60|1280x1024/60|1280x1024/75|1360x768/60|1400x1050/60|1400x1050/75|1600x1200/60','Which computer format comes in as digital DVI. Auto finds it by itself.',[32,303]);
I(131,'DVI-A IN','Auto*|640x480/60|640x480/75|800x600/60|800x600/75|1024x768/60','Which computer format comes in as analog DVI (VGA with an adapter). Auto finds it by itself.',[32]);
I(132,'DVI-A AutoConfig','#auto','Adjusts an analog computer picture by itself. It fills in the next four lines.',[32],{use:'Push the knob while “Please Push [ENTER]” is on the display.'});
I(133,'DVI-A H Position',[-100,0,100,' pixel'],'Moves an analog computer picture sideways. Higher is more to the right.',[32]);
I(134,'DVI-A V Position',[-100,0,100,' line'],'Moves an analog computer picture up or down. Higher is up.',[32]);
I(135,'DVI-A Frequency',[-100,0,100,' clock'],'Fine setting of the sampling frequency of an analog computer picture.',[32]);
I(136,'DVI-A Phase',[-100,0,100],'Fine setting of the sampling phase of an analog computer picture.',[32]);
I(140,'SDI IN','Auto*|480/59.94i|576/50i|720/59.94p|720/50p|1080/59.94i|1080/50i|480/23pOv59i|720/29pOv59p|720/29.97p|720/25pOv50p|720/25p|720/23pOv59p|720/23.98p|1080/29.97PsF|1080/29.97p|1080/25PsF|1080/25p|1080/23pOv59i|1080/23.98PsF|1080/23.98p|720/60p|720/30pOv60p|720/30p|720/24pOv60p|720/24p|1080/60i|1080/30PsF|1080/30p|1080/24PsF|1080/24pOv60i|1080/24p','Which format comes in on HD-SDI IN. Auto finds it by itself.',[32,103,303],{sdi:1,use:'“23pOv59i” means 23.98p over 59.94i: a film rate carried in a video rate.'});
I(150,'Audio Source','Auto*|i.LINK|AUDIO IN|SDI','Where the sound comes from. Auto takes the sound that belongs to the chosen picture: i.LINK'+(SDI?' and SDI bring':' brings')+' their own, component and DVI use AUDIO INPUT.',[27,32]);
I(160,'AUDIO In Ch','CH1/2 CH1/2|CH1/2 CH3/4*|CH3/4 CH1/2|CH3/4 CH3/4','Which AUDIO INPUT goes to which channel. The first pair feeds channels 1 and 2, the second pair channels 3 and 4.',[32]);
I(161,'In Ch1&2 NomLv','+4dBu|-2dBu|-4dBu|-10dBu','Level the AUDIO INPUT CH1 and CH2 expect. Set it to what your equipment sends.',[33]);
I(162,'In Ch3&4 NomLv','+0dBu|-6dBu|-8dBu|-14dBu','Level the AUDIO INPUT CH3 and CH4 expect. Set it to what your equipment sends.',[33]);
I(170,'DV In Audio Ch','Ch1/2|Ch3/4','Which two channels to use when a DV tape has four channels of sound (32 kHz).',[33,303],{use:'Not used with 48 kHz sound.'});
I(200,'Scaling Type','Squeeze*|SidePnl/Ltr|Crop','What happens when the picture has another shape than the output.',[33,303],{use:'Squeeze: keeps the ratio of the signal, so a 4:3 picture gets stretched on 16:9. SidePnl/Ltr: shows everything, with black bars. Crop: fills the screen and cuts off what sticks out.'});
I(210,'Out Zoom',[50,100,200,'%'],'Makes the outgoing picture smaller or larger.',[34,104],{use:'The highest value depends on the formats. With a PsF output it stays at 100%.'});
I(211,'Out H Position',[-100,0,100,'%'],'Moves the picture sideways. Higher is more to the right.',[34],{use:'Works when the shapes of input and output differ and Scaling Type is SidePnl/Ltr or Crop.'});
I(212,'Out V Position',[-100,0,100,'%'],'Moves the picture up or down. Higher is up.',[34,303],{use:'Works when the shapes of input and output differ and Scaling Type is SidePnl/Ltr or Crop. The Owner’s Manual counts in lines, the Command Reference in percent.'});
I(220,'Noise Reduction',[0,0,63],'Hides noise in the picture. Too much makes it less sharp.',[34],{off:'Off'});
I(221,'Enhancement',[0,0,63],'Makes edges sharper. Too much makes them jagged.',[34],{off:'Off'});
for(const [n,c,d] of [[222,'Red','red'],[223,'Green','green'],[224,'Blue','blue']])I(n,`Video ${c} Gain`,[-100,0,100],`More or less ${d} in the outgoing picture.`,[34,303],{use:'The Owner’s Manual prints 0 to 100%, the later Command Reference -100 to +100.'});
I(225,'Motion Detection','Off*|On','Smooths moving parts when an interlaced picture is turned into a progressive one.',[103]);
I(230,'Gamma Min Lv',[0,0,512],'Gamma curve: how bright black comes out (the start of the curve).',[103]);
I(231,'Gamma Lo Pos',[0,256,512],'Gamma curve: where in the dark half the first bend sits.',[103]);
I(232,'Gamma Lo Lv',[-512,0,511],'Gamma curve: how far the first bend goes up or down.',[103]);
I(233,'Gamma Hi Pos',[512,768,1023],'Gamma curve: where in the bright half the second bend sits.',[103]);
I(234,'Gamma Hi Lv',[-512,0,511],'Gamma curve: how far the second bend goes up or down.',[103]);
I(235,'Gamma Max Lv',[512,1023,1023],'Gamma curve: how bright white comes out (the end of the curve).',[103]);
I(240,'AudioDelayTime','#delay','Delays the sound, so that it matches a picture that arrives later. The part in brackets is the same in milliseconds.',[10,34,303],{use:'From 0.00 to 15.00 frames: up to 500.0 ms at 59.94, 600.0 ms at 50.'});
for(const [n,c,d] of [[250,'Low','low tones'],[251,'Mid','middle tones'],[252,'High','high tones']])I(n,`Audio ${c} Gain`,[-12,0,12,'dB'],`Makes the ${d} louder or softer.`,[34]);
I(260,'Sync Source','Auto*|REF Input|Video Input|Internal','Which signal the unit runs in step with.',[34,407],{use:'Auto: when input and output have different rates it uses its own clock, otherwise almost always the picture coming in.'});
I(261,'Sync Adjust',[-1000,0,1000,' clock'],'Fine setting of the sync.',[34]);
I(270,'TC Generate',SDI?'Off|Free Run|Thru*|Offset':'Off*|Free Run',SDI?'Which timecode goes out with the picture. Thru passes on the timecode that comes in, Offset adds TC Offset to it, Free Run makes its own.':'Whether a timecode goes out with the picture. Free Run makes its own.',[34,304],{use:SDI?'':'The VC-200HD has no Thru or Offset. Its factory setting is Off.'});
I(271,'TC Offset','#tc','Hours, minutes, seconds and frames to add when TC Generate is Offset. With Free Run it is the start value.',[34,304]);
I(274,'User Bit','#ub','Four values of your own that go along with the timecode when TC Generate is Free Run.',[35,304]);
I(275,'Drop Frame','Drop*|Non drop','Drop frame or non-drop frame counting, with Free Run.',[35],{use:'Has no effect with a 50 Hz output format.'});
I(300,'Video Out Format','Auto*|1080/59.94p|1080/50p|1080/59.94i|1080/50i|720/59.94p|720/50p|480/59.94p|576/50p|480/59.94i|576/50i|1080/29.97PsF|1080/25PsF|1080/23.98PsF|1080/23pOv59i|720/29pOv59p|720/25pOv50p|720/23pOv59p|1080/60p|1080/60i|1080/30PsF|1080/24PsF|1080/24pOv60i|720/60p|720/30pOv60p|720/24pOv60p','The format that goes out on all outputs. Auto follows the format that comes in.',[27,35,45,103,104],{use:'Not every output can carry every format. The practice panel shows which ones do.'});
I(311,'Out 480i Setup','0IRE*|7.5IRE','Black level of COMPONENT OUTPUT with 480/59.94i: 0IRE for Japan and PAL countries, 7.5IRE for other NTSC countries.',[35]);
I(312,'HDV/DV CGMS Lv','Off*|Copy Free|Copy Once|Not Copy','Adds a copy limit to the i.LINK output, for recorders that listen to it.',[101,103]);
I(320,'Audio Out Fs','48kHz*|32kHz','Sampling rate of the sound on i.LINK'+(SDI?' and HD-SDI OUT':'')+'. 32kHz gives four channels on DV.',[35,40],{use:'With 32kHz the i.LINK output only works in 480/59.94i and 576/50i.'+(SDI?' HD-SDI OUT then has no sound.':'')});
I(330,'AudioOutCh1&2Lv',[-41,0,12,'dB'],'Volume of AUDIO OUTPUT CH1 and CH2.',[35],{off:'Mute'});
I(331,'AudioOutCh3&4Lv',[-41,0,12,'dB'],'Volume of AUDIO OUTPUT CH3 and CH4.',[35],{off:'Mute'});
I(340,'Audio Out Mode','2Ch*|4Ch','Two or four channels on AUDIO OUTPUT.',[35],{use:'This line is in the Owner’s Manual, but not in the later Command Reference.'});
I(350,'Out Ch1&2 NomLv','+4dBu*|-2dBu|-4dBu|-10dBu','Level AUDIO OUTPUT CH1 and CH2 send.',[35]);
I(351,'Out Ch3&4 NomLv','+0dBu*|-6dBu|-8dBu|-14dBu','Level AUDIO OUTPUT CH3 and CH4 send.',[35]);
I(360,'DV Locked Audio','Off*|On','Uses “Locked Audio” for the sound of a DV output.',[35]);
I(390,'Test Pattern','Off*|75%|100%|Hatch|Ramp','Sends a test picture to every video output, in the chosen output format.',[28,36,103]);
I(391,'Test Tone','Off*|-20dB@1kHz|-10dB@1kHz|0dB@1kHz','Sends a test tone to the sound outputs.',[28,36]);
const ab=(a,b)=>`AB:${a} CD:${b}`,P4=['1/2','3/4','5/6','7/8'];
I(400,'SDI IN Audio Ch',P4.flatMap(a=>P4.map(b=>ab(a,b)+(a=='1/2'&&b=='3/4'?'*':''))).join('|'),'Which sound channels of the SDI input are used. AB feeds channels 1 and 2, CD channels 3 and 4.',[37,44,304],{sdi:1});
I(410,'SDI IN TC','VITC*|LTC','Which kind of timecode to read from the SDI input.',[37,304],{sdi:1,use:'The Owner’s Manual calls this line 401, the Command Reference 410.'});
I(450,'SDI OUT Audio Ch',P4.flatMap(a=>P4.filter(b=>b!=a).map(b=>ab(a,b)+(a=='1/2'&&b=='3/4'?'*':''))).join('|'),'On which channels of the SDI output the sound goes out.',[37,44,304],{sdi:1,use:'The two pairs cannot use the same channels.'});
I(460,'SDI OUT TC','VITC*|LTC','Which kind of timecode goes out on SDI.',[37,304],{sdi:1,use:'The Owner’s Manual calls this line 451, the Command Reference 460.'});
I(480,'SDI Thru','Off*|On','Sends the SDI input straight on to HD-SDI OUT, without converting it.',[101,103],{sdi:1});
I(900,'LCD Contrast',[0,7,10],'Darkness of the letters on the display.',[30,37]);
I(901,'Light Dimmer',[0,7,10],'Brightness of the display light.',[30,37]);
I(950,'Save User Preset','#save','Keeps all menu settings under Preset 1, 2 or 3.',[101,103,304]);
I(990,'Bulk Dump','#dump','Sends all settings out of the CONTROL port.',[103,304]);
I(999,'Factory Reset','#reset','Brings every setting back to the factory value.',[37]);
/* what comes out of each output for every output format: sheet of version 2.0, p. 4 : [SDI, i.LINK, COMPONENT and DVI-D] */
const OUT={'1080/60p':['','','1080/60p'],'1080/60i':['1080/60i','','1080/60i'],'1080/59.94p':['','','1080/59.94p'],'1080/59.94i':['1080/59.94i','HDV 1080/60i','1080/59.94i'],'1080/50p':['','','1080/50p'],'1080/50i':['1080/50i','HDV 1080/50i','1080/50i'],'1080/30PsF':['1080/30PsF','','1080/30PsF'],'1080/29.97PsF':['1080/29.97PsF','HDV 1080/30','1080/29.97PsF'],'1080/25PsF':['1080/25PsF','HDV 1080/25','1080/25PsF'],'1080/24PsF':['1080/24PsF','','1080/24PsF'],'1080/24pOv60i':['1080/24p over 60i','','1080/24p over 60i'],'1080/23.98PsF':['1080/23.98PsF','HDV 1080/24F, 1080/24P','1080/23.98PsF'],'1080/23pOv59i':['1080/23.98p over 59.94i','HDV 1080/24A','1080/23.98p over 59.94i'],'720/60p':['720/60p','','720/60p'],'720/59.94p':['720/59.94p','HDV 720/60P','720/59.94p'],'720/50p':['720/50p','HDV 720/50P','720/50p'],'720/30pOv60p':['720/30p over 60p','','720/30p over 60p'],'720/29pOv59p':['720/29.97p over 59.94p','HDV 720/30P','720/29.97p over 59.94p'],'720/25pOv50p':['720/25p over 50p','HDV 720/25P','720/25p over 50p'],'720/24pOv60p':['720/24p over 60p','','720/24p over 60p'],'720/23pOv59p':['720/23.98p over 59.94p','HDV 720/24P','720/23.98p over 59.94p'],'576/50p':['','HDV 576/50P','576/50p'],'480/59.94p':['','HDV 480/60P','480/59.94p'],'576/50i':['576/50i','DV 576/50i (PAL)','576/50i'],'480/59.94i':['480/59.94i','DV 480/60i (NTSC)','480/59.94i']};
/* Auto: same lines and rate; 1080 film rates go out as PsF, 720 as pull down, 480/24p as 480/59.94i (same page). Computer formats: not described. */
const auto=f=>{if(!f||/x/.test(f))return null;let [,dv,l,r]=/^(HDV|DV)?(\d+)\/(.*)$/.exec(f);r=r.replace('PsF','p').replace('P','p').replace(/pOv.*/,'p');let q=parseFloat(r),s=r.slice(-1);if(dv)q={60:59.94,30:29.97,24:23.98}[q]||q;q={59:59.94,29:29.97,23:23.98}[q]||q;if(l==480&&q<30)return '480/59.94i';if(q>=50)return `${l}/${q}${s}`;if(l==1080)return `1080/${q}PsF`;return {30:'720/30pOv60p',29.97:'720/29pOv59p',25:'720/25pOv50p',24:'720/24pOv60p',23.98:'720/23pOv59p'}[q]};
const fmt=(o,v)=>v==null?'':o.t!='num'?String(v):o.off&&v==o.min?o.off:(v>0&&o.min<0?'+':'')+v+o.u;
const opts=o=>o.t=='opt'?`${o.o.length>16?`${o.o.length} choices, from ${o.o[0]} to ${o.o.at(-1)}.`:`Choices: ${o.o.join(', ')}.`} ${o.def?`Default: ${o.def}.`:'The manual marks no default.'}`:o.t=='num'?`From ${fmt(o,o.min)} to ${fmt(o,o.max)}. Default: ${fmt(o,o.def)}.`:'';
VCM={V:VCN,SDI,name:`VC-${VCN}HD`,items,GR,OUT,auto,fmt,opts,DOC,by:n=>{const o=items.find(o=>o.n==n);if(!o)throw Error('menu '+n);return o},quick:{input:[100,150],proc:[200,210,240,260,270],output:[300,390,391]},url:p=>DOC[p/100|0][0]+'#page='+p%100,label:p=>DOC[p/100|0][1]+p%100};
}
