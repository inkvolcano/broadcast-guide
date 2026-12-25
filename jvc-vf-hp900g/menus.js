/* Menus of the JVC VF-HP900G, from JVC's instructions B5A-3500-20. PDF page = printed page.
   n name, what, w note, o choices, r [low, high] for a number, u unit, p pages, d factory setting, only: inputs that show the item. */
const PG={use:9,front:10,rear:11,cable:12,mount:13,menu:14,short:15,picture:16,picture2:17,marker:17,func:18,wave:18,audio:19,system:19,trouble:20,spec:20,dim:21,format:22,status:23};
const pagesOf=t=>[...new Set([t].flat().map(x=>{if(!PG[x])throw Error('no page '+x);return PG[x]}))],URLM='https://manuals.jvckenwood.com/download/files/B5A-3500-20.pdf',OFF=0;
const ON=['Off','On'];
const MENU=[
{n:'Picture',t:'picture',what:'How the picture looks: levels, colours, log and HDR.',s:[
 {n:'Brightness',t:['picture','front'],r:[0,100],d:50,what:'The level of black. The BRIGHT knob does the same.'},
 {n:'Contrast',t:['picture','front'],r:[0,100],d:45,what:'The contrast of the bright areas. The CONTRAST knob does the same.'},
 {n:'Chroma',t:'picture',r:[0,100],d:50,what:'The strength of the colours.'},
 {n:'Phase',t:'picture',r:[0,100],d:50,what:'The colour phase.'},
 {n:'Aperture',t:'picture',r:[0,100],d:0,what:'Corrects the frequency response of the luminance signal.'},
 {n:'Back Light',t:'picture',r:[0,100],d:50,what:'The brightness of the light behind the panel.'},
 {n:'RGB Range',t:'picture',o:['Limited','Full'],d:'Limited',only:['HDMI'],what:'The range of an RGB signal on the HDMI input.',w:'Only with HDMI.'},
 {n:'Color Space',t:'picture',o:['Rec709','EBU','Native','SMPTE-C'],d:'Rec709',what:'The colour range of the picture.'},
 {n:'Camera Log',t:'picture',o:['Off','J-Log to Rec709','J-Log to 709HLG','J-Log to 709PQ','HLG75 to Rec709','HLG65 to Rec709','2100HLG to 709HLG','User Log'],d:'Off',what:'Turns a log or HLG picture from the camera into a normal one. The two HLG to Rec709 choices show 75% or 65% HLG as white of 100%.',w:'Set Color Space to Rec709 with each choice. Set HDR to Off for the choices to Rec709, to HLG for the choices to 709HLG and to ST 2084 1000 for J-Log to 709PQ.'},
 {n:'User Log',t:['picture','picture2'],o:['User1','User2','User3','User4','User5','User6'],what:'Picks one of your own six LUT files. Load them from a USB device.',w:'The manual gives no factory setting.'},
 {n:'Gamma',t:'picture2',o:['Off','1.8','2.0','2.2','2.35','2.4','2.6','2.8'],d:'2.2',what:'The gamma of the picture.'},
 {n:'HDR',t:'picture2',o:['Off','ST 2084 300','ST 2084 1000','ST 2084 10000','HLG'],d:'Off',what:'Picks an HDR curve for the picture.'},
 {n:'Color Temperature',t:'picture2',o:['5500K','6500K','9300K','User'],d:'6500K',what:'The colour temperature. User opens the settings for white balance: a gain (0 to 255, starts at 128) and an offset (0 to 511, starts at 256) for red, green and blue.'}]},
{n:'Marker',t:'marker',what:'Lines on the picture that help you frame.',s:[
 {n:'Center Marker',t:'marker',o:ON,d:'Off',what:'Shows a mark in the middle of the picture.'},
 {n:'Marker Aspect',t:'marker',o:['Off','16:9','1.85:1','2.35:1','4:3','3:2'],d:'Off',what:'Marks the area of another picture shape.'},
 {n:'Safety Marker',t:'marker',o:['Off','95%','93%','90%','88%','85%','80%'],d:'Off',what:'Marks the safe area.'},
 {n:'Marker Color',t:'marker',o:['White','Black','Red','Green','Blue'],d:'White',what:'The colour of the markers.'},
 {n:'Marker Mat.',t:'marker',o:['Off','1','2','3','4','5','6','7'],d:'Off',what:'How strongly the area outside Marker Aspect is covered.'},
 {n:'Thickness',t:'marker',o:['1','2','3','4','5','6','7'],d:'2',what:'The width of the marker lines.'}]},
{n:'Function',t:'func',what:'Size, shape and checks of the picture.',s:[
 {n:'Scan',t:['func','front'],o:['Aspect','1:1','Zoom'],d:'Aspect',what:'Aspect uses the shape that you set in Aspect. 1:1 shows every pixel of the signal as it is. Zoom makes the picture larger, and the VOL./MENU/SET knob then moves it.'},
 {n:'Aspect',t:'func',o:['Full','16:9','1.85:1','2.35:1','4:3','3:2'],d:'16:9',what:'The shape of the picture when Scan is Aspect.'},
 {n:'H/V Delay',t:'func',o:['Off','H','V','H/V'],d:'Off',only:['SDI','Camera'],what:'Turns the H/V delay on for H, V or both.',w:'Not with HDMI.'},
 {n:'Check Field',t:'func',o:['Off','Red','Green','Blue','Mono'],d:'Off',what:'Shows only red, green, blue or the luminance of the picture.'},
 {n:'Zoom',t:'func',o:['x1.1','x1.3','x1.4','x1.7','x2','x2.5','x3.3','x5','x10'],d:'x2',what:'How much larger the picture gets when Scan is Zoom.'},
 {n:'Freeze',t:'func',o:ON,d:'Off',what:'Holds the picture still.'}]},
{n:'Waveform',t:'wave',what:'Measuring tools: waveform, peaking, false colour, zebra and more.',s:[
 {n:'Waveform',t:'wave',o:['Off','Multi','Y','YPbPr','RGB','RGB Full'],d:'Off',what:'Shows a waveform of the picture.'},
 {n:'Transparent',t:'wave',o:['Off','25%','50%'],d:'Off',what:'How clear the background of the waveform is.',w:'For the waveforms Y, YPbPr and RGB.'},
 {n:'Peaking',t:'wave',o:ON,d:'Off',what:'Marks the outlines in the picture, to help you focus.'},
 {n:'Peaking Color',t:'wave',o:['Red','Green','Blue','White','Black'],d:'Red',what:'The colour of the peaking.'},
 {n:'Peaking Level',t:['wave','front'],r:[0,100],d:50,what:'The strength of the peaking. The PEAKING knob does the same.'},
 {n:'False Color',t:'wave',o:ON,d:'Off',what:'Turns false colour on.'},
 {n:'Zebra Mode',t:'wave',o:ON,d:'Off',what:'Shows a zebra pattern where the picture is brighter than Zebra Level.'},
 {n:'Zebra Level',t:'wave',r:[0,100],u:' %',d:100,what:'The brightness where the zebra pattern starts.'},
 {n:'Histogram',t:'wave',o:['Y','RGB','Color'],d:'Y',what:'What the histogram shows: the luminance, the three colours on top of each other, or the three colours beside each other.'},
 {n:'Time Code',t:'wave',o:['Off','LTC','VITC'],d:'Off',only:['SDI'],what:'Shows the time code in the SDI signal.',w:'Only with SDI.'}]},
{n:'Audio',t:'audio',what:'The volume, the level meter and the audio channels.',s:[
 {n:'Volume',t:['audio','front'],r:[0,100],d:50,what:'The volume. The VOL./MENU/SET knob does the same on the normal screen.'},
 {n:'Level Meter',t:'audio',o:['Off','Ch1-Ch4','Ch1-Ch16'],d:'Off',what:'Shows audio meters.',w:'With the waveform Multi, Ch1-Ch16 always shows. With HDMI, only channels 1 and 2 have a level.'},
 {n:'Audio Ch',t:'audio',o:['Ch1&Ch2','Ch3&Ch4','Ch1+Ch3&Ch2+Ch4','Ch5&Ch6','Ch7&Ch8','Ch9&Ch10','Ch11&Ch12','Ch13&Ch14','Ch15&Ch16'],d:'Ch1&Ch2',only:['SDI','Camera'],what:'The channels that you hear in the headphones and the speaker.',w:'Not with HDMI.'}]},
{n:'System',t:'system',what:'General settings, tally lamps and the reset.',s:[
 {n:'Language',t:'system',o:['English','中文','Deutsch','Français','Italiano','Español','Pусский'],d:'English',what:'The language of the menus.'},
 {n:'Color Bar',t:'system',o:['Off','100%','75%'],d:'Off',what:'Shows colour bars.'},
 {n:'OSD Timer',t:'system',o:['10s','20s','30s'],d:'10s',what:'How long the menus stay on the screen.'},
 {n:'Image Flip',t:'system',o:['Off','H','V','H/V'],d:'Off',what:'Turns the picture around.'},
 {n:'Fan',t:'system',o:['Auto','On','Off'],d:'Auto',what:'The fan.'},
 {n:'Comparison En',t:'system',o:['Off','Gamma&HDR','Color Space','Camera Log'],d:'Off',what:'Compares two pictures: the original on the left half, and the picture with the chosen setting on the right half.'},
 {n:'Small Tally',t:['system','front'],o:['Off','Low','High'],d:'Off',what:'The brightness of the small tally lamp on the front.'},
 {n:'Large Tally',t:['system','rear'],o:['Off','Low','High'],d:'Off',what:'The brightness of the large tally lamp at the rear.'},
 {n:'Reset',t:'system',o:ON,d:'Off',what:'On puts all settings back to the factory settings.'}]}];
const optT=i=>i.r?`${i.r[0]} to ${i.r[1]}${i.u||''}`:i.o?i.o.join(', '):'';
const menuOf=()=>MENU.map(t=>({...t,p:pagesOf(t.t),s:t.s.map(i=>({...i,p:pagesOf(i.t)}))}));
const FA=['Center Marker','Marker Aspect','Check Field','Scan','Aspect','Peaking','False Color','Zebra Mode','Histogram','Level Meter','Waveform','Time Code','CAM USER1(VF)','CAM USER2(VF)','CAM Status','CAM Display'],FB=['Brightness','Contrast','Chroma','Phase','Aperture','Volume','Peaking Level','Backlight'];
const FN0={F1:'Waveform',F2:'Peaking',F3:'CAM Status',F4:'CAM Display',F5:'Brightness',F6:'Contrast',F7:'Peaking Level'};
function menuTabs(){return [...menuOf().map(t=>({n:t.n,what:t.what,p:t.p,items:t.s.map(i=>({n:i.n,what:i.what,p:i.p,warn:i.w,opts:optT(i),def:i.d==null?undefined:i.d+(i.u||''),go:t.n+'>'+i.n}))})),
 {n:'Function buttons',what:'Hold a button for a moment, pick a function with the VOL./MENU/SET knob and press it.',p:[15],items:[{n:'F1 to F4',what:'The four buttons around the arrows. CAM USER1, CAM USER2, CAM Status and CAM Display work functions of the camera, but not the ones where you must hold the button.',opts:FA.join(', '),def:'F1 Waveform, F2 Peaking, F3 CAM Status, F4 CAM Display',p:[15]},{n:'F5 to F7',what:'The knobs BRIGHT, CONTRAST and PEAKING.',opts:FB.join(', '),def:'F5 Brightness, F6 Contrast, F7 Peaking Level',p:[15]}]}]}
