/* Web pages of the LYNX Technik yellobrik PEC 1864, shared by the guide and the working copy. Source: Reference Manual Rev 1.2, PDF pages.
   Field: [key, label on the page, kind, what it does, manual page, {o: choices, d: default, a: shown in the manual's picture, min, max, step, need}]
   kinds: sel, num, txt, pw, sw (switch), sl (slider), ro (display only), btn, file */
const PEC=(()=>{
const S='Stream',ANY='Free text.',src=['Off','HDMI Video','SDI Video','Analog Audio'];
const enc=(q,n,p)=>({n,p:[29,30,31],cols:[[['Video Input Status',[
 [q+'vs','Video Source','ro','The input that is in use. You change it on the main page or on the Deembedder page.',29],
 [q+'st','Video Standard','ro','Picture size and frame rate that the module found on the input.',29]]],
['Converter Settings',[
 [q+'cm','Converter Mode','sel','Off: the output has the size of the input. Stretch to Fill: scales the whole picture and changes its shape if needed. Center-Cut: cuts the largest part that has the right shape. Custom ROI: you choose the part.',[29,30],{o:['Off','Stretch to Fill','Center-Cut','Custom ROI'],d:'Off'}],
 [q+'or','Output Resolution','sel','The size of the picture that goes out. You can choose it when the converter is not off.',30,{o:['1920 x 1088','1280 x 720','PAL','NTSC','Manual'],d:'1920 x 1088',need:s=>s[q+'cm']!='Off'}],
 [q+'h','H Resolution','num','Width of the output picture. You can set it when Output Resolution is Manual.',30,{d:'1920',dis:s=>s[q+'or']!='Manual',need:s=>s[q+'cm']!='Off'}],
 [q+'v','V Resolution','num','Height of the output picture. You can set it when Output Resolution is Manual.',30,{d:'1088',dis:s=>s[q+'or']!='Manual',need:s=>s[q+'cm']!='Off'}],
 [q+'fr','Frame Rate','sel','Pictures per second at the output. The manual gives the range 10 to 60 fps, not the full list.',29,{o:['Follow Input','10 fps','60 fps'],d:'Follow Input'}]]],
['Region of Interest',[
 [q+'rw','Width','num','Width of the part of the picture that you cut out.',30,{a:'224',need:s=>s[q+'cm']=='Custom ROI'}],
 [q+'rh','Height','num','Height of the part that you cut out.',30,{a:'120',need:s=>s[q+'cm']=='Custom ROI'}],
 [q+'rx','H Position','num','Where the part starts, from the left.',30,{a:'144',need:s=>s[q+'cm']=='Custom ROI'}],
 [q+'ry','V Position','num','Where the part starts, from the top.',30,{a:'214',need:s=>s[q+'cm']=='Custom ROI'}]]]],
[['Codec Settings',[
 [q+'co','Codec','sel',q=='s'?'How the picture is compressed. MJPEG works only with the stream type RTP/RTSP.':'How the picture is compressed. MJPEG is not available for recording.',[29,31],{o:q=='s'?['H.264','MJPEG']:['H.264'],d:'H.264'}],
 [q+'pr','Profile','sel','The H.264 profile.',31,{o:['Baseline','Main','High'],d:'High',need:s=>s[q+'co']!='MJPEG'}],
 [q+'br','Bitrate (kbps)','num','How much data per second the picture uses.',31,{min:200,max:16000,step:100,d:'8000',need:s=>s[q+'co']!='MJPEG'}],
 [q+'ki','Key Interval','num','Distance between two full pictures.',31,{min:1,max:500,step:1,d:'30',need:s=>s[q+'co']!='MJPEG'}]]],
['Text Overlay',[
 [q+'te','Enable','sw','Puts a line of text in the upper left corner of the picture.',31,{d:'OFF'}],
 [q+'tt','Text','txt','Your own text. Together with date and time it can have 63 characters.',31,{a:q=='s'?'PEC1864 [CH1]':''}],
 [q+'td','Date','sel','Adds the date after the text.',31,{o:['None','YYYY-MM-DD','MM/DD/YYYY','DD.MM.YYYY'],d:'None'}],
 [q+'tm','Time','sel','Adds the time after the date.',31,{o:['None','HH:MM','HH:MM:SS'],d:'None'}]]]]]});
const TS=s=>/^TS/.test(s.ty),is=t=>s=>s.ty==t,mux=s=>TS(s)||s.ty=='HTTP Live Stream',NF={};
const pages={
sys:{n:'System',p:[15,16,17,18],cols:[[['General Device Settings',[
 ['loc','Locate Device','sw','Makes the lights on the module flash, so that you can find it.',15,{d:'OFF'}],
 ['sn','Serial Number','ro','The number of your module.',15,{a:'100000186400011'}],
 ['chg','Change Password','btn','Opens a window where you type the new password twice.',15]]],
['Date/Time Settings',[
 ['da','Date','txt','MM/DD/YYYY. The text overlay can show it. You cannot type it when a time server is set. The module has no battery and keeps the time only through a short power cut.',16,{d:'',a:'06/08/2017',dis:s=>s.ntp!='0.0.0.0'}],
 ['ti','Time','txt','HH:MM:SS. You cannot type it when a time server is set.',16,{d:'',a:'13:14:02',dis:s=>s.ntp!='0.0.0.0'}]]],
['Factory Reset',[
 ['r1','Reset User Settings','btn','Sets only the signal settings back to the factory values.',16],
 ['r2','Reset User and System Settings','btn','Also sets back the IP address, the other network settings and the password.',16]]],
['Firmware',[
 ['fw','Current Version','ro','The software version of the module.',17,{a:'AS186400_1049'}],
 ['fu','New Version','file','Choose an LXZ file on your computer. A button for the update appears then.',17]]]],
[['Network Settings',[
 ['dhcp','DHCP','sw','ON: the network gives the address. OFF: you type it yourself.',18,{d:'OFF'}],
 ['hn','Host Name','txt','The name of the module in the network.',18,{d:'PEC1864'}],
 ['ip','IP Address','txt','The address of the module. You cannot change it while DHCP is on.',[12,18],{d:'192.168.1.161',net:1}],
 ['sm','Subnet Mask','txt','Says which addresses are in the same network.',[12,18],{d:'255.255.255.0',net:1}],
 ['gw','Gateway','txt','The device that leads to other networks.',[12,18],{d:'192.168.1.1',net:1}],
 ['mac','MAC Address','ro','The fixed hardware address.',18,{a:'xx:xx:xx:xx:xx'}]]],
['Server Settings',[
 ['dns','DNS Server','txt','Finds the address that belongs to a server name. You need it for RTMP to a server on the internet.',18,{d:'0.0.0.0',net:1}],
 ['dom','DNS Domain','txt','The domain of your network.',18,{d:'',net:1}],
 ['ntp','NTP Server','txt','A time server. As soon as you type an address, date and time come from there.',[16,18],{d:'0.0.0.0',net:1}]]]]]},
sdi:{n:'SDI Input',p:23,cols:[[['Input Status',[['i1','Standard','ro','Picture size and frame rate of the SDI signal.',23],['i2','Audio Groups','ro','The audio groups in the SDI signal.',23]]]]]},
hdmi:{n:'HDMI Input',p:23,cols:[[['Input Status',[['j1','Standard','ro','Picture size and frame rate of the HDMI signal.',23]]]]]},
aud:{n:'Audio',p:24,cols:[[['Analog Audio Input',[
 ['sr','Sample Rate (kHz)','sel','Sample rate of the line input.',24,{o:['8','16','32','44.1','48'],d:'48'}],
 ['ga','Gain (dB)','sl','Level of the line input.',24,{min:-34.5,max:33,step:1.5,d:'0'}],
 ['mu','Mute','sw','Switches the line input off.',24,{d:'OFF'}]]],
['Audio Encoder',[
 ['ac','Codec','ro','Always AAC.',24,{a:'AAC'}],
 ['ab','Bitrate (kbps)','num','Data per second for the sound. The highest value is 9 times the sample rate.',24,{min:8,max:s=>Math.floor(9*s.sr),step:8,d:'128'}]]]]]},
de:{n:'Deembedder',p:25,cols:[[['Settings',[
 ['in','Video Source','sel','Chooses the input that is used, SDI or HDMI.',[23,25],{o:['SDI','HDMI'],d:'SDI'}],
 ['ap','Audio Source','sel','The stereo pair that is taken from the picture signal. SDI has 8 pairs, HDMI has 4.',25,{o:s=>[...Array(s.in=='SDI'?8:4)].map((_,i)=>'Audio Pair '+(i+1)),d:'Audio Pair 1'}],
 ['al','Audio Loss','sel','What you hear when the input signal is lost.',25,{o:['Off','Silence','1 kHz Test Tone'],a:'Silence'}]]],
['Audio Encoder',[['db','Bitrate (kbps)','num','Data per second for the sound.',25,{min:8,step:8,a:'128'}]]]]]},
vp:{n:'Video Processing',p:[26,27],cols:[[['Color Settings',[
 ['b','Brightness','sl','Makes the picture lighter or darker. Double-click the slider to go back to 0.',26,{min:-128,max:128,step:1,d:'0'}],
 ['c','Contrast','sl','Makes the difference between dark and light larger or smaller. Double-click the slider to go back to 0.',26,{min:-128,max:128,step:1,d:'0'}],
 ['sa','Saturation','sl','Makes the colours stronger or weaker. Double-click the slider to go back to 0.',26,{min:-128,max:128,step:1,d:'0'}]]],
['Missing Input Handling',[
 ['fm','Force Missing','sw','Shows the replacement picture, even when there is a signal.',26,{d:'OFF'}],
 ['mi','Missing Input','sel','The picture that goes out when the input signal is lost.',[26,27],{o:['Off','Colorbars','Grey','Black','Image'],d:'Colorbars'}],
 ['mf','Image File','file','Loads your own replacement picture: JPG, BMP, GIF or PNG, in the size of the input signal. A new file replaces the old one.',27]]],
['Deinterlacer',[['dl','Deinterlace','sw','Turns interlaced pictures into full pictures. It adds a delay of 100 to 200 ms.',26,{d:'OFF'}]]]]]},
logo:{n:'Logo Insert',p:28,cols:[[['Settings',[
 ['lo','Insert Logo','sw','Shows the logo. It is on the stream and on the recording, at the same place.',28,{d:'OFF'}],
 ['lx','X Position','num','Distance from the left side of the picture to the left side of the logo.',28,{min:0,max:1920,step:1,d:'0'}],
 ['ly','Y Position','num','Distance from the top of the picture to the top of the logo.',28,{min:0,max:1080,step:1,d:'0'}],
 ['lf','Image File','file','Loads the logo. A new file replaces the old one. See the tab Logo check for the rules.',28]]]]]},
se:enc('s','Stream Encoder'),re:enc('r','Record Encoder'),
st:{n:S,p:[32,33,34,35,36,37,38],cols:[[['Stream Settings',[
 ['ty','Stream Type','sel','How the stream travels. TS over UDP or RTP goes to a decoder or a multicast address. With RTP/RTSP a player asks for the stream. RTMP goes to a server such as YouTube. HTTP Live Stream is HLS.',[5,32],{o:['TS over UDP','TS over RTP','RTP/RTSP','RTMP','HTTP Live Stream'],d:'RTMP'}],
 ['tv','Video Source','ro','The input that is in use.',33],
 ['ta','Audio Source','sel','The sound of the stream.',33,{o:src,d:'SDI Video',aud:1}]]],
['Protocol Settings',[
 ['ud','Destination','txt','Address of the decoder, or a multicast address.',33,{d:'239.252.20.101',need:TS}],
 ['up','Port','num','Port of the receiver.',33,{min:1,max:65535,step:1,d:'4444',need:TS}],
 ['ut','Multicast TTL','num','How many routers the stream can pass.',33,{min:1,max:255,step:1,d:'3',need:TS}],
 ['fe','FEC','sw','Forward error correction. Only with TS over RTP.',34,{d:'OFF',need:is('TS over RTP')}],
 ['hs','Stream Name','txt','Name of the HLS stream, without spaces.',36,{d:'stream1',need:is('HTTP Live Stream')}]]],
['RTSP',[
 ['ra','Access Name','txt','The last part of the address that the player opens. No spaces.',35,{d:'live1',need:is('RTP/RTSP')}],
 ['rp','Port','num','Port of the RTSP stream.',35,{min:1,max:65535,step:1,d:'554',need:is('RTP/RTSP')}],
 ['rb','Block Size','num','Size of the data blocks.',35,{min:1,max:65535,step:1,d:'8192',need:is('RTP/RTSP')}],
 ['rm','Multicast','sw','ON: one stream for several receivers in the network.',35,{d:'OFF',need:is('RTP/RTSP')}],
 ['rd','Multicast Address','txt','224.0.0.0 to 239.255.255.255.',35,{d:'239.128.1.1',need:is('RTP/RTSP')}],
 ['rl','Multicast TTL','num','How many routers the stream can pass.',35,{min:1,max:255,step:1,d:'3',need:is('RTP/RTSP')}]]],
['RTMP',[
 ['ms','Server','txt','Name or IP address of the server.',35,{d:'',need:is('RTMP')}],
 ['mp','Port','num','Port of the server.',35,{min:1,max:65535,step:1,d:'1935',need:is('RTMP')}],
 ['ma','App','txt','The application name on the server, without spaces.',35,{d:'',need:is('RTMP')}],
 ['mn','Stream Name','txt','The stream key that the service gives you, without spaces.',[35,37],{d:'',need:is('RTMP')}],
 ['mu2','User Name','txt','Only if the server asks for it. YouTube and Facebook do not need it.',[35,37,38],{d:'',need:is('RTMP')}],
 ['mw','Password','pw','Only if the server asks for it. YouTube and Facebook do not need it.',[35,37,38],{d:'',need:is('RTMP')}]]]],
[['Multiplex',[
 ['xm','Multiplex Mode','sel','CBR: constant bitrate. VBR: variable bitrate. RVBR: variable with an upper limit.',33,{o:['CBR','VBR','RVBR'],d:'VBR',need:mux}],
 ['xb','Multiplex Bitrate','num','200 kbps to 50 Mbps. The manual lists it, but its picture in VBR mode does not show it.',33,{min:200,max:50000,step:100,d:'8000',need:s=>mux(s)&&s.xm!='VBR'}],
 ['xd','PBR Delay (ms)','sl','300 to 1500 ms.',33,{min:300,max:1500,step:10,d:'1000',need:mux}],
 ['xs','Service Name','txt',ANY,33,{d:'PEC1864 [Stream1]',need:mux}],
 ['xp','Provider Name','txt',ANY,33,{d:'LYNX Technik AG',need:mux}],
 ['xi','PMT PID','num','Number of the program map table, 17 to 8190.',33,{min:17,max:8190,step:1,d:'40',need:mux}],
 ['xv','Service ID','num','123 to 8765. The text says 200 as delivered, the picture shows 123.',33,{min:123,max:8765,step:1,d:'200',need:mux}]]],
['SAP Announcements',[
 ['ae','Enable','sw','Announces the stream in the network with the session announcement protocol.',[33,34],{d:'OFF',need:TS}],
 ['ar','Retransmit Time (s)','sl','Time between two announcements, 1 to 1000 s.',34,{min:1,max:1000,step:1,d:'6',need:TS}],
 ['at','TTL','num','How many routers the announcement can pass.',34,{min:1,max:255,step:1,d:'3',need:TS}],
 ['an','Session Name','txt',ANY,34,{d:'PEC1864 [TS1]',need:TS}],
 ['ad','Description','txt',ANY,34,{d:'Live Stream 1',need:TS}],
 ['ak','Keywords','txt',ANY,34,{d:'Keywords',need:TS}],
 ['au','Author','txt',ANY,34,{d:'Author',need:TS}],
 ['ay','Copyright','txt',ANY,34,{d:'Copyright',need:TS}]]]]]},
rec:{n:'Recorder',p:39,cols:[[['Recorder Input',[
 ['kv','Video Source','ro','The input that is in use.',39],
 ['ka','Audio Source','sel','The sound of the recording.',39,{o:src,d:'SDI Video',aud:1}]]],
['Recorder Settings',[
 ['ke','Video Encoder','sel','Dual: stream and recording have their own settings, but a 3G signal is reduced to 1.5G. Single: both get the same picture. Use Single to stream and record a 3G signal.',39,{o:['Dual Encoder, 1.5G Support','Single Encoder'],a:'Dual Encoder, 1.5G Support'}],
 ['kf','Output Format','sel','The kind of file. MP4 and MOV recordings stop at 4 hours.',39,{o:['MP4','MOV','TS'],d:'MP4'}],
 ['kd','Output Device','sel','Where the file goes. If you take the card out while a USB stick is in, the module changes to USB.',39,{o:['Micro SD','Mini USB'],d:'Micro SD'}],
 ['kp','Filename Prefix','txt','One word without spaces, put before the start time in the file name.',39,{d:''}],
 ['kr','Start Recording','sw','Starts and stops the recording. The record button on the module does the same.',39,{d:'OFF'}]]],
['Output Devices',[
 ['ks','Device Status','ro','Shows the card and the stick, and the free space.',39],
 ['ku','Remove USB Stick','btn','For taking the stick out. Shown when a stick is in. The manual gives no text about it.',39,{need:s=>s.usb}],
 ['kc','Remove Micro-SD Card','btn','For taking the card out. Shown when a card is in. The manual gives no text about it.',39,{need:s=>s.card=='ok'}]]]]]}};
for(const[p,P]of Object.entries(pages))for(const c of P.cols)for(const g of c)for(const f of g[1])NF[f[0]]={k:f[0],l:f[1],t:f[2],w:f[3],p:f[4],pg:p,...f[5]};
return{pages,F:NF}})();
