/* Menus of the JVC GD-463D10, from JVC's instructions LCT2574-001A-H. PDF page = printed page + 1.
   n name, what, w note, o choices, bar [left word, right word], p pages, d value in the manual's own picture (a bar as 0 to 30, counted from its place in the picture). */
const PG={safe:1,place:2,space:3,care:5,remote:6,parts:7,stand:8,start:9,conn:10,d3:11,d3set:12,input:13,useful:14,codes:15,codes2:16,picture:17,feat:18,sound:19,features:20,setup:21,video:22,trouble:23,trouble2:24,tech:25,spec:26,spec2:27,dim:28};
const pagesOf=t=>[...new Set([t].flat().map(x=>{if(!PG[x])throw Error('no page '+x);return PG[x]}))],URLM='https://manuals.jvckenwood.com/download/files/LCT2574-001A-H.pdf',OFF=1;
const ON=['On','Off'],HD='Not available with an HDMI input.',PCN='Not available with HDMI or PC.';
const MENU=[
{n:'Picture',t:'picture',what:'How the picture looks. Press MENU, pick it and press OK. The menu goes away after one minute without a press.',s:[
 {n:'Picture Mode',t:'picture',o:['Bright','Soft','Standard','Game Mode'],d:'Standard',what:'A ready-made look. Bright is for a fairly bright room, Soft for a dark room, Standard for normal light and Game Mode for video games. You can adjust each one further.'},
 {n:'Backlight',t:'picture',bar:['Darker','Brighter'],d:24,what:'The brightness of the light behind the panel.'},
 {n:'Contrast',t:'picture',bar:['Lower','Higher'],d:15,what:'The contrast of the picture.'},
 {n:'Brightness',t:'picture',bar:['Darker','Brighter'],d:15,what:'The brightness of the picture.'},
 {n:'Sharpness',t:['picture','d3set'],bar:['Softer','Sharper'],d:15,what:'The sharpness of the picture.',w:HD+' Set it to the lowest value when you see double in 3D with a component input.'},
 {n:'Color',t:'picture',bar:['Lighter','Deeper'],d:15,what:'The strength of the colours.'},
 {n:'Tint',t:'picture',bar:['Reddish','Greenish'],d:15,what:'The hue of the colours.',w:'Only with NTSC.'},
 {n:'White Balance',t:'picture',o:['Warm','Mid','Cool'],d:'Cool',what:'The colour temperature of white.'},
 {n:'Features',t:['picture','feat'],what:'More picture settings. Pick it and press OK.',s:[
  {n:'Clear SD',t:'feat',o:['Off','Mode-1','Mode-2'],d:'Off',what:'Makes the picture clearer.',w:PCN+' While it is on, Digital VNR, DigiPure, MPEG Noise Reduction and Picture Management do not work.'},
  {n:'Digital VNR',t:['feat','trouble'],o:ON,d:'Off',what:'Reduces noise in the picture.',w:PCN},
  {n:'DigiPure',t:['feat','trouble'],o:ON,d:'Off',what:'Makes outlines look natural. Switch it on when the picture is not sharp.',w:PCN},
  {n:'Pull Down',t:'feat',o:['On','Off','Auto'],d:'Auto',what:'Shows cinema film smoothly. Auto switches it on and off by itself.',w:'Not available with PC.'},
  {n:'Color Management',t:'feat',o:ON,d:'On',what:'Keeps the colours in a natural balance.'},
  {n:'Picture Management',t:'feat',o:ON,d:'On',what:'Makes bright and dark pictures easier to see.'},
  {n:'Smart Picture',t:'feat',o:ON,d:'On',what:'Makes white areas easier to see.',w:'Not available when Picture Mode is Bright.'},
  {n:'Dynamic Backlight',t:'feat',o:ON,d:'On',what:'Turns the back light down when the picture is dark.'},
  {n:'MPEG Noise Reduction',t:'feat',o:ON,d:'On',what:'Reduces the noise of MPEG video.',w:PCN},
  {n:'Color System',t:'feat',scr:'color',o:['PAL','SECAM','NTSC3.58','NTSC4.43','Auto'],d:'PAL',what:'The colour system of the signal. Pick Auto for videos. Change it when there is no colour.',w:'Not available with PC.'},
  {n:'Zoom',t:['feat','tech'],scr:'zoom',o:['Panoramic','Regular','14:9 Zoom'],d:'Panoramic',what:'The picture shape that Auto uses when the signal does not say its shape.'}]}]},
{n:'Sound',t:'sound',what:'How the sound comes out of the speakers.',s:[
 {n:'Bass',t:'sound',bar:['Weaker','Stronger'],d:3,what:'The low tones.'},{n:'Treble',t:'sound',bar:['Weaker','Stronger'],d:6,what:'The high tones.'},{n:'Balance',t:'sound',bar:['Left stronger','Right stronger'],d:15,what:'The balance between the two speakers.'},
 {n:'Cinema Surround',t:['sound','useful'],o:['High','Low','Mono','Off'],d:'Off',what:'Makes the sound seem to come from all around.',w:'Not with headphones.'},
 {n:'Auto Volume Control',t:'sound',o:ON,d:'Off',what:'Turns the sound down by itself when the signal is too loud.',w:'Not with headphones.'},
 {n:'MaxxBass',t:['sound','useful'],o:['Low','High','Off'],d:'Off',what:'Makes the low tones fuller.',w:'Not with headphones.'}]},
{n:'Features',t:'features',what:'The blue screen, the lock of the touch buttons and the power lamp.',s:[
 {n:'Blue Back',t:'features',o:ON,d:'On',what:'Shows a blue screen and switches the sound off when the signal is weak or missing.',w:'It does not work in the 3D mode SIDE BY SIDE 2.'},
 {n:'Control Lock',t:'features',o:ON,d:'Off',what:'Locks the touch buttons on the monitor.'},
 {n:'Power Lamp',t:['features','parts'],o:ON,d:'On',what:'Lights the power lamp while the monitor is on.'}]},
{n:'Set Up',t:'setup',what:'Settings for the inputs.',s:[
 {n:'Video Setting',t:['setup','video'],scr:'video',o:['Component','Composite'],d:'Component',what:'Tells the monitor which signal is on VIDEO-1. Press the yellow button to change between component (Pr/Pb/Y) and composite (V). The blue button gives a name to the device.',w:'The list of names is not in the manual.'},
 {n:'HDMI-1 Audio Setting',t:['setup','tech'],o:['Digital','Analog','Auto'],d:'Auto',what:'Where the sound of HDMI-1 comes from. Digital or Auto is for HDMI devices. Analog or Auto is for DVI devices with a separate sound cable.',w:'Not for HDMI-2 and HDMI-3.'},
 {n:'HDMI Mode Setting',t:['setup','trouble2'],scr:'hdmi',what:'Change the mode between 1 and 2 when an HDMI input shows no picture or a bad one.',s:[1,2,3].map(i=>({n:'Mode',id:'HDMI-'+i,t:'setup',o:['1','2'],d:i==1?'1':'2',what:`The mode of HDMI-${i}.`}))},
 {n:'PC Setting',t:'setup',what:'Settings for the picture of a computer.',w:'Only available with the input PC.',s:[
  {n:'PC Position',t:'setup',scr:'pos',what:'Moves the picture with ▲ ▼ ◀ ▶. OK keeps the place, and the blue button puts it back.'},
  {n:'Phase',t:'setup',bar:['Lower','Higher'],d:15,what:'Makes the picture sharp.'},
  {n:'Pixel',t:'setup',bar:['Lower','Higher'],d:15,what:'Adjusts the picture across its width.'}]}]}];
const optT=i=>i.bar?`${i.bar[0]} to ${i.bar[1].toLowerCase()}`:i.o?i.o.join(', '):'';
const menuOf=()=>{const f=l=>l.map(i=>({...i,id:i.id||i.n,p:pagesOf(i.t),s:i.s&&f(i.s)}));return f(MENU)};
function menuTabs(){return menuOf().map(t=>{const out=[],walk=(l,path)=>{for(const i of l){out.push({n:i.id,at:path.length>1?path.slice(1).join(' > '):'',what:i.what,p:i.p,warn:i.w,opts:i.bar||i.o?optT(i):'',go:[...path,i.id].join('>')});if(i.s)walk(i.s,[...path,i.id])}};walk(t.s,[t.id]);return {n:t.n,what:t.what,p:t.p,items:out}})}
