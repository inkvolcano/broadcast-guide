/* Door PC of the Sirius 800: list of screens for the guide; menu.html draws them. */
const S800_MENUS=(()=>{const I=(n,what,p,go,opts)=>({n,what,p:[].concat(p),...(go&&{go}),...(opts&&{opts})});return{title:'Touch screen in the door (Door PC)',intro:'A working copy of the standard screens. The lamps, names and numbers are the examples from the pictures in the manual, not those of your router. Your screens can differ: they depend on the software version and on what the administrator changed.',frame:'menu.html',tabs:[
{n:'Main menu',p:[53],what:'All other screens start here. Every screen has a Menu button that brings you back.',items:[
 I('Fans and Power Supplies','Colored boxes: green is fine, red is an alarm. Touch one to open the Alarms screen.',[53,54],'main'),
 I('Redundant Crosspoint - Video','Colored boxes for the state of the main and the expansion crosspoints.',53,'main'),
 I('Exit','Opens a page with three buttons. The manual has no picture of it, so it is not drawn here. Close stops the program and shows the desktop of the door computer. Shutdown also turns the computer off. Menu goes back. While it is off, the door shows no alarms.',[52,53],'exit','Close, Shutdown, Menu')]},
{n:'Status',p:[54,55,56,57],what:'Alarms, modules and temperatures.',items:[
 I('Alarms','Every fan, every power supply, the references and the two control fan-out modules. Each power supply has three fields: present, AC OK and output OK.',54,'alarms'),
 I('Modules: Modules Present','Compares each slot with the setup made in Workbench.',55,'present'),
 I('Modules: Power Status','Shows if each module has power. Empty slots show "Power Status Not Available". That is not a fault.',55,'power'),
 I('Modules: License Status','Licenses of the modules with processing (AHP). Other modules show "Not Available". That is not a fault.',56,'license'),
 I('Module Firmware','Type, temperature and firmware of each AHP module. Next and Previous go through the slots.',56,'firmware','Inputs, Outputs, Audio Xpts'),
 I('Temperature','Temperature of each module. The color only shows if the module is there. It does not change with the heat.',57,'temp')]},
{n:'Signals',p:[58,59],what:'What comes in at the inputs.',items:[
 I('Video Inputs: Signal Formats','The format found on each input of a module.',58,'video'),
 I('Video Inputs: Switch References','The reference that sets the switching moment for each input. RefAuto picks the one that fits the signal.',[43,58],'switchref'),
 I('MADI Inputs','State of the main and redundant MADI inputs, and which one is used. In automatic mode the router moves to the other input only when the one in use fails.',59,'madi','AutoInputSelector, Main, Redundant, EnableOverride (not used)')]},
{n:'References',p:[60,61,62,63],what:'Video and audio references. Setting them here needs Nucleus2 2463 controllers.',items:[
 I('Reference status, Nucleus 2450','The four video references, the audio reference and timecode. This is the only reference screen with 2450 controllers.',60,'ref2450'),
 I('Derived References','Shows how the four BNC inputs feed the four references that the router uses. If the Configure References button is missing, the administrator removed it.',61,'derived'),
 I('From External Ref','Which BNC input feeds this reference. One input can feed several.',62,'refx','BNC Ref 1, BNC Ref 2, BNC Ref 3, BNC Ref 4'),
 I('Derived Format','The format to make from that input, at the same frame rate. None passes the signal on as it is.',62,'refx','None, SD, 720P, 1080i, 1080p'),
 I('Reference Offset','Moves a reference in time, lines or pixels, to correct the switching moment. At most one frame. If you change the format, the old offset stays: check it.',63,'offset','Time -40 to 40 ms, lines -1125 to 1125, pixels -2200 to 2200')]},
{n:'Redundant crosspoints',p:[64,65,66,67,68,69,70,71],what:'State of the crosspoint cards, and moving routes to the spare card.',items:[
 I('Main crosspoints, Sirius 840 and 850','Four cards and one spare. The expansion crosspoints of the Sirius 850 have a screen with the same items, which the manual does not picture.',[64,65],'xpt'),
 I('Crosspoints, Sirius 830','One card and one spare.',64,'xpt830'),
 I('Audio crosspoints','One card and one spare, with counts of good and failed audio streams.',[69,70,71],'xpta'),
 I('Redundancy Enabled','Green: the router checks its crosspoints all the time. For video this is off until you turn it on in Workbench. For audio it is on.',[65,69],'xpt'),
 I('Fail Found and Fault Present','Fail Found is red if anything ever failed. Fault Present is red while the fault is still there.',65,'xpt'),
 I('Card buttons','Touch a card to bypass it. Yellow: failed or bypassed. XpntCardNone is yellow when all is well.',[66,67],'xpt'),
 I('Free Failed Crosspoint','Moves all routes from the failed card to the spare, so that you can take the card out.',66,'xpt'),
 I('Fault Fixed','Moves the routes back after you have put in a new card.',66,'xpt'),
 I('Failed Action','What the router does by itself at a failure. You set it in Workbench.',66,'xpt','Move the failed route (as shipped), move all routes of that card, only notify')]},
{n:'Catsii, dial-up and info',p:[72,73,74,75,76,77,78,82],what:'Connector lights, simple routing and monitoring.',items:[
 I('Nucleus Info','Name, versions and database of the controllers, and which one is active.',72,'nucleus'),
 I('Catsii','Turns the lights around the connectors on or off, and finds one connector: enter its number and touch Take. Clear removes the cross of lights and Normal brings back the signal colors.',[73,74],'catsii'),
 I('Catsii Colours','List of the colors in use. You change them in Workbench.',[74,82],'colours'),
 I('Dial-Up Routing (Video)','Route one video source to one destination. It asks you to touch Continue first, so that nobody changes a live route by accident.',[75,76],'dial'),
 I('Dial Up Monitor','Send any input or output to one of the four monitor outputs.',[77,78],'monitor','M1 to M4; Video, Audio; Real input, Post audio processing; Pre audio processing, Real output')]}
]}})();
