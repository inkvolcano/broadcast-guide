/* Roland (EDIROL) F-1: every menu item of the Owner's Manual, version 2.0 (menu list p. 62, 63), and the state the practice panel starts with. */
{
const U='https://static.roland.com/assets/media/pdf/f1_manual.pdf',items=[];
/* kind: opt = list of choices, num = one number, dig = digit by digit, tc, date, yes = question, do = done at once, fold = list of folders, np = page that the manual does not show, sub = second level */
const a=(no,n,kind,d,what,p,x={})=>{const o={no,n,kind,d,what,p,...x};items.push(o);return o};
a('001','Sync Rec','opt','Disable','Recording starts and stops together with the camera on i.LINK.',[44,62],{o:['Disable','Sync'],t:'rec'});
a('002','Audio Sync','num',17,'Delays the sound while you record, to bring it in step with the picture. A higher number is a longer delay.',[44,62],{r:[0,30],t:'rec'});
a('005','Delete File','del',null,'Deletes the file that is chosen now.',[35,62],{t:'file'});
a('010','Select Folder','fold',null,'Chooses the folder for new recordings and for playback.',[34,62],{t:'file'});
a('011','Create New Folder','do',null,'Makes a new folder. Its name is the date plus a number.',[34,62],{t:'file'});
a('012','Delete Folder','del',null,'Deletes the chosen folder. When all folders are gone, the F-1 makes a new one.',[34,62],{t:'file'});
a('050','Stream Check','opt','Disable','Splits the recording into separate files where the time stamps of the HDV camera jump.',[45,62],{o:['Disable','Enable'],t:'rec'});
a('060','Rec Mode','opt','Normal Rec','Normal, in a loop, or starting three seconds before you press REC.',[46,62],{o:['Normal Rec','Loop Rec','Pre Rec'],t:'rec'});
a('061','Loop Length','opt','60 min','Length of each file of a loop recording.',[47,62],{o:['10 min','30 min','60 min'],t:'rec'});
a('100','TimeCode Mode','opt','External','Which timecode goes into the video file: that of the camera, or the F-1’s own.',[48,62],{o:['External','Internal Rec Run','Internal Free Run'],t:'tc'});
a('110','TimeCode Reset','do',null,'Sets the F-1’s own timecode back to the start value.',[48,62],{t:'tc'});
a('111','TimeCode Start Value','tc','00:00:00:00','Start value of the F-1’s own timecode: hour, minute, second, frame.',[48,62],{t:'tc'});
a('200','SDI Audio Ch','opt','1-2 ch','Which sound channels of the SDI signal the VC-50HD uses. Only shown with a VC-50HD on i.LINK.',[57,62],{o:['1-2 ch','3-4 ch','5-6 ch','7-8 ch'],vc:1,t:'rec'});
a('201','Codec Mode','opt','HDV','Format in which the VC-50HD’s SDI signal is recorded. Only shown with a VC-50HD on i.LINK.',[56,57,62],{o:['HDV','DV(NTSC)','DV(PAL)','MPEG-2 TS 35/9Mbps','MPEG-2 TS 50/12Mbps','MPEG-2 TS 8/2Mbps'],vc:1,t:'rec'});
a('300','WAV Mode','opt','Stereo','One stereo sound file, or one mono file per channel.',[49,62],{o:['Stereo','Mono X 2'],t:'rec'});
a('400','Play Mode','opt','Single','Plays one file or all files of the folder, once or again and again.',[52,62],{o:['Single','Single Repeat','Sequential','Sequential Repeat'],t:'play'});
a('450','Audio Delay','dig','090','Delays the sound during playback, because the camera shows the picture a little later.',[50,62],{t:'play'});
const du=a('600','Disk Utility','sub',null,'Copy, erase and check the removable drive and a USB drive.',[37,38,39,40,41,62,63],{t:'disk',sub:[]});
for(const [n,s,what,p] of [['Copy File to USB','Copy File to USB','Copies the chosen file to a USB drive.',[40,62]],['Backup to USB','Backup to USB','Copies all your material to a USB drive.',[39,62]],['Format USB','Format USB','Erases a USB drive and prepares it for the F-1 (NTFS).',[41,63]],['Check USB','Check USB Strage','Looks for damaged files on a USB drive and repairs them.',[41,63]],['Clear Int. Drive','Clear Int. Drive','Deletes everything on the removable drive and makes a new folder.',[37,63]],['Format Int. Drive','Format Int. Drive','Erases the removable drive and prepares it again (NTFS). Takes about 50 minutes for the 120 GB drive.',[38,63]],['Check Int. Drive','Check Int. Drive','Looks for damaged files on the removable drive and repairs them.',[38,63]]])du.sub.push({n,s,what,p,kind:'yes',usb:/USB/.test(n)});
const nw=a('700','Network Setting','sub',null,'Network address of the F-1, for copying and remote control over LAN.',[32,63],{t:'net',sub:[]});
for(const [n,kind,d,what,o] of [['TCP/IP','opt','Manual','Set the address yourself, or let the router give one.',['Manual','DHCP']],['IP Address','np','192.168.0.1','Network address. Only used with Manual.'],['Subnet Mask','np','255.255.255.0','Subnet mask. Only used with Manual.'],['Gateway','np','0.0.0.0','Gateway. Only used with Manual.'],['Port Number','opt','50000','Must be the same as in the F-1 Net Control program on the PC.',['50000','50001','50002','50003']],['Check Host Name','np',null,'Shows the name of the F-1 in the network. You can not change it.']])nw.sub.push({n,s:n,what,p:[32,63],kind,d,o});
a('800','Display Brightness','num',5,'Brightness of the display. Higher is brighter.',[53,63],{r:[0,7],t:'sys'});
a('801','Display Timer','opt','OFF','Switches the display off when you have not used the F-1 for this long.',[53,63],{o:['OFF','2 sec','5 sec','10 sec','20 sec'],t:'sys'});
a('810','LED','opt','ON','Lets the POWER, REC and status lights work, or keeps them all dark.',[54,63],{o:['OFF','ON'],t:'sys'});
a('830','Peak Hold','opt','ON','Keeps the highest level visible in the audio meter for a while.',[49,63],{o:['OFF','ON'],t:'rec'});
a('850','File List(VGA)','opt','Thumbnail','Shows the files on a VGA screen as names or as small pictures.',[43,63],{o:['Name','Thumbnail'],t:'file'});
a('900','Auto Power OFF','opt','OFF','Switches the F-1 off when you have not used it for this long. Not while recording or connected by USB. The POWER light blinks 30 seconds before.',[54,63],{o:['OFF','3 min','10 min','30 min','60 min'],t:'sys'});
a('910','Battery Type','opt','Ni-MH','Tells the F-1 which batteries it runs on. A wrong setting can cause a sudden power loss.',[26,63],{o:['Alkaline','Ni-MH','External'],t:'sys'});
a('920','Set Time & Date','date','2008/06/02 16:02:51','Date and time of the clock. New files and folders get them.',[51,63],{t:'sys'});
a('930','System Status','np',null,'Shows the version and system information.',[63],{t:'sys'});
a('980','Language','opt','English','Language of the display.',[55,63],{o:['English','Japanese'],t:'sys'});
a('990','System Update','np',null,'Updates the system software.',[63],{t:'sys'});
a('999','Factory Reset','yes',null,'Sets all menu settings back to the factory settings.',[55,63],{q:'Are You Ready?',t:'sys'});
const tabs=[['rec','Recording'],['tc','Timecode'],['file','Files and folders'],['play','Playback'],['disk','Drives'],['net','Network'],['sys','System']];
const opt=o=>o.o?o.o.join(' / ')+(o.d?` (factory: ${o.d})`:''):o.kind=='num'?`${o.r[0]} to ${o.r[1]} (factory: ${o.d})`:o.kind=='dig'?'0 to 999 (factory: 90)':o.d&&o.kind!='date'?`Factory: ${o.d}`:'';
const vals=()=>{const v={};for(const i of items){if(i.kind=='sub')i.sub.forEach((s,j)=>{if(s.o)v[i.no+'/'+j]=s.d});else if(i.d!=null)v[i.no]=i.d}return v};
const F=(n,len,tc,x={})=>({n,len,tc,k:'av',f:'HDV',w:'Stereo',...x});
window.F1M={U,items,tabs,opt,vals,url:p=>U+'#page='+p,label:p=>'p. '+p,
 init:()=>({pw:1,scr:0,mode:'stby',cnt:0,itc:0,src:'HDV',crec:0,cover:0,disk:1,bat:0,usb:0,pc:0,sw:{hold:0,gain:'LINE',p48:0,ch:1},kn:{c3:.55,c4:.5,ph:.4},peak:[0,0],lev:[0,0],
  fo:0,fi:0,fs:[{n:'2008-03-12_00',c:[F('F1_000',468,0),F('F1_001',523,0)]},{n:'2008-05-15_00',c:[F('F1_000',12672,0)]}],V:vals(),mn:null,msg:null,blank:0,note:''}),
 tcs:f=>{f=Math.max(0,Math.floor(f))%2592000;return [f/108000,f/1800%60,f/30%60,f%30].map(v=>String(Math.floor(v)).padStart(2,'0')).join(':')}};
}
