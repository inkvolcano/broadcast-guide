/* AJA KONA LHi: what belongs to this card in AJA Control Panel. Loaded after ../aja-kona-lhe-plus/config.js, which holds the pages and settings that both cards share. */
const KLHI_NO='(not shown in the manual for the KONA LHi)';
const KLHI_D={...KLH_BASE,id:'klhi',title:'KONA LHi',dev0:'KonaLHi',dev:'KonaLHi - 1',winT:'KONA LHi AJA ControlPanel',hw:KLHI_NO,temp:'(not shown)',bit:'(not shown)',
 ins:[{id:'in1',n:'SDI In 1',v:'SDI 1',k:'sdi',y:53.6,l:'SDI input'},{id:'hdmiin',n:'HDMI In',v:'HDMI',k:'hdmi',y:104.6,l:'HDMI input'},{id:'anain',n:'Analog In',v:'Analog',k:'ana',y:156,l:'Analog video in'}],
 outs:[{id:'out1',n:'SDI Out 1',k:'sdi',y:53.6,s:'s1',l:'SDI output'},{id:'hdmi',n:'HDMI',k:'hdmi',y:104.6,s:'hsel',l:'HDMI output'},{id:'ana',n:'Analog Out',k:'ana',y:156,s:'asl',l:'Analog video out'}],
 ref:{x:135,y:207,gy:222,l:'the reference input'},ltcn:'reference or timecode',ltcx:1,up:1,hdc:1,mon:'dvi',hc:'YUV-10',hin:'',g3n:'3G',fh:163,vh:226,
 hach:['2 Channels','8 Channels'],hiach:[{k:'hiach',n:'Input Audio Ch',lb:'Audio Ch',o:['2 Ch 1-2','2 Ch 3-4','2 Ch 5-6','2 Ch 7-8','8 Ch 1-8'],d:'2 Ch 1-2',w:'Which sound channels of the HDMI input you use: one pair, or all eight.',p:34}],
 fmts:['525i29.97','625i25','720p50','720p59.94','720p60','1080i25','1080i29.97','1080i30','1080sf23.98','1080sf24','1080p23.98','1080p24','1080p25','1080p29.97','1080p30','1080p50','1080p59.94','1080p60','2Ksf23.98','2Ksf24','2Kp23.98','2Kp24','2Kp25'],
 fwv:[['KONA LHi','version of your software','The manual does not show this screen for the KONA LHi.']]};
const KLHI_X=()=>UFC_X(KLHI_D),KLHI_LIST=()=>CP_LIST(KLHI_X()),KLHI_RUN=(m,go,act)=>{const X=KLHI_X();X.S=UFC_SIM(X,KLHI_D);CPUI(X);if(go)HU.go(go);if(act){HU.act(act);HU.draw()}};
