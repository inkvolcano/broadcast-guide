/* articles of Teradek's online manual that this guide uses: key: [name, address] */
const PAGE = {
  sys: ['Ranger 4K/HD', '1655958-ranger-4k-hd'],
  qs: ['Ranger 4K Quick Start Guide', '1651936-ranger-4k-quick-start-guide'],
  op: ['Device Operation', '1655961-device-operation'],
  pw: ['Power and Connect', '1655972-power-and-connect'],
  cab: ['Power Cables', '1655988-power-cables'],
  wi: ['Wireless Configuration', '1655959-wireless-configuration'],
  pa: ['Pairing and Unpairing', '1655979-pairing-and-unpairing'],
  vi: ['Video Settings Configuration', '1655985-video-settings-configuration'],
  to: ['Tools', '1655989-tools'],
  ad: ['Advanced Settings', '1655991-advanced-settings'],
  in: ['Info', '1655993-info'],
  mg: ['Launchpad', '1655994-launchpad'],
  ap: ['Ranger App', '1655964-ranger-app'],
  an: ['Antenna Orientation', '1655967-antenna-orientation'],
  mo: ['Device Placement', '1655976-device-placement'],
  pan: ['Panel Antenna v.4', '1655983-panel-antenna-v-4'],
  fr: ['Frequencies by Region', '1655965-frequencies-by-region'],
  u6: ['6 GHz support by region', '1655975-ranger-u-nii-5-6ghz-support-by-region'],
  p4: ['Specifications, Ranger 4K', '1655957-ranger-4k-system'],
  phd: ['Specifications, Ranger HD', '1656858-ranger-hd-system']
}, PAGE_URL = k => 'https://guide.teradek.com/a/' + PAGE[k][1];
/* what differs between the Ranger generations in the practice page: units, names of the programs, versions in the pictures */
const RC = { un: { tx: 'Transmitter', rx: 'Receiver' }, app: 'Ranger App', man: 'Launchpad', type: 'Device Type:', model: 'Ranger RX', region: 1, hw: () => 'sys',
  start: u => ({ u, scr: u, fq: u == 'rx' ? 5270 : 5510, vf: u == 'rx' ? '4K23*DCI' : '4K23*UHD' }),
  up: { ver: '1.1.2', notes: ['- None', '- Improved 4K50/60 Atomos HDMI video detection<br>- Improved color accuracy and eliminated banding on log HD video'], rows: [['Controller:', '2.9', '2.14'], ['Video Processor:', '1.7.0', '1.9.1'], ['Radio:', '7.3.33', '7.4.12'], ['BLE:', 'Not available', '1.5']], note: '( NOTE: Retrieving the Current Versions for Radio 1 and 2 can take up to a minute )' } };
