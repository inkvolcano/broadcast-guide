/* The Neuron BRIDGE screens in Cerebrum. Which screens there are, their pages and example values: user manual 7.2 (November 2026). The drawing code is in ../evs-shared/neuronscr.js. */
{
const N=NS,R=N.range,p2=N.p2,V='Video',A='Audio',C='Ancillary Data',HD='2160p59.94',tr=n=>`TRANSPORT.${n}`;
const ops=[[813,24,'Deembed','de','opde','deemb',1],[966,24,'Framesync','ck','opfs','fsync',1],[1012,48,'Color Space','rgb','opcs','cspace',0],[1057,24,'Proc Amp','pal','oppa','procamp',0],[1101,48,'Embed','em','opem','embed',1],[1147,24,'Audio Proc','note','opau','aproc',1]];
const st1=[['Identifier','VIDEO IP INPUT STREAM 1'],['Status','On'],['Used','True'],['Media Type','s2022-6'],['Destination IP','239.219.13.1'],['Destination Port','10,000'],['Source IP','0.0.0.0'],['Video Format','1080p50'],['Video Format Status','1080p50'],['Take','Off'],['NMOS UUID',''],['NMOS Label',''],['NMOS Group Hint',''],['SDP File',''],['STATISTICS',[]],['Mac id','MAC 1'],['Bck id','0']];
const tree=[['IDENTITY',[]],['GENERAL',[]],['REFERENCE',[]],['INPUT',[['SDI',[]],['IP',[['VIDEO',[['STREAM 1',st1,1],...R(2,8,i=>['STREAM '+i,[]])],1]],1]],1]];
CEF.board({text:N.T,fn:N.fn,hello:'Tap a tab, a button or a field. The screens start as in the pictures in the manual.',
 nav:[[V,'video'],[A,'shuf'],[C,'anc'],['Connections','conn'],['Settings','gen'],['IP Metrics','mv'],['Hardware Status','hw'],['Monitoring','mon'],['About','about'],['Object Browser','obj']],
 screens:[
  N.video({p:[35,36,48,59],ops,uf:HD,hf:'1080p59.94',live:[5,6,7,8],used:[1,2,3,4],warn:[3,4,5,6,7],
   st:[['1','2SI','4',HD],['4','2SI','4',HD],['4','2SI','4',HD],null,null,null,null,null],src:[[],[5,6,7,8].map(i=>'Stream '+i),[1,2,3,4].map(i=>'SDI '+p2(i))],
   out:['C1','A2','A3','A4','A1','A2','A3','A4'],sout:['A1','A2','A3','A4','B1','B2','B3','B4']}),
  N.streams({id:'vip',n:'IP Video Streams',k:'video',tab:V,p:[66,67,68],go:['sdpin','sdpout'],ai:'vain',ao:'vaout',m:'s2110-20'}),
  ...N.videoWindows({pg:{fmt:37,ipf:38,ipo:[60,61],afi:39,afo:40,pat:[41,42,43],bak:44,pse:45,de:49,fs:50,cs:51,pa:52,em:[53,54],ap:55,th:[57,58],io:60,osi:62,oss:[63,64]}}),
  N.asIn('vain','VIDEO input stream autofill assistant',67,V,32),N.asOut('vaout','VIDEO output stream autofill assistant',68,V,32,'s2110-20'),
  N.shuffler({p:[69,70,71,72]}),N.gain({p:73}),
  N.matrix({id:'amat',n:'Audio Routing Matrix',p:[75,76,77,78],what:'Every sound source against every destination. A blue square is a route.',tab:A,ctl:'Enabled',lvl:['1 Main','2 Backup','3 Status'],cw:20,h:560,src:R(1,20,i=>'DE001-'+p2(i)).map((q,i)=>i<16?q:`DE002-${p2(i-15)}`),dst:R(1,40,i=>`EM00${(i-1>>4)+1}-${p2((i-1)%16+1)}`)}),
  N.streams({id:'aip',n:'IP Audio Streams configuration',k:'audio',tab:A,p:[79,80,81,82,83],go:['asdp','asdp'],ai:'aain',ao:'aaout',m:'s2110-30'}),N.madi({p:[84,85]}),
  ...N.audioWindows({ai:81,ao:83,dl:81,sd:82,md:[85,86]}),
  N.anc({p:[87,88]}),N.streams({id:'aniq',n:'Ancillary Data IP Streams',k:'anc',tab:C,p:[89,90,91,92],go:['dsdp','dsdp'],ai:'dain',ao:'daout',m:'s2110-40'}),
  ...N.ancWindows({pa:88,ai:90,sd:91}),N.asOut('daout','ANCILLARY DATA output stream autofill assistant',92,C,32,'s2110-40'),
  N.conn({p:[92,93,94,95]}),N.general({p:[96,97,98,99,100,101]}),N.clock({p:[102,103,104]}),N.network({p:[107,108,109,112,113]}),...N.settingWindows({ptp:105,net:110,net2:111}),
  N.metrics('mv','IP Video Metrics',[114,115,116],N.P32,'sdpin'),N.metrics('ma','IP Audio Metrics',[114,115,116],N.P128.concat('129-144'),'asdp'),N.metrics('md','IP Anc Data Metrics',[114,115,116],N.P32,'dsdp'),
  N.hardware({p:[117,118],card:'BRIDGE'}),N.sfp(118),N.monitor({p:119}),
  N.about({p:120,card:'BRIDGE',lic:'NEU-A-DEEMB 64 64|NEU-A-DLBY-CDC 0 4|NEU-A-IP 288 288|NEU-A-MADI 4 4|NEU-A-PROC 1 1|NEU-A-SHUFF 1 1|NEU-AVD-DELAY 0 32|NEU-D-IP 64 64|NEU-FUL 1 1|NEU-SDI-IO 16 40|NEU-V-DOWN 0 32|NEU-V-HDR-LUT 0 32|NEU-V-HQDEINT 0 8|NEU-V-IP 64 64|NEU-V-PROC-CHAN 32 32|NEU-V-PROCAMP 0 32|NEU-V-PROXY 1 8|NEU-V-REMAP 0 8|NEU-V-UDC 32 32'.split('|').map(q=>q.split(' '))}),
  N.objects({p:121,tree}),
  N.matrix({id:'rmat',n:'Routing: Matrix View',p:[122,123],what:'Every picture source against every processing channel. A blue square is a route.',tab:'Object Browser',ctl:'Disabled',lvl:['Video','Audio'],cw:20,h:560,src:R(1,20,i=>'SDI-'+p2(i)),dst:R(1,32,i=>'CH-'+p2(i))}),
  N.control({p:123,lvl:['Video','Audio'],src:R(1,32,i=>'SDI-'+p2(i)).concat('PATTERN',R(1,7,i=>'Stream-'+i)),dst:R(1,32,i=>'CH-'+p2(i))})]});
}
