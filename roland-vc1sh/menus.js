/* Roland VC-1-SH: what this model has besides the shared settings of base.js (Owner's Manual page 23, VC-1 RCS manual pages 3 and 4). */
window.VC1=VC1Base({id:'SH',name:'VC-1-SH',pdf:'VC-1-SH_e02_W.pdf',size:'3.7 MB',sw:[22,23],SY:'https://proav.roland.com/global/support/by_product/vc-1-sh/updates_drivers/72197a6d-9a9c-4dde-a5fb-c70d9da87d63/',
 s8:'What comes out of SDI THRU/OUT. OFF: THRU, the signal before the sound from AUDIO IN is put in. ON: OUT, the signal after that.',s9:'Copy protection (HDCP) on HDMI OUT. ON: the picture is always protected. OFF: the manual says that it then follows the state of the HDMI input, but this unit has no HDMI input. The bottom of the unit just says OFF.',
 sc:S=>[S('9','HDCP Encrypt','OFF,ON','Copy protection on HDMI OUT.'),S('8','SDI THRU/OUT','THRU,OUT','What comes out of SDI THRU/OUT: the signal before (THRU) or after (OUT) the sound from AUDIO IN is put in.')],
 LEDS:[['si','SDI IN'],['so','SDI THRU/OUT'],['ai','AUDIO IN'],['dc','DC IN'],['ao','AUDIO OUT'],['ho','HDMI OUT']]});
VC1.led0={si:'#ff9d1e',so:'#ff9d1e',ai:'#17e36b',dc:'#17e36b',ao:'#17e36b',ho:'#17e36b'};
