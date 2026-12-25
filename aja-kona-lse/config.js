/* AJA KONA LSe and KONA LS: what belongs to these cards in the KONA Control Panel of 2006, from their manual (May 31, 2006). Screens and rules are in aja-shared/cp2panel.js. Pages are PDF pages (printed page + 6). */
const KLS_P={win:[42,43,44],app:[43,49],input:[44,45],vin:45,anin:45,ain:[45,46],proc:46,format:47,ana:48,afm:48,control:[49,50],def:[49,50],pat:50,lock:50,timing:50,setup:51,codec:52,tc:53,ub:53,qt:53,offs:54,info:54};
const KLS_D={id:'kls',title:'KONA LSe',nm:'card',winT:'KONA LSe Control Panel',fw:'KONA LS',P:KLS_P,up:0,sdo:1,arrows:1,pix:'YUV-8b',reff:'525i29.97',g:{in:91,out:396,tx:437},ftab:'Format',fps:'30 fps DF',
 tabs:['inputs','proc','format','analog','control','setup','codec','tc','info'],srcs:['SDI','Analog'],asel:['Analog','AES/EBU  (XLR)','Embedded Ch 1-8','Embedded Ch 9-16'],asel0:'Embedded Ch 1-8',alevs:['+18 dBu FSD','+24 dBu FSD'],tcs:['RP-188'],pixs:0,
 ins:[{id:'in1',n:'SDI In',v:'SDI',k:'sdi',y:50,l:'the SDI input'},{id:'anain',n:'Analog In',v:'Analog',k:'ana',y:100,l:'the analog video input'}],
 outs:[{id:'out1',n:'SDI Out 1',k:'sdi',y:50,l:'SDI Out 1'},{id:'out2',n:'SDI Out 2',k:'sdi',y:100,l:'SDI Out 2'},{id:'ana',n:'Analog Out',k:'ana',y:160,l:'the analog output'}],
 fmts:['525i29.97','625i25'],fmt0:'525i29.97',tabsOrder:[],
 info:`<u>Kona Board ID:</u>  KONA LS   (0x10183400)     S/N 00G69586    XLR Breakout Cable
<u>VideoProc Bit file:</u>  2006/02/14  12:44:02

<u>/Library/QuickTime:</u>
${['KonaCodec','KonaDigitizer','KonaMuxer','KonaUncompressedCodec','KonaVideoOutput','KonaVideoOutputClock','KonaVideoOutputCodec'].map(x=>`        2.0 Beta 88      - ${x}.component`).join('\n')}

        1.3           - FCP Uncompressed 422.component
        1.2           - DVCPROHDCodec.component

<u>/Applications:</u>
        2.0 Beta 88      - AJA KONA ControlPanel.app

<u>/Applications/AJA Kona Utilities:</u>
        2.0 Beta 88      - AJA Data Rate Calculator.app
        2.0 Beta 88      - AJA KONA Conflict Checker.app`};
const KLS_X=()=>{const X=CP2_X(KLS_D),T=(n,s,i)=>({n,s,i});X.tasks=[
 T('Copy an analog tape to digital',[['Below the window, set the analog video input gets: 525i29.97.',S=>S.n.anain=='525i29.97'],['On the Inputs screen, choose Analog.',S=>S.v.src=='Analog'],['On the Control screen, set Default Kona Output to Input Passthrough.',S=>S.cap()&&!!S.inp().f]]),
 T('Record from an S-Video player',[['On the Inputs screen, choose Analog.',S=>S.v.src=='Analog'],['Set Analog Format to Y/C.',S=>S.v.anin=='Y/C'&&S.v.src=='Analog']],S=>{S.n.anain='525i29.97'}),
 T('Correct a tape with pale colors',[['Open the Proc Amp screen and move Saturation above 1.00.',S=>S.v.psa>1||S.did.unity],['Too much? Click Reset Unity.',S=>S.did.unity&&S.v.psa==1]],S=>{S.n.anain='525i29.97';S.v.src='Analog';S.v.def='Input Passthrough'}),
 T('Work with a PAL tape',[['Below the window, set the SDI input gets: 625i25. The name turns red.',S=>S.n.in1=='625i25'],['Open the Format screen and set Video Format to 625i25.',S=>S.v.fmt=='625i25'&&S.n.in1=='625i25']],S=>{S.v.def='Input Passthrough'}),
 T('Send composite to an old monitor',[['Open the Analog Out screen and set Analog Format to Composite + Y/C.',S=>S.v.afm=='Composite + Y/C'],['Is it NTSC from Japan? On the Setup screen, set the black level to 0 IRE.',S=>S.v.afm=='Composite + Y/C'&&S.v.abl=='0 IRE']]),
 T('Record the digital sound on the XLR input',[['Below the window, turn on Sound on the AES input.',S=>S.aes],['On the Inputs screen, set Input Select to AES/EBU (XLR).',S=>/^AES/.test(S.v.asel)]]),
 T('Keep the timing equal with the studio',[['Below the window, turn on Reference signal.',S=>S.ref],['On the Control screen, set Genlock to Ref In.',S=>S.ref&&S.v.lock=='Ref In']]),
 T('Show the timecode in the picture',[['Use the arrow next to the tabs and open the Timecode screen.',(S,U)=>U.scr=='Timecode'||S.v.tbi=='Timecode'],['Set Timecode Burn-In to Timecode.',S=>S.v.tbi=='Timecode']]),
 T('Show your own picture',[['On the Control screen, set Default Kona Output to Test Pattern.',S=>S.v.def=='Test Pattern'],['Set Test Pattern to Load File...',S=>S.v.def=='Test Pattern'&&S.files.includes(S.v.pat)]])];
 return X},KLS_SIM=X=>CP2_SIM(X,KLS_D),KLS_LIST=()=>CP_LIST(KLS_X()),KLS_RUN=()=>{const X=KLS_X();X.S=KLS_SIM(X);CPUI(X)};
