/* Settings of the HERO11 Black Mini. s(name, text, printed page(s), options, extra). The PDF has two printed pages on a sheet. */
const PG=a=>[...new Set([].concat(a).map(n=>(n>>1)+1))];
const MENUS=(()=>{const s=(n,what,p,opts,o={})=>({n,what,p:PG(p),...(opts?{opts}:{}),...o});
return {title:'Status screen and settings',frame:'menu.html',intro:'The status screen on top is a working copy of the pictures in the manual. Use the two camera buttons. Settings that you only find in the GoPro Quik app are listed in words.',tabs:[
{n:'Buttons',p:PG([17,59]),what:'The camera has no touch screen. Two buttons do everything.',items:[
 s('Status/Pair, camera off','Press to turn the camera on. Hold 3 seconds to turn it on in pairing mode.',17,'',{go:'off',k:'power'}),
 s('Status/Pair, camera on','Shows the next item. Hold 3 seconds to turn the camera off.',17,'',{go:'menu.0'}),
 s('Shutter, camera on','Starts and stops recording. In the menu it opens or locks in the item on the screen.',17,'',{go:'capture'}),
 s('QuikCapture','Press the Shutter button with the camera off: it turns on and records in the mode you used last. Press again and it stops and turns off.',20,'',{k:'quick start'}),
 s('HiLight Tag','Press Status/Pair during a recording to mark the moment.',30,'',{go:'rec',k:'marker bookmark',warn:'You cannot remove a tag.'}),
 s('Auto off','The camera turns itself off when you do nothing.',18,'After 8 seconds when ready to record, after 15 seconds in the menus',{k:'sleep battery'})]},
{n:'Camera menu',p:PG(63),what:'Turn the camera on and press Status/Pair until you see the item. Then press the Shutter button.',items:[
 s('Settings','The capture mode and its settings.',[59,60],'',{go:'menu.0'}),
 s('Beeps','The sounds of the camera. The volume is in the app.',21,'On, Off',{go:'menu.1',k:'sound mute'}),
 s('Pair','Puts the camera in pairing mode.',14,'',{go:'menu.2',k:'bluetooth wifi phone'}),
 s('Format SD','Erases the card after you confirm.',9,'',{go:'menu.3',warn:'This erases everything on the card.',k:'delete memory card'}),
 s('Factory Reset','Puts all settings back and clears the connections. Files on the card stay.',45,'',{go:'menu.4'}),
 s('About','Software version and serial number.',16,'',{go:'menu.5',k:'firmware'})]},
{n:'Capture modes',p:PG([22,23,59]),what:'Settings > Mode. Status/Pair shows the next mode, the Shutter button locks it in.',items:[
 ...[['Video','Normal video. The default mode.',22],['Max Lens Video','Video with the Max Lens Mod on the camera.',22],['TimeWarp','Speeds up time while you move.',22],['Max Lens TimeWarp','TimeWarp with the Max Lens Mod on the camera.',22],['Star Trails','Trails of light from the stars, on a tripod.',23],['Light Painting','Brush strokes with a moving light, on a tripod.',23],['Vehicle Light Trails','Trails of light from passing cars, on a tripod.',23],['Time Lapse','One frame at a fixed interval, with a camera that stands still.',23],['Night Lapse','A time lapse for the dark.',23]].map((a,i)=>s(a[0],a[1],[a[2],59],'',{go:'mode_.'+i}))]},
{n:'Capture settings',p:PG([25,26,27,61]),what:'After the mode, the Shutter button goes through its settings one by one.',items:[
 s('Aspect','The shape of the picture.',[25,68],'16:9, 4:3, 8:7',{go:'aspect',k:'ratio'}),
 s('Res','The resolution.',[25,64],'5.3K, 4K, 2.7K, 1080p',{go:'res',k:'resolution'}),
 s('Lens','How wide the picture is.',[25,69],'HyperView, SuperView, Wide, Linear, Linear + Horizon Lock/Leveling',{go:'lens',k:'field of view fov'}),
 s('FPS','Frames per second.',[26,66],'240/200, 120/100, 60/50, 30/25, 24',{go:'fps',k:'frame rate slow motion'}),
 s('Speed','For TimeWarp.',[26,76],'Auto (default), 2x, 5x, 10x, 15x, 30x',{go:'speed'}),
 s('Trail Length','For Star Trails, Light Painting and Vehicle Light Trails.',26,'Max, Long, Short',{go:'trail'}),
 s('Shutter','For the night modes. Longer for darker scenes.',[26,80],'0.5 to 30 seconds; Light Painting 0.5 to 2; Night Lapse Auto, 2 to 30',{go:'shut',k:'exposure'}),
 s('Interval, Time Lapse','How often the camera takes a frame.',[26,78],'0.5 (default) to 60 seconds, 2, 5 or 30 minutes, 1 hour',{go:'intv'}),
 s('Interval, Night Lapse','How often the camera takes a shot.',[27,81],'Auto (default), 4 to 60 seconds, 2 to 60 minutes',{go:'intn'}),
 s('Horizon Lock','For the two Max Lens modes. Keeps the picture level.',27,'',{go:'lock'})]},
{n:'Video sizes',p:PG([70,71,72]),what:'What the camera can record in Video mode. 60 Hz values first, 50 Hz values after the slash.',items:[
 s('5.3K 16:9','5312 x 2988',[70],'60/50, 30/25, 24'),s('5.3K 4:3','5312 x 3984',[70],'30/25, 24'),s('5.3K 8:7','5312 x 4648, Wide lens only',[70],'30/25'),
 s('4K 16:9','3840 x 2160',[71],'120/100, 60/50, 30/25, 24'),s('4K 4:3','4000 x 3000',[71],'60/50, 30/25, 24'),s('4K 8:7','Wide lens only',[71],'60/50'),
 s('2.7K 16:9','2704 x 1520',[71],'240/200, 120/100, 60/50'),s('2.7K 4:3','2704 x 2028',[72],'120/100, 60/50'),s('1080p 16:9','1920 x 1080',[72],'240/200, 120/100, 60/50, 30/25, 24')]},
{n:'In the app',p:PG([39,40,41]),what:'These settings are only in the GoPro Quik app.',items:[
 s('HyperSmooth','Stabilizes your video.',[27,75],'On (default), Off, Boost, AutoBoost',{k:'stabilization steady shake'}),
 s('Voice Control','"GoPro, capture", "GoPro, stop capture", "GoPro, HiLight", "GoPro, turn off".',[31,39],'On, Off',{k:'speech commands'}),
 s('Beep volume','How loud the camera sounds are.',[21,39],'High (default), Med, Low, Mute',{k:'sound'}),
 s('LED','The status light.',39,'On (default), Off',{k:'red light tally'}),
 s('Auto Off','How long the camera waits before it turns itself off.',39,'8 sec (default), 30 sec, 60 sec, 5 min, Never',{k:'power sleep'}),
 s('Orientation','All follows how you hold the camera. Landscape is always landscape. Locked keeps the last orientation.',39,'All, Landscape, Locked',{k:'portrait vertical'}),
 s('Wi-Fi Band','The band for the connection to your phone. Choose 5GHz only if your phone and region support it.',39,'5GHz, 2.4GHz'),
 s('Language','The language on the camera.',40),
 s('Anti-Flicker','The frame rate family for your region.',40,'60Hz (NTSC), 50Hz (PAL)',{k:'flicker lamp'}),
 s('Locate Camera','The camera beeps so you can find it.',41,'',{k:'lost find'}),
 s('Protune: Color','The color profile of your videos. Flat keeps the most detail for grading.',83,'Natural (default), Vibrant, Flat',{k:'log profile'}),
 s('Protune: White Balance','Matches the color to cool or warm light.',83,'Auto (default), 2300K to 6500K, Native',{k:'kelvin colour temperature'}),
 s('Protune: 10-Bit and Bit Rate','10-bit saves more colors in the HEVC format. High bit rate goes up to 120 Mbps in 5.3K and 4K.',82,'Bit rate: Standard (default), High',{k:'hevc quality'}),
 s('Live stream','You set it up in the app.',29,'',{k:'broadcast rtmp'})]},
{n:'Messages and help',p:PG([42,43,44]),what:'What the camera can say, and what to do.',items:[
 s('Camera Is Too Hot','The camera turns itself off when it gets too hot. Let it cool down. Moving air around it helps.',42,'Working: -10 to 35 °C (14 to 95 °F). Charging: 0 to 35 °C (32 to 95 °F)',{k:'overheating temperature'}),
 s('Battery Is Too Cold','Below -10 °C (14 °F) the camera may not turn on. Charge it fully and keep it warm before you record.',43),
 s('SD Card Error','Restart the camera. It tries to repair the files.',43),
 s('Repairing Your File','The camera lost power during a recording or could not save the file. It says when the repair is done.',43),
 s('Memory Card Full','Move or delete files to go on recording.',43),
 s('Battery Low, Powering Off','The battery is below 10%. If it runs out, the camera saves the video and turns off.',44),
 s('SD Card Rating','The card is slower than V30 or UHS-3, or has worn out.',44,'',{go:'upgrade',k:'slow card upgrade'}),
 s('The camera does not respond','Hold Status/Pair for 10 seconds. The camera restarts and keeps its settings.',45,'',{k:'frozen hang restart'}),
 s('First setup','Choose your language, agree to the terms and finish in the app.',[12,13],'',{go:'lang'})]}]}})();
