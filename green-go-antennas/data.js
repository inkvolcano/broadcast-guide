/* Green-GO Stride antenna: setup menu, after the section The setup menu and the pictures in the quick start guide. The WAA and the BCN have no menu. */
const GGURL=d=>`https://manual.greengoconnect.com/en/devices/${d}/`,SRPOOL='1742';
const SRTREE=()=>{const T=GGT,{L,I,A,M,W,num}=T,SM='the-setup-menu',un='The manual lists this line without an explanation.',disc=(t)=>A('Discoverable: '+t,'pool-mode',`The antennas send a signal for ${t.toLowerCase()}. Beltpacks without a pairing then ask to join.`,'On the device, all antennas of the pool can now be found.');
 const cfg=T.config();cfg.kids[1].kids[0]={...cfg.kids[1].kids[0],a:'load_1'};cfg.kids.push(M('Default Config',[A('Load','load','Loads your own default configuration, which you set up with the Green-GO Control software.','On the device this loads your own default configuration.')]));
 const info=T.info({audio:0}),pick=(n,x={})=>({...info.kids.find(q=>q.n==n),...x}),c=pick('Config');c.kids=c.kids.map(x=>x.n=='ID'?{...x,a:'id'}:x);
 const net=T.network();net.kids[0]={...net.kids[0],d:'Yes'};
 const ptp=n=>I(n,'ptp','The manual says that the text about the PTP settings still has to be written.');
 return [M('Device',[L('LED Intensity',['Min','1','2','3','4','5','6','Max'],'4','led-intensity','Brightness of the lit Green-GO logo. With Min it stays dark, but it still lights up for a moment when something changes.')]),
  M('DECT Pool',[M('Pool Mode',[A('Open','pool-mode','Beltpacks that were paired before can connect. New ones can not.','Pool Mode is now Open.'),disc('5 Minutes'),disc('15 Minutes'),disc('1 Hour')]),
   M('Join',[A('Pool 6342','join-pool','A pool of other Stride antennas in the same network and with the same configuration. The number comes from the picture in the manual.','On the device this asks to confirm, and then joins the pool. Beltpacks on this antenna lose their connection.')]),
   M('Create',[A('Create Pool 7142?','create-pool','Makes a new pool. The device makes up the number itself, this one comes from the picture in the manual.','On the device this makes a new pool. Beltpacks on this antenna lose their connection.')]),
   M('Clear',[A('No','yes-no','Goes back without a change.','Nothing changes.'),A('Yes','yes-no','Removes all pools and settings from the wireless part. Beltpacks lose their connection.','On the device this clears the wireless part.')]),
   I('Country: EU','country-eu','The region of the wireless part. Only the Green-GO Control software can change it.')]),
  net,
  M('PTP',['Status','Domain','Priority1','Priority2','Announcement Interval','Sync Interval','DelayReq Interval','Announce Timeout Factor'].map(ptp)),
  cfg,
  M('Info',[pick('Name'),c,pick('IP address',{n:'IP'}),pick('Firmware'),pick('Serial'),I('MAC','mac','Hardware address of the network port.'),I('Cloud',SM,un),M('Encryption',[A('Enable Change','enable-change','Switches the AES256 encryption of the sound on or off, if it is set up.','On the device this switches the encryption, if it is set up.')]),I('Uptime','uptime','How long the device has been on.'),pick('Reset Defaults')])]};
