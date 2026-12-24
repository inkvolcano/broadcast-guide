/* Canon KJ13x6B guide. Controls: controls.js. Practice panel: menu.html. Model: model.js. */
{const UM='https://gdlp01.c-wss.com/gds/8/0300046568/02/kj13x6b-om-d024b-eng.pdf',R=['krsd'],K=['kts'];
const frame=id=>({frame:'menu.html?m='+id,title:id=='kts'?'Practice the switches':'Practice the buttons and DIP switches',intro:id=='kts'?'The lens has no display. This panel is our own layout. The switches follow the manual, and the model moves along.':'The lens has no display. This panel is our own layout. The buttons and DIP switches do what the manual says, and the model moves along.'});
const dip=[{n:'DIP switches',p:14,items:[
 {n:'1, shuttle shot',what:'Switches the shuttle shot on or off.',opts:'ON, OFF',def:'ON',at:'Under the rubber cover, switch 1',go:'dip|1',k:'shuttle shtl',p:14},
 {n:'2, RET button',what:'Gives the RET button its job: return video, or the shuttle shot.',opts:'OFF: return video, ON: shuttle shot',def:'OFF',at:'Under the rubber cover, switch 2',go:'dip|2',k:'return assign',p:14},
 {n:'3, VTR button',what:'Gives the VTR button its job: start and stop recording, or the shuttle shot.',opts:'OFF: start and stop, ON: shuttle shot',def:'OFF',at:'Under the rubber cover, switch 3',go:'dip|3',k:'record assign',p:14},
 {n:'4, spare',what:'Not used.',opts:'OFF',def:'OFF',at:'Under the rubber cover, switch 4',go:'dip|4',k:'spare',p:14}]}];
const sel=[{n:'A/M switches',p:10,items:[
 {n:'F, focus',what:'M for the focus ring by hand, A for remote operation.',opts:'M, A',at:'Front of the drive unit',go:'sw|0',k:'auto manual',p:[7,10]},{n:'Z, zoom',what:'M for the zoom ring by hand, A for remote operation.',opts:'M, A',at:'Front of the drive unit',go:'sw|0',k:'auto manual',p:[7,10]},{n:'I, iris',what:'M for the iris ring by hand, A for automatic iris.',opts:'M, A',at:'Front of the drive unit',go:'sw|0',k:'auto manual',p:[7,11]}]}];
const EX=[{id:'hood',n:'Without hood'},{id:'cap',n:'Open I.G. cover'}];
Guide({title:'Canon KJ13x6B',maker:'Canon',example:'set the shuttle shot',
 intro:'Wide-angle B4 zoom lens, 6 to 78 mm, for 2/3-inch HD broadcast cameras. Pick the version, turn the model, tap a ring, button or connector to read what it does.',
 manual:{url:UM,name:'KJ13x6B Operation Manual “Lens” (PDF)',date:'BT1-D024-B, 2025',page:p=>UM+'#page='+p,label:p=>'p. '+p},
 sources:[{n:'Canon broadcast lens brochure 2024 and 2025, with a small photo and the specifications of the KRSD (PDF)',url:'https://asia.canon/media/document/2024/05/21/269b3cd14239416fb22385cbf8f7d86a_BCTV+Brochure+-+2024+%26+2025.pdf'},{n:'Dealer page with the photo used for the colours',url:'https://www.adorama.com/cakj13x6bkts.html'}],
 models:[{id:'krsd',n:'KRSD, hand grip',over:{extras:[...EX,{id:'strap',n:'Without hand strap'}],menus:{...frame('krsd'),tabs:dip}}},{id:'kts',n:'KTS, remote control',over:{extras:EX,menus:{...frame('kts'),tabs:sel}}}],
 dist:20,center:[0,-.3,0],floor:-5.3,
 views:{front:{n:'Front',az:38,el:14,d:21.5,t:[-1,-.3,.4]},scale:{n:'Scale side',az:90,el:2},rear:{n:'Rear',az:180,el:4,d:16},drive:{n:'Drive unit side',az:-90,el:4},top:{n:'Top',az:180,el:84,d:23},under:{n:'Underside',az:0,el:-84,d:23},open:{n:'Rear, at an angle',az:-145,el:32}},
 groups:[{id:'top',n:'Top and front of the drive unit',zoom:7},{id:'front2',n:'A/M switches',zoom:6},{id:'rear',n:'Recording and shuttle shot',zoom:6},{id:'conn',n:'Zoom knob and cables',zoom:7},{id:'ring',n:'Rings on the lens',zoom:9},{id:'back',n:'Macro, back focus and mount',zoom:7},{id:'front',n:'Front and hood',zoom:10},{id:'unit',n:'Drive unit',zoom:9}],
 extras:EX,
 tasks:[
 {n:'Put the lens on the camera',say:'mount, attach, b4, bayonet, lens monteren, objectief plaatsen',steps:['Switch the camera off and put it level.','Turn the bayonet ring of the camera counterclockwise, seen from the lens, and take off both dust caps.','Line up the locating pin with the slot on the camera mount and put the lens in.','Turn the bayonet ring clockwise until the lens is firmly in place.','Plug the power and iris cable into the camera.','Switch the camera on. The lens gets its power from it.'],c:['mount','pin','cable','camc'],p:[9]},
 {n:'Connect the remote controller',say:'remote control, control cable, afstandsbediening aansluiten',steps:['Plug the CAM. cable into the camera and the CONT. cable into the remote controller.','Set the F, Z and I switches to A.'],c:['contc','camc','swf','swz','swi'],p:[7,9],m:K},
 {n:'Put the hood on',say:'sun shade, zonnekap, tegenlicht',steps:['Take off the lens cap.','Fit the hood on the front of the barrel.','Line up the index marks.','Turn the hood lock knob clockwise until the hood is tight.'],c:['hood','hoodknob'],p:[8]},
 {n:'Set the back focus',say:'flange back, fb, zoom loses focus, out of focus when zooming, onscherp bij uitzoomen, backfocus',steps:['Choose an object with sharp contrast, about 1 to 3 m away.','Open the iris fully.','Zoom in all the way with the zoom ring and focus with the focus ring.','Zoom out all the way.','Loosen the lock screw and turn the back focus ring until the object is sharp.','Repeat from zooming in, a few times, until it is sharp at both ends.','Tighten the lock screw.'],c:['fbring','fblock','iris','zoomring','focus'],p:[10]},
 {n:'Work the lens by hand',say:'manual mode, all manual, handmatig bedienen',steps:['Set the F, Z and I switches at the front to M.','Turn the focus, zoom and iris rings.'],c:['swf','swz','swi','focus','zoomring','iris'],p:[10],m:K},
 {n:'Zoom with the motor',say:'servo zoom, rocker, zoomen met motor',steps:['Turn the ZOOM knob to SERVO.','Press T on the rocker to zoom in, W to zoom out. Press further to zoom faster.'],c:['zoomk','rocker'],p:[12],m:R},
 {n:'Zoom by hand',say:'manual zoom, crash zoom, snap zoom, handmatig zoomen',steps:['Turn the ZOOM knob to MANU. On SERVO, forcing the ring can damage the lens.','Turn the zoom ring, or use the zoom lever.'],c:['zoomk','zoomring','zoomlever'],p:[12],m:R},
 {n:'Fix an uneven slow zoom',say:'zoom jerky, slow zoom unstable, schokkerige zoom, zoom hapert',steps:['Zoom in and out about 10 to 100 times, with the rocker pressed all the way.'],c:['rocker'],p:[12],m:R},
 {n:'Store a zoom position for the shuttle shot',say:'zoom memory, preset, memo, zoomstand opslaan',steps:['Zoom to the position.','Hold MEMO and press Shtl.'],c:['memo','shtl'],go:'dip|1',p:[13],m:R},
 {n:'Jump to a zoom position and back',say:'shuttle shot, set the shuttle shot, snap zoom, snel inzoomen',steps:['Store the position first with MEMO and Shtl.','Hold Shtl: the lens zooms there at top speed and stays.','Let go: it zooms back to where it was.'],c:['shtl','memo'],go:'dip|1',p:[13],m:R},
 {n:'Give the shuttle shot to RET or VTR',say:'assign button, dip switch, knop programmeren',steps:['Turn over the rubber cover at the front of the drive unit.','Set DIP switch 2 to ON for the RET button, or switch 3 to ON for the VTR button.','Put the cover back.'],c:['dip','capk','ret','vtr'],go:'dip|2',p:[14],m:R},
 {n:'Switch the shuttle shot off',say:'disable shuttle, uitschakelen',steps:['Turn over the rubber cover at the front of the drive unit.','Set DIP switch 1 to OFF.','Put the cover back.'],c:['dip','capk'],go:'dip|1',p:[14],m:R},
 {n:'Focus',say:'sharp, focusing, scherpstellen',steps:['Turn the focus ring. Seen from the camera, clockwise is nearer and counterclockwise is farther.','On the KTS, set the F switch to M first.'],c:['focus','swf'],p:[10,15]},
 {n:'Let the camera set the iris',say:'auto iris, automatic exposure, automatisch diafragma',steps:['Put the A/M switch on A.','Check that the power and iris cable is in the camera.'],c:['am','cable'],p:[9,16],m:R},
 {n:'Set the iris by hand',say:'aperture, brighter, darker, exposure, diafragma, belichting, manual iris',steps:['Put the A/M switch on M.','Turn the iris ring: counterclockwise, seen from the camera, opens it.','Hold the IRIS button if you want automatic iris for a moment.'],c:['am','iris','irisb'],p:[16],m:R},
 {n:'Stop the iris from hunting',say:'iris pumping, iris gain, iris nervous, diafragma pompt',steps:['Turn over or take off the I.G. cover.','Set the iris to automatic (A).','Turn the trimmer with a small screwdriver: counterclockwise is less sensitive, clockwise is more.','Watch the iris ring and stop where it no longer moves back and forth.','Put the cover back.'],c:['ig','capk','am','swi'],p:[11]},
 {n:'Shoot something very close',say:'macro, close-up, dichtbij filmen',steps:['Zoom out to the widest angle.','Hold the M button and turn the macro ring clockwise, seen from the camera, until the object is sharp. It can be as close as 10 mm.'],c:['macrobtn','macroring','zoomring'],p:[17]},
 {n:'Shift focus from near to far while you zoom',say:'multi-point focus, rack focus, focus pull, scherpte verleggen',steps:['Zoom in on the far object and focus with the focus ring.','Zoom out to the near object and focus with the macro ring.','Zoom in on the far object again without touching the macro ring, and focus again with the focus ring.','Now the focus moves from near to far when you zoom in.'],c:['macroring','macrobtn','focus','zoomring'],p:[18]},
 {n:'Record from the lens',say:'rec, start stop, opnemen',steps:['Press VTR to start the recorder. Press it again to stop.'],c:['vtr'],p:[18],m:R},
 {n:'See the return picture',say:'program return, ret, uitzendbeeld bekijken',steps:['Hold RET. The viewfinder shows the picture that is on air or being recorded, through the camera control system.'],c:['ret'],p:[18],m:R},
 {n:'Clean the front glass',say:'dust, fingerprint, lens schoonmaken',steps:['Unplug the cable and take the lens off the camera.','Blow the dust off, or use a soft lens brush.','Wipe marks off gently, from the middle outwards in a spiral, with a clean cotton cloth and commercial lens cleaning fluid, or with lens paper.'],c:['front'],p:[4]}
 ],
 controls:window.CKJ13_CONTROLS,
 menus:{...frame('krsd'),tabs:dip},
 gaps:[
 'The size drawings show the outlines from the side, the rear and the front. How deep the glass lies, how the parts behind the drive unit are shaped and how round the corners are is judged by eye.',
 {t:'The motor housing between the grip and the lens is partly hidden in every drawing, so it is built plain. The strap follows the sketches on p. 6, without its size.',m:R},
 {t:'The connector for a zoom controller is only shown with its cap on. Its contacts are not given, so the cap stays on.',m:R},
 {t:'The colours of the KTS are not known: only a photo of the KRSD was found. The model uses the same colours.',m:K},
 {t:'The three switches are not drawn in the size drawing, only their window. Their shape follows the small sketches on p. 10 and p. 11. The manual does not give their factory setting.',m:K},
 {t:'The manual gives the factory setting of the DIP switches, but not of the ZOOM knob and the A/M switch. The practice panel starts them on SERVO and A.',m:R},
 'Not given in the manual: how far the macro ring turns, the contacts of the plugs and the length of the cables. On the model the cables are short.',
 {t:'The end of the cable of the KRSD is not pictured. The model uses the plug that p. 7 shows for the same cable of the KTS.',m:R},
 'The manual gives the lens cap, the hood cap and the dust cap only as small sketches. They are left out.',
 'The position of the rings on the model at the start is that of the drawings: tele, far and open.'
 ],
 modelNote:'Built from the size drawings in the manual, p. 21 and 22. Rings, scales, buttons and print were measured there. The finish follows a photo of the KRSD. The maker’s name is left out.',
 build:(k,m)=>window.CKJ13_BUILD(k,m&&m.id||m||'krsd')});}
