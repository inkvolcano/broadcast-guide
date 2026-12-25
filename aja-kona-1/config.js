/* AJA KONA 1: AJA Control Panel from the KONA 1/4/5 manual v18.0 (picture on p. 14). Screens and rules: aja-shared/iopanel.js and konapanel.js. Pages: KONA_P in aja-kona-5/config.js. */
const K1_NO='(the manual only shows this list for the KONA 4)',K1_D={...K5_D,k:'k1',id:'k1',title:'KONA 1',hw:K1_NO,dev0:'Kona1',dev:'Kona1 - 1',ys:[80],yr:158,yg:174,fh:101,vh:214,fmt:'1080p59.94',sd:'h3',src:'Auto',sigs:['none','h15','h3'],ltcn:'the reference and LTC input',
 fw:{i:0,list:[['KONA 1','(date not shown)','The manual says on p. 27 that the KONA 1 has one firmware version. It does not show its name, its date or the text that stands here.']]},
 fmts:['525i29.97','625i25','720p50','720p59.94','720p60','1080i25','1080i29.97','1080i30','1080sf23.98','1080sf24','1080sf25','1080sf29.97','1080sf30','1080p23.98','1080p24','1080p25','1080p29.97','1080p30','1080p50','1080p59.94','1080p60','2Ksf23.98','2Ksf24','2Ksf25',...[23.98,24,25,29.97,30,50,59.94,60].map(f=>'2Kp'+f)]};
const K1_X=()=>KONA_X(K1_D),K1_LIST=()=>CP_LIST(K1_X());
const K1_RUN=(m,go,act)=>{const X=K1_X();X.S=new (KONA_CLS(X,K1_D))(X);CPUI(X);if(go)HU.go(go);if(act){HU.act(act);HU.draw()}};
