/* Roland UVC-02: every setting of the UVC-02 Setup Tool (Owner's Manual pages 7 to 10). d = value printed bold there. num: mn to mx; the steps in between are not in the manual. */
{
const U='https://static.roland.com/assets/media/pdf/UVC-02_manual_eng02_W.pdf',CL=['RED','GREEN','YELLOW','BLUE','PURPLE','CYAN','WHITE'],items=[],tabs=[];
const tab=(id,n,title)=>{tabs.push({id,n,title})},add=(id,g,n,t,o,d,what,p,x={})=>items.push({id,g,n,t,o,d,what,p:[p],tab:id.split('/')[0],...x});
const sw=(id,g,d,what,p)=>add(id,g,'SWITCH','sw',['OFF','ON'],d,what,p),num=(id,g,n,mn,mx,d,u,what,p)=>add(id,g,n,'num',[mn+' to '+mx+(u?' '+u:'')],d,what,p,{mn,mx,u});
tab('sys','SYSTEM','SYSTEM SETTINGS');
num('sys/bright','LED','BRIGHTNESS',0,100,90,'','Brightness of all lights.',10);
for(const [i,n] of [['audio','AUDIO OUT'],['talk','TALK'],['video','VIDEO OUT']])add('sys/'+i,'LED',n,'sel',CL,'RED','Color of the light of this button.',10);
add('sys/fmt','USB VIDEO FORMAT','USB VIDEO FORMAT','sel',['PERFORMANCE (MJPEG & YUY2)','QUALITY (YUY2)'],'QUALITY (YUY2)','QUALITY sends only uncompressed YUY2 (1080p, 720p, 480p, 576p and 1600 x 1200). PERFORMANCE also offers compressed MJPEG.',10);
add('sys/import','SETTING DATA','FILE IMPORT','act',[],null,'Opens a saved file (.uvc02) and writes its settings to the UVC-02. The settings in the unit are overwritten.',10);
add('sys/export','SETTING DATA','FILE EXPORT','act',[],null,'Saves all settings in a file (.uvc02) on the computer.',10);
add('sys/reset','SETTING DATA','FACTORY RESET','act',[],null,'Puts all settings back to the factory values. A window asks you to confirm with OK.',11);
add('sys/fw','FIRMWARE','VERSION','info',[],null,'The version of the program in the UVC-02.',11);
tab('btn','A1/A2 BUTTON','BUTTON(A1/A2) SETTINGS');
add('btn/a1','A1','A1 BUTTON FUNCTION','sel',['VOICE CHANGE','SFX 1','SLIDESHOW'],'VOICE CHANGE','What the A1 button does: change the voice, play a sound, or go to another slide on the computer.',7);
add('btn/a1v','A1','VOICE CHANGE for MIC and H.MIC','sel',['GIRL'],'GIRL','The type of voice, separately for MIC and H.MIC. The manual pictures GIRL and does not list the others.',7,{ro:1});
add('btn/a1s','A1','SLIDESHOW for A1','sel',['PREV.','NEXT'],'PREV.','One slide back or forward on the computer.',7);
add('btn/a2','A2','A2 BUTTON FUNCTION','sel',['REVERB','SFX 2','SLIDESHOW'],'SFX 2','What the A2 button does: add reverb, play a sound, or go to another slide on the computer.',7);
add('btn/a2r','A2','REVERB SIZE and LEVEL','info',[],null,'Size and strength of the reverb. The picture shows 5 for both; the range is not in the manual.',7);
add('btn/a2s','A2','SLIDESHOW for A2','sel',['PREV.','NEXT'],'NEXT','One slide back or forward on the computer.',7);
add('btn/wav','A1','CHANGE... (sounds SFX 1 and SFX 2)','act',[],null,'Choose your own WAV file for SFX 1 or SFX 2: 44.1 or 48 kHz, 16 bits, 5 seconds at most. PRESET 1 and PRESET 2 bring the standard sounds back.',7);
tab('talk','TALK BUTTON','BUTTON(TALK) SETTINGS');
add('talk/mode','OPERATING MODE','OPERATING MODE','sel',['TOGGLE TALK/MUTE','PUSH TO TALK','PUSH TO MUTE'],'TOGGLE TALK/MUTE','TOGGLE: each press switches the mics on or off. PUSH TO TALK: the mics are on while you hold the button. PUSH TO MUTE: they are off while you hold it.',8);
add('talk/att','MIC ATT.','MIC ATT.','sel',['-20 dB','0 dB'],'0 dB','Choose -20 dB when the mic is too loud and distorts. Normally 0 dB.',8);
tab('audio','AUDIO','AUDIO ROUTING SETTINGS');
add('audio/tpl','TEMPLATE','TEMPLATE','sel',['WEB PRESENTATION','WEB MEETING','USB LOOPBACK'],'WEB PRESENTATION','Sets the routing for a situation. WEB MEETING keeps the mic out of MONITOR OUT and PHONES. USB LOOPBACK sends the sound from the computer back to it.',8);
for(const n of ['HDMI','AUX','MIC','H.MIC','SFX 1','SFX 2','USB IN'])for(const [q,t] of [['u','USB OUT'],['m','MONITOR/PHONES']])add(`audio/${n}/${q}`,'ROUTING',`${n} to ${t}`,'sw',['OFF','ON'],n=='USB IN'&&q=='u'?'OFF':'ON',`Sends ${n=='USB IN'?'the sound from the computer':n} to ${q=='u'?'the computer':'MONITOR OUT and PHONES'}.`,8,{pic:1});
for(const [T,N] of [['mic','MIC'],['hmic','H.MIC']]){tab(T,'EFFECT '+N,'EFFECT('+N+') SETTINGS');const i=s=>T+'/'+s;
add(i('tpl'),'TEMPLATE','TEMPLATE','sel',['NOISE REDUCTION','CLEAR VOICE','HARD COMP.'],'CLEAR VOICE','Sets all effects at once. NOISE REDUCTION: less noise around you. CLEAR VOICE: clearer voices. HARD COMP.: picks up quiet sounds too.',9);
sw(i('ns'),'NOISE SUPPRESSOR','ON','Reduces noise.',9);add(i('nst'),'NOISE SUPPRESSOR','TYPE','sel',['NORMAL','ADAPTIVE'],'ADAPTIVE','NORMAL removes sound below the level you set. ADAPTIVE studies the noise around you and removes it.',9);num(i('nsl'),'NOISE SUPPRESSOR','LEVEL',1,10,1,'','A higher value removes more noise.',9);
sw(i('de'),'DE-ESSER','OFF','Softens sharp s sounds.',9);num(i('del'),'DE-ESSER','LEVEL',1,10,7,'','A higher value removes more of the high sounds.',9);
sw(i('eq'),'EQ','ON','Changes the tone.',9);num(i('lc'),'EQ','LOW CUT',20,500,100,'Hz','Frequency of the low cut filter.',9);add(i('lcc'),'EQ','LOW CUT CURVE','sel',['-6 dB/Oct','-18 dB/Oct','-24 dB/Oct'],'-18 dB/Oct','How steep the low cut filter is.',9,{part:1});num(i('hc'),'EQ','HIGH CUT',2,20,16,'kHz','Frequency of the high cut filter.',9);add(i('hcc'),'EQ','HIGH CUT CURVE','sel',['-6 dB/Oct','-24 dB/Oct'],'-24 dB/Oct','How steep the high cut filter is.',9,{part:1});
for(const [n,f,u,a,b,q,x] of [['LO',250,'Hz',20,20000,1.4,1],['MID',800,'Hz',20,20000,1.4,-2],['HI',2500,'Hz',20,20000,1.4,3]]){const w={LO:'low',MID:'middle',HI:'high'}[n];num(i(n+'f'),'EQ',n+' FREQUENCY',a,b,f,u,`Frequency of the ${w} filter.`,9);num(i(n+'q'),'EQ',n+' Q',.3,16,q,'',`Width (Q) of the ${w} filter.`,9);num(i(n+'g'),'EQ',n+' GAIN',-12,12,x,'dB',`Boost or cut of the ${w} filter.`,9)}
sw(i('ex'),'EXPANDER','ON','Makes quiet sounds even quieter.',9);num(i('ext'),'EXPANDER','THRESHOLD',-80,0,-36,'dB','Sounds below this level get quieter.',9);add(i('exr'),'EXPANDER','RATIO','sel',['1:1','1:1.4','1:INF'],'1:1.4','How strongly the sound is reduced.',9,{part:1});num(i('exa'),'EXPANDER','ATTACK',1,100,50,'ms','Time until it starts to work.',9);num(i('exl'),'EXPANDER','RELEASE',50,5000,200,'ms','Time until it stops working.',9);
sw(i('co'),'COMPRESSOR','ON','Makes loud sounds quieter.',9);num(i('cot'),'COMPRESSOR','THRESHOLD',-80,0,-21,'dB','Sounds above this level get quieter.',9);add(i('cor'),'COMPRESSOR','RATIO','sel',['1:1','1:1.2','1:INF'],'1:1.2','How strongly the sound is reduced.',9,{part:1});num(i('cog'),'COMPRESSOR','POST GAIN',0,30,3,'dB','Raises the level at the end.',9);num(i('coa'),'COMPRESSOR','ATTACK',1,100,1,'ms','Time until it starts to work.',9);num(i('col'),'COMPRESSOR','RELEASE',50,5000,1600,'ms','Time until it stops working.',9)}
tab('oth','EFFECT OTHERS','EFFECT OTHERS');
sw('oth/ec','ECHO CANCELLER','ON','Keeps the sound from the computer out of the mic, so the other person does not hear an echo.',9);num('oth/ecl','ECHO CANCELLER','LEVEL',1,5,3,'','A higher value lets less computer sound into the mic.',9);
sw('oth/af','ANTI-FEEDBACK','ON','Reduces howling when a mic picks up a speaker or headphones.',9);
sw('oth/du','DUCKER','OFF','Makes the other sound quieter when somebody talks into the mic.',9);for(const n of ['HDMI','AUX','USB'])add('oth/dt'+n,'DUCKER','TARGET '+n,'sw',['OFF','ON'],'ON',`Make ${n} quieter while somebody talks.`,10);num('oth/dul','DUCKER','LEVEL',-48,-18,-36,'dB','How much quieter.',10);num('oth/dus','DUCKER','MIC SENS',-30,-6,-18,'dB','It works when the mic is louder than this.',10);num('oth/duh','DUCKER','HOLD',1,10,5,'','How long the other sound stays quiet.',10);
sw('oth/hc','USB IN HIGH CUT','ON','Takes the highest tones out of the sound from the computer.',10);num('oth/hcf','USB IN HIGH CUT','FREQUENCY',2,20,16,'kHz','Frequency of this filter.',10);
num('oth/als','OUTPUT AUTO LEVELER','SENS',-30,-6,-12,'dB','Sound below this level is raised, sound above it is lowered.',10);num('oth/alh','OUTPUT AUTO LEVELER','HOLD',1,10,5,'','Small: even small changes are evened out. Large: smooth changes.',10);
add('oth/d1','OUTPUT DELAY','USB OUT SWITCH','sw',['OFF','ON'],'OFF','Delays the sound to the computer.',10);num('oth/d1t','OUTPUT DELAY','USB OUT TIME',0,1000,100,'ms','Length of that delay.',10);add('oth/d2','OUTPUT DELAY','MONITOR/PHONES SWITCH','sw',['OFF','ON'],'OFF','Delays the sound of MONITOR OUT and PHONES.',10);num('oth/d2t','OUTPUT DELAY','MONITOR/PHONES TIME',0,1000,100,'ms','Length of that delay.',10);
window.U2={U,items,tabs,CL,by:i=>{const o=items.find(x=>x.id==i);if(!o)throw Error('item '+i);return o},url:p=>U+'#page='+p,label:p=>'Manual p. '+p,val:(o,v)=>v==null?'':o.t=='num'?v+(o.u?' '+o.u:''):v};
}
