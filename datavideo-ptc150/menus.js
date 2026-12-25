/* Datavideo PTC-150: page numbers and values for the on-screen menu (../datavideo-ptc200/osd200.js), from the PTC-150W manual, edition E1. */
const PTC_URL = 'http://resource.datavideo.com/Instruction_Manuals/PTC-150W_E1_A5_EN.pdf';
const PTZ = PTCOSD({ v: '150', doc: PTC_URL, pan: [-135, 135], tilt: [-20, 90], zoom: 30, fov: 63.7,
  p: { main: 12, normal: [13, 14], mem: [14], grp: [14, 15, 16], video: 16, rc: [16, 17], sys: [17, 18], adv: [18, 19, 20], advx: 19, spec: [53, 53], dip: 26, irid: 26, rem: [9, 10, 11], ceil: 21, net: [27, 28], fw: 51, about: 6 } });
