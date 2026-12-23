/* Menus of the JVC DT-V24G1, V20L3G, V21G11, V17G15 and V17G1, from JVC's instructions:
   24 and 20 LCT2589-001C-H (PDF page = printed page + 2), 21 LCT2681-001A, 15 LCT2698-001A-H, 17 LCT2593-001A-H (PDF page = printed page).
   t topic of the page (PG gives the page in each manual), n name, what, w note, o values, d value in the figures of every manual,
   f value in the figures of the DT-V24G1/V20L3G and V17G1 manuals, which picture every page. The other two picture four pages; there a setting without d starts empty.
   m only these models, s submenu, a action, fix can't be changed. */
const NEW=['21','15'],OLD=['24','20','17'],BIG=['24','20'],SMALL=['21','15','17'],DCM=['15','17'];
const PG={stand:[4,6,6,4],stand2:[5,7,7,5],front:[6,9,8,6],front2:[6,10,9,6],rear:[8,8,10,8],rear2:[9,8,10,9],dc:[8,8,10,9],holder:[9,8,31,9],aud:[7,11,11,7],info:[7,11,11,7],status:[7,12,12,7],three:[11,12,12,11],menu:[7,13,13,7],pf:[12,14,14,12],bl:[12,14,14,12],rgb:[12,12,12,12],cc:[0,14,14,16],mk:[13,15,15,13],au:[14,16,16,14],sc:[15,17,17,15],sy:[15,17,17,15],fs:[16,18,18,17],ps:[16,19,19,17],sz:[17,19,19,18],wb:[17,19,19,18],rem:[18,20,20,19],inf:[18,21,20,19],lock:[19,20,21,20],dvi:[19,20,21,20],fmt:[0,20,21,0],all:[19,21,21,20],ext:[20,22,22,21],extf:[21,23,23,22],ser:[22,24,24,22],cmd:[23,25,25,23],trb:[24,26,26,24],self:[25,27,27,25],spec:[26,28,28,26],sig:[10,29,29,10],pins:[11,30,30,11],dim:[27,30,31,27],clean:[3,4,4,3]};
const COL={24:0,20:0,21:1,15:2,17:3},pageOf=(t,m)=>{const p=PG[t]&&PG[t][COL[m]];if(!p)throw Error('no page for '+t+' in '+m);return p},pagesOf=(t,m)=>[...new Set([t].flat().map(x=>pageOf(x,m)))];
const FILE={24:'LCT2589-001C-H',20:'LCT2589-001C-H',21:'LCT2681-001A',15:'LCT2698-001A-H',17:'LCT2593-001A-H'},urlOf=m=>`https://manuals.jvckenwood.com/download/files/${FILE[m]}.pdf`,offOf=m=>BIG.includes(m)?2:0;
const NAMES={24:'DT-V24G1',20:'DT-V20L3G',21:'DT-V21G11',15:'DT-V17G15',17:'DT-V17G1'};
const rng=(a,b,s=1)=>{const l=[];for(let i=a;i<=b;i+=s)l.push(i);return l},sg=n=>(n<0?'-':n>0?'+':'')+String(Math.abs(n)).padStart(2,'0');
const STY=['OFF','LINE','HALF','HALF+L','BLK.','BLK.+L'],ASP=['4:3','14:9','13:9','2.35:1','1.85:1','1.66:1'],SAFE=rng(80,100).map(x=>x+'%'),OO=['OFF','ON'],LV=['OFF','NORMAL','HARD'],SG=['SDI-1','SDI-2','DVI','COMP/RGB','VIDEO-1','VIDEO-2'];
const PINF=m=>['- - -','TALLY SEL','SDI 1','SDI 2','DVI',...(BIG.includes(m)?['COMP./RGB','VIDEO 1','VIDEO 2','EXT.SYNC']:[m=='21'?'COMPO.':'COMPONENT','VIDEO']),'3G-B.DS','DUAL LINK','A.MARKER','S.MARKER','FRAME','C.MARKER','MARK.SEL','ASPECT','1:1','STATUS','L.METER','TIME CODE','SOURCE ID','WAVE FORM','VECTOR','COLOR OFF','SCR CHECK','I/P MODE','MUTING','DIMMER'];
const sub=(of,t)=>({n:'sub menu',t,a:'sub',what:`Shows the items of ${of} one by one in a small display, so you can adjust them while you see the whole picture.`}),reset=(of,t)=>({n:'reset',t,a:'reset',what:`Puts every item of ${of} back to its default. The monitor asks first.`});
const styT='OFF hides it. LINE draws the outline. HALF dims the part outside it, and HALF+L adds the outline. BLK. makes that part black, and BLK.+L adds the outline.';
const MENU=[
{n:'MAIN MENU',t:'menu',what:'Press MENU to open it.',s:[
 {n:'PICTURE FUNCTION',t:'pf',what:'Settings for the picture quality.',s:[
  {n:'APERTURE',t:'pf',m:NEW,o:OO,what:'Switches the sharpening on or off. APERTURE LEVEL sets how strong it is.',w:'Kept for each input.'},
  {n:'APERTURE FREQ.',t:'pf',m:OLD,o:['OFF','LOW','HIGH'],f:'OFF',what:'Picks which frequencies of the brightness signal APERTURE LEVEL sharpens.',w:'Kept for each input.'},
  {n:'APERTURE LEVEL',t:'pf',o:rng(1,10).map(x=>String(x).padStart(2,'0')),f:'01',what:'Sets how strong the sharpening is.',w:'Kept for each input.'},
  {n:'CTI',t:'pf',o:LV,f:'OFF',what:'Makes the outlines of the colour signal clearer.'},
  {n:'LTI',t:'pf',o:LV,f:'OFF',what:'Makes the outlines of the brightness signal clearer.'},
  {n:'I/P MODE',t:'pf',o:m=>m=='15'?['NORMAL','CINEMA']:['NORMAL','CINEMA','FIELD'],f:'NORMAL',what:'Picks the mode that suits the picture.'},
  sub('PICTURE FUNCTION','pf'),reset('PICTURE FUNCTION','pf')]},
 {n:'BACK LIGHT',t:'bl',o:rng(-20,20).map(sg),d:'00',what:'Sets the brightness of the display.'},
 {n:'3G SDI LEVEL B',t:'bl',o:['DS1','DS2'],d:'DS1',what:'Picks one of the two pictures in a 3G SDI Level B signal.'},
 {n:'SDI DUAL LINK',t:'bl',o:OO,d:'OFF',what:'Uses SDI IN 1 and IN 2 together for one dual link signal.',w:'Set it to OFF for any other SDI signal. At ON the status display shows DUAL LINK.'},
 {n:'COMPO./RGB SEL.',t:'rgb',m:BIG,o:['COMPO.','RGB'],d:'COMPO.',what:'Tells the monitor which signal is on the COMPO./RGB terminals: component or analogue RGB.'},
 {n:'MARKER',t:'mk',what:'Settings for the markers. The monitor keeps these for each input.',pages:7,s:[
  {n:'AREA MARKER',t:'mk',o:STY,d:'OFF',what:'Shows which part of the picture stays in another shape. '+styT,w:'The AREA MARKER button shows and hides it. Only for a 16:9 picture.'},
  {n:'MARKER ASPECT',t:'mk',o:ASP,d:'4:3',what:'The shape of the area marker.'},
  {n:'SAFETY MARKER',t:'mk',o:STY,d:'OFF',what:'Shows the safe area. '+styT,w:'The SAFETY MARKER button shows and hides it.'},
  {n:'SAFETY AREA',t:'mk',o:SAFE,d:'80%',what:'The size of the safe area.'},
  {n:'FRAME',t:'mk',o:OO,d:'OFF',what:'Shows a frame around the area of the chosen shape.'},
  {n:'CENTER MARKER',t:'mk',o:OO,d:'OFF',what:'Marks the centre of the picture.'},
  {n:'LINE BRIGHTNESS',t:'mk',o:['HIGH','LOW'],d:'HIGH',what:'The brightness of the marker lines.'},
  {n:'R-AREA MARKER',t:'mk',o:STY,f:'OFF',what:'The area marker for external control. MARK.SEL on the MAKE/TRIGGER terminal picks this set.'},
  {n:'R-MARKER ASPECT',t:'mk',o:ASP,f:'4:3',what:'The shape of the area marker for external control.'},
  {n:'R-SAFETY MARKER',t:'mk',o:STY,f:'OFF',what:'The safety marker for external control.'},
  {n:'R-SAFETY AREA',t:'mk',o:SAFE,f:'80%',what:'The size of the safe area for external control.'}]},
 {n:'AUDIO SETTING',t:'au',what:'Settings for the sound and the level meter.',s:[
  {n:'BALANCE',t:'au',o:['L5','L4','L3','L2','L1','0','R1','R2','R3','R4','R5'],f:'0',what:'Sets the balance between the left and right speaker.',w:'Changing it also ends muting.'},
  {n:'AUDIO1 ASSIGN.',t:'au',m:BIG,o:SG,f:'SDI-1',what:'Picks the input that plays the sound from AUDIO ASSIGN IN 1.'},
  {n:'AUDIO2 ASSIGN.',t:'au',m:BIG,o:SG,f:'DVI',what:'Picks the input that plays the sound from AUDIO ASSIGN IN 2.'},
  {n:'E.AUDIO GROUP',t:'au',o:m=>NEW.includes(m)?['1G','2G','3G','4G','1-2G','1-3G','1-4G']:['1G','2G','1-2G','3G','1-3G'],f:'1G',what:m=>`Picks which embedded channels you can choose from. Each group (G) has four channels, so 1G is 1 to 4 and ${NEW.includes(m)?'1-4G is all 16':'1-3G is all 12'}.`,w:'Kept for each input. Pick the channel itself with the left or right arrow while no menu shows.'},
  {n:'LEVEL METER SETTING',t:'au',what:'Sets how the level meter looks.',s:[
   {n:'LEVEL METER ch',t:'au',o:['OFF','LINE','DIVIDE'],f:'OFF',what:m=>`Shows the level meter and places its channels. LINE puts ${NEW.includes(m)?'1 to 8 on the left and 9 to 16':'1 to 6 on the left and 7 to 12'} on the right. DIVIDE puts the odd channels on the left and the even ones on the right.`},
   {n:'BAR TYPE',t:'au',o:['3COLORS','W.100'],f:'3COLORS',what:'3COLORS shows green, yellow and red by level. W.100 is white.',w:'With no sound the meter is white in 3COLORS and grey in W.100.'},
   {n:'REFERENCE LEVEL',t:'au',o:['-20dB','-18dB'],f:'-20dB',what:'The standard level that is marked on the meter.'},
   {n:'OVER LEVEL',t:'au',o:['-10dB','-8dB','-6dB','-4dB','-2dB'],f:'-10dB',what:'From this level up the meter is red.'},
   {n:'BAR BRIGHTNESS',t:'au',o:['LOW','HIGH'],f:'LOW',what:'The brightness of the meter.'},
   {n:'PEAK HOLD',t:'au',o:OO,f:'OFF',what:'Holds the highest level on the meter for a while.'}]}]},
 {n:'SCOPE SETTING',t:'sc',what:'Settings for the waveform monitor and the vectorscope.',s:[
  {n:'GAIN',t:'sc',o:rng(-10,10).map(sg),f:'-10',what:'Sets the input gain of the scope.'},
  {n:'SIZE',t:'sc',o:['NORMAL','LARGE'],f:'NORMAL',what:'The size of the scope window. LARGE always shows it in the centre.'},
  {n:'POSITION',t:'sc',o:['1','2','3','4'],f:'1',what:'The corner for the scope: 1 lower right, 2 lower left, 3 upper left, 4 upper right.'},
  {n:'TRANSPARENT',t:'sc',o:OO,f:'OFF',what:'Lets the picture show through the window.'},
  {n:'AUTO OFF',t:'sc',o:OO,f:'ON',what:'Closes the window by itself after 15 minutes.'},
  {n:'WAVE DISPLAY',t:'sc',o:['Y','Pb','Pr'],f:'Y',what:'Picks the part of the signal for the waveform. These are the values for an HD signal. SD has Y, Cb and Cr, and RGB has R, G and B.'},
  {n:'WAVE FILTER',t:'sc',o:['FLAT','LOWPASS'],f:'FLAT',what:'Puts a low-pass filter over the waveform. FLAT is no filter.'},
  {n:'WAVE OVER LEVEL',t:'sc',title:'OVER LEVEL',what:'Marks the parts of the waveform that are too high.',s:[
   {n:'MARKING',t:'sc',o:OO,f:'OFF',what:'Makes the waveform red above the level in LEVEL.'},
   {n:'LEVEL',t:'sc',o:rng(70,109).map(x=>String(x).padStart(3,'0')),f:'070',what:'The level from which the waveform is red.'}]}]},
 {n:'SYNC FUNCTION',t:'sy',what:'Settings for a missing signal and for the delay of the picture.',s:[
  {n:'NO SYNC ACTION',t:'sy',o:['OFF','P.SAVE','GRAY B.'],f:'OFF',what:'What the screen does when no signal comes in. P.SAVE switches the backlight off. GRAY B. shows grey and halves the power of the backlight.',w:m=>m=='21'||m=='15'?'On the American model this is P.SAVE at first.':''},
  {n:'DELAY TIME',t:'sy',o:['30sec.','5min.','15min.'],f:'30sec.',what:'How long the monitor waits before NO SYNC ACTION starts.',w:m=>m=='21'||m=='15'?'On the American model this is 15min. at first.':''},
  {n:'SYNC INPUT SEL.',t:'sy',m:BIG,o:['INT.','EXT.'],f:'INT.',what:'Picks the sync signal for VIDEO 1, VIDEO 2 and COMPO./RGB: the one in the signal, or the one on the EXT.SYNC terminal.'},
  {n:'LOW LATENCY',t:'sy',o:OO,f:'ON',what:'Shows the picture with less delay.',w:'If the picture is not steady, set it to OFF.'}]},
 {n:'CLOSED CAPTION',t:'cc',m:SMALL,what:'Settings for closed captions.',w:m=>m=='17'?'Not for COMPO. and DVI.':'Only on the American model.',s:[
  {n:'CLOSED CAPTION',t:'cc',o:OO,f:'OFF',what:'Switches the captions on or off.'},
  {n:'DATA FORMAT',t:'cc',sdi:1,o:['708','608ANC','608(708)','608VBI'],f:'608ANC',what:'Picks the format of the caption data.',w:'Shows for an SDI signal only.'+' 608VBI is for SD SDI.'},
  {n:'DECODE CH',t:'cc',no708:1,o:['CC1','CC2','CC3','CC4','TEXT1','TEXT2','TEXT3','TEXT4'],f:'CC1',what:'Picks the type of caption.'},
  {n:'SERVICE BLOCK',id:'SERVICE BLOCK',t:'cc',m:['17'],is708:1,o:['SERV.1','SERV.2','SERV.3','SERV.4','SERV.5','SERV.6'],f:'SERV.1',what:'Picks the service block.',w:'Shows with DATA FORMAT at 708.'},
  {n:'DECODE CH',id:'DECODE CH for 708',t:'cc',m:NEW,is708:1,o:['SERV.1','SERV.2','SERV.3','SERV.4','SERV.5','SERV.6'],what:'With DATA FORMAT at 708 this picks the service block.'}]}]},
{n:'SET-UP MENU',t:'menu',what:'Hold the down arrow and press the left arrow to open it.',s:[
 {n:'FUNCTION SETTING',t:'fs',what:'Settings for the small display, the colour system, the tally lamp and the button lamps.',s:[
  {n:'sub menu POSI.',t:'fs',o:['LOWER1','UPPER1','LOWER2','UPPER2'],f:'LOWER1',what:'Where a sub menu shows. LOWER1 and UPPER1 also show an adjustment bar.'},
  {n:'COLOR SYSTEM',t:'fs',o:['AUTO','NTSC','PAL'],f:'AUTO',what:'Picks the colour system of a composite signal. If the picture is unstable with AUTO, pick NTSC or PAL.'},
  {n:'TALLY SELECT',t:'fs',o:['GREEN','RED'],f:'GREEN',what:'Picks the colour of the tally lamp.'},
  {n:'SD4:3 LARGE',t:'fs',m:BIG,o:OO,f:'OFF',what:'Changes the size of a 4:3 picture. ON makes it as high as the screen.',w:'At ON the markers do not show with a 4:3 signal.'},
  {n:'DIMMER',t:'fs',o:['NORMAL','DARK'],f:'NORMAL',what:'The brightness of the button lamps.'},
  {n:'COMPONENT PHASE',t:'fs',o:['ENABLE','DISABLE'],f:'ENABLE',what:'At DISABLE the hue can only be changed for an NTSC signal.'},
  {n:'COLOR GAMUT',t:'fs',m:['15'],o:['ITU-709','WIDE'],what:'Picks the range of colours. ITU-709 follows ITU-R BT.709. WIDE uses the full range of the panel.'},
  {n:'LCD SAVER',t:'fs',m:NEW,what:'Protects the panel during long use.',s:[
   {n:'EXECUTE',t:'fs',a:'exec',what:'Starts the saver. It then repeats every 24 hours.'},
   {n:'SETTING',t:'fs',what:'What the saver does, and when.',s:[{n:'1st START',t:'fs',o:rng(0,24).map(x=>String(x).padStart(2,'0')+'h'),what:'The hours before the saver starts.'},{n:'WORK TIME',t:'fs',o:rng(1,6).map(x=>'0'+x+'h'),what:'The hours that the saver works.'},{n:'CONTRAST',t:'fs',o:['SAVE','NORMAL'],what:'SAVE lowers the contrast of the picture.'},{n:'BACKLIGHT',t:'fs',o:['SAVE','NORMAL'],what:'SAVE dims the backlight.'},{n:'OSD CONT.',t:'fs',o:['SAVE','NORMAL'],what:'SAVE lowers the contrast of the menus and readings.'},{n:'SIDE MASK',t:'fs',o:OO,what:'Uses the side panel, also while the saver is not active.'},reset('LCD SAVER','fs')]},
   {n:'CANCEL',t:'fs',a:'cancel',what:'Stops the saver.'},{n:'STATUS',t:'fs',o:['OFF','READY'],fix:1,what:'Shows whether the saver is on.'},{n:'START AFTER',t:'fs',a:'info',what:'Shows the hours and minutes until the saver starts.'}]}]},
 {n:'PICTURE SUB ADJ.',t:'ps',what:'Sets the middle position of the four picture knobs.',s:[
  ...[['CONTRAST','CONTRAST'],['BRIGHT','BRIGHT'],['CHROMA','CHROMA'],['PHASE','PHASE']].map(([n,k])=>({n,ic:n[0]+n[1],t:'ps',o:rng(-20,20).map(sg),f:'00',what:`The standard level that the ${k} knob starts from.`,w:n=='PHASE'?'With COMPONENT PHASE at DISABLE it works only for an NTSC signal.':'Kept for each input.'})),
  {n:'NTSC SETUP',t:'ps',o:['00','7.5'],f:'00',what:'The set-up level of the NTSC signal: 0% or 7.5%.'},{n:'COMPO. LEVEL',t:'ps',o:['B75','B00','SMPTE'],f:'SMPTE',what:'The level of an analogue 480i or 576i component signal. B75 and B00 suit Betacam with 7.5% and 0% set-up, and SMPTE suits M2.'},sub('PICTURE SUB ADJ.','ps'),reset('PICTURE SUB ADJ.','ps')]},
 {n:'SIZE/POSI. ADJ.',t:'sz',what:'Sets the size and position of the picture. The monitor keeps these for each signal format.',s:[
  ...[['H SIZE','Sets the width of the picture.','HS'],['H POSITION','Moves the picture to the left or right.','HP'],['V SIZE','Sets the height of the picture.','VS'],['V POSITION','Moves the picture up or down.','VP']].map(([n,what,ic])=>({n,ic,t:'sz',what,free:50,w:'The range depends on the signal. The manual gives no numbers for it.'})),sub('SIZE/POSI. ADJ.','sz'),reset('SIZE/POSI. ADJ.','sz')]},
 {n:'WHITE BALANCE SET.',t:'wb',what:'Picks the gamma and the colour temperature, and adjusts red, green and blue.',s:[
  {n:'GAMMA',t:'wb',o:['2.2','2.35','2.45','2.6'],f:'2.2',what:'Picks the gamma value.'},
  {n:'COLOR TEMP.',t:'wb',wide:1,o:['9300K','6500K','USER'],f:'9300K',what:'Picks the colour temperature of white.'},
  ...['DRIVE','CUT OFF'].flatMap((k,q)=>['R','G','B'].map((c,i)=>({n:c+' '+k,t:'wb',wide:1,free:q?228:255,cut:q,what:(q?'Moves the cutoff point of ':'Sets the drive level of ')+['red','green','blue'][i]+'.',w:m=>(m=='21'?(q?'From -228 to +227, in 256 steps.':'From -255 to 000, in 256 steps.'):'From MIN to MAX in 256 steps. The manual does not give the numbers.')+' Kept for each colour temperature.'}))),
  sub('WHITE BALANCE SET.','wb'),{...reset('WHITE BALANCE SET.','wb'),what:'Puts the drive levels and cutoff points of the chosen colour temperature back to their defaults. The monitor asks first.'}]},
 {n:'REMOTE SETTING',t:['rem','ext'],what:'Settings for external control.',s:[
  {n:'SERIAL TYPE',t:'rem',o:['RS232C','RS485'],f:'RS232C',what:'Picks the connector for serial control.'},{n:'PARALLEL TYPE',t:'rem',o:['MAKE','TRIGGER','SET'],f:'MAKE',what:'MAKE needs a contact that stays closed. TRIGGER needs a short pulse of about one second. SET lets you give the pins their jobs.'},
  ...[1,2,3,4,5].map(i=>({n:'PIN'+i,t:['rem','extf'],o:PINF,f:'- - -',pin:1,what:`The job of pin ${i} of the MAKE/TRIGGER terminal.`,w:'Set PARALLEL TYPE to SET first. Two pins can not have the same job.'})),
  ...[['PIN6','TALLY'],['PIN7','ENABLE'],['PIN8','GND']].map(([n,v])=>({n,t:['rem','ext'],o:[v],d:v,fix:1,what:{TALLY:'Switches the tally lamp. This pin has a fixed job.',ENABLE:'Connect it to pin 8 to make external control work. This pin has a fixed job.',GND:'The ground for the other pins.'}[v]}))]},
 {n:'INFORMATION',t:'inf',what:'Settings for the readings on the screen.',s:[
  {n:'POSITION',t:'inf',o:['UPPER','LOWER'],f:'UPPER',what:'Shows the readings and the level meter at the top or the bottom.'},
  {n:'SOURCE ID',t:'inf',o:['OFF','ON','AUTO'],f:'OFF',what:'Shows the name of the source. At AUTO the name takes the colour of the tally lamp while it is lit.'},
  {n:'CHARACTER SET.',t:'inf',a:'chars',what:'Gives each input a name of up to 10 characters.',w:'Up and down change the character. Right goes to the next one. MENU stores the name.'},
  {n:'STATUS DISPLAY',t:['inf','status'],o:['AUTO','OFF','ON'],f:'AUTO',what:'Shows the signal format and muting for about 3 seconds. At ON the signal format stays on the screen.'},
  {n:'TIME CODE',t:'inf',o:['VITC','LTC','D-VITC'],f:'LTC',what:'Picks the type of time code to show.'},
  {n:'CRC ERROR',t:['inf','info'],o:OO,f:'OFF',what:'Shows errors in the SDI signal. A red square means an error.'},
  {n:'SUB HOUR METER',t:'inf',a:'info',what:'Shows the hours of use. You can set it back to 0.'},{n:'MODEL',t:'inf',a:'model',what:'Shows the model name.'},{n:'VERSION',t:'inf',a:'info',what:'Shows the version of the monitor.'},{n:'HOUR METER',t:'inf',a:'info',what:'Shows the total hours of use. You can not reset it.'}]},
 {n:'CONTROL LOCK',t:'lock',o:['OFF','VOL.LOCK','ALL LOCK'],d:'OFF',what:'Locks the front panel. VOL.LOCK locks the knobs. ALL LOCK locks everything except the power button and the way to this setting.',w:'A locked button shows Control lock on! on the screen.'},
 {n:'DVI INPUT SEL.',t:'dvi',o:['AUTO','COMPO.','RGB','PC'],d:'AUTO',what:'Picks the type of signal on the DVI-D terminal. JVC advises AUTO. Pick another one if the picture is wrong.'},
 {n:'SDI FORMAT',t:'fmt',m:NEW,o:m=>['AUTO','MS1YCbCr','MS2YCbCr','MS3YCbCr','MS4YCbCr','MS2 RGB','MS3 RGB',m=='21'?'3G-B-I':'3G-B-DS'],d:'AUTO',what:'Picks the format of a 3G SDI or dual link signal. JVC advises AUTO.',w:'With another choice, the status display shows an M.'},
 {n:'all reset',t:'all',a:'reset',what:'Puts every setting back to its default. The monitor asks first, and then goes off and on again.',w:'The hour meter and the picture knobs do not change.'}]}];
const key=i=>i.id||i.n,val1=(v,m)=>typeof v=='function'?v(m):v,vals=(i,m)=>val1(i.o,m),note=(i,m)=>val1(i.w,m)||undefined,start=(i,m)=>i.d??(OLD.includes(m)?i.f:undefined);
const optT=(i,m)=>{const o=vals(i,m);if(i.free||!o)return '';return o.length>12&&!i.pin?o[0]+' to '+o.at(-1):o.join(', ')};
const shown=(i,m)=>!i.m||i.m.includes(m);
function menuTabs(m){return MENU.map(t=>{const out=[],walk=(l,path)=>{for(const i of l){if(!shown(i,m))continue;out.push({n:i.n,at:path.length>1?path.slice(1).join(' > '):'',what:val1(i.what,m),p:pagesOf(i.t,m),warn:note(i,m),opts:optT(i,m),go:[...path,key(i)].join('>')});if(i.s)walk(i.s,[...path,key(i)])}};walk(t.s,[key(t)]);return {n:t.n,what:t.what,p:pagesOf(t.t,m),items:out}})}
