/* EDIROL VMC-1: buttons, knobs and DIP switches (Owner's Manual pages 8 to 11 and 32). */
{
const U='https://static.roland.com/assets/media/pdf/vmc1_manual_r_e3.pdf';
const items=[
{id:'dvin',g:'Unit',n:'DV IN button',what:'Sends picture and sound from the DV socket to the analog outputs. All corrections are off then.',o:['On','Off'],p:[8,9,31]},
{id:'anin',g:'Unit',n:'ANALOG IN button',what:'Sends the analog input to the analog outputs and to DV.',o:['On','Off'],p:[8,29,30]},
{id:'bars',g:'Unit',n:'Color bars',what:'Press DV IN and ANALOG IN together. The analog outputs then give color bars. Press one of the two again to go back.',o:['On','Off'],p:[32]},
{id:'tbc',g:'Unit',n:'TBC button',what:'Time base corrector: takes away the shaking of a tape picture. It delays picture and sound a little.',o:['On (normal)','Off'],p:[6,8]},
{id:'yc',g:'Unit',n:'3D Y/C button',what:'Takes away rainbow patterns, dots and smeared colors. Only for composite video in NTSC. Turn it off if fast movement gets blurred.',o:['On (normal): 3D','Off: 2D'],p:[6,9,33]},
{id:'agc',g:'Unit',n:'AGC button',what:'Corrects the brightness of the picture by itself. It cannot repair whites or blacks that are already lost in the source.',o:['On (normal)','Off'],p:[7,9,33]},
{id:'bright',g:'Unit',n:'BRIGHT knob',what:'Makes the picture darker or brighter.',o:['Left: darker','Right: brighter'],p:[9]},
{id:'color',g:'Unit',n:'COLOR knob',what:'Makes the color lighter or deeper.',o:['MIN: lighter','MAX: deeper'],p:[9]},
{id:'hue',g:'Unit',n:'HUE knob',what:'Shifts the color of the picture.',o:['PUR: more purple','GRN: more green'],p:[9]},
{id:'contrast',g:'Unit',n:'CONTRAST knob',what:'Makes the contrast weaker or stronger.',o:['MIN: weaker','MAX: stronger'],p:[9]},
{id:'level',g:'Unit',n:'AUDIO LEVEL knob',what:'Sets the level of the analog sound. Set it just before the point where CLIP lights up.',o:['MIN','MAX'],p:[9,29]},
{id:'power',g:'Unit',n:'POWER button',what:'Switches the unit on and off. It needs a few seconds after you switch it on.',o:['On','Off'],p:[9,28]},
{id:'dip0',g:'DIP',n:'1: Video Format',what:'The TV system. The unit cannot convert one into the other.',o:['OFF: NTSC','ON: PAL'],p:[7,11]},
{id:'dip1',g:'DIP',n:'2: NTSC Setup Level',what:'Black level for NTSC. Choose 0 IRE in Japan and 7.5 IRE in North America.',o:['OFF: 0 IRE','ON: 7.5 IRE'],p:[11]},
{id:'dip2',g:'DIP',n:'3: Locked Audio Mode',what:'Keeps the sound in step with the picture, for analog input. If you hear noise in the DV sound of, for example, a game console, try Unlocked.',o:['OFF: Locked','ON: Unlocked'],p:[6,11,33]},
{id:'dip3',g:'DIP',n:'4: Audio Format',what:'The kind of sound that is made from the analog input.',o:['OFF: 48 kHz, 16 bit','ON: 32 kHz, 12 bit'],p:[11,31]},
{id:'dip4',g:'DIP',n:'5: Audio Mix Mode',what:'For DV with four sound channels (32 kHz, 12 bit): what the analog outputs give.',o:['OFF: main only','ON: mix of 50% main and 50% sub'],p:[11,31,32]},
{id:'dip5',g:'DIP',n:'6: Audio muting time',what:'How long the sound stays silent when DV starts to play. If you hear noise at the start, use OFF. On the unit itself this switch is marked "Reserved".',o:['OFF: normal (from the factory)','ON: short'],p:[11,31]}];
window.VM={items,by:i=>{const o=items.find(x=>x.id==i);if(!o)throw Error('item '+i);return o},doc:U,url:p=>U+'#page='+p,label:p=>'Manual p. '+p};
}
