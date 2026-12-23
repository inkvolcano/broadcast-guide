/* Which lines stand together on the menu windows of the V-80HD. Only windows that the Reference Manual shows as a picture are here (p = those pages).
   Everything else is shown as a plain list, never as a screen.
   Row: ''  black gap   '=Text'  heading   '~Text'  line without a value   'Item'   'label>Item'   'label>^text'  fixed text.  '- ' in front of a label = indented */
{
const N=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)),one=(p,...r)=>()=>[{p,r}];
const AI=['Audio In 1','Audio In 2','Audio In 3/4','','USB In','Bluetooth In'],CV=(h,k)=>[`- Category>${h}: Category`,`- Value>${h}: Value`].slice(0,k||2);
const emb=o=>['3/4','5/6','7/8'].map(c=>`- Channel ${c}>${o}: Channel ${c}`);
const pic={
'Video Assign/0':()=>[{p:[15,17],r:N(1,8,i=>'Input '+i)},{p:[17],r:['HDMI Out 1','HDMI Out 2','HDMI Out 3','SDI Out 1','SDI Out 2','USB Out']}],
'Video Input/0':one([14,16],'Flip H','Flip V','EDID','','Zoom','Scaling Type'),
'Video Output/0':one([15,98],'Output Status','','Color Space','DVI-D/HDMI Signal','Brightness','Contrast','Saturation','Red','Green','Blue','','External Rec Control'),
'Video Output/1':one([16],'Output Status','','3G-SDI Mapping','Brightness','Contrast','Saturation'),
'Video Output/2':one([16],'Output Status','','Output Format','Connection Reset'),
'Split/0':one([37],'Split Type','','PGM/A Source','PST/B Source','PGM/A-Center>PGM/A Center','PST/B-Center>PST/B Center'),
'PinP&Key/0':(g,n)=>[{p:[39,40],r:['Type','Source','Time','',`Copy From PinP&Key ${2-n}>Copy From the other PinP&Key`,`Swap With PinP&Key ${2-n}>Swap With the other PinP&Key`]}],
'DSK/0':g=>{const m=g('DSK Mode');if(m=='Alpha Key')return [{p:[46],r:['DSK Mode','DSK Source','DSK Time','','Mix Level']}];if(m!='Self Key')return [{p:[47],r:['DSK Mode','Fill Source','Key Source','DSK Time','','Mix Level']}];
 return [{p:[42,44],r:['DSK Mode','DSK Source','DSK Time','','DSK Type','DSK Level']},...(g('DSK Type')=='Chroma Key'?[{p:[44,45],r:['Edge Width','','~Chroma',...['Color','Hue Width','Hue Fine','Saturation Width','Saturation Fine','Value Width','Value Fine','Despill'].map(x=>`- ${x}>Chroma: ${x}`),'- Sampling Marker>Chroma Sampling Marker']}]:[])]},
'Audio Knob Assign/0':one([49],'Input Knob 1','Input Knob 2','Input Knob 3/4','Input Knob USB IN','','Output Knob AUX 1'),
'Audio Input/0':()=>[{p:[49],r:['Analog Gain','Digital Gain','Input Level','Input Mute','Phantom +48V','Pan']},{p:[55],r:['Solo','Delay','Reverb Send','','~Main Bus','- Send>Main Bus: Send']},{p:[53,54],r:['Echo Canceller','- Depth>Echo Canceller: Depth','','Anti-Feedback>Anti Feedback','','Effect Preset','','Noise Gate','- Threshold>Noise Gate: Threshold']},{p:[54],r:['Voice Changer',...['Pitch','Formant','Robot','Mix'].map(x=>`- ${x}>Voice Changer: ${x}`)]}],
'Audio Input/1':(g,n)=>n==3?[{p:[62],r:['Digital Gain','Input Level','Input Mute','Mono','Solo','Delay']}]:[],
'Audio Input/2':one([50],'Embedded Audio Channel','Digital Gain','Input Level','Input Mute','Mono','Solo'),
'Audio Output/0':one([63],'Audio Out (XLR)','','Phones Out/Monitor','USB Out','Stream&Record'),
'Audio Output/1':()=>[{p:[55,56],r:['Level','Mute','Solo','Delay','Main Send Switch','Main Send Level','','Reverb','- Level>Reverb: Level','- Type>Reverb: Type']},{p:[58],r:['Loudness Auto Gain Control','- Integrated Gain Control>Integrated Gain Control','- Sens>Integrated Gain Control: Sens','- Momentary Gain Control>Momentary Gain Control','- Sens>Momentary Gain Control: Sens','- Target LKFS>Target LKFS']},{p:[57],r:['Adaptive Noise Reduction','- Depth>Adaptive Noise Reduction: Depth','- Talking Detector>Talking Detector','- Auto Learn>Auto Learn','- Manual Measure>Manual Measure','- Forget Learning>Noise: Forget Learning','','Lo Frequency Cut','','GEQ']}],
'Audio Output/2':(g,n)=>[{p:[63,64],r:['Delay','Reverb Return Level',`AUX ${n+1} Bus Send Level>AUX Bus Send Level`,`AUX ${n+1} Bus Send Point>AUX Bus Send Point`,'','Equalizer']}],
'AUX Bus Send Level':one([63],...AI),'AUX Bus Send Point':one([64],...AI),
'Audio Output/6':one([65],'=HDMI Out 1-3 Send',...emb('HDMI Out 1-3 Send'),'=SDI Out 1-2 Send',...emb('SDI Out 1-3 Send'),'',...AI,'Audio Player'),
'Audio Follow/0':()=>[{p:[56],r:['All','- HDMI In 1>HDMI In 1','- HDMI In 2>HDMI In 2','- HDMI In 3>HDMI In 3','- HDMI In 4>HDMI In 4','- SDI In 1>SDI In 1']},{p:[56],r:AI}],
'Audio Auto Mixing/0':one([58],'Auto Mixing View','','Audio Auto Mixing','','Audio In 1','- Weight>Audio In 1: Weight'),
'Still Image/0':one([27,29],'Load From Storage','Save To Storage','','Save To Internal Storage','','Delete Still Image'),
'Load From Storage':one([27],'Still Image','Load'),'Save To Storage':one([30],'Still Image','Save'),
'Video Player/SRT In/0':g=>g('Type')=='SRT In'?[{p:[33],r:['Type','','SRT In View','','Start/Stop','','Mode',...(g('Mode')=='Caller'?['Capacity','Remote IP Address','Remote Port']:[])]}]:[{p:[31,33],r:['Type','','Video Player View','','Import']}],
'Stream&Record/0':g=>g('Type')=='SRT Out'?[{p:[74,75],r:['Start/Stop','','SRT Out Setup','','~Target Bitrate','- Video>Target Bitrate: Video (SRT)']}]:[{p:[74],r:['Type','','Stream&Record View','','Start/Stop']},{p:[68],r:['Video Rec','- Browse Video Files>Browse Video Files','Audio Rec','- Browse Audio Files>Browse Audio Files','Encode Profile','Encode Mode']}],
'Service 1 Setup':one([67,69,70,71],'Service','','URL','~','Stream Key','~'),
'Scene Memory/0':one([79,80],'Memory Protect','','Load From Storage','Save To Storage','','Button Assign'),
'Macro/0':one([87,88],'Execute','Edit','','Load From Storage','Save To Storage','','Button Assign','','Initialize'),
'Sequencer/0':one([93,94],'- Auto Sequence>Auto Sequence','','Load From Storage','Save To Storage','','Initialize'),
'Pad':g=>g('Category')=='Audio Player'?[]:[{p:[102],r:['Category','Function','Value','','Copy','Swap']}],
'Roland Fill+Key/0':one([48],'Mode'),
'Freeze/0':one([35,36],'Freeze','Type',...N(1,4,i=>`- HDMI ${i}>HDMI ${i}`)),
'Auto Switching/0':g=>{const t=g('Type'),h=['Auto Switching','Type',''],q={'Input Scan':[24,'Scan Sequence','Scan Transition Time','Scan Target'],'Scene Memory Scan':[24,'Scan Sequence','','Memory 1 Time'],'Beat Sync':[25,'Sync Source','Scan Sequence','Scan Transition Time'],'Video Follows Audio':[25,'Audio In 1 Target','- Threshold>Audio In 1: Threshold','Audio In 2 Target']}[t]||[26,'Scan Sequence','','HDMI 1 Time'];return [{p:[q[0]],r:[...h,...q.slice(1)]}]},
'Ctl/Exp/0':g=>{const t=g('Ctl/Exp Type');return t=='Off'?[]:[{p:[t=='Exp'?104:103],r:['Ctl/Exp Type','',t=='Exp'?'~Exp':'~Ctl A',...CV(t=='Exp'?'Exp':'Ctl A')]}]},
'RS-232/Tally/GPO/GPI/Keypad/1':one([106],'Template','',...N(1,4,i=>'Tally/GPO '+i)),
'RS-232/Tally/GPO/GPI/Keypad/2':one([105],'=GPI 1',...CV('GPI 1'),'=GPI 2',...CV('GPI 2')),
'RS-232/Tally/GPO/GPI/Keypad/3':one([108],'=Keypad 0',...CV('Keypad 0'),'=Keypad 1',...CV('Keypad 1')),
'Yamaha Mixer Control':one([101],'Control','Status','Mixer IP Address','=Audio Fader Assign','Audio In 1','Audio In 2'),
'Camera Control/0':one([99,100],'Camera ID','Protocol','IP Address','Login Name','Password','','Camera Preset','Recall','- All Cameras Recall>All Cameras Recall','Store'),
'SD Card/USB Flash Drive/0':one([95,96],...['Eject','Format','Speed Test'].map(x=>`- ${x}>USB Flash Drive: ${x}`),'','Restore All Settings','Backup All Settings'),
'System/0':()=>[{p:[18],r:['Language','Date&Time','Bluetooth','HDCP','','System Format']},{p:[19,22],r:['- USB Out>^USB Out','- Stream&Record>^Stream&Record','','Panel Operation','- CUT Button Assign>CUT Button Assign','- AUTO Button Assign>AUTO Button Assign','- Effects Transition Sync>Effects Transition Sync']},{p:[111],r:['Video Fader Calibration','','Shut Down','','Factory Reset','Information']}],
'System Format':one([14],'System Format','Frame Rate'),
'Bluetooth':one([9],'Bluetooth','- Pairing>Pairing','- Status>Status'),
'Panel Lock':one([110],'All','','PGM/A All',...N(1,3,i=>`- PGM/A ${i} Button>PGM/A ${i} Button`))};
pic['Service 2 Setup']=pic['Service 1 Setup'];
/* lists of submenus: [name, what stands on the right] */
const subs={'Video Input':{p:[16],r:[...['HDMI In 1 (Scaler)','HDMI In 2 (Scaler)','HDMI In 3 (4K Scaler)','HDMI In 4 (4K Scaler)','','SDI In 1'].map(n=>[n,'No Signal'])]},
'Video Output':{p:[11,15],r:[['HDMI Out 1','Not Connected'],['HDMI Out 2','Not Connected'],['HDMI Out 3','Not Connected'],[''],['SDI Out 1','1080/59.94p'],['SDI Out 2','1080/59.94p']]},
'Mix/Wipe':{p:[22],r:[['Mix','=Mix Type'],['Wipe','=Wipe Type']]},'PinP&Key':{p:[39],r:[['PinP&Key 1','=Type'],['PinP&Key 2','=Type']]},'Audio Input':{p:[52],r:AI.map(n=>[n,''])}};
/* question boxes: page, text (# = the chosen value), and which button is marked at first (1 = OK) */
const ask={'Bluetooth/Pairing':[9,['Bluetooth Pairing','Are You Sure?'],1],'Still Image/Delete Still Image':[29,['Delete  #','Are you sure you want to delete?'],0],'Macro/Initialize':[88,['Macro Initialize','Are You Sure?'],0],'Sequencer/Initialize':[94,['Sequencer Initialize','Are You Sure?'],0],'Camera Control/Store':[100,['Store','Are you sure you want to store?'],0],'System/Factory Reset':[111,['Factory Reset','All settings will be lost!'],0]};
window.V80PIC={pic,subs,ask};
}
