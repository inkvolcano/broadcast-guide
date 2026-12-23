/* Menus of the JVC DT-3D24G1, from JVC's instructions LCT2655-001A-H (36 pages, PDF page = printed page).
   n name, p page, what, w note, o values, d value in the figures of pages 14 and 18. The manual pictures only four menu pages; a setting without d starts empty.
   s submenu, a action, fix can't be changed. */
const URL0='https://manuals.jvckenwood.com/download/files/LCT2655-001A-H.pdf',OFF=0;
const rng=(a,b,s=1)=>{const l=[];for(let i=a;i<=b;i+=s)l.push(i);return l},sg=(n,l=2)=>(n<0?'-':n>0?'+':'')+String(Math.abs(n)).padStart(l,'0');
const STY=['OFF','LINE','HALF','HALF+L','BLK.','BLK.+L'],ASP=['4:3','14:9','13:9','2.35:1','1.85:1','1.66:1'],SAFE=rng(80,100).map(x=>x+'%'),OO=['OFF','ON'],F3=['LbL-RL','LbL-LR','SbS-HD-LR','SbS-HD-RL','SbS-SD-LR','SbS-SD-RL'];
const PINF=['- - -','TALLY SEL','SDI 1/L','SDI 2/R','DVI','3D','MIX','3D FORMAT','3G-B.DS','DUAL LINK','MARKER','FRAME','C.MARKER','MARK.SEL','ASPECT','1:1','STATUS','L.METER','TIME CODE','SOURCE ID','PARA.WFM','PARA.VS','BAL.WFM','BAL.VS','COLOR OFF','SCR CHECK','I/P MODE','MUTING','DIMMER'];
const sub=(of,p)=>({n:'sub menu',p,a:'sub',what:`Shows the items of ${of} one by one in a small display, so you can adjust them while you see the whole picture.`}),reset=(of,p)=>({n:'reset',p,a:'reset',what:`Puts every item of ${of} back to its default.`});
const styT='OFF hides it. LINE draws the outline. HALF dims the part outside it, and HALF+L adds the outline. BLK. makes that part black, and BLK.+L adds the outline.',EACH='Kept for each input.',NOMIX='Works while MIX is off.';
const fmtT='LbL is line by line, with the right (RL) or the left (LR) image on the first line. SbS-HD is side by side, squeezed to half width. SbS-SD is side by side without squeezing. LR has the left image on the left.';
const MENU=[
{n:'MAIN MENU',p:18,what:'Press MENU to open it.',s:[
 {n:'PICTURE FUNCTION',p:19,what:'Settings for the picture quality.',s:[
  {n:'APERTURE',p:19,o:OO,what:'Switches the sharpening on or off. APERTURE LEVEL sets how strong it is.',w:EACH},
  {n:'APERTURE LEVEL',p:19,o:rng(1,10).map(x=>String(x).padStart(2,'0')),what:'Sets how strong the sharpening is.',w:EACH},
  {n:'I/P MODE',p:19,o:['NORMAL','CINEMA','FIELD'],what:'Picks the mode that suits the picture.'},sub('PICTURE FUNCTION',19),reset('PICTURE FUNCTION',19)]},
 {n:'BACK LIGHT',p:19,o:rng(-20,20).map(x=>sg(x)),d:'00',what:'Sets the brightness of the display.'},
 {n:'3G SDI LEVEL B',p:19,o:['DS1','DS2'],d:'DS1',what:'Picks one of the two pictures in a 3G SDI Level B signal.',w:'It does nothing for a 3G SDI Level B dual link signal.'},
 {n:'SDI DUAL LINK',p:19,o:OO,d:'OFF',what:'Uses SDI IN 1/L and IN 2/R together for one dual link signal.',w:'Set it to OFF for any other SDI signal. At ON the status display shows DUAL LINK.'},
 {n:'3D SETTING',p:19,what:'Settings for 3D pictures.',s:[
  {n:'SDI FORMAT 1',p:[19,13],o:F3,what:'The first choice for the 3D format of an SDI signal. '+fmtT,w:NOMIX+' SELECT switches between format 1 and 2 in 3D mode.'},
  {n:'SDI FORMAT 2',p:[19,13],o:F3,what:'The second choice for the 3D format of an SDI signal. '+fmtT,w:NOMIX},
  {n:'DVI FORMAT 1',p:[19,13],o:F3,what:'The first choice for the 3D format of the DVI signal. '+fmtT,w:NOMIX+' SELECT switches between format 1 and 2 in 3D mode.'},
  {n:'DVI FORMAT 2',p:[19,13],o:F3,what:'The second choice for the 3D format of the DVI signal. '+fmtT,w:NOMIX},
  {n:'SINGLE IMAGE',p:19,o:['OFF','LEFT','RIGHT'],what:'Shows both images in 3D mode (OFF), or only the left or the right one.',w:NOMIX},
  {n:'FRAME SYNC.',p:19,o:OO,what:'Locks the signal of SDI IN 2/R to the one of SDI IN 1/L in MIX mode. ON shows the picture one frame later.',w:'It can not correct the time of the signals. For exact 3D, genlock the cameras and keep it at OFF.'},
  {n:'FAR LIMIT',p:[19,16],o:rng(1,40).map(x=>'-'+(x/10).toFixed(1)+'%'),what:'The limit for depth behind the screen. Beyond it the lines of the 3D cursor change colour.'},
  {n:'NEAR LIMIT',p:[19,16],o:rng(1,20).map(x=>sg(x)+'%'),what:'The limit for objects that come out of the screen. Beyond it the lines of the 3D cursor change colour.'},
  {n:'L. INTENSITY',p:[19,17],o:['HIGH','LOW'],what:'The brightness of the lines in the camera assist functions and the 3D cursor. At LOW you can see through the grid.'}]},
 {n:'ASPECT',p:20,o:['4:3','16:9'],d:'4:3',what:'Sets the shape of the picture.',w:'It does nothing in 1:1 mode.'},
 {n:'MARKER',p:20,what:'Settings for the markers. The monitor keeps these for each input.',pages:7,s:[
  {n:'AREA MARKER',p:20,o:STY,d:'OFF',what:'Shows which part of the picture stays in another shape. '+styT,w:'The MARKER button shows and hides it. Only for a 16:9 picture.'},
  {n:'MARKER ASPECT',p:20,o:ASP,d:'4:3',what:'The shape of the area marker.'},
  {n:'SAFETY MARKER',p:20,o:STY,d:'OFF',what:'Shows the safe area. '+styT,w:'The MARKER button shows and hides it.'},
  {n:'SAFETY AREA',p:20,o:SAFE,d:'80%',what:'The size of the safe area.'},
  {n:'FRAME',p:20,o:OO,d:'OFF',what:'Shows a frame around the area of the chosen shape.'},
  {n:'CENTER MARKER',p:20,o:OO,d:'OFF',what:'Marks the centre of the picture.'},
  {n:'LINE BRIGHTNESS',p:20,o:['HIGH','LOW'],d:'HIGH',what:'The brightness of the marker lines.'},
  {n:'R-AREA MARKER',p:20,o:STY,what:'The area marker for external control. MARK.SEL on the MAKE/TRIGGER terminal picks this set.'},
  {n:'R-MARKER ASPECT',p:20,o:ASP,what:'The shape of the area marker for external control.'},
  {n:'R-SAFETY MARKER',p:20,o:STY,what:'The safety marker for external control.'},
  {n:'R-SAFETY AREA',p:20,o:SAFE,what:'The size of the safe area for external control.'}]},
 {n:'AUDIO SETTING',p:21,what:'Settings for the sound and the level meter.',s:[
  {n:'BALANCE',p:[21,9],o:['L5','L4','L3','L2','L1','0','R1','R2','R3','R4','R5'],what:'Sets the balance between the left and right speaker.',w:'Changing it also ends muting.'},
  {n:'E.AUDIO GROUP',p:[21,10],o:['1G','2G','1-2G','3G','1-3G'],what:'Picks which embedded channels you can choose from. Each group (G) has four channels, so 1G is 1 to 4 and 1-3G is all 12.',w:EACH+' Pick the channel itself with the left or right arrow while no menu shows. In MIX mode only SDI 1/L counts.'},
  {n:'LEVEL METER SETTING',p:21,what:'Sets how the level meter looks.',s:[
   {n:'LEVEL METER ch',p:21,o:['OFF','LINE','DIVIDE'],what:'Shows the level meter and places its channels. LINE puts 1 to 6 on the left and 7 to 12 on the right. DIVIDE puts the odd channels on the left and the even ones on the right.'},
   {n:'BAR TYPE',p:21,o:['3COLORS','W.100'],what:'3COLORS shows green, yellow and red by level. W.100 is white.',w:'With no sound the meter is white in 3COLORS and grey in W.100.'},
   {n:'REFERENCE LEVEL',p:21,o:['-20dB','-18dB'],what:'The standard level that is marked on the meter.'},
   {n:'OVER LEVEL',p:21,o:['-10dB','-8dB','-6dB','-4dB','-2dB'],what:'From this level up the meter is red.'},
   {n:'BAR BRIGHTNESS',p:21,o:['LOW','HIGH'],what:'The brightness of the meter.'},
   {n:'PEAK HOLD',p:21,o:OO,what:'Holds the highest level on the meter for a while.'}]}]},
 {n:'SCOPE SETTING',p:22,what:'Settings for the waveform monitor and the vectorscope.',s:[
  {n:'GAIN',p:22,o:rng(-10,10).map(x=>sg(x)),what:'Sets the input gain of the scope.'},
  {n:'SIZE',p:22,nomix:1,o:['NORMAL','LARGE'],what:'The size of the scope window. LARGE always shows it in the centre.',w:'Not on the menu in MIX mode or with camera assist on.'},
  {n:'POSITION',p:22,o:['1','2','3','4'],what:'The corner for the scope: 1 lower right, 2 lower left, 3 upper left, 4 upper right.'},
  {n:'TRANSPARENT',p:22,nomix:1,o:['ON','OFF'],what:'Lets the picture show through the window.',w:'Not on the menu in MIX mode or with camera assist on.'},
  {n:'AUTO OFF',p:22,o:['ON','OFF'],what:'Closes the window by itself after 15 minutes.'},
  {n:'WAVE DISPLAY',p:22,o:['Y','Pb','Pr'],what:'Picks the part of the signal for the waveform. These are the values for an HD signal. SD has Y, Cb and Cr, and RGB has R, G and B.'},
  {n:'WAVE FILTER',p:22,o:['FLAT','LOWPASS'],what:'Puts a low-pass filter over the waveform. FLAT is no filter.'},
  {n:'WAVE OVER LEVEL',p:22,nomix:1,what:'Marks the parts of the waveform that are too high.',w:'Not on the menu in MIX mode or with camera assist on.',s:[
   {n:'MARKING',p:22,o:OO,what:'Makes the waveform red above the level in LEVEL.'},
   {n:'LEVEL',p:22,o:rng(70,109).map(x=>String(x).padStart(3,'0')),what:'The level from which the waveform is red.'}]}]},
 {n:'SYNC FUNCTION',p:22,what:'Settings for a missing signal and for the delay of the picture.',s:[
  {n:'NO SYNC ACTION',p:22,o:['OFF','STANDBY','P.SAVE','GRAY B.'],what:'What the screen does when no signal comes in. STANDBY switches the monitor to standby. P.SAVE switches the backlight off. GRAY B. shows grey and halves the power of the backlight.',w:'In the U.S.A. this is P.SAVE at first.'},
  {n:'DELAY TIME',p:22,o:['30sec.','5min.','15min.'],what:'How long the monitor waits before NO SYNC ACTION starts.',w:'In the U.S.A. this is 15min. at first.'},
  {n:'LOW LATENCY',p:22,o:['ON','OFF'],what:'Shows the picture with less delay.',w:'If the picture is not steady, set it to OFF.'}]}]},
{n:'SET-UP MENU',p:18,what:'Hold the down arrow and press the left arrow to open it.',s:[
 {n:'FUNCTION SETTING',p:23,what:'Settings for the small display, the tally lamp, 4:3 pictures and the button lamps.',s:[
  {n:'sub menu POSI.',p:23,o:['LOWER1','UPPER1','LOWER2','UPPER2'],what:'Where a sub menu shows. LOWER1 and UPPER1 also show an adjustment bar.'},
  {n:'TALLY SELECT',p:23,o:['GREEN','RED'],what:'Picks the colour of the tally lamp.'},
  {n:'SD4:3 LARGE',p:23,o:OO,what:'The size of a 4:3 picture. OFF fits its height to the number of pixels. ON fits its width to the screen.',w:'At ON the markers do not show with a 4:3 signal.'},
  {n:'DIMMER',p:23,o:['NORMAL','DARK'],what:'The brightness of the button lamps.'}]},
 {n:'PICTURE SUB ADJ.',p:23,what:'Sets the standard level of the three picture knobs.',s:[...[['CONTRAST','CO'],['BRIGHT','BR'],['CHROMA','CH']].map(([n,ic])=>({n,ic,p:23,o:rng(-20,20).map(x=>sg(x)),what:`The standard level that the ${n} knob starts from.`,w:EACH})),sub('PICTURE SUB ADJ.',23),reset('PICTURE SUB ADJ.',23)]},
 {n:'H POSITION ADJ.',p:23,what:'Sets the centre of side-by-side pictures.',s:[
  {n:'3D H POSITION',p:[23,13],o:rng(-32,31).map(x=>sg(x,3)),what:'Moves the image sideways. A centre line shows while you adjust it.',w:'It works with 3D on and MIX off.'},sub('H POSITION ADJ.',23),reset('H POSITION ADJ.',23)]},
 {n:'WHITE BALANCE SET.',p:23,what:'Picks the gamma and the colour temperature, and adjusts red, green and blue.',s:[
  {n:'GAMMA',p:23,o:['2.2','2.35','2.45','2.6'],what:'Picks the gamma value.'},
  {n:'COLOR TEMP.',p:23,o:['9300K','6500K','USER'],what:'Picks the colour temperature of white.',w:'The monitor corrects it when 3D is on.'},
  ...['DRIVE','CUT OFF'].flatMap((k,q)=>['R','G','B'].map((c,i)=>({n:c+' '+k,p:23,free:1,what:(q?'Moves the cutoff point of ':'Sets the drive level of ')+['red','green','blue'][i]+'.',w:'From MIN over 000 to MAX in 256 steps. Kept for each colour temperature.'}))),
  sub('WHITE BALANCE SET.',23),{...reset('WHITE BALANCE SET.',23),what:'Puts the drive levels and cutoff points of the chosen colour temperature back to their defaults.'}]},
 {n:'REMOTE SETTING',p:[24,26],what:'Settings for external control.',s:[
  {n:'SERIAL TYPE',p:[24,26],o:['RS232C','RS485'],what:'Picks the connector for serial control.',w:'In a chain, pick RS485 on every monitor that is not connected to the computer itself.'},{n:'PARALLEL TYPE',p:[24,26],o:['MAKE','TRIGGER','SET'],what:'MAKE needs a contact that stays closed. TRIGGER needs a short pulse of about one second. SET lets you give the pins their jobs.'},
  ...[1,2,3,4,5].map(i=>({n:'PIN'+i,p:[24,27],o:PINF,pin:1,what:`The job of pin ${i} of the MAKE/TRIGGER terminal.`,w:'Set PARALLEL TYPE to SET first. Two pins can not have the same job.'})),
  ...[['PIN6','TALLY'],['PIN7','ENABLE'],['PIN8','GND']].map(([n,v])=>({n,p:[24,26],o:[v],d:v,fix:1,what:{TALLY:'Switches the tally lamp. This pin has a fixed job.',ENABLE:'Connect it to pin 8 to make external control work. This pin has a fixed job.',GND:'The ground for the other pins.'}[v]}))]},
 {n:'INFORMATION',p:24,what:'Settings for the readings on the screen.',s:[
  {n:'POSITION',p:[24,10],o:['UPPER','LOWER'],what:'Shows the readings and the level meter at the top or the bottom.'},
  {n:'SOURCE ID',p:[24,10],o:['OFF','ON','AUTO'],what:'Shows the name of the source. At AUTO the name takes the colour of the tally lamp while it is lit.'},
  {n:'CHARACTER SET.',p:24,a:'chars',what:'Gives each input a name of up to 10 characters.',w:'Up and down change the character. Right goes to the next one. MENU stores the name.'},
  {n:'STATUS DISPLAY',p:[24,11],o:['AUTO','OFF','ON'],what:'Shows the signal format and muting for about 3 seconds. At ON the signal format stays on the screen.'},
  {n:'TIME CODE',p:24,o:['VITC','LTC','D-VITC'],what:'Picks the type of time code to show.'},
  {n:'CRC ERROR',p:[24,10],o:OO,what:'Shows errors in the HD SDI signal. A red square means an error.'},
  {n:'SUB HOUR METER',p:24,a:'info',what:'Shows the hours of use. You can set it back to 0.'},{n:'MODEL',p:24,a:'model',what:'Shows the model name.'},{n:'VERSION',p:24,a:'info',what:'Shows the version of the monitor.'},{n:'HOUR METER',p:24,a:'info',what:'Shows the total hours of use. You can not reset it.'}]},
 {n:'CONTROL LOCK',p:25,o:['OFF','VOL.LOCK','ALL LOCK'],d:'OFF',what:'Locks the front panel. VOL.LOCK locks the volume and picture knobs. ALL LOCK locks everything except the power button and the way to this setting.',w:'A locked button shows Control lock on! on the screen.'},
 {n:'DVI INPUT SEL.',p:25,o:['AUTO','COMPO.','RGB','PC'],d:'AUTO',what:'Picks the type of signal on the DVI-D terminal. JVC advises AUTO. Pick another one if the picture is wrong.'},
 {n:'SDI FORMAT',p:25,o:['AUTO','MS1YCbCr','MS2YCbCr','MS3YCbCr','MS4YCbCr','MS2 RGB','MS3 RGB','3G-B-DS'],d:'AUTO',what:'Picks the format of a 3G SDI or dual link signal. JVC advises AUTO.',w:'With another choice, the status display shows an M.'},
 {n:'all reset',p:25,a:'reset',ic:'reset',what:'Puts every setting back to its default. The monitor then goes to standby and comes back on. On DC power it stays in standby.',w:'The hour meter and the knobs do not change.'}]},
{n:'CAMERA ASSIST MENU',p:14,what:'Press CAMERA ASSIST to open and close it. It helps to line up the two cameras of a 3D rig, and needs an SDI input with a left and a right image.',s:[
 {n:'RIG SETTING',p:14,o:['OFF','R-H-MIRROR','R-V-MIRROR','L-H-MIRROR','L-V-MIRROR','R-ROTATION','L-ROTATION'],d:'OFF',what:'Turns or flips the image of one camera, for a rig with a half mirror. R is SDI IN 2/R and L is SDI IN 1/L. H-MIRROR flips left and right, V-MIRROR flips top and bottom, and ROTATION turns the image by 180 degrees.',w:'V-MIRROR and ROTATION delay both images by 2 frames. The setting stays when you close the menu.'},
 {n:'SPLIT',p:15,a:'view',v3:'split',what:'Shows the left image on the left of a line, and the right image on the right of it.',w:'POSITION moves the line. PUSH SEL. picks the vertical or the horizontal line.'},
 {n:'LR SEQ.',p:15,a:'view',v3:'seq',what:'Shows the left and the right image in turn, half a second each. A white mark at the top left means left, at the top right means right.',w:'POSITION moves the horizontal line.'},
 {n:'R SHIFT',p:15,a:'view',v3:'shift',what:'Lays both images over each other. POSITION moves the right one sideways, so you can see how far they differ.',w:'Look at it with the 3D glasses. The scopes do not show here.'},
 {n:'ANAGLYPH',p:15,a:'view',v3:'ana',what:'Lays both images over each other in red and blue. POSITION moves the right one sideways.',w:'The scopes and the time code do not show here.'},
 {n:'INDIVIDUAL',p:15,a:'view',v3:'ind',what:'Shows only the left or only the right image. SELECT changes between them. A white mark at the top left or right tells you which one it is.',w:'POSITION moves the horizontal line.'},
 {n:'LR SWAP',p:15,o:OO,d:'OFF',what:'Exchanges the left and the right image, so you do not need to swap the cables.',w:'The setting stays when you close the menu.'}]}];
const key=i=>i.n,optT=i=>{const o=i.o;if(i.free||!o)return '';return o.length>12&&!i.pin?o[0]+' to '+o.at(-1):o.join(', ')};
function menuTabs(){return MENU.map(t=>{const out=[],walk=(l,path)=>{for(const i of l){out.push({n:i.n,at:path.length>1?path.slice(1).join(' > '):'',what:i.what,p:i.p,warn:i.w,opts:optT(i),go:[...path,key(i)].join('>')});if(i.s)walk(i.s,[...path,key(i)])}};walk(t.s,[key(t)]);return {n:t.n,what:t.what,p:t.p,items:out}})}
