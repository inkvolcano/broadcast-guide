/* Datavideo PTC-200: page numbers and values for the on-screen menu (osd200.js), from the manual, edition E4. */
const PTC_URL = 'http://resource.datavideo.com/Instruction_Manuals/PTC-200_E4_A5_EN.pdf';
const PTZ = PTCOSD({ v: '200', doc: PTC_URL, pan: [-135, 135], tilt: [-12, 90], zoom: 12, fov: 70.7,
  p: { main: 15, normal: [16, 17], mem: [17, 18], grp: 18, video: 18, rc: [18, 19], sys: [19, 20], adv: [20, 21, 22], advx: 22, spec: [36, 37], dip: 10, irid: 11, rem: [12, 13, 14], ceil: 23, net: [28, 29], fw: 34, about: 7 } });
