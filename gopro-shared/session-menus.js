/* Settings of the HERO5 Session and HERO Session. s(name, text, printed pages HERO5 Session, HERO Session, options, extra) */
const MENUS=(()=>{const A=V==5,s=(n,what,a,b,opts,o={})=>{const p=A?a:b;return p&&{n,what,p:PG(p),...(opts?{opts}:{}),...o}},t=(n,a,b,what,items)=>({n,p:PG(A?a:b),what,items:items.filter(Boolean)}),APP='Change it with the GoPro app or a remote.';
const ls=(a,b)=>A?a:b;
return {title:'Status screen and settings',frame:'menu.html',intro:'The status screen is a working copy of the pictures in the manual. The camera shows only a few settings itself. '+(A?'The Capture app or a GoPro remote shows all of them.':'The GoPro app or a GoPro remote shows all of them.'),tabs:[
t('On the camera',[10,14,15,29],[13,30,31,36],'You change settings with two buttons: the '+ls('Menu','Info/Wireless')+' button goes on, the Shutter button chooses.',[
 s('Status screen','Press the '+ls('Menu','Info/Wireless')+' button to see the settings, the space on the card and the battery.',10,13,'',{go:ls('status','info'),k:'info battery remaining'}),
 s('Camera Settings','Change the mode, the capture mode and the settings.',15,[30,31],'Video, Photo, Time Lapse',{go:'video',k:'resolution fps mode'}),
 s('Enter Photo Mode','The camera stays on and takes a photo at each press of the Shutter button.',19,27,'',{go:'enter',k:'picture still'}),
 s('Voice Control','Turn it on or off.',22,0,'On, Off',{go:'voice',k:'speech'}),
 s(ls('Connection Settings','Wireless'),ls('Turn the wireless connection on or off, add a device, or see the name and password of the camera.','Connect to the app or a remote, or turn wireless off.'),[28,29,72],[36,57,58,59],'',{go:'conn',k:'wifi bluetooth app remote pair password'}),
 s('Exit','Leaves the menu. This screen also shows the software version.',73,104,'',{k:'firmware version'})]),
t('Video',[16,30,31],[18,21,37],ls('Three capture modes. The default is 1080p at 30 frames per second, Wide, with Video Stabilization on.','Two capture modes: Video and Looping Video. The default is 1080p at 30 frames per second.'),[
 s('Resolution','More lines give more detail.',[32,36,37],[37,38,39],ls('4K, 2.7K, 2.7K 4:3, 1440p, 1080p (default), 960p, 720p','1440p, 1080p SuperView, 1080p (default), 960p, 720p SuperView, 720p, WVGA'),{go:'video',k:'4k quality'}),
 s('Frames per second','A high number is good for slow motion.',[34,36,37],[37,38,39],ls('24 to 120, depends on the resolution. 720p goes up to 120, 1080p up to 90','25 to 120, depends on the resolution. 720p goes up to 100, WVGA up to 120'),{go:'video',k:'fps slow motion frame rate'}),
 s('Field of view','How much of the scene you see.',35,44,ls('SuperView, Wide, Medium, Linear, Narrow','Ultra Wide, Medium'),{go:'video',k:'fov fisheye linear zoom'}),
 s('Video + Photo','Takes a photo at a set interval while you record video.',[16,30,40],0,'5 (default), 10, 30 or 60 seconds'),
 s('Looping'+ls('',' Video'),'Records over the oldest part, so only the last minutes stay.',[31,40],[21,22,23],ls('5 (default), 20, 60 or 120 minutes, Max',''),{...(A?{}:{warn:'Only when the camera is connected to the app or a remote.'}),k:'dashcam loop'}),
 s('Video Stabilization','Makes the video steadier.',39,0,'On (default), Off',{warn:'Not for 4K or above 60 frames per second. Wide loses 10% of the picture.',k:'shake smooth'}),
 s('Auto Low Light','Lowers the frame rate by itself when it is dark.',40,45,ls('','Auto/On (default), Off'),{warn:ls('Works above 30 frames per second.','Works at 48 frames per second and higher, not for WVGA.'),k:'dark night'}),
 s('Spot Meter','Sets the exposure from one spot in the middle. '+APP,0,46,'Off (default), On',{k:'exposure metering'}),
 s('HiLight Tag','Press the '+ls('Menu','Info/Wireless')+' button while recording.',17,20,'',{go:'rec',k:'mark highlight'})]),
t('Photo',[18,42,43,44,45],[25,26,27,48],ls('Photos have 10 megapixels.','Single photos have 8 megapixels unless you change it.'),[
 s('Single photo','Choose Enter Photo Mode and press the Shutter button.',[18,42],[25,26,27],'',{go:'enter'}),
 s('Continuous photos','Hold the Shutter button for 5 photos per second, up to 30.',[18,42],0),
 s('Burst','Many photos in a very short time.',[18,43,45],[27,28,52,53],ls('30 photos in 1, 2, 3 or 6 seconds; 10 in 1, 2 or 3; 5 in 1; 3 in 1. Default: 30 in 1','3, 5 or 10 photos in 1 second, 10 in 2 seconds. Default: 10 in 1'),{go:'photo',k:'rate fast action'}),
 s('Night','The shutter stays open longer. Put the camera on something that cannot move.',[42,45],0,'Shutter: Auto (default), 2 or 5 seconds',{k:'dark long exposure'}),
 s('Field of view','',0,0),
 s('Field of view, photos','Wide has a fisheye look. Linear takes it away.',44,0,'Wide (default), Linear'),
 s('Megapixels','The size of the photo and the view. '+APP,0,[48,53],'8MP Ultra Wide (default), 5MP Medium',{k:'resolution'}),
 s('Spot Meter','Sets the exposure from one spot in the middle. '+APP,0,[49,54],'Off (default), On')]),
t('Time Lapse',[20,21,46,47,49],[24,50],'Hold the Shutter button for '+ls('a few','about three')+' seconds with the camera off to start at once.',[
 s('Time Lapse Photo','A series of photos at a set interval.',[20,46,49],[24,50],ls('0.5 (default), 1, 2, 5, 10, 30 or 60 seconds','0.5 (default) to 60 seconds'),{go:'tl',k:'interval timelapse'}),
 s('Time Lapse Video','A finished video, without sound.',[20,46,48],0,'4K (default), 2.7K 4:3, 1080p'),
 s('Night Lapse Photo','A series of photos in the dark, with a longer shutter time.',[20,47,51],0,'Shutter: 2 or 5 seconds; interval: Continuous (default), or from 4 seconds to 60 minutes')]),
t('Protune',[52,53,54,55,56],[68,69,70,72,73,74,75],'More control for video'+ls(' and photos','')+'. Off as delivered. '+APP,[
 s('Protune','PT shows on the status screen when it is on.',52,69,'Off (default), On',{warn:ls('Not for Video + Photo, Looping or Time Lapse Video.','Only for 1440p, 1080p, 960p60 and 720p100, in Ultra Wide. Not for Looping Video or photos.')}),
 s('Color','GoPro Color is ready to share. Flat keeps more detail for color work later.',53,72,'GoPro Color (default), Flat',{k:'log grading'}),
 s('White Balance','The color of the light.',53,[70,71],ls('Auto (default), 3000K, 4000K, 4800K, 5500K, 6000K, 6500K, Native','Auto (default), 3000K, 5500K, 6500K, Native'),{k:'wb temperature kelvin'}),
 s('ISO Limit','Higher is brighter in the dark, with more noise.'+ls(' For video only.',''),54,73,ls('400, 800, 1600','400, 1600 (default)'),{k:'gain noise sensitivity'}),
 s('Shutter','The time that the shutter is open. For video only.',55,0,'Auto (default), 1/FPS, 1/(2xFPS), 1/(4xFPS)',{k:'motion blur'}),
 s('Sharpness','How sharp the details are.',55,74,ls('High (default), Medium, Low','On (default), Off')),
 s('EV Comp','Makes the picture brighter or darker.'+ls(' Only with Shutter on Auto.',''),56,75,'-2.0 to +2.0, 0 is the default',{k:'exposure compensation'}),
 s('Reset Protune','Puts all Protune settings back.',56,76)]),
...(A?[t('Voice commands',[22,23,24],[],'Voice Control works best close to the camera.',[
 s('Action commands','These work from any mode.',23,0,'"GoPro start recording", "GoPro HiLight", "That was sick" (HiLight Tag), "GoPro stop recording", "GoPro take a photo", "GoPro shoot burst", "GoPro start time lapse", "GoPro stop time lapse", "GoPro turn off"',{go:'voice'}),
 s('Mode commands','These change the mode. Then press the Shutter button.',24,0,'"GoPro Video mode", "GoPro Photo mode", "GoPro Burst mode", "GoPro Time Lapse mode"',{warn:'Stop a recording first before you give a new command.'})])]:[]),
t('Setup',[57,58,59],[55,61,62,64,65,66,67],'General settings of the camera. '+APP,[
 s('Date and time','Set by the app, or by hand.',57,66,'',{k:'clock'}),
 s('Language','The language on the camera screens.',57,0),
 s('Video Format','The right one for your region.'+ls(' It prevents flicker indoors.',''),57,65,'NTSC (default), PAL',{k:'flicker 50hz 60hz'}),
 s(ls('Auto-Rotation','Orientation'),'Which side of the picture is up.',58,[61,62],'Auto (default), Up, Down',{k:'upside down flip rotate'}),
 s('Voice Control Language','You choose it the first time you use the camera.',59,0),
 s('Default Mode','The mode when the app or a remote turns the camera on.',0,63,'Video (default), Looping Video, Photo, Burst, Time Lapse'),
 s('Beeps','The volume of the camera sounds.',59,64,'100% (default), 70%, Off',{k:'sound volume'}),
 s('LEDs','The status lights on or off.',59,64,ls('','On (default), Off'),{k:'light red tally'}),
 s('Delete','The last file, or everything on the card.',59,[66,67],'',{warn:'Deleting all files formats the card.',k:'format erase'}),
 s('Camera Reset','Puts the settings back. Date, time and the wireless name and password stay.',0,[67,100],'',{warn:'Only with a GoPro remote.'})]),
t('Messages and help',[61,62,72],[81,82,83,99],'What the camera can say, and what to do.',[
 s('NO SD CARD','Put in a microSD, microSDHC or microSDXC card.',61,81),
 s('SD FULL','Delete files or use another card.',61,81),
 s('SD ERROR','The camera cannot read the card. Format it in the camera.',61,81,'',{warn:'Formatting deletes everything on the card.'}),
 s('REPAIRING FILE','The last video was damaged and the camera tries to repair it.',60,[82,83]),
 s('CAMERA TOO HOT','Let the camera cool down before you go on.',60,83,'',{k:'overheating temperature'}),
 s('Low battery','The battery icon blinks below 10%. If the battery runs out, the camera saves the file and turns off.',70,94),
 s('The camera does not respond','Hold the '+ls('Menu','Shutter')+' button for about 8 seconds until the camera turns off. Your files and settings stay.',72,99,'',{k:'frozen hang restart'}),
 s('Back to factory settings','Go to Exit Menu and hold the Shutter button for 8 seconds. Then choose Yes.',62,0,'',{go:'reset',k:'factory reset'}),
 s('Reset the wireless name and password','With the camera off, hold the Info/Wireless button for about 8 seconds. Then choose Yes.',0,60,'',{go:'reset',k:'forgot password'})])]}})();
