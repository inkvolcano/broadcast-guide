/* AJA KONA LHe: what belongs to this card in its control software, from the manual v9.0.1. Screens and rules are in aja-shared/cp9panel.js and cp9kona.js. Pages are PDF pages (printed page + 6). */
const LHE1_P={win:[36,37,38],app:[37,55,56,57],control:[39,40],def:[39,40],pat:40,lock:40,timing:40,format:[41,42],vanc:42,conv:42,cdn:42,cup:42,input:43,vin:43,anin:43,ain:43,proc:44,sdi:45,hdmi:45,ana:46,video:47,asetup:48,alev:48,delay:48,soft:49,lut:[49,50],key:51,tc:52,ub:[52,53],lapse:53,box:54,led:54,info:54,presets:55};
const LHE1_D={id:'klhe1',title:'KONA LHe',nm:'KONA LHe',winT:'KONA LHe Control Panel',fw:'KONA LHe',P:LHE1_P,up:0,sdo:1,fh:152,rx:82,ry:161,vh:206,vck:1,burn:1,
 tabsOrder:['Control','Format','Input Select','Proc Amp','SDI Out','Analog Out','Video Setup','Audio Setup','Conversion','DS Keyer','Timecode','Timelapse','Info'],
 pixs:['YUV-10b'],tcs:['RP188 LTC'],alevs:['+24 dBu FSD','+18 dBu FSD'],asel:['Embedded Ch 1-8','Embedded Ch 9-16'],aselw:'Which eight sound channels of the SDI signal come in. The card also records analog and AES sound, but the manual does not give the names for those in this list.',
 ins:[{id:'in1',n:'SDI In',v:'SDI',k:'sdi',y:51,l:'SDI In'},{id:'anain',n:'Analog In',v:'Analog',k:'ana',y:102,l:'the analog video input'}],
 outs:[{id:'out1',n:'SDI Out 1',k:'sdi',y:51,s:'s1',d:'Primary',l:'SDI Out 1'},{id:'out2',n:'SDI Out 2',k:'sdi',y:102,s:'s2',d:'Primary',l:'SDI Out 2'},{id:'ana',n:'Analog Out',k:'ana',y:161,s:'asl',d:'Secondary',l:'the analog output'}],
 fmts:['525i29.97','625i25','720p50','720p59.94','720p60','1080i25','1080i29.97','1080i30','1080sf23.98','1080sf24','1080sf25','1080sf29.97','1080sf30','1080p23.98','1080p24','1080p25','1080p29.97','1080p30','2K1080sf23.98','2K1080sf24'],
 info:`<u>Hardware ID:</u>  KONA LH  (0x10184500)     S/N 00G89654    XLR Breakout Cable
<u>VideoProc Bit file:</u>  2010/02/10  09:18:53   HD

<u>/Library/QuickTime:</u>
${['AJACodec','AJADigitizer','AJAMuxer','AJAUncompressedCodec','AJAVideoOutput','AJAVideoOutputClock','AJAVideoOutputCodec'].map(x=>`        9.0.1 Beta 9      - ${x}.component`).join('\n')}

        <i>MISSING! - FCP Uncompressed 422.component</i>
        <i>MISSING! - DVCPROHDCodec.component</i>
        1.3.2         - AppleIntermediateCodec.component
        <i>MISSING! - AppleHDVCodec.component</i>`};
const LHE1_X=()=>{const X=CP9K_X(LHE1_D),[o1,o2,an]=LHE1_D.outs,T=(n,s,i)=>({n,s,i});X.tasks=[
 T('Send out color bars',[['On the Control screen, set Default Video Output to Test Pattern.',S=>S.v.def=='Test Pattern'],['Set Test Pattern to Color Bars - 100%.',S=>S.v.def=='Test Pattern'&&S.v.pat=='Color Bars - 100%']],S=>{S.v.def='Hold Last Application'}),
 T('Send HD video to an SD recorder',[['Open the Format screen and set Secondary to 525i29.97.',S=>S.v.cfmt=='525i29.97'],['Open the SDI Out screen and set SDI Output 2 to Secondary. The name in the drawing turns green.',S=>S.cv(o2)&&S.oFmt(o2)=='525i29.97'],['Back on the Format screen, set Down to Crop.',S=>S.cv(o2)&&S.v.cdn=='Crop']],S=>{S.v.cfmt='1080i29.97'}),
 T('Copy an analog tape to digital',[['Below the window, set the analog video input gets: 525i29.97.',S=>S.n.anain=='525i29.97'],['On the Format screen, set Primary to 525i29.97.',S=>S.v.fmt=='525i29.97'],['On the Input Select screen, set Source to Analog.',S=>S.v.src=='Analog'],['On the Control screen, set Default Video Output to Input Passthrough.',S=>S.cap()&&S.inp().raw=='525i29.97'&&S.v.fmt=='525i29.97']]),
 T('Correct a tape with pale colors',[['Open the Proc Amp screen and move Saturation above 100.',S=>S.v.psa>100||S.did.unity],['Too much? Click Reset Unity.',S=>S.did.unity&&S.v.psa==100]],S=>{S.n.anain='525i29.97';S.v.fmt='525i29.97';S.v.src='Analog';S.v.def='Input Passthrough'}),
 T('Put a logo over the video input',[['On the Control screen, set Default Video Output to Test Pattern and Test Pattern to Load File...',S=>S.v.def=='Test Pattern'&&S.files.includes(S.v.pat)],['Open the DS Keyer screen and set Downstream Keyer Mode to Frame Buffer over Video In.',S=>S.v.kmode==KM9[2]&&S.files.includes(S.v.pat)]]),
 T('Give a switcher the picture and its key',[['Open the SDI Out screen and set SDI Output 1 to Video+Key. Output 2 follows.',S=>S.v.s1=='Video+Key'&&S.v.s2=='Video+Key']]),
 T('Keep the timing equal with the studio',[['Below the window, turn on Reference signal.',S=>S.ref],['On the Control screen, set Genlock to Ref In.',S=>S.ref&&S.v.lock=='Ref In']]),
 T('Show the timecode in the picture',[['Open the Timecode screen and set Timecode Burn-In to Timecode.',S=>S.v.tbi=='Timecode']]),
 T('Change the colors with your own table',[['Open the Conversion screen and turn on Enable Custom LUTs. The window of Final Cut Pro shows below.',S=>S.v.clut],['Lower the gain of blue.',S=>S.v.clut&&S.v.gb<1]]),
 T('Make a time lapse',[['Open the Timelapse screen and turn on Enable Timelapse Capture.',S=>S.v.tla],['Set For Interval to 10 seconds.',S=>S.v.tla&&S.v.tli==10]])];
 return X},LHE1_SIM=X=>CP9K_SIM(X,LHE1_D),LHE1_LIST=()=>CP_LIST(LHE1_X()),LHE1_RUN=(m,go,act)=>{const X=LHE1_X();X.S=LHE1_SIM(X);CPUI(X);if(go)HU.go(go);if(act){HU.act(act);HU.draw()}};
