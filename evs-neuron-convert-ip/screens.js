/* The Neuron CONVERT-IP screens in Cerebrum. Which screens there are, their pages and example values: user manual 7.2 (November 2026). The drawing code is in ../evs-shared/neuronscr.js and neuronconv.js. */
{
const N=NS,R=N.range,p2=N.p2,V='Video',A='Audio',C='Ancillary Data',pick=(L,...ids)=>L.filter(s=>ids.includes(s.id)),PG=['1-16','17-24'];
const st1=[['Identifier','VIDEO IP INPUT STREAM 1'],['Status','On'],['Used','True'],['Media Type','s2022-6'],['Destination IP','239.219.13.1'],['Destination Port','10,000'],['Source IP','0.0.0.0'],['Video Format','1080p50'],['Video Format Status','1080p50'],['Take','Off'],['NMOS UUID',''],['NMOS Label',''],['NMOS Group Hint',''],['SDP File',''],['STATISTICS',[]],['Mac id','MAC 1'],['Bck id','0']];
const tree=[['IDENTITY',[]],['GENERAL',[]],['REFERENCE',[]],['INPUT',[['SDI',[]],['IP',[['VIDEO',[['STREAM 1',st1,1],...R(2,24,i=>['STREAM '+i,[]])],1]],1]],1]];
const ops=[[866,24,'Deinterlace','di','opdi','deint',0,2],[911,50,'Up/dn/cr','updn','opud','updn',1],[990,24,'Framesync','ck','opfs','fsync',1],[1036,48,'HDR Conv','hdr','ophd','hdrc',0],[1083,24,'Proc Amp','pal','oppa','procamp',0]];
CEF.board({text:N.T,fn:N.fn,hello:'Tap a tab, a button or a field. The screens start as in the pictures in the manual.',
 nav:[[V,'video'],[A,'shuf'],['Dolby','dec'],[C,'aniq'],['Connections','conn'],['Settings','gen'],['IP Metrics','mv'],['Hardware Status','hw'],['Monitoring','mon'],['About','about'],['Object Browser','obj']],
 screens:[
  N.video({p:[32,33],ip:1,n:24,ops,uf:'1080p50',hf:'1080p50',live:[],lf:{1:'SD625'},lc:'#e8731a',lo:[1],fl:{0:'SD625'},used:[],warn:[],th:'Off',fo:['720p50'],st:Array(6).fill(null),src:[['Stream 1']],out:[],sout:[]}),
  ...pick(N.videoWindows({pg:{fmt:34,ipf:34,ipo:[57,58],afi:35,afo:36,pat:[37,38,39],bak:40,pse:41,de:44,fs:46,cs:46,pa:47,em:48,ap:48,th:[54,55],io:57,osi:59,oss:60}}),'sdpin','sdpout','afin','afout','pattern','backup','pathsel','fsync','procamp','thumb','iodelay','osdip'),
  N.streams({id:'vip',n:'IP Video Streams',k:'video',tab:V,p:[61, 62, 63],go:['sdpin','sdpout'],ai:'vain',ao:'vaout',m:'s2110-20',pg:PG}),
  N.asIn('vain','VIDEO input stream autofill assistant',61,V,24),N.asOut('vaout','VIDEO output stream autofill assistant',63,V,24,'s2110-20'),
  NC.lut(64),...NC.windows({di:45,ud:51,uw:51,hd:52}),
  NC.shuffler([65,66,67,68,69],{ip:1,g:0,ids:['','3585 - 3840','3073 - 3584']}),NC.gain([70,71],{ip:1,g:0}),
  N.matrix({id:'amat',n:'Audio Routing Matrix',p:[72, 73, 74, 75],what:'Every sound source against every destination. A blue square is a route.',tab:A,ctl:'Enabled',lvl:['1 Main','2 Backup','3 Status'],cw:20,h:560,src:R(1,20,i=>i<17?'DE001-'+p2(i):'DE002-'+p2(i-16)),dst:R(1,40,i=>`EM00${(i-1>>4)+1}-${p2((i-1)%16+1)}`)}),
  N.streams({id:'aip',n:'IP Audio Streams configuration',k:'audio',tab:A,p:[76, 77, 78, 79, 80],go:['asdp','asdp'],ai:'aain',ao:'aaout',m:'s2110-30'}),N.madi({p:[81, 82]}),
  ...N.audioWindows({ai:76,ao:78,dl:76,sd:77,md:[82, 83]}),
  NC.decoders(R(85,90,i=>i)),NC.encoders(R(91,93,i=>i)),NC.processors(R(94,102,i=>i)),NC.ed2(103),NC.diagram('dgdec','Diagram, decoder',89),NC.diagram('dgenc','Diagram, encoder',93),NC.diagram('dgmdp','Diagram, processor',95),
  N.streams({id:'aniq',n:'Ancillary Data IP Streams',k:'anc',tab:C,p:[106, 107, 108, 109],go:['dsdp','dsdp'],ai:'dain',ao:'daout',m:'s2110-40',pg:PG}),
  ...pick(N.ancWindows({pa:106,ai:106,sd:107}),'dain','dsdp'),N.asOut('daout','ANCILLARY DATA output stream autofill assistant',108,C,24,'s2110-40'),
  N.conn({p:109,ip:1}),N.general({p:[110, 111, 112, 113, 114, 115]}),N.clock({p:[116, 117, 118]}),N.network({p:[120, 121, 122, 123, 124, 125]}),...N.settingWindows({ptp:118,net:121,net2:124}),
  N.metrics('mv','IP Video Metrics',[127, 128],PG,'sdpin'),N.metrics('ma','IP Audio Metrics',[127, 128],N.P128.concat('129-144'),'asdp'),N.metrics('md','IP Anc Data Metrics',[127, 128],PG,'dsdp'),
  N.hardware({p:[129, 130],card:'CONVERT Hybrid'}),N.sfp(129),N.monitor({p:131}),
  N.about({p:132,old:'6.7.0',lic:'NEU-V-IP 48 64|NEU-A-IP 288 288|NEU-D-IP 48 64|NEU-SDI-IO 0 40|NEU-A-DEEMB 24 64|NEU-V-PROC-CHAN 24 32|NEU-V-HQDEINT 0 8|NEU-A-DLBY-CDC 0 16|NEU-A-MADI 0 4|NEU-AVD-DELAY 0 16|NEU-A-SHUFF 1 1|NEU-A-PROC 1 1|NEU-V-PROXY 0 4|NEU-V-PROCAMP 0 16|NEU-V-DOWN 0 16|NEU-V-UDC 16 16|NEU-V-HDR-LUT 0 16|NEU-V-REMAP 0 0| 0 0'.split('|').map(q=>q.split(' ')),card:'CONVERT IP'}),N.objects({p:133,tree}),
  N.matrix({id:'rmat',n:'Routing: Matrix View',p:[134, 135],what:'Every picture source against every processing channel. A blue square is a route.',tab:'Object Browser',ctl:'Disabled',lvl:['Video','Audio'],cw:20,h:560,src:R(1,20,i=>'SDI-'+p2(i)),dst:R(1,32,i=>'CH-'+p2(i))}),
  N.control({p:136,lvl:['Video','Audio'],src:R(1,32,i=>'SDI-'+p2(i)).concat('PATTERN',R(1,7,i=>'Stream-'+i)),dst:R(1,32,i=>'CH-'+p2(i))})]});
}
