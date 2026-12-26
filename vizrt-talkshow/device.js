/* NewTek TalkShow VS 4000 and VS 100. p = printed page = PDF page of the TalkShow User Guide. */
{
const URL='https://downloads.newtek.com/Products/Talkshow/TalkShow2_Guide.pdf',F=['vs4'],O=['vs1'];
const c=(id,n,g,what,p,o={})=>({id,n,g,what,p,...o});
const controls=[
 c('n-power','Power switch','front','Switches the unit on. A blue light goes on while it starts.',13,{use:'Open the door on the front first. No light? Check the power cable.',k:'start boot on off led'}),
 c('n-door','Front door','front','Folds down. The power switch is behind it.',13,{x:'door'}),
 c('n-name','Name plate','front','VS 4000, TalkShow.',27,{m:F}),
 c('n-ears','Rack ears','front','For mounting in a 19 inch rack. Rails are sold separately.',[14,45],{k:'mount rack rails'}),
 c('n-case','Case','body','A case of one rack unit.',[14,45],{spec:[['Size','16.75 x 1.70 x 16.19 inches']],warn:'Leave 1.5 to 2 inches free on all sides for cooling air.',k:'cooling size'}),
 ...[1,2,3,4].map(i=>c('t-in'+i,'SDI IN '+i,'video','Video for the caller: the program or another picture from the studio. The cable can carry the sound too.',[15,23],{m:i==1?['vs4','vs1']:F,label:i+'',use:'All video sources must use the same standard, NTSC or PAL. You can also use NDI over the network.',warn:'Use at most 100 meters of cable for HD.',go:'vsrc',k:'return camera bnc'})),
 ...[1,2,3,4].map(i=>c('t-out'+i,'SDI OUT '+i,'video','The picture and sound of caller '+i+' to the studio.',16,{m:i==1?['vs4','vs1']:F,label:i+'',use:'The same picture also goes over the network as NDI.',go:'ofmt',k:'caller skype bnc'})),
 c('t-gen','GENLOCK','video','Connect the reference signal of the studio here, so that the outputs run in step with the other equipment.',[16,25],{go:'gen',k:'sync black burst reference'}),
 c('t-tal','TALLY','video','Tells the unit which caller is on air, and lets a button outside work as Talk Back.',17,{m:F,spec:[['Pins 11, 12, 7, 8','Tally in, channels 1 to 4'],['Pins 1 to 4','Talk Back, channels 1 to 4'],['Pins 9, 10','Ground'],['Pin 14','3.3 V, 20 ohms'],['Pins 5, 6, 13, 15','Not used']],warn:'Make sure that the ground pins really are at ground, or parts inside can be damaged.',k:'gpi on air light'}),
 c('t-tal','TALLY','video','Tells the unit when the caller is on air, and lets a button outside work as Talk Back.',17,{m:O,spec:[['Pin 11','GPI 1, tally in'],['Pin 12','GPI 2, Talk Back'],['Pins 7, 8','GPI 3 and 4'],['Pins 9, 10','Ground'],['Pin 14','3.3 V, 20 ohms']],warn:'Make sure that the ground pins really are at ground, or parts inside can be damaged.',k:'gpi on air light'}),
 ...[1,2].map(i=>c('t-ain'+i,'AUDIO IN '+i,'sound','Analog sound for the caller, if it does not come with the video.',[10,15],{use:'Send a mix without the caller\'s own voice (mix minus).',go:'asrc',k:'xlr return mix minus'})),
 ...[1,2].map(i=>c('t-aout'+i,'AUDIO OUT '+i,'sound','Analog sound out. You choose the source and the volume at the bottom left of the TalkShow Desktop.',16,{go:'hp',k:'xlr caller'})),
 c('t-ph','PHONES','sound','For headphones, 1/4 inch. It follows the same source and volume as AUDIO OUT.',[10,16],{go:'hp',k:'headphones listen'}),
 c('t-mic','MIC (pink)','sound','The microphone of the headset for Talk Back.',16,{go:'talk',k:'headset director'}),
 c('t-out','OUT (green)','sound','The headphones of the headset for Talk Back.',16,{go:'gain',k:'headset director'}),
 c('t-mb','C/SUB, REAR, IN','pc','Audio sockets of the computer inside. The manual pictures them but does not explain them.',15),
 c('t-spdif','SPDIF OUT','pc','Digital sound of the computer inside. The manual pictures it but does not explain it.',15),
 c('t-hdmi','HDMI','pc','For the computer monitor. The manual asks for at least 1280 x 1024. A second monitor can show Skype TX.',[13,27],{k:'monitor screen display'}),
 c('t-dvi','DVI','pc','A monitor connector of the computer inside. The manual pictures it but only tells you to use HDMI.',15,{m:O,k:'monitor screen'}),
 c('t-eth','ETHERNET','pc','Two gigabit network sockets. Skype needs the internet, and NDI goes over the same network.',[10,26],{k:'network ndi lan internet'}),
 c('t-usb3','USB 3.0','pc','For the mouse, the keyboard and other devices.',[13,15],{k:'mouse keyboard'}),
 c('t-usb2','USB','pc','For the mouse and the keyboard.',[13,15],{k:'mouse keyboard'}),
 c('t-ps2','PS/2','pc','An older kind of connector for a mouse or keyboard. The manual does not explain it.',15),
 c('t-ac','Mains connector','pc','For the power cord that comes with it.',13,{use:'The manual advises an uninterruptible power supply (UPS) with a pure sine wave.',k:'power supply ac'})];
const t=(n,say,steps,cc,p,go,m)=>({n,say,steps,c:cc,p,go,...(m?{m}:{})});
const tasks=[
 t('Start the unit','turn on, power, boot',['Connect the monitor to HDMI and the mouse and keyboard to USB.','Connect the power cord and switch the monitor on.','Open the front door and press the power switch.'],['n-power','t-hdmi','t-ac'],13),
 t('Start Skype TX and claim a channel','sign in, account, first time',['Click DISPLAY and then Skype TX.','Sign in with a Skype or Microsoft account.','Type localhost and click +.','Click the channel you want to use.'],[],[27,28,29],'claim'),
 t('Call someone','make a call, dial',['Find the person in the list with contacts.','Click the camera next to the name.','Click a free channel.'],[],34,'cam'),
 t('Let people call in','receive, incoming calls, answer',['Click the tab with incoming calls at the top left.','Choose who may call.','Answer the call in the list.'],[],36,'inc'),
 t('End a call','hang up, disconnect',['Click the red button in the column of the channel.'],[],35,'hang'),
 t('Send the program to the caller','return video, picture for guest',['Connect the program to SDI IN, or use an NDI source.','Click the gear under the picture of the channel.','Open the tab Return to Caller and choose the Video Source.'],['t-in1'],[15,23],'vsrc'),
 t('Stop the caller hearing an echo','mix minus, own voice',['Make a mix without the caller\'s own voice on your sound mixer.','Connect it, and choose it as Audio Source on the tab Return to Caller.','With several callers, put each mix on its own sound channel and silence the others.'],['t-ain1','t-in1'],24,'asrc'),
 t('Speak privately to the caller','talk back, director, off air',['Connect a headset to the pink and green sockets.','Hold the Talk Back button under the picture of the caller.','CTRL and click keeps it on.'],['t-mic','t-out'],16,'talk'),
 t('Correct the color of the caller','auto color, white balance, too dark',['Click the gear under the picture of the channel.','On the tab Skype Video, switch on Auto Color.','Not enough? Switch on Proc Amp and use the sliders.'],[],[19,20],'acol'),
 t('Improve the sound of the caller','equalizer, compressor, noise',['Click the gear under the picture of the channel.','Open the tab Skype Audio.','Switch on the Equalizer, the Compressor / Limiter or the Noise Gate.'],[],[21,22,23],'eq'),
 t('Show a still picture when the video fails','snapshot, fallback, bad connection',['During the call, click the Snapshot button.','Click the camera at the bottom of the column.','Choose the automatic mode and the lowest size that you accept.'],[],35,'fall'),
 t('Lock to the studio reference','genlock, sync, black burst',['Connect the reference to GENLOCK.','Click the gear next to the clock and switch Genlock on.','Choose HD (Tri-Level) or SD (Bi-Level).'],['t-gen'],[16,25],'ref'),
 t('Choose the output format','720p, ntsc, pal, resolution',['Click the gear next to the clock.','Choose Video Standard and Output Format.'],['t-out1'],18,'ofmt'),
 t('Listen to a caller','headphones, volume',['Connect headphones to PHONES.','Choose the caller at the bottom left of the screen.','Drag the slider for the volume.'],['t-ph'],16,'hp')];
const views={angle:{n:'Angled',az:32,el:20,d:10.2,t:[0,0,0],open:0},front:{n:'Front',az:0,el:3,d:8.2,t:[0,0,0],open:0},open:{n:'Door open',az:-22,el:12,d:4.6,t:[-1,0,2],open:1},rear:{n:'Back',az:180,el:3,d:8.2,t:[0,0,0]},rl:{n:'Back, left',az:180,el:3,d:4.6,t:[1.1,0,-2]},rr:{n:'Back, right',az:180,el:3,d:4.6,t:[-1,0,-2]}};
let DOOR=null;const uns=['How the door folds and what is behind it, apart from the power switch.','The exact shape of the rack ears.'];
Guide({title:'NewTek TalkShow VS 4000',maker:'Vizrt',example:'call, echo, talk back, tally',intro:'Brings up to four Skype video calls into a live program. Tap a part to read what it does.',
 manual:{url:URL,name:'TalkShow User Guide for VS 4000 and VS 100 (PDF)',date:'NewTek, February 6, 2023',size:'52 pages',offset:0},
 modelNote:'The size comes from the drawing on page 45. The backs were measured in the photos on page 15 and the front in the photo on page 27.',
 unsure:uns,controls,tasks,door:{open:'Open the door',close:'Close the door',set:v=>DOOR?.set(v)},
 menus:{frame:'menu.html',title:'Practice screens',intro:'A working copy of the TalkShow Desktop and of Skype TX, as the manual shows them for the VS 4000. The pictures of the callers are ours, and so are the ends of sliders for which the manual gives no value. Nothing you do here makes a real call.',tabs:TKT.map(q=>({n:q[0],what:q[2],items:q[3].map(i=>({n:i[1],what:i[2],opts:i[3],p:[i[4]],go:i[0]}))}))},
 gaps:['This was a NewTek product. NewTek is now Vizrt.','The unit needs the Skype TX service of Microsoft. The manual does not say if that service still runs.',{m:O,t:'The manual shows no screens of the VS 100. It has one channel, and Multicam and Listen Only are for the VS 4000 only.'},'The manual says that you choose the NoCall picture yourself by replacing a file on the unit (page 31).'],
 views,groups:[{id:'front',n:'Front',zoom:9,open:1},{id:'video',n:'Back, video',zoom:5},{id:'sound',n:'Back, sound',zoom:5},{id:'pc',n:'Back, computer',zoom:5},{id:'body',n:'Case',zoom:18}],dist:10.2,center:[0,0,0],floor:-.24,
 models:[{id:'vs4',n:'VS 4000',over:{}},{id:'vs1',n:'VS 100',over:{title:'NewTek TalkShow VS 100',intro:'Brings one Skype video call into a live program. Tap a part to read what it does.',unsure:['The front of the VS 100. The manual has no picture of it. The model has the front of the VS 4000 without its name.',...uns]}}],
 build:(k,m)=>{DOOR=tkBuild(k,m)}});
}
