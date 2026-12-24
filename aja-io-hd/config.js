/* AJA Io HD: what belongs to this model in its control software, from the manual v9.0.1. Screens and rules are in aja-shared/cp9panel.js. Pages are PDF pages (printed page + 8). */
const IOHD_P={win:[46,47,48,49],app:[48,70,71],control:[50,51,52],def:[51,52],pat:51,lock:52,timing:52,format:53,vanc:53,conv:[53,54,55],cdn:55,cup:55,input:[56,57],vin:56,anin:[56,57],ain:57,sdi:58,hdmi:59,ana:60,video:61,asetup:62,alev:[24,62],delay:63,soft:64,tc:65,ub:66,lapse:67,box:68,led:69,info:69};
const IOHD_D={id:'iohd',title:'Io HD',winT:'IoHD Control Panel',fw:'IoHD',P:IOHD_P,
 ins:[{id:'in1',n:'SDI In 1',v:'SDI 1',k:'sdi',y:51,l:'SDI 1 In'},{id:'in2',n:'SDI In 2',v:'SDI 2',k:'sdi',y:103,l:'SDI 2 In'},{id:'hdmiin',n:'HDMI In',v:'HDMI',k:'hdmi',y:155,l:'HDMI In'},{id:'anain',n:'Analog In',v:'Analog',k:'ana',y:207,l:'the analog video input'}],
 outs:[{id:'out1',n:'SDI Out 1',k:'sdi',y:51,s:'s1',d:'Primary',l:'SDI 1 Out'},{id:'out2',n:'SDI Out 2',k:'sdi',y:103,s:'s2',d:'Secondary',l:'SDI 2 Out'},{id:'hdmi',n:'HDMI Out',k:'hdmi',y:155,s:'hsel',l:'HDMI Out'},{id:'ana',n:'Analog Out',k:'ana',y:207,s:'asl',l:'the analog output'}],
 fmts:['525i29.97','625i25','720p50','720p59.94','720p60','1080i25','1080i29.97','1080i30','1080sf23.98'],asel:['Embedded Ch 1-8'],
 info:`<u>Hardware ID:</u>  IoHD   (0x10224000)     S/N IH001700
<u>VideoProc Bit file:</u>  2009/12/17  15:42:39   Cross Convert 1080-&gt;720

<u>/Library/QuickTime:</u>
${['AJACodec','AJADigitizer','AJAMuxer','AJAUncompressedCodec','AJAVideoOutput','AJAVideoOutputClock','AJAVideoOutputCodec'].map(x=>`        9.0.1 Beta 9      - ${x}.component`).join('\n')}

        <i>MISSING! - FCP Uncompressed 422.component</i>
        <i>MISSING! - DVCPROHDCodec.component</i>
        1.3.2         - AppleIntermediateCodec.component`};
const IOHD_X=()=>{const X=CP9_X(IOHD_D),op=t=>(S,U)=>U.scr==t,[o1,o2]=IOHD_D.outs,an=IOHD_D.outs[3],T=(n,s,i)=>({n,s,i});X.tasks=[
 T('Send out color bars',[['On the Control screen, set Default Video Output to Test Pattern.',S=>S.v.def=='Test Pattern'],['Set Test Pattern to Color Bars - 100%.',S=>S.v.def=='Test Pattern'&&S.v.pat=='Color Bars - 100%']],S=>{S.v.def='Black'}),
 T('Give an old SD monitor a picture of HD video',[['Open the Format screen and set Secondary to 525i29.97.',S=>S.v.cfmt=='525i29.97'],['Open the Analog Out screen and set Select to Secondary. The name in the drawing turns green.',S=>S.cv(an)&&S.oFmt(an)=='525i29.97'],['Set Analog Format to Composite + Y/C.',S=>S.v.afm=='Composite + Y/C']]),
 T('Turn an old SD tape into HD',[['Below the window, set SDI 1 In gets: 525i29.97.',S=>S.n.in1=='525i29.97'],['On the Input Select screen, set Source to SDI 1.',S=>S.v.src=='SDI 1'&&S.n.in1=='525i29.97'],['On the Control screen, set Default Video Output to Input Passthrough.',S=>S.cap()&&S.inp().raw=='525i29.97'],['On the Format screen, set Primary to 1080i29.97. The input is now converted.',S=>S.cap()&&S.inp().raw=='525i29.97'&&S.v.fmt=='1080i29.97'],['Set Up to Pillar box 4:3, so that the picture keeps its shape.',S=>S.v.fmt=='1080i29.97'&&S.v.cup=='Pillar box 4:3']],S=>{S.v.fmt='525i29.97'}),
 T('Use the box without a computer',[['On the Control screen, set Default Video Output to Input Passthrough.',S=>S.v.def=='Input Passthrough'],['Open the IoHD screen. Set Stand Alone Mode to Current Setting and click Burn...',S=>S.burnt&&JSON.parse(S.burnt).def=='Input Passthrough'],['Below the window, set Connection to FireWire cable out. The outputs keep their picture.',S=>S.burnt&&S.con=='sa']]),
 T('Show the timecode on the front',[['Below the window, turn on Timecode on LTC In.',S=>S.ltc],['On the Timecode screen, choose LTC Port.',S=>S.v.tcs=='LTC Port'],['On the IoHD screen, set LED Display to Primary and Timecode.',S=>/Time/.test(S.v.led)]]),
 T('Keep the timing equal with the studio',[['Below the window, turn on Reference signal.',S=>S.ref],['On the Control screen, set Genlock to Ref In.',S=>S.ref&&S.v.lock=='Ref In']]),
 T('Use the sound of a separate mixer',[['Below the window, turn on Sound on the XLR inputs.',S=>S.ana4],['On the Input Select screen, set Audio Select to Analog. The level lights on the model go on.',S=>S.v.asel=='Analog'&&S.ana4]],S=>{S.v.def='Input Passthrough'}),
 T('The sound comes before the picture on the TV',[['Open the Audio Setup screen and move the Output slider to 2.0 frames.',S=>S.v.dly==2]]),
 T('Make a time lapse',[['Open the Timelapse screen and turn on Enable Timelapse Capture.',S=>S.v.tla],['Set For Interval to 10 seconds.',S=>S.v.tla&&S.v.tli==10]]),
 T('Send another format to SDI 2',[['Open the SDI Out screen and set SDI Output 2 to Secondary.',S=>S.v.s2=='Secondary'],['On the Format screen, set Secondary to 525i29.97.',S=>S.cv(o2)&&S.v.cfmt=='525i29.97'],['Set Down to Crop.',S=>S.v.cdn=='Crop'&&S.v.cfmt=='525i29.97']],S=>{S.v.s2='Primary'})];
 return X},IOHD_SIM=X=>CP9_SIM(X,IOHD_D);
