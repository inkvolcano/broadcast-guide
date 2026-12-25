/* Roland VC-30HD: buttons, switches and the window of the computer program VC-30HD RCS (Owner's Manual pages 10 to 31). */
{
const U='https://static.roland.com/assets/media/pdf/vc30hd_manual_e01.pdf';
const items=[
{id:'vin',g:'Unit',n:'VIDEO INPUT button',what:'Chooses the picture source. Hold it for one second for each step.',o:['i.LINK THRU','HDMI','HDMI+AUDIO','COMPONENT','S-VIDEO','VIDEO'],p:[14,17,26,27]},
{id:'out',g:'Unit',n:'OUTPUT FORMAT button',what:'Chooses what goes out on i.LINK and USB, always the same on both. Hold it for one second for each step.',o:['HDV','DV','MPEG-2'],p:[10,14,17,24]},
{id:'ain',g:'Unit',n:'AUDIO INPUT button',what:'Chooses the sound sockets on the front (RCA) or on the rear (XLR). Hold it for one second to change.',o:['RCA','XLR'],p:[14,17,28]},
{id:'sens',g:'Unit',n:'SENS knob',what:'Makes the sound input more or less sensitive. Turn it down when PEAK lights up.',o:['Left: less','Right: more'],p:[14,23]},
{id:'sel',g:'Unit',n:'AUDIO IN switch',what:'Chooses what the two XLR sockets on the rear take.',o:['AES/EBU TIMECODE: digital sound and timecode','ANALOG: analog sound, L and R'],p:[16,22,23,28]},
{id:'power',g:'Unit',n:'POWER switch',what:'Slide it to ON. The lights on the front flash from left to right and the unit starts.',o:['ON','OFF'],p:[12,16]},
{id:'auto',g:'Unit',n:'AUTO OFF',what:'Switches the unit off after four hours without picture or sound. Hold all three buttons for five seconds to turn this off or on.',o:['On (from the factory)','Off'],p:[13]},
{id:'rcs/preset',g:'Program',n:'Preset',what:'Eight settings for HDV, DV and MPEG-2, with the bit rate. With 35 or 50 Mbps nothing comes out of USB.',o:['0: HDV/DV (IEEE1394 = HDV1080)','1: HDV/DV (IEEE1394 = DV)','2: MPEG-2 35M/9Mbps GOP15/H1440(1080i)','3: MPEG-2 50M/12Mbps GOP15/H1440(1080i)','4: MPEG-2 8M/2Mbps GOP30/H1440(1080i)','5: MPEG-2 35M/9Mbps GOP15/H1920(1080i)','6: MPEG-2 50M/12Mbps GOP15/H1920(1080i)','7: MPEG-2 50M/12Mbps I-Only/H1440(1080i)'],p:[31]},
...[['conn','VC-30HD Connection',['In','Out','Connect','Scan']],['unit','IEEE1394 Unit Type',['Camera','Recorder']],['rate','Default Frame Rate',['59.94Hz','50Hz']],['sync','IEEE1394 Sync Operation',['off','on']],['src','IEEE1394 Audio SRC',['off','on']],['fix','IEEE1394 Format Fix',['off','on']],['gain','Audio Gain',['100 in the picture']],['btn','Buttons at the lower right',['TC','Write to FlashROM','Factory Reset','Exit']]].map(([i,n,o])=>({id:'rcs/'+i,g:'Program',n,what:'Pictured in the manual, but not explained there.',o,p:[31]}))];
window.V3={items,by:i=>{const o=items.find(x=>x.id==i);if(!o)throw Error('item '+i);return o},doc:U,url:p=>U+'#page='+p,label:p=>'Manual p. '+p};
}
