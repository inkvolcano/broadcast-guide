/* Roland VC-50HD: switches and their meaning (Owner's Manual pages 12, 13, 20 to 28 and the table printed on the case). */
{
const U='https://static.roland.com/assets/media/pdf/vc50hd_manual.pdf',OO=['OFF (up)','ON (down)'];
const items=[
{id:'dip/1',n:'Switch 1: Direction',what:'OFF: SDI goes in and IEEE 1394 comes out. ON: IEEE 1394 goes in and SDI comes out.',o:['OFF: SDI to 1394','ON: 1394 to SDI'],p:[13,23,24]},
{id:'dip/2',n:'Switch 2: SDI audio channels',what:'Together with switch 3 it chooses which two of the eight SDI sound channels are used.',o:['OFF: 1/2 or 3/4','ON: 5/6 or 7/8'],p:[13,27]},
{id:'dip/3',n:'Switch 3: SDI audio channels',what:'Together with switch 2 it chooses which two of the eight SDI sound channels are used.',o:['OFF: 1/2 or 5/6','ON: 3/4 or 7/8'],p:[13,27]},
{id:'dip/4',n:'Switch 4: Codec type',what:'What goes over IEEE 1394. OFF: HDV or DV. ON: MPEG-2 TS. From IEEE 1394 to SDI it also has to be ON for HDV 720p.',o:['OFF: HDV/DV','ON: MPEG-2 TS'],p:[13,23,24]},
{id:'dip/5',n:'Switch 5: Preset',what:'With MPEG-2 TS: OFF is 35 Mbps, ON is 50 Mbps. With an SD signal that is 9 or 12 Mbps. With HDV/DV and a computer: OFF for HDV, ON for DV.',o:['OFF: 35 Mbps, or HDV','ON: 50 Mbps, or DV'],p:[13,23,24,29]},
{id:'dip/6',n:'Switch 6: Control',what:'ON gives control to a computer on USB or to a Roland F-1 on IEEE 1394. Switches 1 to 5 and the POWER switch then do nothing.',o:['OFF: Local','ON: Remote'],p:[13,25,28]},
{id:'power',n:'POWER switch',what:'Slide it in the direction of the arrow and hold it for two or three seconds.',o:['On','Off'],p:[13,20,21]}];
window.V5={items,by:i=>{const o=items.find(x=>x.id==i);if(!o)throw Error('item '+i);return o},doc:U,url:p=>U+'#page='+p,label:p=>'Manual p. '+p};
}
