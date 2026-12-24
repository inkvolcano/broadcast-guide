/* Roland VC-1-HS: what this model has besides the shared settings of base.js (Owner's Manual page 23, VC-1 RCS manual pages 3 and 4). */
window.VC1=VC1Base({id:'HS',name:'VC-1-HS',pdf:'VC-1-HS_e02_W.pdf',size:'3.6 MB',sw:[22,23],SY:'https://proav.roland.com/global/support/by_product/vc-1-hs/updates_drivers/4437143f-5ed8-411f-b054-d9f2ca7ee597/',
 s8:'What comes out of HDMI THRU/OUT. OFF: THRU, the signal before the sound from AUDIO IN is put in. ON: OUT, the signal after that.',s9:'Kind of 3G-SDI signal that goes out. OFF: Level A. ON: Level B.',
 sc:S=>[S('9','3G-SDI Type','Level A,Level B','Kind of 3G-SDI signal that goes out.'),S('8','HDMI THRU/OUT','THRU,OUT','What comes out of HDMI THRU/OUT: the signal before (THRU) or after (OUT) the sound from AUDIO IN is put in.')],
 par:L=>[L(104,'HDCP Encrypt','THRU,ON','Copy protection on HDMI THRU/OUT. THRU follows the HDMI input. ON always protects the output.',{def:'THRU'}),
  L([17,104],'Input HDCP Key Mask','OFF,ON','ON makes the HDMI input refuse copy protection. Set it to OFF to connect protected sources. The SDI outputs then stop, so normally leave it on ON.',{def:'ON'})],
 LEDS:[['s1','SDI OUT 1'],['s2','SDI OUT 2'],['ao','AUDIO OUT'],['dc','DC IN'],['ai','AUDIO IN'],['ho','HDMI THRU/OUT'],['hi','HDMI IN']]});
VC1.led0={s1:'#17e36b',s2:'#17e36b',ao:'#17e36b',dc:'#17e36b',ai:'#17e36b',ho:'#17e36b',hi:'#17e36b'};
