/* The Neuron CONVERT-Hybrid screens in Cerebrum. Which screens there are, their pages and example values: user manual 7.2 (November 2026). The drawing code is in ../evs-shared/neuronscr.js and neuronconv.js. */
{
const N=NS,R=N.range,p2=N.p2,V='Video',A='Audio',C='Ancillary Data',pick=(L,...ids)=>L.filter(s=>ids.includes(s.id)),PG=['1-16'];
const st1=[['Identifier','VIDEO IP INPUT STREAM 1'],['Status','On'],['Used','True'],['Media Type','s2022-6'],['Destination IP','239.219.13.1'],['Destination Port','10,000'],['Source IP','0.0.0.0'],['Video Format','1080p50'],['Video Format Status','1080p50'],['Take','Off'],['NMOS UUID',''],['NMOS Label',''],['NMOS Group Hint',''],['SDP File',''],['STATISTICS',[]],['Mac id','MAC 1'],['Bck id','0']];
const tree=[['IDENTITY',[]],['GENERAL',[]],['REFERENCE',[]],['INPUT',[['SDI',[]],['IP',[['VIDEO',[['STREAM 1',st1,1],...R(2,16,i=>['STREAM '+i,[]])],1]],1]],1]];
const ops=[[813,24,'Deembed','de','opde','deemb',1],[846,24,'Deinterlace','di','opdi','deint',0,2],[891,50,'Up/dn/cr','updn','opud','updn',1],[968,24,'Framesync','ck','opfs','fsync',1],[1014,48,'HDR Conv','hdr','ophd','hdrc',0],[1059,24,'Proc Amp','pal','oppa','procamp',0],[1103,48,'Embed','em','opem','embed',1],[1149,24,'Audio Proc','note','opau','aproc',1]];
CEF.board({text:N.T,fn:N.fn,hello:'Tap a tab, a button or a field. The screens start as in the pictures in the manual.',
 nav:[[V,'video'],[A,'shuf'],['Dolby','dec'],[C,'anc'],['Connections','conn'],['Settings','gen'],['IP Metrics','mv'],['Hardware Status','hw'],['Monitoring','mon'],['About','about'],['Object Browser','obj']],
 screens:[
  N.video({p:[35,36,48,62],n:16,ops,uf:'2160p50',hf:'1080i50',lf:Object.fromEntries(R(1,16,i=>[i,'1080i50'])),lc:'#2fa84f',lo:[],fl:{99:'1080i50'},live:R(5,16,i=>i),used:[],warn:[],
   st:[['1','2SI','1','Auto','On'],null,null,null],src:[[],...[1,2,3].map(g=>[1,2,3,4].map(i=>'Stream '+(g*4+i)))],out:['A1','A1','A1','A1'],sout:['A1','A1','A1','A1','B1','B2','B3','B4']}),
  ...pick(N.videoWindows({pg:{fmt:37,ipf:38,ipo:[64,65],afi:39,afo:40,pat:[41,42,43],bak:44,pse:45,de:49,fs:51,cs:51,pa:52,em:[53,54],ap:55,th:[61,62],io:64,osi:66,oss:[67,68]}}),'sdiin','sdpin','sdpout','afin','afout','pattern','backup','pathsel','deemb','fsync','procamp','embed','aproc','thumb','iodelay','osdip','osdsdi'),
  N.streams({id:'vip',n:'IP Video Streams',k:'video',tab:V,p:[70, 71, 72],go:['sdpin','sdpout'],ai:'vain',ao:'vaout',m:'s2110-20',pg:PG}),
  N.asIn('vain','VIDEO input stream autofill assistant',70,V,16),N.asOut('vaout','VIDEO output stream autofill assistant',72,V,16,'s2110-20'),
  NC.lut(73),...NC.windows({di:50,ud:58,uw:58,hd:59}),
  NC.shuffler([75,76,77,78,79],{ip:1,g:4,ids:['3073 - 3328','3841 - 4096','3329 - 3840']}),NC.gain([80,81],{ip:1,g:4}),
  N.matrix({id:'amat',n:'Audio Routing Matrix',p:[82, 83, 84, 85],what:'Every sound source against every destination. A blue square is a route.',tab:A,ctl:'Enabled',lvl:['1 Main','2 Backup','3 Status'],cw:20,h:560,src:R(1,20,i=>i<17?'DE001-'+p2(i):'DE002-'+p2(i-16)),dst:R(1,40,i=>`EM00${(i-1>>4)+1}-${p2((i-1)%16+1)}`)}),
  N.streams({id:'aip',n:'IP Audio Streams configuration',k:'audio',tab:A,p:[86, 87, 88, 89, 90],go:['asdp','asdp'],ai:'aain',ao:'aaout',m:'s2110-30'}),N.madi({p:[91, 92]}),
  ...N.audioWindows({ai:86,ao:88,dl:86,sd:87,md:[92, 93]}),
  NC.decoders(R(95,100,i=>i)),NC.encoders(R(101,103,i=>i)),NC.processors(R(104,112,i=>i)),NC.ed2(113),NC.diagram('dgdec','Diagram, decoder',99),NC.diagram('dgenc','Diagram, encoder',103),NC.diagram('dgmdp','Diagram, processor',105),
  N.anc({p:[114,115],g:4}),N.streams({id:'aniq',n:'Ancillary Data IP Streams',k:'anc',tab:C,p:[115, 116, 117, 118],go:['dsdp','dsdp'],ai:'dain',ao:'daout',m:'s2110-40',pg:PG}),
  ...pick(N.ancWindows({pa:115,ai:116,sd:117}),'dpath','dain','dsdp'),N.asOut('daout','ANCILLARY DATA output stream autofill assistant',118,C,16,'s2110-40'),
  N.conn({p:[119, 120, 121, 122]}),N.general({p:[123, 124, 125, 126, 127, 128]}),N.clock({p:[129, 130, 131]}),N.network({p:[134, 135, 136, 137, 138, 139]}),...N.settingWindows({ptp:132,net:135,net2:138}),
  N.metrics('mv','IP Video Metrics',[141, 142],PG,'sdpin'),N.metrics('ma','IP Audio Metrics',[141, 142],N.P128.concat('129-144'),'asdp'),N.metrics('md','IP Anc Data Metrics',[141, 142],PG,'dsdp'),
  N.hardware({p:[144, 145],card:'CONVERT Hybrid'}),N.sfp(144),N.monitor({p:146}),
  N.about({p:147,old:'6.7.0',lic:'NEU-V-IP 8 64|NEU-A-IP 288 288|NEU-D-IP 32 64|NEU-SDI-IO 16 40|NEU-A-DEEMB 16 64|NEU-V-PROC-CHAN 16 32|NEU-V-HQDEINT 0 8|NEU-A-DLBY-CDC 0 16|NEU-A-MADI 0 4|NEU-AVD-DELAY 1 16|NEU-A-SHUFF 1 1|NEU-A-PROC 1 1|NEU-V-PROXY 4 4|NEU-V-PROCAMP 0 16|NEU-V-DOWN 1 16|NEU-V-UDC 15 16|NEU-V-HDR-LUT 1 16|NEU-V-REMAP 0 0| 0 0'.split('|').map(q=>q.split(' ')),card:'CONVERT Hybrid'}),N.objects({p:148,tree}),
  N.matrix({id:'rmat',n:'Routing: Matrix View',p:[149, 150],what:'Every picture source against every processing channel. A blue square is a route.',tab:'Object Browser',ctl:'Disabled',lvl:['Video','Audio'],cw:20,h:560,src:R(1,20,i=>'SDI-'+p2(i)),dst:R(1,32,i=>'CH-'+p2(i))}),
  N.control({p:151,lvl:['Video','Audio'],src:R(1,32,i=>'SDI-'+p2(i)).concat('PATTERN',R(1,7,i=>'Stream-'+i)),dst:R(1,32,i=>'CH-'+p2(i))})]});
}
