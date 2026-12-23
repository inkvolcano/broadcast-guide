/* Practice tasks per unit. Each step: [text, check(sim)]. */
window.MC_TASKS=S=>{const id=S.id,ha=S.C.ha,T=[],t=(n,go,...s)=>T.push({n,go,s}),v=k=>s=>s.v[k];
if(id=='hi12'){
 t('Use a fiber cable as a spare input','Input/src',['Under Signals, put a fiber module in the unit.',s=>s.sfp],['Give OPTICAL IN a signal.',s=>s.opt!='none'],['On the Input tab, set Switch Over Priority to SDI Input.',s=>s.v.pri=='SDI Input'],['Set SDI IN to No signal. The unit takes the optical input by itself.',s=>s.in[0]=='none'&&s.R.sel=='Optical Input'&&!s.R.err]);
 t('Show a 4K signal on an old DVI monitor','Output/dvi',['Give SDI IN the 12G signal 3840x2160p59.94.',s=>s.in[0]=='u60'],['On the Output tab, set HDMI/DVI to DVI.',s=>s.v.dvi=='DVI'])}
if(id=='hi4k'){
 t('Look at one of the four inputs','Input/src',['Set Video Source to SDI 3.',s=>s.v.src=='SDI 3']);
 t('Set the unit for Two Sample Interleave','Input/map',['Set Mapping to 2SI.',s=>s.v.map=='2SI'])}
if(id=='hi12'||id=='hi4k'){
 t('Connect a 4K screen with HDMI 1.4','Output/h14',...(id=='hi12'?[['Give SDI IN the 12G signal 3840x2160p59.94.',s=>s.in[0]=='u60']]:[]),['Set HDMI 1.4/2.0 to HDMI 1.4.',s=>s.v.h14=='HDMI 1.4'],['Look at the text next to HDMI: the frame rate is lower.',s=>s.v.h14=='HDMI 1.4'&&/29/.test(s.R.o?.r)]);
 t('Tell the screen that the picture is HDR','HDR Metadata/sdr',['On the HDR Metadata tab, set SDR/HDR to PQ.',s=>s.v.sdr=='PQ'],['Set Colorimetry to BT.2020.',s=>s.v.clm=='BT.2020'],['Click the preset BT. 2020.',s=>s.md[0]=='0.70800'],['Set HDMI Metadata to Custom.',s=>s.v.hmd=='Custom'])}
if(!ha){
 t('Keep the full width of a 2K picture','Output/crop',...(id.length==3?[['Give the input the signal 2048x1080p59.94.',s=>s.in[0]=='k2']]:[]),...(id.length==3?[['Set 2K Crop to On and see the width change to 1920.',s=>s.v.crop=='On'||s.v.crop=='Off'&&s.c1]]:[]),[`Set ${id.length==3?'2K':'4K/2K'} Crop to Off.`,s=>s.v.crop=='Off'&&(s.R.o?.W==2048||s.R.o?.W==4096)]);
 t('Delay the sound by two frames','Audio/aoff',['On the Audio tab, set Audio Offset In Frames to 2.',s=>s.v.aoff==2]);
 t(`Hear channels ${id=='hi4k'?'9 to 16':'3 and 4'} ${id=='hi4k'?'on HDMI':'on the RCA connectors'}`,'Audio/'+(id=='hi4k'?'asrc':'ana'),id=='hi4k'?['Set Channel Source to Ch 9-16.',s=>/9/.test(s.v.asrc)]:[`Set ${id=='hi12'?'Analog Audio Source to SDI Ch 3+4':'Analog Audio Select to Ch 3-4 (11-12)'}.`,s=>/3.4/.test(s.v.ana)]);
 t('Read a PsF signal the right way','Input/ivf',['Give the input the signal 1920x1080i59.94.',s=>s.in[0]=='hd'],['Set Video Format to PsF.',s=>s.v.ivf=='PsF'])}
if(ha){
 t('Turn p60 into p59.94','Output/fr',['Give HDMI IN the signal 1920x1080p60.',s=>s.in[0]=='i60'],['On the Output tab, set Frame Rate to Fractional.',s=>s.v.fr=='Fractional']);
 t('Send p29.97 as PsF','Output/psf',['Give HDMI IN the signal 1920x1080p29.97.',s=>s.in[0]=='p30'],[`Set ${id=='ha12'?'P to PsF':'Enable PtoPsF'} to On.`,s=>s.v.psf=='On']);
 t('Ask a computer for 1080p50','EDID/pvf',['On the EDID tab, set Preferred Video Format to 1920x1080p50.',s=>s.v.pvf=='1920x1080p50']);
 if(id!='ha4k')t('Put a microphone mixer on SDI channels 11 and 12','Audio/ais',['On the Audio tab, set Input Select to Analog + HDMI.',s=>s.v.ais=='Analog + HDMI'],[`Set Analog Out Map to Ch 3${id=='ha12'?'+':'-'}4.`,s=>/3.4/.test(s.v.aom)],['Set Channel Select to Channels 9-16.',s=>/9/.test(s.v.ach)]);
 if(id=='ha4k'){t('Send HD to four monitors','Output/da',['Set DA Function to On.',s=>s.v.da=='On']);t('Send 4K at 30 frames over two cables','Output/lfr',['Give HDMI IN the signal 3840x2160p29.97.',s=>s.in[0]=='u30'],['Set 4K/UHD LFR to Dual 3 Gbps.',s=>s.v.lfr=='Dual 3 Gbps'])}
 if(id.length==4)t('Make 3840 wide into 4096 wide','Output/pad',['Give HDMI IN the signal 3840x2160p59.94.',s=>s.in[0]=='u60'],['Set Pad/Crop to Pad.',s=>s.v.pad=='Pad']);
 if(id=='ha12')t('Extend HDMI with a fiber cable','Output/ocs',['Under Signals, choose the LC transmitter as fiber module.',s=>s.sfp=='tr'],['Set HDMI IN to 3840x2160p59.94. The text SFP shows what goes out.',s=>s.in[0]=='u60'])}
t('Save your settings and bring them back',S.C.tabs[0].t+'/'+S.C.tabs[0].f[0].k,['Change any setting.',s=>s.preset||JSON.stringify(s.v)!=JSON.stringify(s.fac())],['Click Save Preset As….',s=>s.preset],['Click Revert to Factory Settings.',s=>s.faced],['Click Open Preset….',s=>s.opened&&s.faced]);
t('Give the unit its own name','Info/name',['Open the Info tab, type a name and click Set Name.',s=>s.name!=s.C.name]);
t('Install firmware','Update/go',['Open the Update tab and click Update. Wait for the bar.',s=>/Succ/.test(s.up)]);
return T};
