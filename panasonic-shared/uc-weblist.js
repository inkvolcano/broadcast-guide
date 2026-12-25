/* Web screen settings of the AK-UC4000, AK-UC3000 and AK-HC5000 as plain text. Copied from the AK-UC3300 guide: the web chapter is the same. uc-web.js converts the pages and the few differences.
   AK-UC3300 web screen. Source: operating instructions DVQP2421ZA, chapter 5 (p. 78-97), requirements p. 10, faults p. 99-101. Explanations are our own words.
   ui: sel (choice), txt (typed), pw (password), btn (button), info (read only). by: one factory setting for each of H.264(1) to (4). when: [setting, values] that make it available. */
{
const S=(n,p,what,opts,def,o={})=>({n,p,what,opts,def,ui:'sel',...o}),T=(n,p,what,def,o={})=>({n,p,what,def,ui:'txt',...o}),I=(n,p,what,o={})=>({n,p,what,ui:'info',...o}),B=(n,p,what,o={})=>({n,p,what,ui:'btn',...o});
const KB='64kbps, 128kbps, 256kbps, 384kbps, 512kbps, 768kbps, 1024kbps, 1536kbps, 2048kbps, 3072kbps, 4096kbps, 6144kbps, 8192kbps, 10240kbps, 12288kbps, 14336kbps, 16384kbps, 20480kbps, 24576kbps';
const VBR=['Transmission priority',['Advanced VBR']],MC=['Transmission type',['Multicast port']],LV='1. Administrator, 2. Live only';
window.UC_WEBLIST=[
{n:'Web: Connect',t:'Connect',p:78,sim:0,what:'How to open the camera in a web browser, to see its picture and change network settings.',subs:[{n:'',items:[
 I('Computer you need',10,'The manual lists Windows 7 to 10 with Internet Explorer 8 to 11 (32-bit), and OS X 10.8 to 10.12 with Safari. It asks for a screen of at least 1024×768.'),
 I('Network cable',[81,99],'Straight from camera to computer needs a crossover cable. Through a switch you use a normal one. Category 5 or better.'),
 I('Find the camera with EASY IP Setup Software',79,'A Windows program from the maker\'s site. Press Search, pick the camera by its MAC or IP address, press Network Settings, fill in the network and press Save. The camera needs about two minutes.',{warn:'Choose Fixed IP: the camera does not support DHCP, DNS or IPv6. Do not cut power or pull the cable during those two minutes, or the settings are lost. The program must be newer than version 4.25 and does not work through a router.'}),
 I('Computer address',81,'Give the computer an address in the same range as the camera, but not the same one, with the same subnet mask. From the factory the camera is 192.168.0.30 with mask 255.255.255.0.'),
 I('Open the page',81,'Type the camera\'s address in the browser, for example http://192.168.0.30. If the HTTP port is not 80, add it: http://192.168.0.30:8080. The Live screen opens.',{warn:'If the browser uses a proxy server, exclude the camera\'s address from it.'}),
 I('Viewer plug-in',80,'Windows needs the plug-in Network Camera View 4S to show the picture. The browser offers to install it from the camera the first time. Each computer needs a licence. A Mac does not use it.'),
 I('First login',[81,87],'The factory name is admin and the password is 12345. The camera asks you to change them after you log in.',{warn:'Change the admin password before the camera goes on a shared network.'}),
 I('Number of viewers',82,'At most 14 people can watch at the same time, H.264 and JPEG together. A low bandwidth limit lowers that number. With multicast only the first H.264 viewer counts.')]}]},
{n:'Web: Live',t:'Live',p:83,what:'The camera picture in the browser. Text on the chosen button turns green.',subs:[{n:'',items:[
 I('Main area',83,'Shows the camera picture. On Windows the mouse wheel zooms in digitally.'),
 B('Live / Setup',82,'Switches between watching the picture and changing settings.'),
 S('Compression',84,'Shows the picture as H.264 video or as JPEG images. H.264 works on Windows only.','H.264, JPEG','H.264',{warn:'H.264 can be chosen only while H.264 transmission is On.'}),
 S('stream',84,'Picks which of the four H.264 streams you see. Only there while H.264 is chosen.','1, 2, 3, 4','1',{when:['Compression',['H.264']]}),
 S('Image Capture Size',85,'The size of the JPEG picture on screen. Only there while JPEG is chosen. The sizes on offer are the ones set for JPEG(1) to JPEG(3).','1920×1080, 1280×720, 640×360, 320×180, 160×90','',{d0:'1920×1080',when:['Compression',['JPEG']]}),
 S('Image quality',85,'Switches between the two JPEG quality levels. Only there while JPEG is chosen.','1, 2','',{d0:'1',when:['Compression',['JPEG']]}),
 B('Full screen',86,'If the picture is shown smaller than it is, the first press shows it at its real size. Then it fills the screen. Esc brings you back. Windows only.'),
 B('Snapshot',86,'Takes one still and opens it in its own window. Right-click there to save or print it. Windows only.',{warn:'You may have to add the camera to the browser\'s trusted sites first. On a slow network the still may not appear.'})]}]},
{n:'Web: Basic',t:'Basic',p:88,what:'The name of the camera and how the browser shows its picture. The Setup screens open only for users with administrator access.',subs:[{n:'',items:[
 T('Camera title',88,'The camera name shown on the page. Up to 20 letters, numbers and symbols; the double quote and & are not on the allowed list. Press Set to apply it.','The product number'),
 S('Automatic installation of viewer software',88,'Lets the camera offer the viewer plug-in to computers that do not have it.','On, Off','On'),
 S('Smoother live video display on the browser (buffering)',88,'On stores a little video on the computer first, so it plays more evenly. Off shows the picture in real time.','On, Off','On')]}]},
{n:'Web: Image',t:'Image',p:88,what:'The Video over IP tab: what the network streams look like and how they are sent.',subs:[
 {n:'Initial display settings for "Live" page',tab:1,items:[
 S('Stream',89,'What the Live screen shows first.','H.264(1), H.264(2), H.264(3), H.264(4), JPEG(1), JPEG(2), JPEG(3)','H.264(1)'),
 S('Refresh interval (JPEG)',89,'How many JPEG pictures per second. At 50 Hz the choices are 1, 2, 5, 10, 12.5 and 25 fps.','1fps, 2fps, 3fps, 5fps, 6fps, 10fps, 15fps, 30fps','5fps',{warn:'With H.264 transmission On, JPEG may run slower than you set. The manual gives 5 fps as the most.'}),
 S('Image quality(JPEG)',89,'The JPEG quality the Live screen starts with.','Quality1, Quality2','Quality1')]},
 {n:'JPEG',tab:1,items:[
 S('JPEG(1) Image capture size',89,'The size of the first JPEG picture.','1920×1080, 1280×720, 640×360, 320×180, 160×90','1920×1080',{warn:'The three JPEG pictures must each have a different size.'}),
 S('JPEG(2) Image capture size',89,'The size of the second JPEG picture.','1920×1080, 1280×720, 640×360, 320×180, 160×90','640×360'),
 S('JPEG(3) Image capture size',89,'The size of the third JPEG picture.','1920×1080, 1280×720, 640×360, 320×180, 160×90','320×180'),
 S('Image quality, Quality 1',89,'The first quality level. 0 is the best, 9 the lowest. Set for each of the three pictures.','0 Super fine, 1 Fine, 2, 3, 4, 5 Normal, 6, 7, 8, 9 Low','5 Normal'),
 S('Image quality, Quality 2',89,'The second quality level. Set for each of the three pictures.','0 Super fine, 1 Fine, 2, 3, 4, 5 Normal, 6, 7, 8, 9 Low','8')]},
 {n:'H.264',four:1,tab:1,items:[
 S('H.264 transmission',90,'Sends the H.264 stream or not. Each of the four streams has its own set of the settings below.','On, Off','On',{warn:'While it is On, JPEG pictures may refresh more slowly.'}),
 S('Internet mode (over HTTP)',90,'On sends H.264 through the HTTP port, so the router needs no extra settings. Off uses UDP.','On, Off','Off',{warn:'On forces Unicast port (AUTO), and the picture starts after a few seconds.'}),
 S('Image capture size',90,'The size of the H.264 picture. Stream 1 offers only the two largest sizes. Streams 3 and 4 do not offer 1920×1080.','1920×1080, 1280×720, 640×360, 320×180, 160×90','',{by:['1920×1080','640×360','320×180','160×90'],byo:['1920×1080, 1280×720',0,'1280×720, 640×360, 320×180, 160×90','1280×720, 640×360, 320×180, 160×90']}),
 S('Transmission priority',90,'What the camera protects when the network is busy. Constant bit rate holds the set bitrate. Frame rate holds the frame rate. Best effort varies between a minimum and maximum bitrate. Advanced VBR holds the average bitrate over a longer time.','Constant bit rate, Frame rate, Best effort, Advanced VBR','Frame rate',{warn:'Frame rate and Advanced VBR can lower the number of people who can connect.'}),
 S('Burst tolerance level',90,'How far the bitrate may rise above the set maximum. Only with Advanced VBR.','High, Middle, Low','Low',{when:VBR}),
 S('Control time period',91,'The time over which the average bitrate is kept: 1 hour, 6 hours, 1 day or 1 week. Only with Advanced VBR.','1h, 6h, 24h, 1week','24h',{when:VBR}),
 S('Frame rate',91,'Pictures per second. Only with Frame rate or Advanced VBR. At 50 Hz the choices are 5, 12.5, 25 and 50 fps, and the factory setting is 25fps.','5fps, 15fps, 30fps, 60fps','30fps',{when:['Transmission priority',['Frame rate','Advanced VBR']],by:['60fps','30fps','30fps','30fps'],byo:['60fps','5fps, 15fps, 30fps','5fps, 15fps, 30fps','5fps, 15fps, 30fps'],warn:'Stream 1 is fixed at 60fps (50fps at 50 Hz). Streams 2 to 4 cannot use that rate.'}),
 S('Max bit rate (per client)',91,'The bitrate for each viewer. With Best effort you set a maximum and a minimum. The range depends on the size: 160×90 64 to 2048kbps, 320×180 and 640×360 64 to 4096kbps, 1280×720 256 to 8192kbps, 1920×1080 512 to 14336kbps, and 1024 to 24576kbps for the two largest sizes at 60 fps.',KB,'',{by:['4096kbps','1536kbps','1024kbps','512kbps'],warn:'Bandwidth control on the Network screen limits this too.'}),
 S('Image quality',91,'Puts movement or picture detail first. Only with Constant bit rate or Best effort.','Low (Motion priority), Normal, Fine (Image quality priority)','Normal',{when:['Transmission priority',['Constant bit rate','Best effort']]}),
 S('Refresh interval',91,'Time between complete pictures (I frames). Shorter helps on a network with many errors, but can lower the frame rate. 0.25s and 0.33s are not offered at 50 Hz.','0.2s, 0.25s, 0.33s, 0.5s, 1s, 2s, 3s, 4s, 5s','1s'),
 S('Transmission type',91,'How viewers get the stream. Unicast port (AUTO) picks the port itself and suits a normal local network. Unicast port (MANUAL) uses a port you set, for example for a router to the internet. Multicast port sends one stream to any number of viewers.','Unicast port (AUTO), Unicast port (MANUAL), Multicast port','Unicast port (AUTO)',{warn:'Multicast needs a router that supports it. Keep the stream away from devices such as the AK-HRP1000G remote panel, or its connection to the camera may fail.'}),
 T('Unicast port',92,'The port for Unicast port (MANUAL). An even number from 1024 to 50000, but not 10670.','',{by:['32004','32014','32024','32034'],when:['Transmission type',['Unicast port (MANUAL)']]}),
 T('Multicast address',92,'The address the multicast stream goes to, from 224.0.0.0 to 239.255.255.255. Check first that it is free to use.','',{by:['239.192.0.20','239.192.0.21','239.192.0.22','239.192.0.23'],when:MC}),
 T('Multicast port',92,'The port for multicast. An even number from 1024 to 50000, but not 10670.','37004',{when:MC}),
 T('Multicast TTL/HOP Limit',92,'How many routers the multicast stream may pass, from 1 to 254.','16',{when:MC})]}]},
{n:'Web: User mng.',t:'User mng.',p:92,what:'Who may open the camera\'s web page.',subs:[
 {n:'User auth.',tab:1,items:[
 S('User auth.',92,'Asks everyone for a user name and password. Up to 18 users.','On, Off','Off',{warn:'Eight wrong logins in 30 seconds from one address lock that computer out for a while.'}),
 S('Authentication',92,'The login method the browser uses. Close the browser and open the page again after changing it. A connection with the controller always uses Digest.','Digest or Basic, Digest, Basic','Digest or Basic'),
 T('User name',93,'The name of a new user, 1 to 32 characters. A name that exists already is overwritten.','',{warn:'These cannot be used: " & : ; \\'}),
 T('Password',93,'4 to 32 characters.','',{ui:'pw',warn:'These cannot be used: " &'}),
 T('Retype password',93,'Type the same password again.','',{ui:'pw'}),
 S('Access level',93,'Administrators can change everything. Live only users can just watch.',LV,'2. Live only'),
 I('User check',93,'Lists the users with their level, for example admin[1]. Delete removes the one you picked.',{d0:'admin[1]'})]},
 {n:'Host auth.',tab:1,items:[
 S('Host auth.',93,'Lets in only the computers you list.','On, Off','Off'),
 T('IP address',93,'The address of a computer that may connect. Names do not work. Add the mask length to allow a whole subnet: 192.168.0.1/24 allows 192.168.0.1 to 192.168.0.254.',''),
 S('Access level',93,'What that computer may do.',LV,'2. Live only'),
 I('Host check',93,'Lists the allowed addresses with their level. Delete removes the one you picked.')]}]},
{n:'Web: Network',t:'Network',p:93,what:'The camera\'s address, ports and data limits. Ask your network administrator for the values.',subs:[
 {n:'IPv4 network',items:[
 T('IP address(IPv4)',94,'The camera\'s own address. It must be different from every other device.','192.168.0.30'),
 T('Subnet mask',94,'The subnet mask of the network.','255.255.255.0'),
 T('Default gateway',94,'The address of the router. Only one is possible.','192.168.0.1')]},
 {n:'Common',items:[
 T('HTTP port',94,'The port the browser uses, 1 to 65535.','80',{warn:'The camera uses these itself, so do not choose them: 20, 21, 23, 25, 42, 53, 67, 68, 69, 110, 123, 161, 162, 443, 554, 995, 10669, 10670, 49152, 49200 to 49299 and 59000 to 61000.'}),
 T('ROP port',94,'The port for the remote operation panel (ROP): 49152, or 49200 to 49299.','49152'),
 S('Line speed',94,'The speed of the network link. The manual advises Auto.','Auto, 100M-Full, 100M-Half, 10M-Full, 10M-Half','Auto'),
 S('Max RTP packet size',94,'Limits the packet size when the picture is sent by RTP. Choose Limited only if your line cannot carry larger packets.','Unlimited (1500byte), Limited (1280byte)','Unlimited (1500byte)'),
 S('HTTP max segment size (MSS)',95,'The same kind of limit for pictures sent by HTTP.','Unlimited (1460byte), Limited (1280byte), Limited (1024byte)','Unlimited (1460byte)'),
 S('Bandwidth control (bitrate)',95,'The most data the camera may send in total.','Unlimited, 64kbps, 128kbps, 256kbps, 384kbps, 512kbps, 768kbps, 1024kbps, 2048kbps, 4096kbps, 8192kbps','Unlimited',{warn:'At a low limit the Snapshot button may stop working. Then switch to JPEG at the smallest size.'}),
 S('Easy IP Setup accommodate period',95,'How long EASY IP Setup Software may change the network settings: the first 20 minutes after start-up, or always.','20min, Unlimited','Unlimited'),
 B('Recommended network setting for internet',95,'Changes a group of settings at once for use over the internet: smaller pictures, Internet mode On, Best effort at no more than 1024kbps, and 1280 byte packets. It lists the changes before you confirm with OK.',{bt:'Set'})]}]},
{n:'Web: Maintenance',t:'Maintenance',p:95,what:'Software versions, reset and backup of the network settings.',subs:[
 {n:'Product info.',tab:1,items:[
 I('Model no.',96,'The model number of the camera.'),I('MAC address',96,'The hardware address of the network connection.'),
 I('Firmware version',96,'The versions of the main software, the network part, the camera table, and the FPGA chips for the camera, picture processing, and power supply with audio.'),
 I('Viewer software installation counter',96,'How often the camera has installed the viewer plug-in on a computer.')]},
 {n:'Default reset',tab:1,items:[
 B('Reset to the default (Except the network settings)',96,'Sets the camera back to factory settings and restarts it. The IPv4 network settings, HTTP port, line speed and bandwidth control stay as they are.',{bt:'Execute',warn:'The login goes back to admin / 12345, and you cannot use the camera for about three minutes.'})]},
 {n:'Back up',tab:1,items:[
 B('Download',96,'Saves the network settings in a file on the computer.',{bt:'Execute',warn:'Do not switch the camera off or do anything else until it is done.'}),
 B('Upload',[96,97],'Loads a saved file back into the camera, which then restarts. Pick the file with Browse, then press Execute and OK.',{bt:'Execute',warn:'Use only a file downloaded with the camera and keep its .ndt extension. Do not switch the camera off meanwhile.'})]}]}
];
}
