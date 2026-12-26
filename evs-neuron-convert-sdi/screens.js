/* The Neuron CONVERT-SDI screens in Cerebrum. Which screens there are, their pages and example values: user manual 7.2 (November 2026). The drawing code is in ../evs-shared/neuronscr.js and neuronconv.js. */
{
const N=NS,R=N.range,p2=N.p2,V='Video',A='Audio',pick=(L,...ids)=>L.filter(s=>ids.includes(s.id));
const ops=[[813,24,'Deembed','de','opde','deemb',1],[846,24,'Deinterlace','di','opdi','deint',0,2],[891,50,'Up/dn/cr','updn','opud','updn',1],[968,24,'Framesync','ck','opfs','fsync',1],[1014,48,'HDR Conv','hdr','ophd','hdrc',0],[1059,24,'Proc Amp','pal','oppa','procamp',0],[1103,48,'Embed','em','opem','embed',1],[1149,24,'Audio Proc','note','opau','aproc',1]];
const st1=[['Identifier','VIDEO IP INPUT STREAM 1'],['Status','On'],['Used','True'],['Media Type','s2022-6'],['Destination IP','239.219.13.1'],['Destination Port','10,000'],['Source IP','0.0.0.0'],['Video Format','1080p50'],['Video Format Status','1080p50'],['Take','Off'],['NMOS UUID',''],['NMOS Label',''],['NMOS Group Hint',''],['SDP File',''],['STATISTICS',[]],['Mac id','MAC 1'],['Bck id','0']];
const tree=[['IDENTITY',[]],['GENERAL',[]],['REFERENCE',[]],['INPUT',[['SDI',[]],['IP',[['VIDEO',[['STREAM 1',st1,1],...R(2,8,i=>['STREAM '+i,[]])],1]],1]],1]];
CEF.board({text:N.T,fn:N.fn,hello:'Tap a tab, a button or a field. The screens start as in the pictures in the manual.',
 nav:[[V,'video'],[A,'shuf'],['Dolby','dec'],['Ancillary Data','anc'],['Connections','conn'],['Settings','gen'],['Hardware Status','hw'],['Monitoring','mon'],['About','about'],['Object Browser','obj']],
 screens:[
  N.video({p:[32,33],sdi:1,ops,uf:'1080p50',hf:'1080p50',live:[],used:[],warn:[],st:Array(8).fill(null),src:[],out:[],sout:['A1','A2','A3','A4','B1','B2','B3','B4']}),
  NC.lut(60),
  ...pick(N.videoWindows({pg:{fmt:34,ipf:34,ipo:58,afi:35,afo:36,pat:[37,38,39],bak:40,pse:41,de:44,fs:46,cs:46,pa:47,em:[48,49],ap:50,th:56,io:57,osi:58,oss:[58,59]}}),'sdiin','afin','afout','pattern','backup','pathsel','deemb','fsync','procamp','embed','aproc','iodelay','osdsdi'),
  ...NC.windows({di:45,ud:53,uw:54,hd:54}),
  NC.shuffler([61,62,63]),NC.gain(64),
  N.matrix({id:'amat',n:'Audio Routing Matrix',p:[65,66,67,68],what:'Every sound source against every destination. A blue square is a route.',tab:A,ctl:'Enabled',lvl:['1 Main','2 Backup','3 Status'],cw:20,h:560,src:R(1,20,i=>i<17?'DE001-'+p2(i):'DE002-'+p2(i-16)),dst:R(1,40,i=>`EM00${(i-1>>4)+1}-${p2((i-1)%16+1)}`)}),
  N.madi({p:[69,70]}),...pick(N.audioWindows({ai:69,ao:69,dl:69,sd:69,md:[70,71]}),'mshuf','mgain'),
  NC.decoders([72,73,74,75,76,77]),NC.encoders([78,79,80]),NC.processors([81,82,83,84,85,86,87,88,89]),NC.ed2(90),NC.diagram('dgdec','Diagram, decoder',76),NC.diagram('dgenc','Diagram, encoder',80),NC.diagram('dgmdp','Diagram, processor',82),
  NC.anc([91,92]),N.conn({p:[92,93,94],sdi:1}),N.general({p:[95,96,97,98],sdi:1,pat:['1080p50','Zoneplate','Off','Black','Black']}),NC.clock([99,100]),N.network({p:[101,102,103],sdi:1}),...pick(N.settingWindows({ptp:100,net:102,net2:102}),'mroute'),
  N.hardware({p:[104,105],card:'CONVERT Hybrid'}),N.sfp(104),N.monitor({p:106}),NC.about(107),N.objects({p:108,tree}),
  N.matrix({id:'rmat',n:'Routing: Matrix View',p:[109,110],what:'Every picture source against every processing channel. A blue square is a route.',tab:'Object Browser',ctl:'Disabled',lvl:['Video','Audio'],cw:20,h:560,src:R(1,20,i=>'SDI-'+p2(i)),dst:R(1,32,i=>'CH-'+p2(i))}),
  N.control({p:111,lvl:['Video','Audio'],src:R(1,32,i=>'SDI-'+p2(i)).concat('PATTERN',R(1,7,i=>'Stream-'+i)),dst:R(1,32,i=>'CH-'+p2(i))})]});
}
