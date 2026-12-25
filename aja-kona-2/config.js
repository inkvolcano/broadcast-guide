/* AJA KONA 2: what belongs to this card in the KONA Control Panel of 2004, from its manual (preliminary, November 4, 2004). Screens and rules are in aja-shared/cp2panel.js. Pages are PDF pages (printed page + 10). */
const KN2_P={win:[49,50,51,52],app:[50,61],input:[52,53],vin:53,ain:53,format:[54,55,56],sec:[55,56],cdn:[55,56],sdi:[57,58],ana:[59,60],afm:59,amon:[59,60],control:[60,61,62],def:[61,62],lock:62,timing:62,tc:[62,63],ub:63,offs:63,info:64};
const KN2_D={id:'kn2',title:'KONA 2',nm:'card',winT:'KONA 2 Control Panel',fw:'KONA 2',P:KN2_P,up:1,sdo:0,k2:1,dual:1,pix:'RGBA',reff:'1080i29.97',g:{in:70,out:421,tx:462},ftab:'Formats',fps:'30 fps',
 tabs:['inputs','format','digital','analog','control','tc','info'],srcs:['SDI 1','SDI 2','Dual Link'],asel:['AES/EBU  (XLR)','AES/EBU  (BNC)','Embedded Ch 1-8','Embedded Ch 9-16'],asel0:'Embedded Ch 1-8',alevs:0,tcs:['RP-188'],pixs:0,
 ins:[{id:'in1',n:'Input 1',v:'SDI 1',k:'sdi',y:50,l:'SDI input 1'},{id:'in2',n:'Input 2',v:'SDI 2',k:'sdi',y:100,l:'SDI input 2'}],
 outs:[{id:'out1',n:'Output 1',k:'sdi',y:50,s:'s1',d:'Primary',l:'SDI output 1'},{id:'out2',n:'Output 2',k:'sdi',y:100,s:'s2',d:'Secondary',l:'SDI output 2'},{id:'ana',n:'Analog Out',k:'ana',y:160,s:'asl',d:'Primary',l:'the analog output'}],
 fmts:['525i29.97','625i25','720p59.94','720p60','1080i25','1080i29.97','1080psf23.98','1080psf24'],fmt0:'1080i29.97',tabsOrder:[],
 info:`<u>Kona Board ID:</u>  KONA2  (0x10133901)
<u>Bit file:</u>  2004/09/27  12:08:46

<u>/Library/QuickTime:</u>
${['KonaCodec','KonaDigitizer','KonaMuxer','KonaVideoOutput','KonaVideoOutputClock','KonaVideoOutputCodec'].map(x=>`        0.0.0        - ${x}.component`).join('\n')}

        1.0.5        - FCP Uncompressed 422.component
        1.0           - DVCPROHDCodec.component

<u>/Applications/KonaControlPanel:</u>
        0.0.0        - KonaControlPanel.app

<u>/System/Library/Extensions:</u>
        0.0.0        - AJANTV2-KHD.kext
        0.0.0        - AJANTV2-KSD.kext`};
const KN2_X=()=>{const X=CP2_X(KN2_D),[o1,o2,an]=KN2_D.outs,T=(n,s,i)=>({n,s,i}),pt=S=>{S.v.def='Input Passthrough'};X.tasks=[
 T('Send the input straight to the outputs',[['Open the Control screen and set Default Kona Output to Input Passthrough.',S=>S.cap()&&!!S.inp().f]]),
 T('Change the format',[['On the Control screen, set Default Kona Output to Input Passthrough. The format is locked without it.',S=>S.cap()],['On the Formats screen, set the Primary format to 1080i25.',S=>S.v.fmt=='1080i25'],['Below the window, set SDI input 1 gets: 1080i25.',S=>S.v.fmt=='1080i25'&&S.n.in1=='1080i25']]),
 T('Send HD video to an SD recorder',[['On the Digital Out screen, set SDI Output 2 to Secondary. The name in the drawing turns green.',S=>S.cv(o2)&&CP_FMT(S.oFmt(o2)).sd],['On the Formats screen, set Down to Letterbox.',S=>S.cv(o2)&&S.v.cdn=='Letterbox']],S=>{pt(S);S.v.s2='Primary'}),
 T('Turn an old SD tape into HD',[['Below the window, set SDI input 2 gets: 525i29.97.',S=>S.n.in2=='525i29.97'],['On the Inputs screen, choose SDI 2. The drawing shows Up Convert.',S=>S.v.src=='SDI 2'&&S.n.in2=='525i29.97'&&S.v.fmt=='1080i29.97'],['On the Formats screen, set Up to Pillarbox 4x3.',S=>S.v.src=='SDI 2'&&S.v.cup=='Pillarbox 4x3']],pt),
 T('Record a picture over two cables',[['Below the window, set SDI input 1 gets: RGB over two cables.',S=>S.dl()],['On the Inputs screen, choose Dual Link.',S=>S.v.src=='Dual Link']],pt),
 T('Send a 4:4:4 picture over two cables',[['On the Digital Out screen, set SDI Output 2 to Dual Link.',S=>S.v.s2=='Dual Link']]),
 T('Send composite to an old monitor',[['On the Analog Out screen, choose Secondary, so that the output is SD.',S=>S.cv(an)],['Set Analog Format to Composite + Y/C.',S=>S.v.afm=='Composite + Y/C']],pt),
 T('Record the digital sound of the BNC inputs',[['Below the window, turn on Sound on the AES input.',S=>S.aes],['On the Inputs screen, set Input Select to AES/EBU (BNC).',S=>/BNC/.test(S.v.asel)]]),
 T('Keep the timing equal with the studio',[['Below the window, turn on Reference signal.',S=>S.ref],['On the Control screen, set Genlock to Ref In.',S=>S.ref&&S.v.lock=='Ref In']])];
 return X},KN2_SIM=X=>CP2_SIM(X,KN2_D),KN2_LIST=()=>CP_LIST(KN2_X()),KN2_RUN=()=>{const X=KN2_X();X.S=KN2_SIM(X);CPUI(X)};
