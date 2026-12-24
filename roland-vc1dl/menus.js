/* Roland VC-1-DL: what this model has besides the shared settings of base.js (Owner's Manual pages 15, 23 and 24, VC-1 RCS manual pages 3 and 4). */
window.VC1=VC1Base({id:'DL',name:'VC-1-DL',pdf:'VC-1-DL_e02_W.pdf',sw:[23,24],SY:'https://proav.roland.com/global/support/by_product/vc-1-dl/updates_drivers/d412b027-591c-4f3b-b1aa-2442183487d7/',
 dials:[['Delay Video','picture'],['Delay Audio','sound']],
 s8:'The input that is used. OFF: SDI IN. ON: HDMI IN.',s9:'Kind of 3G-SDI signal that goes out. OFF: Level A. ON: Level B. For the input the unit finds this by itself.',
 sc:S=>[S('','Video Delay','0,1,2,3,4,5,6,7,8,9','Delay of the picture in steps of half a frame.'),S('','Audio Delay','0,1,2,3,4,5,6,7,8,9','Delay of the sound in steps of half a frame.'),S('9','3G-SDI Type','Level A,Level B','Kind of 3G-SDI signal that goes out.'),S('8','Input Select','SDI IN,HDMI IN','The input that is used.')],
 par:L=>[L(104,'HDCP Encrypt','THRU,ON','Copy protection on HDMI OUT. THRU follows the HDMI input. ON always protects the output.',{def:'THRU'}),
  L([17,104],'Input HDCP Key Mask','OFF,ON','ON makes the HDMI input refuse copy protection. Set it to OFF to connect protected sources. The SDI output then stops, so normally leave it on ON.',{def:'ON'}),
  L(104,'Freerun Mode','OFF,ON','OFF: the output runs in step with the input, or with REF IN if that is used. ON: the output runs by itself, so switching between two sources of the same format does not break up the picture. The fine delays then do nothing, and the sound always has 2 channels.',{def:'OFF'}),
  L(104,'Video Fine Delay',[0,0,1124,1,' lines'],'Extra delay of the picture, in lines.'),L(104,'Audio Fine Delay',[0,0,1124,1,' lines'],'Extra delay of the sound, in lines.')],
 LEDS:[['si','SDI IN'],['so','SDI OUT'],['ref','REF IN'],['ai','AUDIO IN'],['dc','DC IN'],['ao','AUDIO OUT'],['ho','HDMI OUT'],['hi','HDMI IN']]});
VC1.led0={si:'#ff9d1e',so:'#ff9d1e',ref:'#26292a',ai:'#17e36b',dc:'#17e36b',ao:'#17e36b',ho:'#17e36b',hi:'#26292a'};
