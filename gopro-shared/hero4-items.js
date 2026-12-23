/* Modes and settings of the HERO4 Black and Silver: name, text, sheets of the PDF, options. b(sheets Black, sheets Silver). */
const SI=V=='S',b=(x,y)=>SI?y:x,SB='Shutter/Select button',MB='Power/Mode button',TB='Settings/Tag button',ONLY='Only with an LCD Touch BacPac, sold separately. ';
const MN={video:'Video',photo:'Photo',multi:'Multi-Shot',play:'Playback',setup:'Setup'};
/* capture modes */
const CMI={
video:['Video','Records video.',b([11],[13,14])],
tlv:['Time Lapse Video','Makes one video from pictures taken at an interval. No sound. Only in 4K and 2.7K 4:3.',b([11],[13])],
vphoto:['Video + Photo','Records video and takes a photo every 5 to 60 seconds.',b([11,13],[13,15])],
loop:['Looping','Records over the oldest part, so only the last minutes stay.',b([11,13],[13,16])],
photo:['Single','Takes one photo.',b([18],[19,20])],
cont:['Continuous','Keeps taking photos while you hold the '+SB+'.',b([18,19],[19,20])],
night:['Night','Takes one photo with a long exposure, up to 30 seconds.',b([18],[19,20])],
burst:['Burst','Takes up to 30 photos in 1 second.',b([21,22],[23])],
lapse:['Time Lapse','Takes a photo at every interval until you stop.',b([21,22],[23,24])],
nlapse:['Night Lapse','Takes photos at an interval with a long exposure.',b([21,22],[23,24])]};
const RESB=['4K: 30, 24','4K SuperView: 24','2.7K: 60, 48, 30, 24','2.7K SuperView: 30','2.7K 4:3: 30','1440p: 80, 60, 48, 30, 24','1080p: 120, 90, 60 (default), 48, 30, 24','1080p SuperView: 80, 60, 48, 30, 24','960p: 120, 60','720p: 240, 120, 60, 30','720p SuperView: 120, 60','WVGA: 240'],RESS=['4K: 15','2.7K: 30, 24','2.7K 4:3: only for Time Lapse Video','1440p: 48, 30, 24','1080p: 60 (default), 48, 30, 24','1080p SuperView: 60, 48, 30, 24','960p: 100, 60','720p: 120, 60, 30','720p SuperView: 100, 60','WVGA: 240'];
const IT={
inter:['Interval','The time between two photos, or for Looping the part that stays on the card.',b([13,20,24],[15,16,22,26]),['Time Lapse Video: 0.5 (default) to 60 seconds','Video + Photo: 5 to 60 seconds','Looping: 5, 20, 60 or 120 minutes, or max video','Continuous: 3 (default), 5 or 10 photos a second','Time Lapse: 0.5 (default) to 60 seconds','Night Lapse: Continuous (default), or 4 seconds to 60 minutes']],
res:['Resolution','More lines give more detail. SuperView stretches a 4:3 picture to the full 16:9 width. The frames per second behind each one are for NTSC.',b([14,15,16],[16,17,18]),b(RESB,RESS)],
fps:['Frames per second','A high number gives slow motion. The choice depends on the resolution.',b([14],[16,17])],
fov:['Field of view (FOV)','How much the picture shows. The choice depends on the resolution.',b([14,17],[16,17,18]),['Ultra Wide: the most, steadiest picture','Medium','Narrow: the least, less distortion']],
low:['Auto Low Light','Lowers the frame rate by itself when it gets dark. '+b('','Not at 240, 30 or fewer frames per second.'),b([17],[19]),['On (default)','Off']],
spot:['Spot Meter','Sets the exposure from one spot, for filming from a dark place into a bright one. Each mode has its own setting.',b([17,21,25],[19,22,27]),['Off (default)','On']],
pt:['Protune','Gives control over color, ISO, sharpness and exposure. PT appears on the display when it is on. Each mode has its own setting.',b([34],[36]),['Off (default)','On: the Protune settings appear']],
shut:['Shutter','How long the shutter stays open. Only for Night and Night Lapse. Put the camera on a tripod.',b([20,24],[21,25]),['Auto, up to 2 seconds (default)','2, 5, 10, 15, 20 or 30 seconds']],
mp:['Megapixels','The size of your photos.',b([20,25],[22,26]),['12MP Wide (default)','7MP Wide','7MP Medium','5MP Medium']],
rate:['Rate','How many photos a burst takes. Only for Burst.',b([23],[25]),['3, 5 or 10 photos in 1 second','10 photos in 2 or 3 seconds','30 photos in 1 second (default)','30 photos in 2, 3 or 6 seconds']],
wb:['White Balance','The color tone. A Protune setting.',b([35],[37]),['Auto (default)','3000K: warm light','5500K: slightly cool light','6500K: cool light, clouds','Native: hardly corrected, for editing']],
color:['Color','The color profile. A Protune setting.',b([35],[37]),['GoPro Color (default)','Flat: neutral, keeps more detail for editing']],
iso:['ISO Limit','How sensitive the camera may get in low light. Higher is brighter with more noise. A Protune setting.',b([36],[38]),['Video: 6400, 3200, 1600 (default), 800, 400','Photo: 800 (default), 400, 200, 100']],
sharp:['Sharpness','A Protune setting.',b([36],[38]),['High (default)','Medium','Low']],
ev:['Exposure Value Compensation','Makes the picture brighter or darker, within the ISO Limit. A Protune setting.',b([37],[39]),['-2.0 to +2.0 in steps of 0.5','0 (default)']],
wifi:['Wireless','Connects the camera to the app or a remote. The blue light blinks when it is on.',b([29],[31]),['Off (default)','Pair: pairs a phone or a remote','Mode: connects to the app or the remote']],
tdisp:['Touch Display',(SI?'':ONLY)+'Settings that save the battery.',b([29,30],[31,32]),['Sleep: 1 minute (default), 2 minutes, 3 minutes or Never','Lock: On or Off. The manual calls On the default, and also says to turn it on','Brightness: High (default), Medium or Low','Touch Display: On (default) or Off']],
updown:['Orientation','Turns the picture for a camera that hangs upside down.',b([30],[32]),['Up (default)','Down','Auto: the camera chooses when recording starts']],
def:['Default Mode','The capture mode that the camera starts in.',b([30],[32]),['Video, Time Lapse Video, Video + Photo or Looping','Single, Continuous or Night','Burst, Time Lapse or Night Lapse']],
rabbit:['QuikCapture','With this on, the '+SB+' turns the camera on and records at once. Press for video, hold for Time Lapse photos.',b([31],[33]),['Off (default)','On']],
led:['LEDs','Which red status lights work. Off also turns off the blue wireless light.',b([31],[33]),['4: top, bottom, front and back (default)','2: front and back','Off']],
beep:['Beeps','The volume of the beeps.',b([31],[33]),['100% (default)','70%','Off']],
tv:['Video Format','Sets the frame rates for the TV system of your region.',b([31],[33]),['NTSC (default): North America','PAL: most other regions']],
osd:['On-Screen Display','Shows or hides the icons and file information during playback.',b([32],[34]),['On (default)','Off']],
aoff:['Auto Off','Turns the camera off when you do nothing for a while. Not while it is connected to the app or the remote.',b([32],[34]),['Never (default)','1 to 5 minutes']],
date:['Date/Time','Set by itself when you connect to GoPro\'s app or software. Here you set it by hand.',b([32],[34])],
bin:['Delete','Deletes the last file, or everything. All/Format erases the whole card.',b([32],[34]),['Last','All/Format']],
reset:['Camera Reset','Goes back to the first settings, or resets the name and password.',b([33],[35]),['Reset Defaults: keeps the date, the name, the password and paired remotes','Reset Wi-Fi: the password is goprohero again']],
lang:['Language','The language on the camera.',b([33],[35]),['English (default)','Simplified Chinese']],
exit:['EXIT','Leaves the settings. The '+TB+' does the same.',b([9,10],[11,13])]};
