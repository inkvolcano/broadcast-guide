/* articles of Teradek's online manual that this guide uses: key: [name, address] */
const PAGE = {
  mk: ['Ranger Mk II', '1673764-ranger-mk-ii'],
  mic: ['Ranger Micro', '1702530-ranger-micro'],
  qmk: ['Ranger Mk II Quick Start Guide', '1673768-ranger-mk-ii-quick-start-guide'],
  qmi: ['Ranger Micro Quick Start Guide', '1697238-ranger-micro-quick-start-guide'],
  op: ['Device Operation', '1673761-device-operation'],
  pw: ['Power and Connect', '1673770-power-and-connect'],
  cab: ['Power Cables', '1673776-power-cables'],
  wi: ['Wireless Configuration', '1673763-wireless-configuration'],
  rec: ['Wireless Configuration Recommendations', '1673772-wireless-configuration-recommendations'],
  pa: ['Pairing and Unpairing', '1673778-pairing-and-unpairing'],
  vi: ['Video Settings Configuration', '1673780-video-settings-configuration'],
  to: ['Tools', '1673781-tools'],
  ad: ['Advanced Settings', '1673782-advanced-settings'],
  in: ['Info', '1673783-info'],
  mg: ['Ranger Manager (computer)', '1673784-ranger-manager'],
  ap: ['Ranger Manager (Ranger App)', '1673767-ranger-manager'],
  an: ['Antenna Orientation', '1673765-antenna-orientation'],
  mo: ['Device Placement', '1673774-device-placement'],
  pan: ['Panel Antenna v.4', '1673775-panel-antenna-v-4'],
  fr: ['Frequencies by Region', '1673766-frequencies-by-region'],
  u6: ['6 GHz support by region', '1673773-ranger-u-nii-5-6ghz-support-by-region'],
  faq: ['Troubleshooting and FAQ', '1673762-troubleshooting-faq'],
  smk: ['Specifications, Ranger Mk II', '1673760-ranger-mk-ii-system'],
  smi: ['Specifications, Ranger Micro', '1673769-ranger-micro-system']
}, PAGE_URL = k => 'https://guide.teradek.com/a/' + PAGE[k][1];
/* what differs between the Ranger generations in the practice page (../teradek-ranger/sim.js) */
const RC = { gen2: 1, un: { mktx: 'Mk II transmitter', mkrx: 'Mk II receiver', mitx: 'Micro transmitter', mirx: 'Micro receiver' }, app: 'Ranger App', man: 'Ranger Manager', type: 'Device Device Type:', model: 'Ranger Mk II 5000 TX', hw: u => u.startsWith('mk') ? 'mk' : 'qmi',
  start: u => ({ u, scr: u.endsWith('rx') ? 'rx' : 'tx', fq: 5980, fp: 'F', tt: 'SENDING VIDEO', vf: u.endsWith('rx') ? '1080p29>4K29*UHD' : '1080p29' }),
  up: { ver: '1.0.10', notes: ['- Beta Package', '- Beta Package'], rows: [['Controller:', '2.30', '2.30.11'], ['Video Processor:', '1.26.0', '1.26.0'], ['Radio:', '7.8.5', '7.8.5'], ['BLE:', '1.19', '1.19']] } };
