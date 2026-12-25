/* Menus of the Kaleido-Modular-X: the control panel of the frame (pages 38 to 40) and the iControl windows that the manual pictures (pages 41 to 46). menu.html draws them. */
const KMX_MENUS=(()=>{const I=(n,what,p,go,opts)=>({n,what,p:[].concat(p),...(go&&{go}),...(opts&&{opts})});return{title:'Control panel and iControl',intro:'The control panel follows the menu lists in the manual. Words in { } stand for values that only a real card can show. The iControl windows are copies of the pictures in the manual, with the names and addresses from those pictures.',frame:'menu.html',tabs:[
{n:'Panel: output card',p:[38,39],what:'Opens when you press SELECT on the edge of an output card.',items:[
 I('STATUS','Shows the state of the card.',38,'out'),
 I('{CARD VERSION}','Shows the software version.',38,'o1'),
 I('RESOLUTION','Resolution of HEAD1 and HEAD2, from a list. * marks the current one. All heads in a frame need the same refresh rate.',[38,39],'o2'),
 I('{LINK STATE}','Shows the state of the network link.',39,'o3'),
 I('FANS','Status of the CPU fan and the FPGA fan.',39,'o4'),
 I('FRAME IP ADDRESS','Address of the whole system. With one output card, the address of the card is also the address of the system.',[39,44],'o50'),
 I('NETMASK','Network mask.',39,'o51'),
 I('DEFAULT GW','Default gateway.',39,'o52'),
 I('LINK MODE','Speed of the network port. Auto-negotiate is the start value.',39,'o53','Auto-negotiate, 100Mbps half-duplex, 100Mbps full-duplex'),
 I('OUTPUT A IP','Address of output card A.',39,'o54'),
 I('OUTPUT B IP','Address of output card B.',39,'o55'),
 I('{POSITION}, {MAC ADDRESS}','Only for information. You cannot change them.',[39,44],'o56')]},
{n:'Panel: input card',p:[39,40],what:'Opens when you press SELECT on the edge of an input card.',items:[
 I('CARD STATUS','Shows the state of the card.',39,'in'),
 I('INPUT STATUS','Shows the format of each input, 1 to 16.',39,'i1'),
 I('REF STATUS','Only on a 4K UHD prescaler. Shows which reference the card uses.',40,'pref','EXTERNAL, URS, FREE RUN, FLEXBRIDGE'),
 I('4K UHD PRESCALER','Makes an IN-16-Q card work as a 4K prescaler. The card restarts in 20 seconds. DISABLE is the start value.',[25,26,39],'uhd','ENABLE, DISABLE'),
 I('SFP CONFIG','SFP OUT 1 to 4. The SFP ports are not yet supported. ON is the start value.',39,'sfp','ON, OFF'),
 I('{CARD VERSION}','Shows the software version.',39,'iv')]},
{n:'iControl: output card',p:[41,42,43,44],what:'Program on a computer, version 4.43 or later. Double-click the icon of the card to open its window.',items:[
 I('Output Settings','Resolution of each head. Check Use Detected Monitor Resolution to follow the display.',42,'isettings'),
 I('Network Settings','Addresses of the output cards. Click Apply to use them, or Cancel to keep the old ones.',[43,44],'inet','Link Mode: Auto-negotiate, 100Mbps half-duplex, 100Mbps full-duplex'),
 I('Info','Labels and comments that you can type, and facts about the card.',[44,45],'info'),
 I('Details','Firmware, service and panel version.',46,'details'),
 I('Advanced','The Miranda Long ID: the address of the card in the iControl network.',46,'adv'),
 I('Remote system administration','Opens the Joining Locators window, with the lookup services that know this card. Type a new one as jini://<ip_address>.',46,'jini')]},
{n:'iControl: input card',p:[40,41,45],what:'This window only gives information. It does not show if an IN-16-Q card works as a 4K prescaler.',items:[
 I('Card','The window says that there are no controls.',41,'icard'),
 I('Info','Labels, comments and facts about the card.',[41,45],'iinfo')]}
]}})();
