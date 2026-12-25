/* JVC KA-EN200G guide. The facts come from JVC's instructions B5A-3431-00 (two large sheets, page 1 = English text, page 2 = specifications) and JVC's data sheet KCS-8465 of March 2020. */
{
const DS='https://files.hdtvsupply.com/jvc-ka-en200g-ds.pdf',S='JVC data sheet: ';
const C=[
{id:'body',n:'KA-EN200G',label:'Adapter',g:'all',what:'An encoder that slides into the expansion slot of a JVC camcorder. It lets the camera stream live video in H.265, also called HEVC.',use:'Turn the camera off before you put the adapter in or take it out.',spec:[['Size','88 x 39.8 x 8.4 mm'],['Weight','About 40 g (the data sheet says 30 g)'],['Power','5 to 17 V DC, 3.5 W at most, from the camera'],['Use at','0 to 40 degrees C, 30 to 80% humidity'],['Store at','-20 to 50 degrees C'],['Connector','USB Type-C, only for JVC cameras that take this adapter']],warn:'It gets hot in use. Be careful when you take it out right after a stream. Never connect it to other USB devices.',p:[1,2],k:'size weight power temperature usb-c hot encoder hevc'},
{id:'label',n:'Label',label:'Label',g:'all',what:'Names the adapter and its video format. H.265 needs about half the bit rate of H.264 for a similar picture.',spec:[['Cameras','GY-HC500 series, GY-HC550 and GY-HC900 series'],['Protocols','MPEG2-TS over UDP, Zixi and SRT, depending on the camera setting'],['HDR','HLG and J-Log'],['Picture shape','16:9'],['1920x1080, 4:2:2 10-bit','59.94p and 50p: 24, 20, 16, 12 or 8 Mbps'],['1920x1080, 4:2:0 8-bit','59.94p, 50p, 29.97p and 25p: 16, 12, 8, 5, 3 or 1.5 Mbps'],['1280x720, 4:2:2 10-bit','59.94p and 50p: 12, 8, 5, 3 or 1.5 Mbps'],['1280x720, 4:2:0 8-bit','59.94p, 50p, 29.97p and 25p: 8, 5, 3, 1.5 or 0.8 Mbps']],use:'These numbers come from the JVC data sheet of March 2020, linked under Sources.',p:[1],k:'bit rate bitrate mbps srt zixi udp resolution frame rate 4:2:2 10 bit hdr hlg cameras compatible'},
{id:'stripe',n:'Red line',label:'Red line',g:'all',what:'A red line between the outer end and the label. The manual does not mention it.',p:[1],k:'red mark'},
{id:'lip',n:'Outer end',label:'Outer end',g:'out',what:'The wider end. On the picture in the data sheet this end points out of the camera.',p:[1],k:'edge flange'},
{id:'end',n:'STREAMING text',label:'STREAMING',g:'out',what:'The text on the end face tells you which adapter is in the slot.',p:[1],k:'name end face'},
{id:'grip',n:'Small rectangle at the outer end',label:'Rectangle',g:'out',what:'A small flat area near the edge. The manual does not name it.',p:[1],k:'finger grip pull'},
{id:'tip',n:'Inner end',label:'Inner end',g:'in',what:'The end that goes into the camera first.',p:[1],k:'contacts connector insert'}];
const T=[
{n:'Put the adapter in the camera',say:'insert, install, mount, expansion slot, plaatsen',steps:['Turn the camera off.','Push the adapter into the expansion slot, with the inner end first.','Turn the camera on. Set Network, Live Streaming, Optional Adapter to Enable. The camera restarts.'],c:['tip','body'],p:[1]},
{n:'Take the adapter out',say:'remove, eject, hot, verwijderen',steps:['Turn the camera off.','Mind the heat. The adapter is hot right after use.','Pull the adapter out.'],c:['lip','body'],p:[1]},
{n:'Fix a camera that does not see the adapter',say:'not recognized, not detected, werkt niet, firmware',steps:['Check that the adapter is all the way in.','Update the firmware of the camera if it is too old for the adapter. JVC has it on its website.'],c:['tip','body'],p:[1]},
{n:'Choose a bit rate for H.265',say:'bitrate, mbps, quality, srt, zixi, bandbreedte',steps:['Look up your picture size and frame rate in the list of the label.','Set the bit rate in the Live Streaming menu of the camera.'],c:['label'],p:[1]}];
Guide({title:'JVC KA-EN200G',maker:'JVC',dist:16,center:[0,0,0],
 intro:'A small adapter that lets a GY-HC500 or GY-HC900 series camcorder stream in H.265. Turn it around and pick a part to read about it.',
 manual:{url:'https://manuals.jvckenwood.com/download/files/B5A-3431-00.pdf',name:'JVC KA-EN200G instructions (PDF)',date:'2 large sheets, B5A-3431-00',offset:0,note:"From JVC's own manual site. Page 1 has the English text, page 2 the specifications."},
 sources:[{n:'JVC data sheet KCS-8465, March 2020 (cameras, protocols, bit rates)',url:DS},{n:'JVC, product photo (shape and colours)',url:'https://jasc-cdn.novena.hr/files/image/1576/1/1280x1024-10/KA-EN200.jpg'},{n:'GY-HC900 instructions, page 146 (menu Optional Adapter)',url:'https://manuals.jvckenwood.com/download/files/B5A-2755-10.pdf#page=146'}],
 controls:C,tasks:T,floor:-2.6,
 views:{start:{n:'Three-quarter',az:-28,el:18,d:16,t:[0,0,0]},front:{n:'Label side',az:0,el:0,d:14,t:[0,0,0]},end:{n:'Outer end',az:-90,el:0,d:14,t:[0,0,0]}},
 groups:[{id:'all',n:'Adapter',zoom:12},{id:'out',n:'Outer end',zoom:8},{id:'in',n:'Inner end',zoom:8}],
 unsure:['How deep the small rectangle and the label lie. The photo shows them only from the front.'],
 gaps:['The side without the label. We found no picture of it, so the model leaves it smooth.','The place of the USB Type-C terminal. The manual lists it but shows no picture, so it is not on the model.','The adapter has no menu of its own. The settings are in the camera, and our guides of the GY-HC500 and GY-HC900 have a working copy of that menu.'],
 modelNote:'The outer size is the one in the manual. The parts are measured from the product photo of JVC.',
 build:k=>buildEN2(k)
})}
