/* The menu pages of the P-20HD that the Reference Manual shows as a picture (p = those pages). Everything else is shown as a plain list, never as a screen.
   A row is typed as it stands on the screen:  'label>Item'  puts the value of Item at the right (leading spaces indent it);  '?label>Item'  the row is gone while the line does not apply
   (otherwise it is dimmed);  '~text'  text only;  '=L'  the name of the imported title;  ''  empty row;  '__Cancel|Save'  choices at the foot.
   n = page number and count that the picture shows. A page holds seven lines under the title. */
{
const A=(p,n,...r)=>({p,n,r}),one=(...a)=>()=>[A(...a)];
const CTL=one(45,'1/1','Ctl/Exp Type','','Ctl A Assign','Ctl B Assign','','Exp Assign','Exp Calibration');
const LIV=()=>[A(14,'1/3','Status','Input Source','Flicker Filter','EDID'),A(31,'2/3','Zoom','Scaling Type','  -Manual Size H>Manual Size H','  -Manual Size V>Manual Size V','Position H','Position V')];
const AIN=one(35,'1/5','Level','Mute','Delay','HPF 75Hz');
const TGT=['? -Target Model>Target Model','? -Input Channel>Input Channel'],HR=['? -Host/Remote>Host/Remote','?  -Time Offset at Play Start>Time Offset at Play Start','?  -Time Offset at Play End>Time Offset at Play End'];
const TTL=n=>[`Import ${n} Title`,'='+n[0],'',n+' Title',...['Position','Offset H','Offset V'].map(x=>` -${x}>${n} Title: ${x}`)];
const pic={
main:one(9,'1/3','Project',...['Transition','Playlist','Pad','Marker'].map(x=>` -${x}>${x}`),'Video Input','Video Output'),
prj:one(44,'1/1','New','Open','','Project Settings','','Project Utility','Import Project'),
'prj.new':one(15,'1/1','Project Name','~Mode',' -Priority>Priority','','','','__Cancel|Create'),
'prj.set':()=>[A(18,'1/4','Project Name','~Mode',' -Priority>Priority','Default Clip Length','Auto Marker','Playback Audio Source','Time-Shift Delay Time'),A(42,'3/4',...TTL('LIVE IN'))],
'prj.u':one(43,'1/1','Open','Delete','','Export Rec Data (mp4)','Export Project'),
'prj.imp':one(44,'1/1','Import from SD Card','Import from USB Memory'),
tr:()=>[A(17,'1/2','~LIVE IN ▶ REPLAY',...['Time','Type','Wipe Pattern','Wipe Direction'].map(x=>` -${x}>LIVE IN ▶ REPLAY: ${x}`))],
'pl.c':one(25,'1/1','Duration','~Transition','-Time>Transition: Time','-Type>Transition: Type'),
vin:one(14,'1/1','LIVE IN 1','LIVE IN 2','PinP','SPLIT'),'vin.1':LIV,'vin.2':LIV,
vout:one(14,'1/1','MAIN OUTPUT','PREVIEW OUTPUT'),
'vout.m':one(14,'1/2','Status','Output Format','Color Space','DVI-D/HDMI','Flip Horizontal'),
'vout.p':one(32,'1/2','Status','Output Assign','Color Space','DVI-D/HDMI'),
ain:one(33,'1/1','LIVE IN 1','LIVE IN 2','AUDIO IN','LIVE IN Bus','REPLAY','AUDIO PLAYER'),'ain.1':AIN,'ain.2':AIN,'ain.a':one(36,'1/5','Level','Mute','Delay','HPF 75Hz','Send To'),
aout:one(35,'1/1','Output Assign','','Main Bus','Preview Bus'),'aout.a':one(35,'1/1','PREVIEW OUT','AUDIO OUT','PHONES OUT'),
'aout.m':one(35,'1/3','Level','Mute','Delay','Limiter',' -Threshold>Limiter: Threshold'),
sd:one(41,'1/2','~SD Card',' -Eject>SD Card: Eject',' -Format>SD Card: Format',' -Speed Test>SD Card: Speed Test','~USB Memory',' -Eject>USB Memory: Eject'),
'sd.l':one(41,'1/1','Load from SD Card','Load from USB Memory'),'sd.s':one(40,'1/1','Save to SD Card','Save to USB Memory'),'sd.a':one(40,'1/1','Save to SD Card','Save to USB Memory'),
'sd.n':one(40,'1/1','File Name','','','','','','__Cancel|Save'),
'ctl.1':CTL,'ctl.2':CTL,
rs:g=>[A(g('Remote Control')=='Switcher'?57:56,'1/1','Baudrate','Remote Control',TGT[0],g('Target Model')=='V-60HD'?TGT[1]:'? -Input Channel>Input Channel (other switchers)',...HR)],
lan:g=>[A(52,'1/4','IP Setting',' -IP Address>IP Address',' -Subnet Mask>Subnet Mask',' -Gateway>Gateway','','',' -MAC Address>MAC Address'),A(52,'2/4','~User Account',' -User ID>User ID',' -Password>Password',' Reset>Reset'),...(g('Remote Control')=='Switcher'?[A(54,'4/5','Remote Control',...TGT,...HR)]:[])],
sys:()=>[A(13,'1/3','Frame Rate','Date & Time Settings','Startup Project','','Start Playing at SPEED Lever Speed','Input Select Customize','Panel Lock'),A(10,'2/3','Recording Time Display','OSD Remaining Time Display','LED Dimmer','LCD Dimmer','Date Display','Time Display Format'),A(47,'3/3','Test Pattern','Test Tone','Auto Off (20min.)','Shutdown','Factory Reset','Version','Licenses')],
'sys.t':one(9,'1/1','Date','Time','Time Zone','Date Format','','','__Cancel|Set'),
'sys.l':()=>[{...A(47,'1/5','All',' REC Button>REC Button',' AUDIO OUT Knob>AUDIO OUT Knob','',' INPUT/OUTPUT Section>INPUT/OUTPUT Section','  -INPUT SELECT Button>INPUT SELECT Button','  -OUTPUT SELECT Buttons>OUTPUT SELECT Buttons'),top:'Lock:[ENTER]+[MENU]'}],
clip:()=>[A(23,'1/2','Name','In Position','Out Position','Duration','Update Thumbnail','Color'),A(43,'2/2','Add to PALETTE','Move to','Delete','Export (mp4)','','Ref Info')],
'clip.p':one(27,'1/2','Name','In Position','Out Position','Duration','Update Thumbnail','Color'),
still:one(29,'1/3','Import','','Name','File','Alpha Channel','On/Off'),
audio:one(30,'1/3','Import','','Name','File','Duration','Level')};
window.P20PIC=id=>pic[id];
/* names, sizes and dates that the manual shows in its pictures of the lists (pages 15, 28 and 42) */
window.P20FILES={still:[['Championship.bmp','310KB','2021/04/06 01:21'],['Highlights.png','24KB','2021/04/06 01:04'],['LiveSports.png','91KB','2021/04/06 22:13'],['Opening.bmp','65KB','2021/04/06 01:14'],['TeamA.png','98KB','2021/04/06 17:44'],['TeamB.png','94KB','2021/02/26 22:23']],
title:[['opening_title1.png','93KB','2021/11/12 17:03'],['opening_title2.png','93KB','2021/11/12 16:34'],['opening_title3.png','95KB','2021/11/12 17:09']],
prj:[['202105151040','Frame Rate','02:39:26','2021/06/21 10:10'],['Golf Swing','Resolution','00:39:13','2021/03/15 10:52']]};
}
