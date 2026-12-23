/* Modes and settings of the HERO3+ and HERO3: name, text, sheets of the PDF, options.
   V: PB HERO3+ Black, PS HERO3+ Silver, B HERO3 Black, S HERO3 Silver, W HERO3 White. x() picks the value for this model, in that order. */
const x=(PB,PS,B,S,W)=>({PB,PS,B,S,W})[V],PLUS=V[0]=='P',HP=PLUS?'HERO3+':'HERO3',ED=x('Black','Silver','Black','Silver','White'),PRT=V=='PB'||V=='B'||V=='S',BLK=V=='PB'||V=='B',SB='Shutter/Select button',MB='Power/Mode button',WL=x('Wi-Fi','Wireless','Wi-Fi','Wi-Fi','Wireless'),WB=WL+' On/Off button',LV='Hold the '+SB+' for 2 seconds to leave the settings from any point.',MAP=x([11],[6],[9],[9],[6]),NAV=x([21],[12],[20],[20],[12]);
const MN={
video:['Video','Records video.',x([16],[9],[14],[14],[9])],
photo:['Photo','Takes one photo.'+(BLK?' With Continuous Photo on, it keeps taking photos while you hold the button.':''),x([17,25],[10],[15,25],[15],[10])],
burst:['Burst Photo','Takes a quick series of photos: '+x('30','10','30','10','3')+' in 1 second'+(V=='W'?'.':', unless you change it.'),x([18,26],[10,14],[16,26],[16,25],[10])],
lapse:['Time Lapse','Takes a photo at every interval until you stop.',x([19,26],[11,14],[17,26],[17,25],[11,14])],
set:['Settings','Opens the settings of the whole camera.',x([20,21],[11,12],[18,20],[18,20],[11,12])],
play:['Playback','Shows only when the camera is connected to a TV or an LCD Touch BacPac.',x([20,59,60],[12,27,28],[13,55],[13,51],[12,26,27])]};
const RES=x(
 ['4K: 15','4K 17:9: 12','2.7K: 30','2.7K 17:9: 24','1440p: 48, 30, 24','1080p: 60, 48, 30, 24','1080p SuperView: 60, 48, 30 (default), 24','960p: 100, 60, 48','720p: 120, 60','720p SuperView: 100, 60, 48','WVGA: 240'],
 ['1080p: 60, 30','960p: 60 (default), 30','720p: 120, 60, 30','WVGA: 120, 60'],
 ['4K: 15','4K Cin: 12','2.7K: 30','2.7K Cin: 24','1440p: 48 (default), 30, 24','1080p: 60, 48, 30, 24','960p: 100, 48','720p: 120, 60','WVGA: 240'],
 ['1080p: 30 (default), 24','960p: 48, 30','720p: 60, 30','WVGA: 120'],
 ['1080p: 30, Medium view','960p: 30 (default)','720p: 60, 30','WVGA: 60']);
const FOVT=x('Medium and Narrow are for 1080p and 720p, and Medium also for 2.7K 17:9. 720p at 120 has only Ultra Wide and Narrow.','1080p and 720p also have Medium and Narrow. The rest is Ultra Wide.','1080p also has Medium and Narrow. The manual says that Medium and Narrow would come in an update, and that 720p at 120 has only Ultra Wide and Narrow.','1080p also has Medium and Narrow. The rest is Ultra Wide.','Ultra Wide, but 1080p is Medium.');
const uq=a=>[...new Set(a)],EXI='The '+SB+' leaves this menu. '+LV;
const IT={
res:['Video resolution, fps and FOV','Here you set the resolution, the frames per second (fps) and the field of view (FOV). '+FOVT+(V=='PB'?' Auto Low Light is in this menu too: it lowers the fps by itself in the dark, and is on by default.':'')+' The numbers behind each resolution are the fps for NTSC.',x([22,23,24],[13],[21,22,23],[21,22,23],[13,14]),RES],
mp:['Photo resolution','The size of the photos in the Photo, Burst and Time Lapse modes.',x([25],[14],[24],[24],[]),x(['12MP Ultra Wide (default)','7MP Ultra Wide or Medium','5MP Medium'],['10MP Wide (default)','7MP Wide','5MP Medium'],['12MP Wide (default)','7MP Wide or Medium','5MP Wide'],['11MP Wide (default)','8MP Wide','5MP Wide or Medium'],[])],
cont:['Continuous Photo','In Photo mode the camera keeps taking photos while you hold the '+SB+'. It stays like this until you set it back to single photos.',x([25],[],[25],[],[]),['3 photos a second','5 photos a second','10 photos a second']],
rate:['Burst Photo','How many photos a burst takes.',x([26],[14],[26],[25],[]),x(['3, 5 or 10 photos in 1 second','10 photos in 2 seconds','30 photos in 1 second (default)','30 photos in 2 or 3 seconds'],['3 or 5 photos in 1 second','10 photos in 1 second (default)'],['3, 5 or 10 photos in 1 second','10 photos in 2 seconds','30 photos in 1 second (default)','30 photos in 2 or 3 seconds'],['3 or 5 photos in 1 second','10 photos in 1 second (default)','10 photos in 2 seconds'],[])],
inter:['Time Lapse','The time between two photos.'+x('','',' 0.5 seconds needs a Class 10 card.',' 0.5 seconds needs a Class 10 card.',''),x([19,26],[11,14],[17,26],[25,48],[11,14]),['0.5 seconds (default)','1, 2, 5, 10, 30 or 60 seconds']],
cap:['Capture Settings','Opens a menu: '+x('Upside Down, Spot Meter, Simultaneous Video and Photo, Looping Video and Protune','Upside Down, Spot Meter and Looping Video','Upside Down, Spot Meter, Simultaneous Video and Photo, Looping Video, Protune and White Balance','Upside Down, Spot Meter, Looping Video, Protune and White Balance','')+'.',x([27,32],[15,17],[27,32],[26,31],[])],
stup:['Set Up','Opens the menu for the camera itself: the start mode, the lights, the beeps, the clock and more.',x([28,44],[15,19],[28,40],[27,38],[16,18])],
air:[x('Wireless Controls','Wireless Controls','Wireless Controls','Wireless Controls','Wireless Controls'),'Opens the '+WL+' menu, for the app and the remote.',x([29,52],[16,24],[29,49],[28,46],[17,23])],
bin:['Delete','Deletes the last file, or everything. ALL also formats the card.',x([30],[16,17],[30],[29],[17,18]),['CANCEL (default)','LAST','ALL: every file on the card is erased']],
updown:['Upside Down','For a camera that hangs upside down. You then don\'t have to turn the files later.',x([33],[18],[33],[32],[15]),['Camera right side up (default)','Camera upside down']],
spot:['Spot Meter','For filming from a dark place into a bright one, such as out of a car. A symbol shows on the status screen when it is on.',x([33],[18],[33],[32],[15]),['Off (default)','On']],
vphoto:['Simultaneous Video and Photo','Takes photos while you record video. Works only with Protune off and at '+x('1440p24, 1080p30, 1080p24 or 720p60 (PAL: 1080p25, 720p50)','','1440p24, 1080p30, 1080p24 or 720p60','','')+'.',x([34,35],[],[34],[],[]),['Off','A photo every 5, 10, 30 or 60 seconds']],
loop:['Looping Video','Records over the oldest part, so only the last minutes stay.'+(PRT?' Not with Protune on.':''),x([36],[18,19],[35],[33],[15,16]),['Off (default)','Max video: until the card is full, then over the old video','5, 20, 60 or 120 minutes']],
pt:['Protune',x('High quality with less compression, for editing. You also set white balance, color, ISO, sharpness and exposure yourself.','','High quality with less compression and neutral colors, for editing. You can then also set the white balance.','High quality with less compression and neutral colors, for editing. You can then also set the white balance.','')+' It changes which resolutions you can use.',x([37,38,39],[],[36,37],[34,35],[]),x(['Off (default)','On: 4K, 2.7K, 1440p, 1080p, 960p at 100 and 60, and 720p at 120, 100 and 60'],[],['Off (default)','On: 4K, 2.7K, 1440p, 1080p, 960p at 100 and 720p at 120'],['Off (default)','On: 1080p at 30 and 24, 960p at 48 and 30, 720p at 60'],[])],
wb:['White Balance','The color tone of the video. Only with Protune on.',x([40],[],[38],[36],[]),['Auto'+x(' (default)','','',' (default)',''),'3000K: lamps, sunrise or sunset',x('5500K: average daylight, slightly cool light','','5500K: daylight','5500K: daylight',''),x('6500K: clouds','','6500K: cool white fluorescent light','6500K: cool white fluorescent light',''),'Cam RAW: hardly processed, for editing']],
color:['Color','The color profile. Only with Protune on.',[41],['GoPro Color (default)','Flat: neutral, keeps more detail for editing']],
iso:['ISO Limit','How sensitive the camera may get in low light. Higher is brighter with more noise. Only with Protune on.',[42],['6400 (default)','1600','400: darker, less noise']],
sharp:['Sharpness','Only with Protune on.',[42],['High (default)','Medium','Low: softer, more freedom in editing']],
ev:['Exposure','Makes the video brighter or darker, within the ISO Limit. Only with Protune on.',[43],['+2.0 to -2.0 in steps of 0.5','0 (default)']],
def:['Default Mode at Power Up','The mode that the camera starts in.',x([45],[20],[41],[39],[19]),['Video (default)','Photo','Burst Photo','Time Lapse']],
one:['One Button','The camera starts recording as soon as you turn it on: video, or a time lapse. Does not work while the remote or the app is connected.',x([46,47],[20,21],[42,43],[40,41],[19,20]),['Off (default)','On']],
tv:['NTSC / PAL','Sets the frame rates for the TV system of your region.',x([48],[21],[44],[42],[20]),['NTSC'+(V=='PB'?'':' (default)')+': North America','PAL: most other regions']],
osd:['Onscreen Display','Shows or hides the icons and file information during playback.',x([48],[22],[45],[42],[21]),['On (default)','Off']],
led:['Camera status lights','Which red lights work.',x([48],[22],[45],[43],[21]),['4 (default)','2: front and back','Off']],
beep:['Sound indicator','The volume of the beeps.',x([49],[22],[45],[43],[21]),['100% (default)','70%','Off']],
aoff:['Manual Power Off','Turns the camera off when you do nothing for a while.',x([49],[22],[46],[43],[21]),['Manual (default): the camera stays on','60, 120 or 300 seconds']],
date:['Month / Day / Year / Time','Sets the clock. If the battery is out for a long time, you must set it again.',x([50],[23],[47],[44],[22])],
wifi:[WL,'Choose what the camera connects to.',x([52,54,55],[24],[49,50,51],[46,47],[23]),x(['GoPro App','Wi-Fi RC: the remote, with CURRENT or NEW'],['GoPro App'],['Wi-Fi RC: the remote, with CURRENT or NEW'],['Wi-Fi RC: the remote, with CURRENT or NEW'],['GoPro App'])],
exit:['EXIT',EXI,x([21,31],[12,17],[20,31],[20,30],[12,18])]};
