/* Roland UVC-01 guide. The manual is one sheet in many languages: page 1 = connections and safety, page 2 = specifications. */
{
const U='https://static.roland.com/assets/media/pdf/UVC-01_multi04_W.pdf',url=p=>U+'#page='+p,label=p=>'Manual p. '+p;
const controls=[
{id:'hdmi',n:'HDMI input',label:'HDMI IN',g:'in',what:'Connect a camera, a video switcher, or a computer with an HDMI output.',spec:[['Socket','HDMI type A'],['Picture','Up to 1920 x 1080, 60 fps'],['Sound','Taken from HDMI too']],warn:'Video with HDCP copy protection does not work.',p:[1,2],k:'camera switcher video source capture'},
{id:'aux',n:'Audio input',label:'AUX IN',g:'in',what:'Connect an audio mixer, a CD player or other audio equipment.',spec:[['Socket','Stereo mini jack, 3.5 mm']],p:[1,2],k:'sound audio mixer line 3.5mm jack'},
{id:'usb',n:'USB port',label:'USB 3.0 STREAM',g:'out',what:'Connect the computer here. It gets picture and sound, and gives the unit its power.',spec:[['Port','USB 3.0'],['Picture','YUY2, not compressed, up to 1920 x 1200, 60 fps'],['Sound','Linear PCM, 48 kHz, 16 bit, stereo'],['Power','500 mA from the computer']],use:'No driver to install: the computer does that by itself. Use the USB 3.0 cable from the box.',p:[1,2],k:'computer webcam obs stream power driver'},
{id:'hole',n:'Small hole',label:'no label',g:'in',what:'A small round spot between the two inputs. The manual does not say what it is for.',p:[1],k:'reset led pinhole'},
{id:'case',n:'Case',label:'UVC-01',g:'case',what:'A bent metal sleeve around the electronics. There are no buttons and no menu.',spec:[['Size','90 x 37 x 23 mm'],['Weight','96 g'],['Temperature','0 to 40 °C in use']],p:[2],k:'housing size weight'}];
const T=(n,say,steps,c,p)=>({n,say,steps,c,p});
Guide({title:'Roland UVC-01',maker:'Roland',intro:'A small box that brings an HDMI picture and sound into a computer over USB 3.0. Turn the model and tap any part.',example:'camera as webcam',
 manual:{name:'UVC-01 Owner’s Manual',url:U,date:'',size:'',offset:0,page:url,label},
 sources:[{n:'UVC-01 product page (photos, used for places, colours and printing)',url:'https://proav.roland.com/global/products/uvc-01/'}],
 tasks:[
 T('Use a camera or switcher in a computer','webcam, capture, obs, zoom, live stream, opnemen',['Connect the HDMI output of the camera or switcher to HDMI IN.','Connect USB 3.0 STREAM to the computer with the cable from the box.','Wait until the computer has installed the driver by itself.','Choose the unit as camera and microphone in your program.'],['hdmi','usb'],[1]),
 T('Add sound from an audio mixer','aux, audio, music, geluid',['Connect the output of the mixer to AUX IN with a stereo mini plug.'],['aux'],[1]),
 T('Bring in the screen of another computer','laptop, presentation, slides',['Connect the HDMI output of that computer to HDMI IN.','Set it to 1920 x 1080 at 60 fps or lower.'],['hdmi'],[1,2]),
 T('Switch it on','power, adaptor, stroom',['There is no switch and no adaptor. It works as soon as it is on the USB port of the computer.'],['usb'],[2]),
 T('Fix: no picture from a player','black screen, hdcp, copy protection, geen beeld',['Check if the video has HDCP copy protection. Such video cannot be used.','Set the source to 1920 x 1080 at 60 fps or lower.'],['hdmi'],[1,2]),
 T('Fix: noise when a phone is near','interference, hum, radio, storing',['Move the phone or other wireless device away from the unit, or switch it off.'],['case'],[1])],
 modelNote:'Built to the size in the manual: 90 x 37 x 23 mm. Shape, sockets and printing were measured in Roland’s straight photos of both ends, the top and the underside.',
 unsure:['The long side at the back: no photo shows it, so it has no screws on the model.','Depth inside the sockets: estimated.'],
 dist:15,center:[0,0,0],floor:-1.17,
 views:{hero:{n:'Overview',az:-32,el:34,d:16.5,t:[0,-.2,0]},in:{n:'Inputs',az:-90,el:4,d:8,t:[-4.5,0,0]},usb:{n:'USB end',az:90,el:4,d:8,t:[4.5,0,0]},top:{n:'Top',az:0,el:80,d:15,t:[0,1,0]},side:{n:'Side',az:0,el:8,d:14,t:[0,0,0]}},
 groups:[{id:'in',n:'Inputs',zoom:3},{id:'out',n:'Output and power',zoom:3},{id:'case',n:'Case',zoom:4}],
 controls,
 gaps:['The manual gives 1920 x 1080 as the highest input and 1920 x 1200 as the highest USB output. It does not explain the difference.',
 'The small hole next to HDMI IN is not in the manual.',
 'The names of the camera and the microphone on the computer are not in the manual.',
 'What happens on USB 2.0 is not described.',
 'The Roland logo is left off the model on purpose.'],
 build(k){buildUVC1(k)}});
}
