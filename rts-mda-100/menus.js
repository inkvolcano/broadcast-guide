/* RTS MDA-100: pin tables, input termination and level range. Page numbers are the printed ones; the PDF is 2 pages further. */
const MD_MAN='https://products.rtsintercoms.com/download/98236';
/* signal: [name, connector, plus, minus, shield, page] */
const MD_SIG=(()=>{const q=[[1,7,2],[3,9,5],[4,10,8],[6,12,11]],o={sum:['Mixer output','J1',1,3,2,12]};for(let i=1;i<9;i++)o['in'+i]=['Mixer input '+i,i<5?'J3':'J2',...q[(i-1)%4],13];o.din=['Distribution input','J4',1,3,2,14];for(let i=1;i<9;i++)o['out'+i]=['Distribution output '+i,i<5?'J6':'J5',...q[(i-1)%4],i<5?15:14];return o})();
const MD_Z={br:['20 kΩ (bridging)','Leave pins 4 and 6 open.',[]],z150:['150 Ω','Join pin 3 to pin 4, and pin 1 to pin 6.',[[3,4],[1,6]]],z600:['600 Ω','Join pin 4 to pin 6.',[[4,6]]]};
const MD_TABS=[
 {n:'Pins',what:'The MDA-100 has no menus. This shows which pins a sound line needs.',p:[12,13,14,15],items:Object.entries(MD_SIG).map(([k,[n,j,a,b,s,p]])=>({n,what:`Connector ${j}: pin ${a} is +, pin ${b} is -, ${/J[14]/.test(j)?'pins 2 and 5 are':`pin ${s} is`} the shield.`,p:[p],go:k})).concat({n:'Ground',what:'Connector J7: pins 1, 2 and 4 are the chassis, pins 3, 5 and 6 the common of the sound.',p:[15],go:'gnd'})},
 {n:'Input load',what:'Wires in the plug of J4 set the load of the distribution input.',p:[14],items:Object.entries(MD_Z).map(([k,[n,w]])=>({n,what:w,p:[14],go:k}))},
 {n:'Levels',what:'What the level controls on the front do.',p:[7,8,9,16],items:[{n:'INPUT LEVEL 1 to 8',what:'Loudness of each mixer input, 12 dB up or down.',p:[8,9],go:'ilev'},{n:'OUTPUT LEVEL 1 to 8',what:'Loudness of each distribution output, from -6 to +28 dB.',p:[9],go:'olev'},{n:'Mixer output',what:'The control for the total is inside the case, 12 dB up or down.',p:[7,9],go:'inner'}]}];
