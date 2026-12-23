/* Settings of the Video Assist. One list for the practice screen and for the list on the page.
 VA_PLAIN: settings that the manual describes but does not picture. They stand below the practice screen, not on it.
 at = where: overlay name, or tab + page ('' = any page without a picture). r = choices, info = text only, act = button. */
const VA_PLAIN=[
 {at:'focus',n:'Focus assist',key:'focus',r:[['On',1],['Off',0]],p:[13]},{at:'focus',n:'Sensitivity',key:'fl',r:[['Low',0],['Medium',1],['High',2]],p:[13],what:'Low or medium suits pictures with much detail and contrast. High suits soft pictures with little contrast. On the screen you use the arrows or the slider.'},
 {at:'grid',n:'Grids',key:'grid',r:[['On',1],['Off',0]],p:[15]},{at:'grid',n:'Thirds',key:'g3',r:[['On',1],['Off',0]],p:[15]},{at:'grid',n:'Crosshairs',key:'gx',r:[['On',1],['Off',0]],p:[15],what:'Cannot be used together with the center dot.'},{at:'grid',n:'Center dot',key:'gc',r:[['On',1],['Off',0]],p:[15],what:'Cannot be used together with the crosshairs.'},
 {at:'sat',n:'Saturation',key:'sat',r:[['Less','-'],['More','+']],p:[16],what:'On the screen this is a slider. It only changes the picture on the screen, not the recording.'},
 {at:'gear',n:'Scope brightness',key:'scb',r:[['Less','-'],['More','+']],p:[24]},{at:'gear',n:'Background opacity',key:'sco',r:[['Less','-'],['More','+']],p:[24]},
 {at:'record',n:'Codec quality',q:1,p:[18,19],what:'The names come from the table of codecs in the manual.'},
 {at:'record',n:'Trigger record',key:'trig',r:['None','Video start/stop','Timecode run'],p:[21],what:'Starts and stops recording by itself: with the record button of the camera, or while the timecode runs. This one is on page 2 of the tab.'},
 {at:'record',n:'If card drops frame',key:'drop',r:['Stop recording','Alert'],p:[33],what:'What happens when the card or drive is too slow. Alert shows an exclamation mark in the lower right corner and keeps recording.'},
 {at:'record',n:'Apply LUT in file',key:'lutf',g:1,r:['On','Off'],p:[33],what:'With Blackmagic RAW: stores the chosen LUT in the file. It can be turned off later.'},
 {at:'monitor',n:'LCD screen rotation',key:'rot',r:['Auto','None','180º'],p:[34],what:'Auto turns the picture when you turn the unit. None locks it. 180º is for a unit mounted upside down.'},
 {at:'monitor',n:'Anamorphic de-squeeze',key:'ana',r:['Off','1.33x','1.5x','1.66x','2x'],p:[34],what:'Shows the picture of an anamorphic lens in the right shape. Pick the squeeze factor of the lens.'},
 {at:'monitor',n:'Focus lines',key:'fst',r:['Colored lines','Peak'],p:[14],what:'The line color can be changed too. The manual does not list the colors. This copy uses red.'},
 {at:'audio',n:'Recorded audio channels',info:'2 to 16 channels',p:[34],what:'How many channels of sound are recorded.'},
 {at:'audio',n:'XLR 1',key:'xl1',s:1,r:['XLR Line','XLR Mic'],p:[32],what:'Line for a mixer and most other audio equipment, mic for a microphone.'},{at:'audio',n:'XLR 2',key:'xl2',s:1,r:['XLR Line','XLR Mic'],p:[32]},
 {at:'audio',n:'Record XLR inputs to',s:1,info:'A pair of channels, for example 7-8, or none',p:[32],what:'On 12G models, none keeps the sound of the SDI or HDMI input. On 3G models you select video for that.'},
 {at:'audio',n:'Pad XLR',key:'pad',s:1,r:['On','Off'],p:[33],what:'On lowers the level a little, for very loud places.'},
 {at:'audio',n:'Phantom power',key:'ph',s:1,r:['On','Off'],p:[33],what:'Power for microphones without their own supply.',warn:'Keep it off with microphones that run on a battery. Some can be damaged.'},
 {at:'setup',n:'Timecode input: External',key:'tcin',s:1,r:['External'],p:[22],what:'Takes the timecode from an XLR input. The picture in the manual is of a 5″ model, which does not have this choice.'},
 {at:'setup',n:'Video assist name',key:'name',t:1,p:[35],what:'Helps when you use more than one.'},
 {at:'setup',n:'Language',key:'lang',r:['English','Chinese','Japanese','Korean','Spanish','German','French','Russian','Italian','Portuguese','Turkish','Polish','Ukrainian'],p:[35],what:'Tap Update after you pick one.'},
 {at:'setup',n:'Date and time',info:'Tap the pen, change with the arrows, tap Save',p:[35],what:'Saved in every clip.'},
 {at:'setup',n:'Software version',info:'Only shown',p:[35]},
 {at:'setup',n:'Camera',key:'cam',t:1,p:[35],what:'One letter for the camera.'},
 {at:'setup',n:'Default standard',info:'A video standard from the list of the unit',p:[35,36],what:'A hint for when the unit cannot know the standard, for example with no input and clips of two standards on the card. It does not force anything.'},
 {at:'setup',n:'Tally light LED',key:'tally',r:['On','Off'],p:[36],what:'The red light on top that is lit while recording.'},
 {at:'setup',n:'LED brightness',key:'led',r:['Low','Medium','High'],p:[36]},
 {at:'setup',n:'Filename prefix',key:'pre',t:1,p:[36],what:'The first part of the name of recorded files.'},
 {at:'setup',n:'Timestamp file suffix',key:'suf',r:['On','Off'],p:[36],what:'Adds date and time to the file name. Off by default.'},
 {at:'setup',n:'Display histogram',key:'hist',r:['On','Off'],p:[36,11,28],what:'Shows a small histogram in the lower toolbar, in place of the skip buttons. Off by default.'},
 {at:'setup',n:'3G-SDI output',key:'lvl',r:['Level A','Level B'],p:[36],what:'Some equipment can only receive one of the two.'},
 {at:'setup',n:'Playback HDR format override',key:'hpb',g:1,r:['Auto','Rec.709','Rec.2020 SDR','HLG','ST2084 (300)','ST2084 (500)','ST2084 (800)','ST2084 (1000)','ST2084 (2000)','ST2084 (4000)'],p:[36,37],what:'For files with a wrong or missing HDR label. Auto follows the file. On the unit you use the arrows.'},
 {at:'setup',n:'Record HDR format override',key:'hrc',g:1,r:['Auto','Rec.709','Rec.2020 SDR','HLG','ST2084 (300)','ST2084 (500)','ST2084 (800)','ST2084 (1000)','ST2084 (2000)','ST2084 (4000)'],p:[36,37],what:'The same for the input and the recording.'},
 {at:'setup',n:'LCD white balance calibration',act:'wb',b:'Open the calibration screen',p:[37,38],what:'Sets the white of the screen with two grey fields. Reset goes back to the factory setting.'},
 {at:'setup',n:'Factory reset',act:'reset',b:'Reset',p:[37],what:'Sets everything back.',warn:'It also erases stored LUTs and presets. The unit asks you to confirm.'}];
const VA_HAS=(q,m)=>!(q.s&&!m.s7||q.g&&!m.g12);
/* the list on the page: tabs with settings. go opens the practice screen at the right place */
const VA_LIST=m=>{const I=(n,go,what,p,o)=>({n,go,what,p,...o}),pl=at=>VA_PLAIN.filter(q=>q.at==at&&VA_HAS(q,m)).map(q=>({n:q.n,at:'No picture in the manual',go:'plain:'+at,what:(q.what||'')+(q.warn?' Watch out: '+q.warn:''),opts:q.r&&q.r[0][0].length>1?q.r.map(x=>[x,'']):q.info?[[q.info,'']]:undefined,p:q.p})).map(q=>{if(!q.what)q.what=q.n+'.';if(!q.opts)delete q.opts;return q});
 const C=VA_CODECS(m);
 return[
 {n:'Main screen',p:[8,11,12],what:m.s7?'The bar at the top always stays in view. Swipe up or down to hide or show the lower bar.':'Swipe up or down to hide or show both bars.',items:[
  I('Record, play, stop','home','Round buttons at the bottom. Record starts a recording, stop ends it. Tap play again to repeat the clip, and once more to repeat all clips.',[8,10,11],{k:'opnemen afspelen loop'}),
  I('Skip and shuttle','home','Skip goes to the previous or next clip. Hold a skip button for fast forward and rewind, from x1/2 to x50.',[10],{k:'spoelen rewind'}),
  I('Timecode display','home','Tap it to change between timecode and a counter. It is red while recording.',[20]),
  I('Battery status','batt','Tap the battery icons for a large display. An icon turns red below 25%. With mains power it says AC.',[23],{k:'accu'}),
  I('Storage indicators','store','Slot number, name, a bar and the time that is left. Blue is the active card or drive, white is connected but not active, red is recording.',[29,30,31]),
  I('Audio meters and levels','audio',m.s7?'Tap the meters to set the speaker, the headphones and the two XLR inputs.':'Tap the meters to set the speaker and the headphones.',[31,32],{k:'volume gain'}),
  I('Zoom','zoom','Tap the picture twice for 2x, then pinch to change it. The outputs do not change.',[28],{k:'focus check vergroten'})]},
 {n:'Monitor overlays',p:[12,13],what:'Tap the frame icon at the top left. These only change the picture on the screen, not the recording.',items:[
  I('Zebra','ov:zebra','Lines over parts that are brighter than the level you set. At 100% they mark clipped parts.',[13],{k:'overexposed exposure belichting'}),
  I('Focus assist','ov:focus','Lines on the sharpest edges. Sensitivity: low, medium or high.',[13,14],{k:'peaking scherp'}),
  I('Frame guides','ov:guides','Shows another picture shape.',[14],{opts:VA_GUIDES.map(x=>[x,''])}),
  I('Grids','ov:grid','Thirds, crosshairs or a center dot. Thirds can be combined with one of the others.',[15]),
  I('False color','ov:false','Colors show the exposure: green is middle grey, pink is lighter skin, red is clipped, purple has lost its black detail.',[15,16]),
  I('Contrast','ov:con','The difference between bright and dark on the screen.',[16]),
  I('Brightness','ov:bri','How bright the screen is.'+(m.g12?' When the unit gets too hot, it dims the screen by itself.':''),m.g12?[16,17]:[16],{k:'nits sunlight zon'}),
  I('Saturation','ov:sat','How strong the colors on the screen are.',[16])]},
 {n:'Scopes',p:[23,24],what:'Tap the scopes icon at the top right. Video shows the picture without a scope.',items:[
  I('Waveform','sc:waveform','Brightness from left to right in the picture. Keep it between 0% and 100%.',[25]),I('Parade','sc:parade','The same for red, green and blue apart. Shows color casts.',[25,26]),
  I('Vector','sc:vector','Hue and saturation. Tap twice for 2x and again for 4x.',[26,27],{k:'vectorscope skin tone huid'}),I('Histogram','sc:histogram','Black at the left, white at the right.',[27,28]),
  I('Preview','sc:full','The small icon at the top right: the scope fills the screen, the picture becomes small.',[24]),I('Scope settings','gear','Brightness of the scope and how see-through its background is.',[24])]},
 {n:'Record tab',p:[12,17,18,33],what:'Settings icon, then RECORD. Two pages.',items:[
  I('Input','tab:record','The picture you see and record: SDI or HDMI.',[12,23],{opts:[['SDI',''],['HDMI','']],k:'source bron'}),
  I('Codec','tab:record','The kind of file.',[17,18,19],{opts:Object.keys(C).map(x=>[x,''])}),
  I('Codec quality','tab:record','Smaller files or better quality.',[17,18,19],{opts:Object.entries(C).map(([a,l])=>[a,l.join(', ')])}),
  ...pl('record').filter(q=>q.n!='Codec quality')]},
 {n:'Monitor tab',p:[13,33,34],what:'Settings icon, then MONITOR. Two pages.',items:[
  I('Clean feed','tab:monitor','Turns all overlays off at once.',[13]),I('Display 3D LUT','tab:monitor','Turns the chosen LUT on or off. You need to choose one first.',[33],{k:'look'}),
  I('Zebra, focus assist, frame guides, grid, false color','tab:monitor','Turn each overlay on or off.',[13]),I('Blue only','tab:monitor','Shows only the blue channel, in black and white. Makes noise easy to see.',[34],{k:'ruis'}),...pl('monitor')]},
 {n:'Audio tab',p:[32,34],what:'Settings icon, then AUDIO. Three pages.',items:[
  I('Monitor channels','tab:audio','Which channels you hear and see in the lower two meters.',[31,34]),I('Audio meters','tab:audio','VU shows the average, PPM holds the peaks. Reference level -18 or -20.',[34,35],{opts:[['VU (-18dBFS)',''],['VU (-20dBFS)',''],['PPM (-18dBFS)',''],['PPM (-20dBFS)','']]}),
  I('Speaker level','tab:audio','Volume of the speaker. It is silent while you record or watch the input.',[7,31,32],{k:'volume'}),I('Headphone level','tab:audio','Volume of the headphones.',[31],{k:'volume'}),...pl('audio')]},
 {n:'Setup tab',p:[21,22,35,36,37],what:'Settings icon, then SETUP. Four pages.',items:[
  I('Timecode input','tab:setup','Where the timecode comes from.',[21,22],{opts:[['Video Input','From the SDI or HDMI signal'],['Internal','Time of day'],...(m.s7?[['External','From an XLR input']]:[]),['Last Clip Regen','Goes on after the last clip'],['Preset','Starts at your own value']]}),
  I('Timecode preference','tab:setup','For 29.97 and 59.94 frames per second.',[22],{opts:[['Default','Follows the input'],['Drop Frame',''],['Non-Drop Frame','']]}),I('Timecode preset','tab:setup','Your own start value.',[22]),I('Timecode output','tab:setup','Which timecode goes out, and is shown at the top.',[22],{opts:[['Timeline',''],['Clip','']]}),...pl('setup')]},
 {n:'LUTs tab',p:[38,39],what:'Settings icon, then LUTS. A LUT changes the look on the screen, not the recorded picture.',items:[
  I('Choose a LUT','tab:luts','Tap a name, then the tick. A blue line shows the one in use.',[39]),I('Import or export a LUT','lutman','Tap the double arrow. A LUT is a .cube file.',[38],{opts:[['Import LUT',''],['Export Selected LUT','']]})]},
 {n:'Storage',p:[29,30,54,55],what:'Tap the storage indicators in the lower bar.',items:[
  I('Choose the card to record to','store','Tap the card.',[29]),I('Format a card','fmt:Card 1','Mac OS Extended (HFS+) is recommended. ExFAT also works on Windows without extra software. Formatting erases everything.',[54,55],{opts:[['Mac OS Extended',''],['exFAT','']],k:'wissen erase sd'}),
  ...(m.g12?[I('Drive list','drives','All drives on the USB-C port. Pick one and tap Use Drive.',[29,30],{k:'ssd usb'})]:[])]},
 {n:'Digital slate',p:[39,40],what:'Swipe from the far left edge of the screen.',items:[
  I('Clips: reel, scene, take','slate:clips','Goes with the next clip, or with the clip you are playing.',[39,40,41,42]),I('Scene editor','slate:scene','Scene 1 to 999, a letter for the shot, and the shot type.',[40,41],{opts:[['WS','Wide shot'],['MS','Medium shot'],['MCU','Medium close up'],['CU','Close up'],['BCU','Big close up'],['ECU','Extreme close up']]}),
  I('Take editor','slate:take','Take number, and a tag. A turns on automatic counting.',[41,42],{opts:[['PU','Pick up'],['VFX','Visual effects'],['SER','Series']]}),I('Project','slate:project','Project name, camera, director and camera operator.',[42,43]),I('Lens data','slate:lens','Lens type, iris, focal length, distance and filter.',[43])]}]};
