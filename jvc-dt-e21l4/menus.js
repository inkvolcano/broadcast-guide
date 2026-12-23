/* Menus of the JVC DT-E21L4 and DT-E17L4G, from JVC's instructions LCT2673-001A, pages 11 to 21. The PDF page is the printed page.
   n name, p page, what, w note, o values, d the value the manual's own figures show (pages 11 and 12), s submenu, fix can't be changed, a action.
   The manual marks no factory values, so a setting without d starts empty. */
const LINES=['Off','Line','Half','Half+Line'],ASP=['4:3','14:9','13:9','2.35:1','1.85:1','1.66:1'],OO=['Off','On'],GAM=['2.2','2.35','2.45','2.6'],KEL=['9300K','6500K','User'],COLS=['Command','Red','Green','Amber','Blue','Cyan','Magenta','White'];
const rng=(a,b,s=1)=>{const l=[];for(let i=a;i<=b;i+=s)l.push(i);return l},sg=n=>(n<0?'-':n>0?'+':'')+String(Math.abs(n)).padStart(2,'0');
/* channels on offer for each Embedded Audio Group, page 16 */
const four=g=>{const a=g*4-3;return [a,a+1,a+2,a+3].map(String)},pairs=g=>{const a=g*4-3;return [`${a}+${a+1}`,`${a+2}+${a+3}`]};
const CHG={'1G':[1],'2G':[2],'3G':[3],'4G':[4],'1-2G':[1,2],'1-3G':[1,2,3],'1-4G':[1,2,3,4]},CHOF=k=>{const g=CHG[k];return [...g.flatMap(four),...g.flatMap(pairs),...g.map(x=>x+'G'),...(g.length>1?['1-2G']:[]),...(g.length>2?['1-3G']:[]),...(g.length>3?['1-4G']:[])]};
const PINF=['---','Tally Color','Tally Type','Tally-L(R)','Tally-R(G)','SDI 1','SDI 2','HDMI','Component/RGB','Video','Area Marker','Safety Marker','Center Marker','Frame','Marker Select','Manual Aspect','1:1','Status','Level Meter','Time Code','Source ID','Color Off','Screens Check','I/P Mode','Muting','Dimmer'];
const FKEY=['---','Aperture','I/P Mode','Frame','Center Marker','Level Meter Display','Gamma','Color Temperature','CRC Error'];
const sub=(of,p)=>({n:'sub menu',p,a:'sub',what:`Shows the items of ${of} in a small display, so you can adjust them while you see the whole picture.`}),reset=(of,p)=>({n:'reset',p,a:'reset',what:`Puts every item of ${of} back to its default.`});
const rgbd=(p,cut)=>['R','G','B'].map((c,i)=>({n:c+(cut?' Cut Off':' Drive'),p,free:1,what:(cut?'Moves the cutoff point of ':'Sets the drive level of ')+['red','green','blue'][i]+'.',w:'The lowest and highest value depend on the signal and the other settings.'}));
const assign=(i,c)=>({n:`Audio${i} Assign`,p:16,o:['SDI-1','SDI-2','HDMI-Digital','HDMI-Analog','Component/RGB','Video'],what:`Picks the video input that goes with the sound on AUDIO ASSIGN IN ${i}, the ${c}.`});
const MENU=[
{n:'Main Menu',p:12,what:'Press MENU to open it.',s:[
 {n:'Picture Function',p:14,what:'Settings for the picture quality.',s:[
  {n:'Backlight',p:14,o:rng(-20,20).map(sg),d:'-20',what:'Sets the brightness of the display.'},
  {n:'Aperture',p:14,o:OO,d:'Off',what:'Switches the sharpening on or off. Aperture Level sets how strong it is.',w:'Kept for each input.'},
  {n:'Aperture Level',p:14,o:rng(1,10).map(x=>String(x).padStart(2,'0')),d:'07',what:'Corrects the frequency response of the luminance signal.',w:'Kept for each input.'},
  {n:'CTI',p:14,o:['Off','Normal','Hard'],d:'Normal',what:'Makes the outlines of the colour signal clearer.'},
  {n:'LTI',p:14,o:['Off','Normal','Hard'],d:'Hard',what:'Makes the outlines of the brightness signal clearer.'},
  {n:'Gamma',p:14,o:GAM,d:'2.2',what:'Picks the gamma value.'},
  {n:'Color Temperature',p:14,o:KEL,d:'9300K',what:'Picks the colour temperature of white.'},sub('Picture Function',14),reset('Picture Function',14)]},
 {n:'Size/Position Adjust',p:14,what:'Sets the size and position of the picture. The monitor keeps these for each signal format.',s:[
  {n:'Auto Adjust',p:14,a:'info',what:'Finds the best position for the input signal by itself.'},
  ...[['H Size','Sets the width of the picture.'],['H Position','Moves the picture to the left or right.'],['V Size','Sets the height of the picture.'],['V Position','Moves the picture up or down.']].map(([n,what])=>({n,p:14,what,nov:1,free:1,w:'The values depend on the signal. The manual gives no numbers.'})),
  ...['Dot Clock','Clock Phase'].map(n=>({n,p:14,o:rng(-32,32).map(sg),what:'Adjust Dot Clock and Clock Phase in turn when the picture is unstable or has streaks.'})),sub('Size/Position Adjust',14),reset('Size/Position Adjust',14)]},
 {n:'Aspect',p:14,what:'Sets the shape of the picture.',s:[
  {n:'Auto Aspect',p:14,o:OO,what:'Sets the shape of an SD picture automatically. At Off, Manual Aspect sets it.'},
  {n:'Manual Aspect',p:14,o:['16:9','4:3'],no11:1,what:'Sets the shape of an SD picture by hand.',w:'Has no effect in 1:1.'},
  {n:'SD4:3 Size',p:14,o:['Normal','H Full'],no11:1,what:'Picks the size of a 4:3 picture. Normal fits the height. H Full fills the width and cuts off the top and bottom.',w:'Has no effect in 1:1.'}]},
 {n:'Signal Setting',p:15,what:'Settings for the input signals.',s:[
  {n:'Component/RGB Select',p:15,o:['Component','RGB'],what:'Picks the type of signal on the COMPO./RGB terminal.'},
  {n:'Sampling Mode',p:15,o:['Standard','Wide'],what:'For an analogue RGB signal. Standard is for VGA60 or XGA60. Wide is for WVGA60 or WXGA60.',w:'Has no effect on other signals.'},
  {n:'Wide XGA',p:15,o:['1280*768','1360*768'],what:'Picks the format of an analogue wide XGA signal.'},
  {n:'SXGA/SXGA+',p:15,o:['SXGA','SXGA+A'],what:'SXGA is for an SXGA60 signal. SXGA+A is for an SXGA+60 signal.',w:'Has no effect on other signals.'},
  {n:'I/P Mode',p:15,o:['Normal','Cinema','Field'],what:'Picks the mode that suits the picture.',w:'With Low Latency at On the monitor always uses Field.'},
  {n:'Color System',p:15,o:['Auto','NTSC','PAL','SECAM','NTSC 4.43','PAL M','PAL N','PAL60'],what:'Picks the colour system. If the picture is unstable with Auto, pick the system of the signal.'},sub('Signal Setting',15),reset('Signal Setting',15)]},
 {n:'Marker',p:15,what:'Settings for the markers. The monitor keeps these for each signal format.',s:[
  {n:'Area Marker',p:15,o:LINES,what:'Shows which part of the picture stays in another shape. Line draws the outline. Half dims the part outside it. Half+Line does both.',w:'The AREA MARKER button switches it on and off.'},
  {n:'Marker Aspect',p:15,o:ASP,what:'The shape of the area marker.'},
  {n:'Safety Marker',p:15,o:LINES,what:'Shows the safe area.',w:'The SAFETY MARKER button switches it on and off.'},
  {n:'Safety Area',p:15,o:rng(80,100).map(x=>x+'%'),what:'The size of the safe area.'},
  {n:'Frame',p:15,o:OO,no11:1,what:'Shows the edge of the video area.',w:"Can't be used in 1:1."},
  {n:'Center Marker',p:15,o:OO,no11:1,what:'Marks the centre of the picture.',w:"Can't be used in 1:1."},
  {n:'Line Brightness',p:15,o:['High','Low'],what:'The brightness of the marker lines.'},
  {n:'R-Area Marker',p:15,o:LINES,what:'The area marker for external control.'},{n:'R-Marker Aspect',p:15,o:ASP,what:'The shape of the area marker for external control.'},{n:'R-Safety Marker',p:15,o:LINES,what:'The safety marker for external control.'},{n:'R-Safety Area',p:15,o:rng(80,100).map(x=>x+'%'),what:'The size of the safe area for external control.'}]},
 {n:'Audio Setting',p:16,what:'Settings for the sound and the level meter.',s:[
  {n:'Balance',p:16,o:['L5','L4','L3','L2','L1','0','R1','R2','R3','R4','R5'],what:'Sets the balance between the left and right speaker.',w:'Changing it also ends muting.'},
  assign(1,'two pin jacks'),assign(2,'mini jack'),
  {n:'Embedded Audio Group',p:16,o:Object.keys(CHG).sort((a,b)=>['1G','2G','3G','4G','1-2G','1-3G','1-4G'].indexOf(a)-['1G','2G','3G','4G','1-2G','1-3G','1-4G'].indexOf(b)),what:'Picks which channels you can choose and see on the meter. Each group (G) has four, so 1G is channels 1 to 4 and 1-4G is all 16.',w:'Kept for each input.'},
  {n:'Level Meter Setting',p:16,what:'Sets how the level meter looks. The monitor keeps this for each input.',s:[
   {n:'Level Meter Display',p:16,o:['Off','Vertical','Horizontal'],what:'Shows the levels of the embedded sound, upright or lying down.'},
   {n:'Horizontal Channel Arrange',p:16,o:['Line','Divide'],what:'Sets how the channels are placed on the lying meter.'},
   {n:'Vertical Position',p:16,o:['1','2','3','4'],what:'The corner for the upright meter: lower right, lower left, upper left or upper right.',w:'The manual names the corners in this order but does not say which number is which.'},{n:'Horizontal Position',p:16,o:['Upper','Lower'],what:'The place of the lying meter.'},
   {n:'Meter Type',p:16,o:['Bar','Block'],what:'The design of the meter.'},{n:'Color',p:16,o:['3Colors','White'],what:'3Colors shows green, yellow and red by level. White uses one colour.'},{n:'Reference Level',p:16,o:['-20dB','-18dB'],what:'The standard level that is marked on the meter.'},
   {n:'Over Level',p:16,o:['-10dB','-8dB','-6dB','-4dB','-2dB'],what:'From this level up the meter is red.'},{n:'Bar Brightness',p:16,o:['Low','High'],what:'The brightness of the meter.'},{n:'Transparent',p:16,o:['Off','Background','All'],what:'Lets the picture show through the meter.'},{n:'Peak Hold',p:16,o:OO,what:'Holds the highest level for a while.'}]}]},
 {n:'Sync Function',p:17,what:'Settings for a missing signal and for the delay of the picture.',s:[
  {n:'No Sync Action',p:17,o:['Off','Standby','Power Save','Gray Back'],what:'What the monitor does when no signal comes in. Gray Back shows grey and halves the power of the backlight. Power Save switches the backlight off.'},
  {n:'Delay Time',p:17,o:['30s','5min','15min'],what:'How long the monitor waits before No Sync Action starts.'},{n:'Low Latency',p:17,o:OO,what:'Shows the picture with less delay.',w:'If the picture is not steady, set it to Off.'}]},
 {n:'No Operation Action',p:17,o:OO,d:'Off',what:'Switches the monitor to standby after more than 4 hours without use.',w:'It warns about 3 minutes before.'}]},
{n:'Set-Up Menu',p:12,what:'Hold the down arrow and press the left arrow to open it.',s:[
 {n:'Function Setting',p:17,what:'Settings for the small display, the tally lamp, the button lamps and the panel saver.',s:[
  {n:'sub menu Position',p:17,o:['Lower1','Upper1','Lower2','Upper2'],what:'Where a sub menu shows. Lower1 and Upper1 also show an adjustment bar.'},
  {n:'Sync Term',p:17,o:['Low','High'],what:'The end resistance for the sync of an RGB signal. JVC advises High. Pick Low if a long cable makes the picture unstable.'},
  {n:'Tally Setting',p:17,what:'Sets how the tally lamp lights under external control.',s:[{n:'Tally Type',p:17,o:['Normal','Half'],what:'Normal lights the whole lamp. Half lights the left and right half on their own.'},{n:'Tally Color',p:17,o:['Green','Red'],what:'The colour of the lamp when Tally Type is Normal.'}]},
  {n:'Dimmer',p:17,o:['Normal','Dark'],what:'The brightness of the button lamps.'},{n:'Illumination',p:17,o:OO,what:'Switches the illumination on or off.'},{n:'Component Phase',p:17,o:['Enable','Disable'],what:'At Disable the hue can only be changed for an NTSC signal.'},
  {n:'Remote Active On Standby',p:[17,20],o:OO,what:'At On, serial control can switch the monitor on from standby.',w:'At On the monitor does not go into Low Power Mode.'},
  {n:'LCD Saver',p:[17,20],what:'Protects the panel during long use.',s:[
   {n:'Setting',p:17,what:'What the saver does, and when.',s:[{n:'1st Start',p:[17,20],o:rng(0,24).map(x=>String(x).padStart(2,'0')+'h'),what:'The hours before the saver starts.'},{n:'Work Time',p:[17,20],o:rng(1,6).map(x=>'0'+x+'h'),what:'The hours that the saver works.'},{n:'Contrast',p:17,o:['Save','Normal'],what:'Save lowers the contrast.'},{n:'Backlight',p:17,o:['Save','Normal'],what:'Save dims the backlight.'},{n:'OSD Contrast',p:17,o:['Save','Normal'],what:'Save lowers the contrast of the menus and readings.'},{n:'Side Mask',p:17,o:OO,what:'Uses the side panels, also while the saver is not active.'},reset('LCD Saver',17)]},
   {n:'Execute',p:[17,20],a:'exec',what:'Starts the saver. It then repeats every 24 hours.'},{n:'Cancel',p:17,a:'cancel',what:'Stops the saver.'},{n:'Status',p:17,o:['Off','Ready'],fix:1,what:'Shows whether the saver is on.'},{n:'Start After',p:17,a:'info',what:'Shows hours and minutes for the saver.'}]}]},
 {n:'Picture Sub Adjust',p:18,what:'Sets the middle position of the four picture knobs.',s:[
  ...[['Contrast','CONTRAST'],['Bright','BRIGHT'],['Chroma','CHROMA'],['Phase','PHASE']].map(([n,k])=>({n,p:18,o:rng(-20,20).map(sg),what:`The standard level that the ${k} knob starts from.`,w:n=='Phase'?'With Component Phase at Disable it works only for an NTSC signal.':'Kept for each input.'})),
  {n:'NTSC Setup',p:18,o:['00','7.5'],what:'The set-up level of the NTSC signal: 0% or 7.5%.'},{n:'Component Level',p:18,o:['B75','B00','SMPTE'],what:'The level of an analogue 480i or 576i component signal. B75 and B00 suit Betacam with 7.5% and 0% set-up, and SMPTE suits M2.'},sub('Picture Sub Adjust',18),reset('Picture Sub Adjust',18)]},
 {n:'White Balance Setting',p:18,what:'Adjusts red, green and blue. The monitor keeps the values for each colour temperature.',s:[{n:'Color Temperature',id:'White Balance color temperature',p:18,o:KEL,d:'9300K',fix:1,what:'Shows the colour temperature in use. Change it in Picture Function.'},...rgbd(18),...rgbd(18,1),sub('White Balance Setting',18),reset('White Balance Setting',18)]},
 {n:'Remote Setting',p:18,what:'Settings for external control.',s:[
  {n:'Serial Type',p:18,o:['RS232C','RS485'],what:'Picks the connector for serial control.'},{n:'Parallel Type',p:[18,22],o:['Make','Trigger','Set'],what:'Make needs a contact that stays closed. Trigger needs a short pulse of about one second. Set lets you give the pins their jobs.'},
  ...[1,2,3,4,5].map(i=>({n:'Pin'+i,p:[18,23],o:PINF,off:{at:'Parallel Type',is:['Make','Trigger',null],why:'Set Parallel Type to Set first'},what:`The job of pin ${i} of the MAKE/TRIGGER terminal.`,w:'Set Parallel Type to Set first. Two pins can not have the same job.'})),
  ...[['Pin6','Tally'],['Pin7','Enable'],['Pin8','GND']].map(([n,v])=>({n,p:[18,22],o:[v],d:v,fix:1,what:{Tally:'Switches the tally lamp. This pin has a fixed job.',Enable:'Connect it to pin 8 to make external control work. This pin has a fixed job.',GND:'The ground for the other pins.'}[v]}))]},
 {n:'Information',p:19,what:'Settings for the readings on the screen.',s:[
  {n:'Source ID',p:19,o:['Off','On','Auto'],what:'Shows the name of the source. At Auto the name takes the colour of the tally lamp while it is lit.'},{n:'Character Setting',p:[19,20],a:'chars',what:'Gives each input a name of up to 10 characters.',w:'Up and down change the character. Right goes to the next one. MENU stores the name.'},
  {n:'Status Display',p:[12,19],o:['Auto','Off','On'],what:'Shows the signal format and muting. At On the format stays on the screen.'},{n:'Time Code',p:19,o:['VITC','LTC','D-VITC'],what:'Picks the type of time code to show.'},{n:'CRC Error',p:[11,19],o:OO,what:'Shows errors in an HD SDI signal. A red square means an error.'},
  {n:'Sub Hour Meter',p:19,a:'info',what:'Shows the hours of use. You can set it back to 0.'},{n:'Model',p:19,a:'model',what:'Shows the model name.'},{n:'Version',p:19,a:'info',what:'Shows the version of the monitor.'},{n:'Hour Meter',p:19,a:'info',what:'Shows the total hours of use. You can not reset it.'}]},
 {n:'Control Lock',p:19,o:['Off','Volume Lock','All Lock'],what:'Locks the front panel. Volume Lock locks the picture knobs. All Lock locks everything except the power button and the way to this setting.',w:'A locked button shows Control lock on! on the screen.'},
 {n:'Language',p:19,o:['English','Deutsch','Français','Español','Italiano','Русский'],d:'English',what:'Picks the language of the menus.'},
 {n:'IMD',p:[19,20],what:'The in-monitor display: a text and two tally marks in the picture, controlled over the serial connection.',s:[{n:'IMD Display',p:19,o:['On','Off'],what:'Switches the display on or off.'},{n:'IMD Protocol',p:19,o:['Off','TSL V4.0'],what:"Picks JVC's protocol (Off) or the TSL UMD protocol, version 4.0."},{n:'Address',p:19,o:rng(0,126).map(x=>String(x).padStart(3,'0')),what:'The address of this monitor.'},{n:'IMD Size',p:19,o:['Small','Middle','Large'],what:'The size of the text.'},{n:'Text Color',p:19,o:COLS,what:'The colour of the text. Command follows the controller.'},{n:'Tally 1 Color',p:19,o:COLS,what:'The colour of the left tally mark. Command follows the controller.'},{n:'Tally 2 Color',p:19,o:COLS,what:'The colour of the right tally mark. Command follows the controller.'},{n:'Background Color',p:19,o:['Black','Translucent','Transparent'],what:'The background of the text.'},reset('IMD',19)]},
 {n:'all reset',p:19,a:'reset',what:'Puts every setting back to its default.',w:'The hour meter and the picture knobs do not change.'}]},
{n:'Without a menu',p:[11,21],what:'Two pages that open with the arrows while no menu shows.',s:[
 {n:'Volume/Embedded Audio',p:11,what:'Sets the volume and the sound channels. Press the left or right arrow to open it.',s:[
  {n:'Embedded Audio L ch',p:[11,16],o:CHOF('1-4G'),d:'15+16',grp:1,sdi:1,what:'The channel of the SDI signal that you hear on the left.',w:'Embedded Audio Group decides which channels you can pick. Kept for SDI 1 and SDI 2.'},{n:'Embedded Audio R ch',p:[11,16],o:CHOF('1-4G'),d:'1-4G',grp:1,sdi:1,what:'The channel of the SDI signal that you hear on the right.',w:'Embedded Audio Group decides which channels you can pick. Kept for SDI 1 and SDI 2.'},
  {n:'Volume',p:[11,24],o:rng(0,30).map(x=>String(x).padStart(2,'0')),d:'15',bar:1,what:'Sets the volume.',w:'With an input other than SDI only this line shows.'}]},
 {n:'Function Key Setting',p:21,what:'Gives the F1 and F2 buttons a job. Press the down arrow (FUNCTION) to open it.',s:[{n:'Function1',p:21,o:FKEY,what:'The job of F1.'},{n:'Function2',p:21,o:FKEY,what:'The job of F2.'},{n:'Function Display',p:21,o:['Off','Mode-1','Mode-2'],what:'What a press of F1 or F2 does. Off changes the setting without a message. Mode-1 changes it and shows it. Mode-2 shows it first and changes it at the next press.'}]}]}];
const URL0='https://manuals.jvckenwood.com/download/files/LCT2673-001A.pdf',key=i=>i.id||i.n;
const optT=i=>{const o=i.o;if(i.free||!o)return '';return o.length>12&&!/^Pin|^Function/.test(i.n)&&!i.grp?o[0]+' to '+o.at(-1):o.join(', ')};
function menuTabs(){return MENU.map(t=>{const out=[],walk=(l,path)=>{for(const i of l){out.push({n:i.n,at:path.length>1?path.slice(1).join(' > '):'',what:i.what,p:[i.p].flat(),warn:i.w,opts:optT(i),go:[...path,key(i)].join('>')});if(i.s)walk(i.s,[...path,key(i)])}};walk(t.s,[key(t)]);return {n:t.n,what:t.what,p:[t.p].flat(),items:out}})}
